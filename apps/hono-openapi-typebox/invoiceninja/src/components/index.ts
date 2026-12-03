import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const CreditPaymentableSchema = Type.Object(
  {
    credit_id: Type.Optional(
      Type.String({ description: 'The credit hashed id', examples: ['Opnel5aKBz'] }),
    ),
    amount: Type.Optional(Type.String({ description: 'The credit amount', examples: ['2'] })),
  },
  { ref: 'CreditPaymentable' },
)

export type CreditPaymentable = Static<typeof CreditPaymentableSchema>

export const GenericReportSchemaSchema = Type.Object(
  {
    date_range: Type.Optional(
      Type.String({
        description: 'The string representation of the date range of data to be returned',
        examples: ['last7'],
      }),
    ),
    date_key: Type.Optional(
      Type.String({ description: 'The date column to search between.', examples: ['created_at'] }),
    ),
    start_date: Type.Optional(
      Type.String({ description: 'The start date to search between', examples: ['2000-10-31'] }),
    ),
    end_date: Type.Optional(
      Type.String({ description: 'The end date to search between', examples: ['2'] }),
    ),
    report_keys: Type.Optional(
      Type.Array(
        Type.String({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
      ),
    ),
  },
  { ref: 'GenericReportSchema' },
)

export type GenericReportSchema = Static<typeof GenericReportSchemaSchema>

export const DocumentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The document hashed id', examples: ['AS3df3A'], readOnly: true }),
    ),
    user_id: Type.Optional(Type.String({ description: 'The user hashed id', examples: [''] })),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: [''] }),
    ),
    project_id: Type.Optional(
      Type.String({ description: 'The project associated with this document', examples: [''] }),
    ),
    vendor_id: Type.Optional(
      Type.String({ description: 'The vendor associated with this documents', examples: [''] }),
    ),
    name: Type.Optional(Type.String({ description: 'The document name', examples: ['Beauty'] })),
    url: Type.Optional(Type.String({ description: 'The document url', examples: ['Beauty'] })),
    preview: Type.Optional(
      Type.String({ description: 'The document preview url', examples: ['Beauty'] }),
    ),
    type: Type.Optional(Type.String({ description: 'The document type', examples: ['Beauty'] })),
    disk: Type.Optional(Type.String({ description: 'The document disk', examples: ['Beauty'] })),
    hash: Type.Optional(Type.String({ description: 'The document hashed', examples: ['Beauty'] })),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Flag to determine if the document is deleted',
        examples: [true],
      }),
    ),
    is_default: Type.Optional(
      Type.Boolean({
        description: 'Flag to determine if the document is a default doc',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [134341234234] })),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [134341234234] })),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the document was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    height: Type.Optional(
      Type.Integer({ description: 'The image height in pixels, 0 for other files' }),
    ),
    is_public: Type.Optional(
      Type.Boolean({
        description:
          'Whether the document is shared with the client in the client portal and on the PDF. Defaults to the documents_public_by_default setting',
      }),
    ),
    link: Type.Optional(Type.String({ description: 'The URL to download the document' })),
    size: Type.Optional(Type.Integer({ description: 'The file size in bytes' })),
    width: Type.Optional(
      Type.Integer({ description: 'The image width in pixels, 0 for other files' }),
    ),
    documentable_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the record the document is attached to',
        examples: ['AS3df3A'],
      }),
    ),
    documentable_type: Type.Optional(
      Type.String({
        description: 'The type of the record the document is attached to, in snake case',
        examples: ['invoice'],
      }),
    ),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const GroupSettingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The group setting hashed id', examples: ['Opnel5aKBz'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the group', examples: ['A groupies group'] }),
    ),
    settings: Type.Optional(
      Type.Object({}, { description: 'The settings object', examples: [{}] }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the group setting was created, as a Unix timestamp in seconds',
      }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the group setting' }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the group setting has been deleted' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the group setting was last changed, as a Unix timestamp in seconds',
      }),
    ),
  },
  { ref: 'GroupSetting' },
)

export type GroupSetting = Static<typeof GroupSettingSchema>

export const InvoicePaymentableSchema = Type.Object(
  {
    invoice_id: Type.Optional(Type.String({ description: '______', examples: ['Opnel5aKBz'] })),
    amount: Type.Optional(Type.String({ description: '______', examples: ['2'] })),
  },
  { ref: 'InvoicePaymentable' },
)

export type InvoicePaymentable = Static<typeof InvoicePaymentableSchema>

export const TaskSchedulerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The scheduled task hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name the user gave the scheduled task',
        examples: ['Monthly statements'],
      }),
    ),
    frequency_id: Type.Optional(
      Type.String({
        description:
          'How often the task runs, as a frequency id string: 1 daily, 2 weekly, 3 every two weeks, 4 every four weeks, 5 monthly, 6 every two months, 7 every three months, 8 every four months, 9 every six months, 10 yearly, 11 every two years, 12 every three years',
        examples: ['5'],
      }),
    ),
    next_run: Type.Optional(
      Type.String({
        description: 'The next date the task runs (YYYY-MM-DD), in the company time zone',
        examples: ['2030-01-01'],
      }),
    ),
    template: Type.Optional(
      Type.String({
        description:
          'What the task does: email_statement, email_record, email_report, invoice_outstanding_tasks or payment_schedule',
        examples: ['client_statement'],
      }),
    ),
    is_paused: Type.Optional(
      Type.Boolean({
        description: 'Whether the task is paused and skipped until it is resumed',
        examples: [false],
      }),
    ),
    parameters: Type.Optional(
      Type.Any({
        description:
          'The options for the template, for example clients, date_range and entity for email_statement, or report_name for email_report',
      }),
    ),
    remaining_cycles: Type.Optional(
      Type.Integer({ description: 'The number of runs left, -1 for endless', examples: [-1] }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the scheduled task has been deleted',
        examples: [false],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the scheduled task was last changed, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the scheduled task was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the scheduled task was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
  },
  { ref: 'TaskScheduler' },
)

export type TaskScheduler = Static<typeof TaskSchedulerSchema>

export const TaskSchedulerSchemaSchema = Type.Object(
  {
    paused: Type.Optional(
      Type.Boolean({ description: 'The scheduler paused state', examples: [false] }),
    ),
    repeat_every: Type.Optional(
      Type.String({
        description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)',
        examples: ['DAY'],
      }),
    ),
    start_from: Type.Optional(
      Type.Integer({
        description: 'Timestamp when we should start the scheduler, default is today',
        examples: [1652898504],
      }),
    ),
    job: Type.Optional(
      Type.String({
        description: 'Job, we can find list of available jobs in Scheduler model',
        examples: ['create_credit_report'],
      }),
    ),
    date_range: Type.Optional(
      Type.String({
        description: 'The string representation of the date range of data to be returned',
        examples: ['last7'],
      }),
    ),
    date_key: Type.Optional(
      Type.String({ description: 'The date column to search between.', examples: ['created_at'] }),
    ),
    start_date: Type.Optional(
      Type.String({ description: 'The start date to search between', examples: ['2022-10-31'] }),
    ),
    end_date: Type.Optional(
      Type.String({ description: 'The end date to search between', examples: ['2022-10-31'] }),
    ),
    report_keys: Type.Optional(
      Type.Array(
        Type.String({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
      ),
    ),
  },
  { ref: 'TaskSchedulerSchema' },
)

export type TaskSchedulerSchema = Static<typeof TaskSchedulerSchemaSchema>

export const UpdateTaskSchedulerSchemaSchema = Type.Object(
  {
    paused: Type.Optional(
      Type.Boolean({ description: 'The scheduler paused state', examples: [false] }),
    ),
    repeat_every: Type.Optional(
      Type.String({
        description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)',
        examples: ['DAY'],
      }),
    ),
    start_from: Type.Optional(
      Type.Integer({
        description: 'Timestamp when we should start the scheduler, default is today',
        examples: [1652898504],
      }),
    ),
    job: Type.Optional(
      Type.String({
        description: 'Job, we can find list of available jobs in Scheduler model',
        examples: ['create_credit_report'],
      }),
    ),
    date_range: Type.Optional(
      Type.String({
        description: 'The string representation of the date range of data to be returned',
        examples: ['last7'],
      }),
    ),
    date_key: Type.Optional(
      Type.String({ description: 'The date column to search between.', examples: ['created_at'] }),
    ),
    start_date: Type.Optional(
      Type.String({ description: 'The start date to search between', examples: ['2022-10-31'] }),
    ),
    end_date: Type.Optional(
      Type.String({ description: 'The end date to search between', examples: ['2022-10-31'] }),
    ),
  },
  { ref: 'UpdateTaskSchedulerSchema' },
)

export type UpdateTaskSchedulerSchema = Static<typeof UpdateTaskSchedulerSchemaSchema>

export const UpdateJobForASchedulerSchemaSchema = Type.Object(
  {
    job: Type.Optional(
      Type.String({
        description: 'Set action name, action names can be found in Scheduler Model',
        examples: ['create_client_report'],
      }),
    ),
  },
  { ref: 'UpdateJobForASchedulerSchema' },
)

export type UpdateJobForASchedulerSchema = Static<typeof UpdateJobForASchedulerSchemaSchema>

export const TaskStatusSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The task status hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The task status name', examples: ['Backlog'] }),
    ),
    color: Type.Optional(
      Type.String({ description: 'The task status color - hex value', examples: ['#000000'] }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'A boolean flag determining if the task status has been deleted',
        examples: [true],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    status_order: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The sort order of the status, null when the statuses have not been sorted',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TaskStatus' },
)

export type TaskStatus = Static<typeof TaskStatusSchema>

export const TaxRateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Thie hashed id of the tax',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    rate: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the tax has been deleted',
        examples: [true],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the tax rate was created, as a Unix timestamp in seconds',
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the tax rate was last changed, as a Unix timestamp in seconds',
      }),
    ),
  },
  { ref: 'TaxRate' },
)

export type TaxRate = Static<typeof TaxRateSchema>

export const TemplateSchema = Type.Object(
  {
    html: Type.Optional(
      Type.String({ description: 'The template HTML', examples: ['<HTML></HTML>'] }),
    ),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const AuthenticationErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'These credentials do not match our records / Invalid Token',
        examples: ['These credentials do not match our records / Invalid Token'],
      }),
    ),
  },
  { ref: 'AuthenticationError' },
)

export type AuthenticationError = Static<typeof AuthenticationErrorSchema>

export const ValidationErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'The error message', examples: ['The given data was invalid.'] }),
    ),
    errors: Type.Optional(Type.Object({ value: Type.Optional(Type.Array(Type.String())) })),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const AuthorizationErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'Insufficient permissions for this resource.',
        examples: ['Insufficient permissions for this resource.'],
      }),
    ),
    errors: Type.Optional(Type.Object({ value: Type.Optional(Type.Array(Type.String())) })),
  },
  { ref: 'AuthorizationError' },
)

export type AuthorizationError = Static<typeof AuthorizationErrorSchema>

export const RateLimiterErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Rate limit exceeded.', examples: ['Rate limit exceeded.'] }),
    ),
    errors: Type.Optional(Type.Object({ value: Type.Optional(Type.Array(Type.String())) })),
  },
  { ref: 'RateLimiterError' },
)

export type RateLimiterError = Static<typeof RateLimiterErrorSchema>

export const InvalidInputErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Invalid input', examples: ['Invalid input'] }),
    ),
    errors: Type.Optional(Type.Object({ value: Type.Optional(Type.Array(Type.String())) })),
  },
  { ref: 'InvalidInputError' },
)

export type InvalidInputError = Static<typeof InvalidInputErrorSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The subscription hashed id', examples: ['AS3df3A'] }),
    ),
    event_id: Type.Optional(
      Type.String({ description: 'The subscription event id', examples: ['AS3df3A'] }),
    ),
    target_url: Type.Optional(
      Type.String({ description: 'The api endpoint', examples: ['AS3df3A'] }),
    ),
    format: Type.Optional(Type.String({ description: 'JSON or UBL', examples: ['JSON'] })),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    company_id: Type.Optional(
      Type.String({ description: 'The hashed id of the company the webhook belongs to' }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'When the webhook was created, as a Unix timestamp in seconds' }),
    ),
    headers: Type.Optional(
      Type.Union(
        [Type.Record(Type.String(), Type.String()), Type.Array(Type.Any(), { maxItems: 0 })],
        {
          description:
            'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
          examples: [{ 'X-Custom-Header': 'value' }],
        },
      ),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the webhook has been deleted' }),
    ),
    rest_method: Type.Optional(
      Type.String({ description: 'The HTTP method used to call the target URL, post or put' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the webhook was last changed, as a Unix timestamp in seconds',
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The hashed id of the user who created the webhook' }),
    ),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const PaymentTypeSchema = Type.Union(
  [
    Type.Literal('1'),
    Type.Literal('2'),
    Type.Literal('3'),
    Type.Literal('4'),
    Type.Literal('5'),
    Type.Literal('6'),
    Type.Literal('7'),
    Type.Literal('8'),
    Type.Literal('9'),
    Type.Literal('10'),
    Type.Literal('11'),
    Type.Literal('12'),
    Type.Literal('13'),
    Type.Literal('14'),
    Type.Literal('15'),
    Type.Literal('16'),
    Type.Literal('17'),
    Type.Literal('18'),
    Type.Literal('19'),
    Type.Literal('20'),
    Type.Literal('21'),
    Type.Literal('22'),
    Type.Literal('23'),
    Type.Literal('24'),
    Type.Literal('25'),
    Type.Literal('26'),
    Type.Literal('27'),
    Type.Literal('28'),
    Type.Literal('29'),
    Type.Literal('30'),
    Type.Literal('31'),
    Type.Literal('32'),
    Type.Literal('33'),
  ],
  {
    ref: 'PaymentType',
    description: 'The payment type used to complete this payment',
    examples: ['1'],
  },
)

export type PaymentType = Static<typeof PaymentTypeSchema>

export const CurrencyTypeSchema = Type.Union(
  [
    Type.Integer({
      description:
        'Available currency types:\n- 1: US Dollar\n- 2: British Pound\n- 3: Euro\n- 4: South African Rand\n- 5: Danish Krone\n- 6: Israeli Shekel\n- 7: Swedish Krona\n- 8: Kenyan Shilling\n- 9: Canadian Dollar\n- 10: Philippine Peso\n- 11: Indian Rupee\n- 12: Australian Dollar\n- 13: Singapore Dollar\n- 14: Norske Kroner\n- 15: New Zealand Dollar\n- 16: Vietnamese Dong\n- 17: Swiss Franc\n- 18: Guatemalan Quetzal\n- 19: Malaysian Ringgit\n- 20: Brazilian Real\n- 21: Thai Baht\n- 22: Nigerian Naira\n- 23: Argentine Peso\n- 24: Bangladeshi Taka\n- 25: United Arab Emirates Dirham\n- 26: Hong Kong Dollar\n- 27: Indonesian Rupiah\n- 28: Mexican Peso\n- 29: Egyptian Pound\n- 30: Colombian Peso\n- 31: West African Franc\n- 32: Chinese Renminbi\n- 33: Rwandan Franc\n- 34: Tanzanian Shilling\n- 35: Netherlands Antillean Guilder\n- 36: Trinidad and Tobago Dollar\n- 37: East Caribbean Dollar\n- 38: Ghanaian Cedi\n- 39: Bulgarian Lev\n- 40: Aruban Florin\n- 41: Turkish Lira\n- 42: Romanian New Leu\n- 43: Croatian Kuna\n- 44: Saudi Riyal\n- 45: Japanese Yen\n- 46: Maldivian Rufiyaa\n- 47: Costa Rican Colón\n- 48: Pakistani Rupee\n- 49: Polish Zloty\n- 50: Sri Lankan Rupee\n- 51: Czech Koruna\n- 52: Uruguayan Peso\n- 53: Namibian Dollar\n- 54: Tunisian Dinar\n- 55: Russian Ruble\n- 56: Mozambican Metical\n- 57: Omani Rial\n- 58: Ukrainian Hryvnia\n- 59: Macanese Pataca\n- 60: Taiwan New Dollar\n- 61: Dominican Peso\n- 62: Chilean Peso\n- 63: Icelandic Króna\n- 64: Papua New Guinean Kina\n- 65: Jordanian Dinar\n- 66: Myanmar Kyat\n- 67: Peruvian Sol\n- 68: Botswana Pula\n- 69: Hungarian Forint\n- 70: Ugandan Shilling\n- 71: Barbadian Dollar\n- 72: Brunei Dollar\n- 73: Georgian Lari\n- 74: Qatari Riyal\n- 75: Honduran Lempira\n- 76: Surinamese Dollar\n- 77: Bahraini Dinar\n- 78: Venezuelan Bolivars\n- 79: South Korean Won\n- 80: Moroccan Dirham\n- 81: Jamaican Dollar\n- 82: Angolan Kwanza\n- 83: Haitian Gourde\n- 84: Zambian Kwacha\n- 85: Nepalese Rupee\n- 86: CFP Franc\n- 87: Mauritian Rupee\n- 88: Cape Verdean Escudo\n- 89: Kuwaiti Dinar\n- 90: Algerian Dinar\n- 91: Macedonian Denar\n- 92: Fijian Dollar\n- 93: Bolivian Boliviano\n- 94: Albanian Lek\n- 95: Serbian Dinar\n- 96: Lebanese Pound\n- 97: Armenian Dram\n- 98: Azerbaijan Manat\n- 99: Bosnia and Herzegovina Convertible Mark\n- 100: Belarusian Ruble\n- 101: Gibraltar Pound\n- 102: Moldovan Leu\n- 103: Kazakhstani Tenge\n- 104: Ethiopian Birr\n- 105: Gambia Dalasi\n- 106: Paraguayan Guarani\n- 107: Malawi Kwacha\n- 108: Zimbabwean Dollar\n- 109: Cambodian Riel\n- 110: Vanuatu Vatu\n- 111: Cuban Peso\n- 112: Cayman Island Dollar\n- 113: Swazi lilangeni\n- 114: BZ Dollar\n- 115: Libyan Dinar\n- 116: Silver Troy Ounce\n- 117: Gold Troy Ounce\n- 118: Nicaraguan Córdoba\n- 119: Malagasy ariary\n- 120: Tongan Pa anga\n- 121: Lao kip\n- 122: Bhutan Ngultrum\n- 123: Mauritanian Ouguiya\n- 124: Bermudian Dollar\n- 125: Central African CFA Franc\n- 126: Congolese Franc\n- 127: Djiboutian Franc\n- 128: Eritrean Nakfa\n- 129: Falkland Islands Pound\n- 130: Guinean Franc\n- 131: Iraqi Dinar\n- 132: Lesotho Loti\n- 133: Mongolian Tugrik\n- 134: Seychellois Rupee\n- 135: Solomon Islands Dollar\n- 136: Somali Shilling\n- 137: South Sudanese Pound\n- 138: Sudanese Pound\n- 139: Tajikistani Somoni\n- 140: Turkmenistani Manat\n- 141: Uzbekistani Som\n- 142: Samoan Tala\n',
    }),
  ],
  { ref: 'CurrencyType' },
)

export type CurrencyType = Static<typeof CurrencyTypeSchema>

export const LanguageTypeSchema = Type.Union(
  [
    Type.Integer({
      description:
        'Available language types:\n- 1: English - United States\n- 2: Italian\n- 3: German\n- 4: French\n- 5: Portuguese - Brazilian\n- 6: Dutch\n- 7: Spanish\n- 8: Norwegian\n- 9: Danish\n- 10: Japanese\n- 11: Swedish\n- 12: Spanish - Spain\n- 13: French - Canada\n- 14: Lithuanian\n- 15: Polish\n- 16: Czech\n- 17: Croatian\n- 18: Albanian\n- 19: Greek\n- 20: English - United Kingdom\n- 21: Portuguese - Portugal\n- 22: Slovenian\n- 23: Finnish\n- 24: Romanian\n- 25: Turkish - Turkey\n- 26: Thai\n- 27: Macedonian\n- 28: Chinese - Taiwan\n- 29: Russian (Russia)\n- 30: Arabic\n- 31: Persian\n- 32: Latvian\n- 33: Serbian\n- 34: Slovak\n- 35: Estonian\n- 36: Bulgarian\n- 37: Hebrew\n- 38: Khmer\n- 39: Hungarian\n- 40: French - Swiss\n- 41: Lao\n- 42: Vietnamese\n',
    }),
  ],
  { ref: 'LanguageType' },
)

export type LanguageType = Static<typeof LanguageTypeSchema>

export const TimezoneTypeSchema = Type.Union(
  [
    Type.Integer({
      description:
        'Available timezone types:\n- 1: Pacific/Midway\n- 2: Pacific/Pago_Pago\n- 3: Pacific/Honolulu\n- 4: America/Anchorage\n- 5: America/Los_Angeles\n- 6: America/Tijuana\n- 7: America/Phoenix\n- 8: America/Denver\n- 9: America/Chihuahua\n- 10: America/Mazatlan\n- 11: America/Mexico_City\n- 12: America/Monterrey\n- 13: America/Regina\n- 14: America/Chicago\n- 15: America/New_York\n- 16: America/Indiana/Indianapolis\n- 17: America/Bogota\n- 18: America/Lima\n- 19: America/Caracas\n- 20: America/Halifax\n- 21: America/La_Paz\n- 22: America/Santiago\n- 23: America/St_Johns\n- 24: America/Argentina/Buenos_Aires\n- 25: America/Godthab\n- 26: America/Sao_Paulo\n- 27: Atlantic/Stanley\n- 28: Atlantic/Azores\n- 29: Atlantic/Cape_Verde\n- 30: Africa/Casablanca\n- 31: Europe/Dublin\n- 32: Europe/Lisbon\n- 33: Europe/London\n- 34: Africa/Monrovia\n- 35: Europe/Amsterdam\n- 36: Europe/Belgrade\n- 37: Europe/Berlin\n- 38: Europe/Bratislava\n- 39: Europe/Brussels\n- 40: Europe/Budapest\n- 41: Europe/Copenhagen\n- 42: Europe/Ljubljana\n- 43: Europe/Madrid\n- 44: Europe/Paris\n- 45: Europe/Prague\n- 46: Europe/Rome\n- 47: Europe/Sarajevo\n- 48: Europe/Skopje\n- 49: Europe/Stockholm\n- 50: Europe/Vienna\n- 51: Europe/Warsaw\n- 52: Europe/Zagreb\n- 53: Europe/Athens\n- 54: Europe/Bucharest\n- 55: Africa/Cairo\n- 56: Africa/Harare\n- 57: Europe/Helsinki\n- 58: Asia/Jerusalem\n- 59: Europe/Kyiv\n- 60: Europe/Minsk\n- 61: Europe/Riga\n- 62: Europe/Sofia\n- 63: Europe/Tallinn\n- 64: Europe/Vilnius\n- 65: Europe/Istanbul\n- 66: Asia/Baghdad\n- 67: Asia/Kuwait\n- 68: Africa/Nairobi\n- 69: Asia/Riyadh\n- 70: Asia/Tehran\n- 71: Europe/Moscow\n- 72: Asia/Baku\n- 73: Europe/Volgograd\n- 74: Asia/Muscat\n- 75: Asia/Tbilisi\n- 76: Asia/Yerevan\n- 77: Asia/Kabul\n- 78: Asia/Karachi\n- 79: Asia/Tashkent\n- 80: Asia/Kolkata\n- 81: Asia/Kathmandu\n- 82: Asia/Yekaterinburg\n- 83: Asia/Almaty\n- 84: Asia/Dhaka\n- 85: Asia/Novosibirsk\n- 86: Asia/Bangkok\n- 87: Asia/Ho_Chi_Minh\n- 88: Asia/Jakarta\n- 89: Asia/Krasnoyarsk\n- 90: Asia/Chongqing\n- 91: Asia/Hong_Kong\n- 92: Asia/Kuala_Lumpur\n- 93: Australia/Perth\n- 94: Asia/Singapore\n- 95: Asia/Taipei\n- 96: Asia/Ulaanbaatar\n- 97: Asia/Urumqi\n- 98: Asia/Irkutsk\n- 99: Asia/Seoul\n- 100: Asia/Tokyo\n- 101: Australia/Adelaide\n- 102: Australia/Darwin\n- 103: Asia/Yakutsk\n- 104: Australia/Brisbane\n- 110: Australia/Sydney\n- 106: Pacific/Guam\n- 107: Australia/Hobart\n- 108: Australia/Melbourne\n- 109: Pacific/Port_Moresby\n- 111: Asia/Vladivostok\n- 112: Asia/Magadan\n- 113: Pacific/Auckland\n- 114: Pacific/Fiji\n- 115: Asia/Dubai\n',
    }),
  ],
  { ref: 'TimezoneType' },
)

export type TimezoneType = Static<typeof TimezoneTypeSchema>

export const CountryTypeSchema = Type.Union(
  [
    Type.Integer({
      description:
        "Available country types:\n- 4: Afghanistan (AF/AFG)\n- 8: Albania (AL/ALB)\n- 10: Antarctica (AQ/ATA)\n- 12: Algeria (DZ/DZA)\n- 16: American Samoa (AS/ASM)\n- 20: Andorra (AD/AND)\n- 24: Angola (AO/AGO)\n- 28: Antigua and Barbuda (AG/ATG)\n- 31: Azerbaijan (AZ/AZE)\n- 32: Argentina (AR/ARG)\n- 36: Australia (AU/AUS)\n- 40: Austria (AT/AUT)\n- 44: Bahamas (BS/BHS)\n- 48: Bahrain (BH/BHR)\n- 50: Bangladesh (BD/BGD)\n- 51: Armenia (AM/ARM)\n- 52: Barbados (BB/BRB)\n- 56: Belgium (BE/BEL)\n- 60: Bermuda (BM/BMU)\n- 64: Bhutan (BT/BTN)\n- 68: Bolivia, Plurinational State of (BO/BOL)\n- 70: Bosnia and Herzegovina (BA/BIH)\n- 72: Botswana (BW/BWA)\n- 74: Bouvet Island (BV/BVT)\n- 76: Brazil (BR/BRA)\n- 84: Belize (BZ/BLZ)\n- 86: British Indian Ocean Territory (IO/IOT)\n- 90: Solomon Islands (SB/SLB)\n- 92: Virgin Islands, British (VG/VGB)\n- 96: Brunei Darussalam (BN/BRN)\n- 100: Bulgaria (BG/BGR)\n- 104: Myanmar (MM/MMR)\n- 108: Burundi (BI/BDI)\n- 112: Belarus (BY/BLR)\n- 116: Cambodia (KH/KHM)\n- 120: Cameroon (CM/CMR)\n- 124: Canada (CA/CAN)\n- 132: Cape Verde (CV/CPV)\n- 136: Cayman Islands (KY/CYM)\n- 140: Central African Republic (CF/CAF)\n- 144: Sri Lanka (LK/LKA)\n- 148: Chad (TD/TCD)\n- 152: Chile (CL/CHL)\n- 156: China (CN/CHN)\n- 158: Taiwan (TW/TWN)\n- 162: Christmas Island (CX/CXR)\n- 166: Cocos (Keeling) Islands (CC/CCK)\n- 170: Colombia (CO/COL)\n- 174: Comoros (KM/COM)\n- 175: Mayotte (YT/MYT)\n- 178: Congo (CG/COG)\n- 180: Congo, the Democratic Republic of the (CD/COD)\n- 184: Cook Islands (CK/COK)\n- 188: Costa Rica (CR/CRI)\n- 191: Croatia (HR/HRV)\n- 192: Cuba (CU/CUB)\n- 196: Cyprus (CY/CYP)\n- 203: Czech Republic (CZ/CZE)\n- 204: Benin (BJ/BEN)\n- 208: Denmark (DK/DNK)\n- 212: Dominica (DM/DMA)\n- 214: Dominican Republic (DO/DOM)\n- 218: Ecuador (EC/ECU)\n- 222: El Salvador (SV/SLV)\n- 226: Equatorial Guinea (GQ/GNQ)\n- 231: Ethiopia (ET/ETH)\n- 232: Eritrea (ER/ERI)\n- 233: Estonia (EE/EST)\n- 234: Faroe Islands (FO/FRO)\n- 238: Falkland Islands (Malvinas) (FK/FLK)\n- 239: South Georgia and the South Sandwich Islands (GS/SGS)\n- 242: Fiji (FJ/FJI)\n- 246: Finland (FI/FIN)\n- 248: Åland Islands (AX/ALA)\n- 250: France (FR/FRA)\n- 254: French Guiana (GF/GUF)\n- 258: French Polynesia (PF/PYF)\n- 260: French Southern Territories (TF/ATF)\n- 262: Djibouti (DJ/DJI)\n- 266: Gabon (GA/GAB)\n- 268: Georgia (GE/GEO)\n- 270: Gambia (GM/GMB)\n- 275: Palestine (PS/PSE)\n- 276: Germany (DE/DEU)\n- 288: Ghana (GH/GHA)\n- 292: Gibraltar (GI/GIB)\n- 296: Kiribati (KI/KIR)\n- 300: Greece (GR/GRC)\n- 304: Greenland (GL/GRL)\n- 308: Grenada (GD/GRD)\n- 312: Guadeloupe (GP/GLP)\n- 316: Guam (GU/GUM)\n- 320: Guatemala (GT/GTM)\n- 324: Guinea (GN/GIN)\n- 328: Guyana (GY/GUY)\n- 332: Haiti (HT/HTI)\n- 334: Heard Island and McDonald Islands (HM/HMD)\n- 336: Holy See (Vatican City State) (VA/VAT)\n- 340: Honduras (HN/HND)\n- 344: Hong Kong (HK/HKG)\n- 348: Hungary (HU/HUN)\n- 352: Iceland (IS/ISL)\n- 356: India (IN/IND)\n- 360: Indonesia (ID/IDN)\n- 364: Iran, Islamic Republic of (IR/IRN)\n- 368: Iraq (IQ/IRQ)\n- 372: Ireland (IE/IRL)\n- 376: Israel (IL/ISR)\n- 380: Italy (IT/ITA)\n- 384: Côte d'Ivoire (CI/CIV)\n- 388: Jamaica (JM/JAM)\n- 392: Japan (JP/JPN)\n- 398: Kazakhstan (KZ/KAZ)\n- 400: Jordan (JO/JOR)\n- 404: Kenya (KE/KEN)\n- 408: Korea, Democratic People's Republic of (KP/PRK)\n- 410: Korea, Republic of (KR/KOR)\n- 414: Kuwait (KW/KWT)\n- 417: Kyrgyzstan (KG/KGZ)\n- 418: Lao People's Democratic Republic (LA/LAO)\n- 422: Lebanon (LB/LBN)\n- 426: Lesotho (LS/LSO)\n- 428: Latvia (LV/LVA)\n- 430: Liberia (LR/LBR)\n- 434: Libya (LY/LBY)\n- 438: Liechtenstein (LI/LIE)\n- 440: Lithuania (LT/LTU)\n- 442: Luxembourg (LU/LUX)\n- 446: Macao (MO/MAC)\n- 450: Madagascar (MG/MDG)\n- 454: Malawi (MW/MWI)\n- 458: Malaysia (MY/MYS)\n- 462: Maldives (MV/MDV)\n- 466: Mali (ML/MLI)\n- 470: Malta (MT/MLT)\n- 474: Martinique (MQ/MTQ)\n- 478: Mauritania (MR/MRT)\n- 480: Mauritius (MU/MUS)\n- 484: Mexico (MX/MEX)\n- 492: Monaco (MC/MCO)\n- 496: Mongolia (MN/MNG)\n- 498: Moldova, Republic of (MD/MDA)\n- 499: Montenegro (ME/MNE)\n- 500: Montserrat (MS/MSR)\n- 504: Morocco (MA/MAR)\n- 508: Mozambique (MZ/MOZ)\n- 512: Oman (OM/OMN)\n- 516: Namibia (NA/NAM)\n- 520: Nauru (NR/NRU)\n- 524: Nepal (NP/NPL)\n- 528: Netherlands (NL/NLD)\n- 531: Curaçao (CW/CUW)\n- 533: Aruba (AW/ABW)\n- 534: Sint Maarten (Dutch part) (SX/SXM)\n- 535: Bonaire, Sint Eustatius and Saba (BQ/BES)\n- 540: New Caledonia (NC/NCL)\n- 548: Vanuatu (VU/VUT)\n- 554: New Zealand (NZ/NZL)\n- 558: Nicaragua (NI/NIC)\n- 562: Niger (NE/NER)\n- 566: Nigeria (NG/NGA)\n- 570: Niue (NU/NIU)\n- 574: Norfolk Island (NF/NFK)\n- 578: Norway (NO/NOR)\n- 580: Northern Mariana Islands (MP/MNP)\n- 581: United States Minor Outlying Islands (UM/UMI)\n- 583: Micronesia, Federated States of (FM/FSM)\n- 584: Marshall Islands (MH/MHL)\n- 585: Palau (PW/PLW)\n- 586: Pakistan (PK/PAK)\n- 591: Panama (PA/PAN)\n- 598: Papua New Guinea (PG/PNG)\n- 600: Paraguay (PY/PRY)\n- 604: Peru (PE/PER)\n- 608: Philippines (PH/PHL)\n- 612: Pitcairn (PN/PCN)\n- 616: Poland (PL/POL)\n- 620: Portugal (PT/PRT)\n- 624: Guinea-Bissau (GW/GNB)\n- 626: Timor-Leste (TL/TLS)\n- 630: Puerto Rico (PR/PRI)\n- 634: Qatar (QA/QAT)\n- 638: Réunion (RE/REU)\n- 642: Romania (RO/ROU)\n- 643: Russian Federation (RU/RUS)\n- 646: Rwanda (RW/RWA)\n- 652: Saint Barthélemy (BL/BLM)\n- 654: Saint Helena, Ascension and Tristan da Cunha (SH/SHN)\n- 659: Saint Kitts and Nevis (KN/KNA)\n- 660: Anguilla (AI/AIA)\n- 662: Saint Lucia (LC/LCA)\n- 663: Saint Martin (French part) (MF/MAF)\n- 666: Saint Pierre and Miquelon (PM/SPM)\n- 670: Saint Vincent and the Grenadines (VC/VCT)\n- 674: San Marino (SM/SMR)\n- 678: Sao Tome and Principe (ST/STP)\n- 682: Saudi Arabia (SA/SAU)\n- 686: Senegal (SN/SEN)\n- 688: Serbia (RS/SRB)\n- 690: Seychelles (SC/SYC)\n- 694: Sierra Leone (SL/SLE)\n- 702: Singapore (SG/SGP)\n- 703: Slovakia (SK/SVK)\n- 704: Viet Nam (VN/VNM)\n- 705: Slovenia (SI/SVN)\n- 706: Somalia (SO/SOM)\n- 710: South Africa (ZA/ZAF)\n- 716: Zimbabwe (ZW/ZWE)\n- 724: Spain (ES/ESP)\n- 728: South Sudan (SS/SSD)\n- 729: Sudan (SD/SDN)\n- 732: Western Sahara (EH/ESH)\n- 740: Suriname (SR/SUR)\n- 744: Svalbard and Jan Mayen (SJ/SJM)\n- 748: Swaziland (SZ/SWZ)\n- 752: Sweden (SE/SWE)\n- 756: Switzerland (CH/CHE)\n- 760: Syrian Arab Republic (SY/SYR)\n- 762: Tajikistan (TJ/TJK)\n- 764: Thailand (TH/THA)\n- 768: Togo (TG/TGO)\n- 772: Tokelau (TK/TKL)\n- 776: Tonga (TO/TON)\n- 780: Trinidad and Tobago (TT/TTO)\n- 784: United Arab Emirates (AE/ARE)\n- 788: Tunisia (TN/TUN)\n- 792: Turkey (TR/TUR)\n- 795: Turkmenistan (TM/TKM)\n- 796: Turks and Caicos Islands (TC/TCA)\n- 798: Tuvalu (TV/TUV)\n- 800: Uganda (UG/UGA)\n- 804: Ukraine (UA/UKR)\n- 807: Macedonia, the former Yugoslav Republic of (MK/MKD)\n- 818: Egypt (EG/EGY)\n- 826: United Kingdom (GB/GBR)\n- 831: Guernsey (GG/GGY)\n- 832: Jersey (JE/JEY)\n- 833: Isle of Man (IM/IMN)\n- 834: Tanzania, United Republic of (TZ/TZA)\n- 840: United States (US/USA)\n- 850: Virgin Islands, U.S. (VI/VIR)\n- 854: Burkina Faso (BF/BFA)\n- 858: Uruguay (UY/URY)\n- 860: Uzbekistan (UZ/UZB)\n- 862: Venezuela, Bolivarian Republic of (VE/VEN)\n- 876: Wallis and Futuna (WF/WLF)\n- 882: Samoa (WS/WSM)\n- 887: Yemen (YE/YEM)\n- 894: Zambia (ZM/ZMB)\n",
    }),
  ],
  { ref: 'CountryType' },
)

export type CountryType = Static<typeof CountryTypeSchema>

export const PaginationSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Integer({ description: 'The total number of items', examples: [1], readOnly: true }),
    ),
    count: Type.Optional(
      Type.Integer({ description: 'The number of items per page', examples: [1], readOnly: true }),
    ),
    per_page: Type.Optional(
      Type.Integer({ description: 'The number of items per page', examples: [1], readOnly: true }),
    ),
    current_page: Type.Optional(
      Type.Integer({ description: 'The current page number', examples: [1], readOnly: true }),
    ),
    total_pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages', examples: [1], readOnly: true }),
    ),
    links: Type.Optional(Type.Object({}, { description: 'The pagination links', readOnly: true })),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const MetaSchema = Type.Object(
  { pagination: Type.Optional(PaginationSchema) },
  { ref: 'Meta' },
)

export type Meta = Static<typeof MetaSchema>

export const TaskRequestSchema = Type.Object(
  {
    description: Type.String({
      description: 'Task description',
      examples: ['Complete project documentation'],
    }),
    client_id: Type.Optional(
      Type.String({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
    ),
    project_id: Type.Optional(
      Type.String({ description: 'The hashed ID of the project', examples: ['P2J234DFA'] }),
    ),
    time_log: Type.Optional(
      Type.String({ description: 'Time logged for the task', examples: ['2.5'] }),
    ),
    status_id: Type.Optional(Type.Integer({ description: 'Status ID of the task', examples: [1] })),
    custom_value1: Type.Optional(
      Type.String({ description: 'Custom field value 1', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'Custom field value 2', examples: ['Custom value 2'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'Custom field value 3', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'Custom field value 4', examples: ['Custom value 4'] }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the task is deleted', examples: [false] }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp when task was archived', examples: [1640995200] }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Due date for the task',
        examples: ['2024-01-31'],
      }),
    ),
    estimated_duration: Type.Optional(
      Type.Integer({ description: 'Estimated duration for the task in seconds', examples: [7200] }),
    ),
    priority: Type.Optional(
      Type.Integer({ description: 'Priority level of the task', examples: [1] }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'TaskRequest' },
)

export type TaskRequest = Static<typeof TaskRequestSchema>

export const LocationRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The location name', examples: ['Warehouse A'] }),
    ),
    address1: Type.Optional(
      Type.String({
        description: 'The first line of the address',
        examples: ['123 Business Street'],
      }),
    ),
    address2: Type.Optional(
      Type.String({ description: 'The second line of the address', examples: ['Suite 100'] }),
    ),
    city: Type.Optional(Type.String({ description: 'The city name', examples: ['San Francisco'] })),
    state: Type.Optional(Type.String({ description: 'The state or region', examples: ['CA'] })),
    postal_code: Type.Optional(
      Type.String({ description: 'The postal or zip code', examples: ['94107'] }),
    ),
    country_id: Type.Optional(
      Type.String({ description: 'The ID of the associated country', examples: ['840'] }),
    ),
    custom_value1: Type.Optional(
      Type.Union([Type.String({ description: 'Custom field value 1' }), Type.Null()]),
    ),
    custom_value2: Type.Optional(
      Type.Union([Type.String({ description: 'Custom field value 2' }), Type.Null()]),
    ),
    custom_value3: Type.Optional(
      Type.Union([Type.String({ description: 'Custom field value 3' }), Type.Null()]),
    ),
    custom_value4: Type.Optional(
      Type.Union([Type.String({ description: 'Custom field value 4' }), Type.Null()]),
    ),
    is_shipping_location: Type.Optional(
      Type.Boolean({ description: 'Indicates if this is a shipping location', examples: [true] }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['Opnel5aKBz'] }),
    ),
    vendor_id: Type.Optional(
      Type.String({ description: 'The vendor hashed id', examples: ['Opnel5aKBz'] }),
    ),
  },
  { ref: 'LocationRequest' },
)

export type LocationRequest = Static<typeof LocationRequestSchema>

export const InvoiceItemSchema = Type.Object(
  {
    quantity: Type.Optional(
      Type.Number({
        description: 'The quantity of the product offered for this line item',
        examples: [1],
      }),
    ),
    cost: Type.Optional(
      Type.Number({
        description: 'The cost of the product offered for this line item',
        examples: [10],
      }),
    ),
    product_key: Type.Optional(
      Type.String({
        description:
          'The product key of the product offered for this line item (Referred to as Product in the product tab)',
        examples: ['Product key'],
      }),
    ),
    tags: Type.Optional(
      Type.String({
        description: 'A comma-separated snapshot of the product tag names for this line item',
        examples: ['Retail,Priority Customer'],
      }),
    ),
    product_cost: Type.Optional(
      Type.Number({
        description:
          'The cost of the product offered for this line item (Referred to as Cost in the product tab)',
        examples: [10],
      }),
    ),
    notes: Type.Optional(
      Type.String({
        description: 'The notes/description for the product offered for this line item',
        examples: ['Item notes'],
      }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'The discount applied to the product offered for this line item',
        examples: [5],
      }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the discount applied to the product offered for this line item is a fixed amount or a percentage',
        examples: [false],
      }),
    ),
    is_optional: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this line item is an optional quote item that the client may select or decline',
        examples: [false],
      }),
    ),
    tax_name1: Type.Optional(
      Type.String({
        description: 'The name of the first tax applied to the product offered for this line item',
        examples: ['GST'],
      }),
    ),
    tax_rate1: Type.Optional(
      Type.Number({
        description: 'The rate of the first tax applied to the product offered for this line item',
        examples: [10],
      }),
    ),
    tax_name2: Type.Optional(
      Type.String({
        description: 'The name of the second tax applied to the product offered for this line item',
        examples: ['VAT'],
      }),
    ),
    tax_rate2: Type.Optional(
      Type.Number({
        description: 'The rate of the second tax applied to the product offered for this line item',
        examples: [5],
      }),
    ),
    tax_name3: Type.Optional(
      Type.String({
        description: 'The name of the third tax applied to the product offered for this line item',
        examples: ['CA Sales Tax'],
      }),
    ),
    tax_rate3: Type.Optional(
      Type.Number({
        description: 'The rate of the third tax applied to the product offered for this line item',
        examples: [3],
      }),
    ),
    sort_id: Type.Optional(
      Type.String({ description: 'Deprecated', examples: ['0'], deprecated: true }),
    ),
    line_total: Type.Optional(
      Type.Number({
        description: 'The total amount of the product offered for this line item',
        examples: [10],
        readOnly: true,
      }),
    ),
    gross_line_total: Type.Optional(
      Type.Number({
        description: 'The total amount of the product offered for this line item before discounts',
        examples: [15],
        readOnly: true,
      }),
    ),
    tax_amount: Type.Optional(
      Type.Number({
        description: 'The total amount of tax applied to the product offered for this line item',
        examples: [1],
        readOnly: true,
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({
        description: 'The first custom value of the product offered for this line item',
        examples: ['Custom value 1'],
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description: 'The second custom value of the product offered for this line item',
        examples: ['Custom value 2'],
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description: 'The third custom value of the product offered for this line item',
        examples: ['Custom value 3'],
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description: 'The fourth custom value of the product offered for this line item',
        examples: ['Custom value 4'],
      }),
    ),
    type_id: Type.Optional(
      Type.String({
        description:
          '1 = product, 2 = service, 3 unpaid gateway fee, 4 paid gateway fee, 5 late fee, 6 expense',
        examples: ['1'],
        default: '1',
      }),
    ),
    tax_id: Type.Optional(
      Type.String({
        description:
          'The tax ID of the product: 1 product, 2 service, 3 digital, 4 shipping, 5 exempt, 5 reduced tax, 7 override, 8 zero rate, 9 reverse tax',
        examples: ['1'],
        default: '1',
      }),
    ),
    net_cost: Type.Optional(
      Type.Number({
        description: 'The cost of the line item net of inclusive taxes',
        examples: [10],
        readOnly: true,
      }),
    ),
    date: Type.Optional(
      Type.String({
        description: 'The date of the line item, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    task_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the task this line item was created from, an empty string when there is none',
        examples: ['Opnel5aKBz'],
      }),
    ),
    expense_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the expense this line item was created from, an empty string when there is none',
        examples: ['Opnel5aKBz'],
      }),
    ),
    unit_code: Type.Optional(
      Type.String({
        description: 'The UN/ECE Recommendation 20 unit code used in e-invoices',
        examples: ['C62'],
        default: 'C62',
      }),
    ),
    income_account_id: Type.Optional(
      Type.String({
        description:
          'The id of the income account this line item is booked to in a connected accounting system such as QuickBooks, an empty string when not set',
        examples: [''],
      }),
    ),
  },
  { ref: 'InvoiceItem' },
)

export type InvoiceItem = Static<typeof InvoiceItemSchema>

export const QuoteRequestSchema = Type.Object(
  {
    client_id: Type.String({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
    date: Type.Optional(
      Type.String({ format: 'date', description: 'Quote date', examples: ['2024-01-01'] }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Due date for the quote',
        examples: ['2024-01-31'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'Private notes for the quote',
        examples: ['Internal notes about this quote'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'Public notes for the quote',
        examples: ['Thank you for your business!'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'Custom field value 1', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'Custom field value 2', examples: ['Custom value 2'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'Custom field value 3', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'Custom field value 4', examples: ['Custom value 4'] }),
    ),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the quote',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'QuoteRequest' },
)

export type QuoteRequest = Static<typeof QuoteRequestSchema>

export const ErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Something terrible went wrong', examples: ['Unexpected error'] }),
    ),
    code: Type.Optional(
      Type.Integer({ description: 'The HTTP error code, ie 5xx 4xx', examples: [500] }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ClientGatewayTokenSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the client gateway token',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    token: Type.Optional(Type.String({ description: 'The payment token', examples: ['2'] })),
    company_gateway_id: Type.Optional(
      Type.String({ description: 'The hashed id of the company gateway', examples: ['2'] }),
    ),
    is_default: Type.Optional(
      Type.Boolean({
        description: 'Flag determining if the token is the default payment method',
        examples: [true],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the client gateway token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the client gateway token was created, as a Unix timestamp in seconds',
      }),
    ),
    gateway_customer_reference: Type.Optional(
      Type.String({
        description:
          'The id of the customer at the payment gateway, for example a Stripe customer id (cus_...)',
      }),
    ),
    gateway_type_id: Type.Optional(
      Type.String({ description: 'The gateway type id, for example 1 for credit card' }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the client gateway token has been deleted' }),
    ),
    meta: Type.Optional(
      Type.Any({
        description:
          'Details of the payment method, such as the card brand, last 4 digits and expiry',
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          'When the client gateway token was last changed, as a Unix timestamp in seconds',
      }),
    ),
  },
  { ref: 'ClientGatewayToken' },
)

export type ClientGatewayToken = Static<typeof ClientGatewayTokenSchema>

export const ClientGatewayTokenRequestSchema = Type.Intersect(
  [
    ClientGatewayTokenSchema,
    Type.Object({
      client_id: Type.Optional(
        Type.String({ description: 'The hashed_id of the client', examples: ['2'] }),
      ),
      routing_number: Type.Optional(
        Type.String({ description: 'THe bank account routing number', examples: ['2'] }),
      ),
    }),
  ],
  {
    ref: 'ClientGatewayTokenRequest',
    description:
      'The client gateway token fields a request can send: the ClientGatewayToken fields, plus inputs the API accepts but does not return',
  },
)

export type ClientGatewayTokenRequest = Static<typeof ClientGatewayTokenRequestSchema>

export const ExpenseCategorySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The expense hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The expense category name', examples: ['Accounting'] }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['XS987sD'] }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Flag determining whether the expense category has been deleted',
        examples: [true],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'The updated at timestamp', examples: [2] }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'The created at timestamp', examples: [2] }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    color: Type.Optional(Type.String({ description: 'The colour of the category as a hex code' })),
  },
  { ref: 'ExpenseCategory' },
)

export type ExpenseCategory = Static<typeof ExpenseCategorySchema>

export const ClientContactSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed if of the contact',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'The first name of the contact', examples: ['John'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'The last name of the contact', examples: ['Doe'] }),
    ),
    phone: Type.Optional(
      Type.String({ description: 'The phone number of the contact', examples: ['555-152-4524'] }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'A Custom field value', examples: [''] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A Custom field value', examples: [''] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A Custom field value', examples: [''] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A Custom field value', examples: [''] }),
    ),
    email: Type.Optional(Type.String({ description: 'The email of the contact', examples: [''] })),
    password: Type.Optional(
      Type.String({ description: 'The hashed password of the contact', examples: ['*****'] }),
    ),
    contact_key: Type.Optional(
      Type.String({
        description: 'A unique identifier for the contact',
        examples: ['JD0X52bkfZlJRiroCJ0tcSiAjsJTntZ5uqKdiZ0a'],
        readOnly: true,
      }),
    ),
    is_primary: Type.Optional(
      Type.Boolean({
        description: 'Defines is this contact is the primary contact for the client',
        examples: [true],
      }),
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description: 'Boolean value defines if the contact has been locked out.',
        examples: [true],
      }),
    ),
    send_email: Type.Optional(
      Type.Boolean({
        description: 'Boolean value determines is this contact should receive emails',
        examples: [true],
      }),
    ),
    cc_only: Type.Optional(
      Type.Boolean({
        description:
          'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
        examples: [false],
      }),
    ),
    can_sign: Type.Optional(
      Type.Boolean({
        description:
          'When true this contact is permitted to electronically sign invitations (invoices, quotes, credits, purchase orders, recurring invoices).',
        examples: [false],
      }),
    ),
    last_login: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    link: Type.Optional(
      Type.String({ description: 'The client portal login link of the contact' }),
    ),
  },
  { ref: 'ClientContact' },
)

export type ClientContact = Static<typeof ClientContactSchema>

export const ClientSettingsSchema = Type.Object(
  {
    currency_id: Type.String({ description: 'The default currency id', examples: ['1'] }),
    timezone_id: Type.Optional(Type.String({ description: 'The timezone id', examples: ['15'] })),
    date_format_id: Type.Optional(
      Type.String({ description: 'The date format id', examples: ['15'] }),
    ),
    military_time: Type.Optional(
      Type.Boolean({ description: 'Toggles 12/24 hour time', examples: [true] }),
    ),
    language_id: Type.Optional(Type.String({ description: 'The language id', examples: ['1'] })),
    show_currency_code: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the currency symbol or code is shown',
        examples: [true],
      }),
    ),
    payment_terms: Type.Optional(
      Type.Integer({
        description:
          '-1 sets no payment term, 0 sets payment due immediately, positive integers indicates payment terms in days',
        examples: [1],
      }),
    ),
    company_gateway_ids: Type.Optional(
      Type.String({
        description: 'A commad separate list of available gateways',
        examples: ['1,2,3,4'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'A Custom Label', examples: ['Custom Label'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A Custom Label', examples: ['Custom Label'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A Custom Label', examples: ['Custom Label'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A Custom Label', examples: ['Custom Label'] }),
    ),
    default_task_rate: Type.Optional(
      Type.Number({ description: 'The default task rate', examples: [10] }),
    ),
    send_reminders: Type.Optional(
      Type.Boolean({ description: 'Toggles whether reminders are sent', examples: [true] }),
    ),
    enable_client_portal_tasks: Type.Optional(
      Type.Boolean({
        description: 'Show/hide the tasks panel in the client portal',
        examples: [true],
      }),
    ),
    email_style: Type.Optional(
      Type.String({ description: 'options include plain,light,dark,custom', examples: ['light'] }),
    ),
    reply_to_email: Type.Optional(
      Type.String({ description: 'The reply to email address', examples: ['email@gmail.com'] }),
    ),
    bcc_email: Type.Optional(
      Type.String({
        description: 'A comma separate list of BCC emails',
        examples: ['email@gmail.com, contact@gmail.com'],
      }),
    ),
    pdf_email_attachment: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether to attach PDF as attachment',
        examples: [true],
      }),
    ),
    ubl_email_attachment: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether to attach UBL as attachment',
        examples: [true],
      }),
    ),
    email_style_custom: Type.Optional(
      Type.String({ description: 'The custom template', examples: ['<HTML></HTML>'] }),
    ),
    counter_number_applied: Type.Optional(
      Type.String({
        description:
          'enum when the invoice number counter is set, ie when_saved, when_sent, when_paid',
        examples: ['when_sent'],
      }),
    ),
    quote_number_applied: Type.Optional(
      Type.String({
        description: 'enum when the quote number counter is set, ie when_saved, when_sent',
        examples: ['when_sent'],
      }),
    ),
    custom_message_dashboard: Type.Optional(
      Type.String({
        description: 'A custom message which is displayed on the dashboard',
        examples: ['Please pay invoices immediately'],
      }),
    ),
    custom_message_unpaid_invoice: Type.Optional(
      Type.String({
        description:
          'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
        examples: ['Please pay invoices immediately'],
      }),
    ),
    custom_message_paid_invoice: Type.Optional(
      Type.String({
        description:
          'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
        examples: ['Thanks for paying this invoice!'],
      }),
    ),
    custom_message_unapproved_quote: Type.Optional(
      Type.String({
        description:
          'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
        examples: ['Please approve quote'],
      }),
    ),
    lock_invoices: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether invoices are locked once sent and cannot be modified further',
        examples: [true],
      }),
    ),
    auto_archive_invoice: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a invoice is archived immediately following payment',
        examples: [true],
      }),
    ),
    auto_archive_quote: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a quote is archived after being converted to a invoice',
        examples: [true],
      }),
    ),
    auto_convert_quote: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a quote is converted to a invoice when approved',
        examples: [true],
      }),
    ),
    inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining whether inclusive or exclusive taxes are used',
        examples: [true],
      }),
    ),
    task_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the task number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    task_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for tasks', examples: [1] }),
    ),
    reminder_send_time: Type.Optional(
      Type.Integer({
        description: 'Time from UTC +0 when the email will be sent to the client',
        examples: [32400],
      }),
    ),
    expense_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the expense number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    expense_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for expenses', examples: [1] }),
    ),
    vendor_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the vendor number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    vendor_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for vendors', examples: [1] }),
    ),
    ticket_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the ticket number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    ticket_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for tickets', examples: [1] }),
    ),
    payment_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the payment number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    payment_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for payments', examples: [1] }),
    ),
    invoice_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the invoice number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    invoice_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for invoices', examples: [1] }),
    ),
    quote_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the quote number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    quote_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for quotes', examples: [1] }),
    ),
    client_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the client number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    client_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for clients', examples: [1] }),
    ),
    credit_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the credit number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    credit_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for credits', examples: [1] }),
    ),
    reset_counter_frequency_id: Type.Optional(
      Type.Integer({
        description: 'CONSTANT which is used to apply the frequency which the counters are reset',
        examples: [1],
      }),
    ),
    reset_counter_date: Type.Optional(
      Type.String({
        description: 'The explicit date which is used to reset counters',
        examples: ['2019-01-01'],
      }),
    ),
    counter_padding: Type.Optional(
      Type.Integer({ description: 'Pads the counter with leading zeros', examples: [1] }),
    ),
    shared_invoice_quote_counter: Type.Optional(
      Type.Boolean({
        description: 'Flags whether to share the counter for invoices and quotes',
        examples: [true],
      }),
    ),
    invoice_terms: Type.Optional(
      Type.String({ description: 'The default invoice terms', examples: ['Invoice Terms are...'] }),
    ),
    quote_terms: Type.Optional(
      Type.String({ description: 'The default quote terms', examples: ['Quote Terms are...'] }),
    ),
    invoice_taxes: Type.Optional(
      Type.Number({ description: 'Taxes can be applied to the invoice', examples: [1] }),
    ),
    invoice_design_id: Type.Optional(
      Type.String({ description: 'The default design id (invoice, quote etc)', examples: ['1'] }),
    ),
    quote_design_id: Type.Optional(
      Type.String({ description: 'The default design id (invoice, quote etc)', examples: ['1'] }),
    ),
    invoice_footer: Type.Optional(
      Type.String({ description: 'The default invoice footer', examples: ['1'] }),
    ),
    invoice_labels: Type.Optional(
      Type.String({ description: 'JSON string of invoice labels', examples: ['1'] }),
    ),
    tax_rate1: Type.Optional(Type.Number({ description: 'The tax rate (float)', examples: [10] })),
    tax_name1: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    tax_rate2: Type.Optional(Type.Number({ description: 'The tax rate (float)', examples: [10] })),
    tax_name2: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    tax_rate3: Type.Optional(Type.Number({ description: 'The tax rate (float)', examples: [10] })),
    tax_name3: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    payment_type_id: Type.Optional(
      Type.String({ description: 'The default payment type id', examples: ['1'] }),
    ),
    email_sending_method: Type.Optional(
      Type.String({
        description: 'The email driver to use to send email, options include default, gmail',
        examples: ['default'],
      }),
    ),
    gmail_sending_user_id: Type.Optional(
      Type.String({
        description: 'The hashed_id of the user account to send email from',
        examples: ['F76sd34D'],
      }),
    ),
    email_subject_invoice: Type.Optional(
      Type.String({ description: '', examples: ['Your Invoice Subject'] }),
    ),
    email_subject_quote: Type.Optional(
      Type.String({ description: '', examples: ['Your Quote Subject'] }),
    ),
    email_subject_payment: Type.Optional(
      Type.String({ description: '', examples: ['Your Payment Subject'] }),
    ),
    email_template_invoice: Type.Optional(
      Type.String({
        description: 'The full template for invoice emails',
        examples: ['<HTML></HTML>'],
      }),
    ),
    email_template_quote: Type.Optional(
      Type.String({
        description: 'The full template for quote emails',
        examples: ['<HTML></HTML>'],
      }),
    ),
    email_template_payment: Type.Optional(
      Type.String({
        description: 'The full template for payment emails',
        examples: ['<HTML></HTML>'],
      }),
    ),
    email_subject_reminder1: Type.Optional(
      Type.String({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] }),
    ),
    email_subject_reminder2: Type.Optional(
      Type.String({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] }),
    ),
    email_subject_reminder3: Type.Optional(
      Type.String({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] }),
    ),
    email_subject_reminder_endless: Type.Optional(
      Type.String({
        description: 'Email subject for endless reminders',
        examples: ['<HTML></HTML>'],
      }),
    ),
    email_template_reminder1: Type.Optional(
      Type.String({ description: 'The full template for Reminder 1', examples: ['<HTML></HTML>'] }),
    ),
    email_template_reminder2: Type.Optional(
      Type.String({ description: 'The full template for Reminder 2', examples: ['<HTML></HTML>'] }),
    ),
    email_template_reminder3: Type.Optional(
      Type.String({ description: 'The full template for Reminder 3', examples: ['<HTML></HTML>'] }),
    ),
    email_template_reminder_endless: Type.Optional(
      Type.String({
        description: 'The full template for enless reminders',
        examples: ['<HTML></HTML>'],
      }),
    ),
    show_accept_invoice_terms: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the terms dialogue is shown to the client',
        examples: [true],
      }),
    ),
    show_accept_quote_terms: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the terms dialogue is shown to the client',
        examples: [true],
      }),
    ),
    require_invoice_signature: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a invoice signature is required',
        examples: [true],
      }),
    ),
    require_quote_signature: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a quote signature is required',
        examples: [true],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The company name', examples: ['Acme Co'] })),
    company_logo: Type.Optional(
      Type.Object({}, { description: 'The company logo file', examples: [{}] }),
    ),
    website: Type.Optional(
      Type.String({ description: 'The company website URL', examples: ['https://www.acme.com'] }),
    ),
    address1: Type.Optional(
      Type.String({ description: 'The company address line 1', examples: ['Suite 888'] }),
    ),
    address2: Type.Optional(
      Type.String({ description: 'The company address line 2', examples: ['5 Jimbo Way'] }),
    ),
    city: Type.Optional(Type.String({ description: 'The company city', examples: ['Sydney'] })),
    state: Type.Optional(Type.String({ description: 'The company state', examples: ['Florisa'] })),
    postal_code: Type.Optional(
      Type.String({ description: 'The company zip/postal code', examples: ['90210'] }),
    ),
    phone: Type.Optional(
      Type.String({ description: 'The company phone', examples: ['555-213-3948'] }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The company email', examples: ['joe@acme.co'] }),
    ),
    country_id: Type.Optional(Type.String({ description: 'The country ID', examples: ['1'] })),
    vat_number: Type.Optional(
      Type.String({ description: 'The company VAT/TAX ID number', examples: ['32 120 377 720'] }),
    ),
    page_size: Type.Optional(
      Type.String({ description: 'The default page size', examples: ['A4'] }),
    ),
    font_size: Type.Optional(Type.Number({ description: 'The font size', examples: [9] })),
    primary_font: Type.Optional(
      Type.String({ description: 'The primary font', examples: ['roboto'] }),
    ),
    secondary_font: Type.Optional(
      Type.String({ description: 'The secondary font', examples: ['roboto'] }),
    ),
    hide_paid_to_date: Type.Optional(
      Type.Boolean({
        description: 'Flags whether to hide the paid to date field',
        examples: [false],
      }),
    ),
    embed_documents: Type.Optional(
      Type.Boolean({
        description: 'Toggled whether to embed documents in the PDF',
        examples: [false],
      }),
    ),
    all_pages_header: Type.Optional(
      Type.Boolean({ description: 'The header for the PDF', examples: [false] }),
    ),
    all_pages_footer: Type.Optional(
      Type.Boolean({ description: 'The footer for the PDF', examples: [false] }),
    ),
    document_email_attachment: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether to attach documents in the email',
        examples: [false],
      }),
    ),
    enable_client_portal_password: Type.Optional(
      Type.Boolean({
        description: 'Toggles password protection of the client portal',
        examples: [false],
      }),
    ),
    enable_email_markup: Type.Optional(
      Type.Boolean({ description: 'Toggles the use of markdown in emails', examples: [false] }),
    ),
    enable_client_portal_dashboard: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the client dashboard is shown in the client portal',
        examples: [false],
      }),
    ),
    enable_client_portal: Type.Optional(
      Type.Boolean({
        description:
          'Toggles whether the entire client portal is displayed to the client, or only the context',
        examples: [false],
      }),
    ),
    email_template_statement: Type.Optional(
      Type.String({
        description: 'The body of the email for statements',
        examples: ['template matter'],
      }),
    ),
    email_subject_statement: Type.Optional(
      Type.String({
        description: 'The subject of the email for statements',
        examples: ['subject matter'],
      }),
    ),
    signature_on_pdf: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the signature (if available) is displayed on the PDF',
        examples: [false],
      }),
    ),
    quote_footer: Type.Optional(
      Type.String({ description: 'The default quote footer', examples: ['the quote footer'] }),
    ),
    email_subject_custom1: Type.Optional(
      Type.String({
        description: 'Custom reminder template subject',
        examples: ['Custom Subject 1'],
      }),
    ),
    email_subject_custom2: Type.Optional(
      Type.String({
        description: 'Custom reminder template subject',
        examples: ['Custom Subject 2'],
      }),
    ),
    email_subject_custom3: Type.Optional(
      Type.String({
        description: 'Custom reminder template subject',
        examples: ['Custom Subject 3'],
      }),
    ),
    email_template_custom1: Type.Optional(
      Type.String({ description: 'Custom reminder template body', examples: ['<HTML>'] }),
    ),
    email_template_custom2: Type.Optional(
      Type.String({ description: 'Custom reminder template body', examples: ['<HTML>'] }),
    ),
    email_template_custom3: Type.Optional(
      Type.String({ description: 'Custom reminder template body', examples: ['<HTML>'] }),
    ),
    enable_reminder1: Type.Optional(
      Type.Boolean({ description: 'Toggles whether this reminder is enabled', examples: [false] }),
    ),
    enable_reminder2: Type.Optional(
      Type.Boolean({ description: 'Toggles whether this reminder is enabled', examples: [false] }),
    ),
    enable_reminder3: Type.Optional(
      Type.Boolean({ description: 'Toggles whether this reminder is enabled', examples: [false] }),
    ),
    num_days_reminder1: Type.Optional(
      Type.Number({ description: 'The Reminder interval', examples: [9] }),
    ),
    num_days_reminder2: Type.Optional(
      Type.Number({ description: 'The Reminder interval', examples: [9] }),
    ),
    num_days_reminder3: Type.Optional(
      Type.Number({ description: 'The Reminder interval', examples: [9] }),
    ),
    schedule_reminder1: Type.Optional(
      Type.String({
        description: '(enum: after_invoice_date, before_due_date, after_due_date)',
        examples: ['after_invoice_date'],
      }),
    ),
    schedule_reminder2: Type.Optional(
      Type.String({
        description: '(enum: after_invoice_date, before_due_date, after_due_date)',
        examples: ['after_invoice_date'],
      }),
    ),
    schedule_reminder3: Type.Optional(
      Type.String({
        description: '(enum: after_invoice_date, before_due_date, after_due_date)',
        examples: ['after_invoice_date'],
      }),
    ),
    late_fee_amount1: Type.Optional(
      Type.Number({ description: 'The late fee amount for reminder 1', examples: [10] }),
    ),
    late_fee_amount2: Type.Optional(
      Type.Number({ description: 'The late fee amount for reminder 2', examples: [20] }),
    ),
    late_fee_amount3: Type.Optional(
      Type.Number({ description: 'The late fee amount for reminder 2', examples: [100] }),
    ),
    endless_reminder_frequency_id: Type.Optional(
      Type.String({ description: 'The frequency id of the endless reminder', examples: ['1'] }),
    ),
    client_online_payment_notification: Type.Optional(
      Type.Boolean({
        description: 'Determines if a client should receive the notification for a online payment',
        examples: [false],
      }),
    ),
    client_manual_payment_notification: Type.Optional(
      Type.Boolean({
        description:
          'Determines if a client should receive the notification for a manually entered payment',
        examples: [false],
      }),
    ),
    enable_e_invoice: Type.Optional(
      Type.Boolean({ description: 'Determines if e-invoicing is enabled', examples: [false] }),
    ),
    default_expense_payment_type_id: Type.Optional(
      Type.String({ description: 'The default payment type for expenses', examples: ['0'] }),
    ),
    e_invoice_type: Type.Optional(
      Type.String({ description: 'The e-invoice type', examples: ['EN16931'] }),
    ),
    mailgun_endpoint: Type.Optional(
      Type.String({
        description: 'The mailgun endpoint - used to determine whether US or EU endpoints are used',
        examples: ['api.mailgun.net or api.eu.mailgun.net'],
      }),
    ),
    client_initiated_payments: Type.Optional(
      Type.Boolean({
        description: 'Determines if clients can initiate payments directly from the client portal',
        examples: [false],
      }),
    ),
    client_initiated_payments_minimum: Type.Optional(
      Type.Number({ description: 'The minimum amount a client can pay', examples: [10] }),
    ),
    sync_invoice_quote_columns: Type.Optional(
      Type.Boolean({
        description:
          'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
        examples: [false],
      }),
    ),
    show_task_item_description: Type.Optional(
      Type.Boolean({
        description: 'Determines if the task item description is shown on the invoice',
        examples: [false],
      }),
    ),
    allow_billable_task_items: Type.Optional(
      Type.Boolean({
        description: 'Determines if task items can be marked as billable',
        examples: [false],
      }),
    ),
    accept_client_input_quote_approval: Type.Optional(
      Type.Boolean({
        description:
          'Determines if clients can approve quotes and also pass through a PO Number reference',
        examples: [false],
      }),
    ),
    custom_sending_email: Type.Optional(
      Type.String({
        description:
          'When using Mailgun or Postmark, the FROM email address can be customized using this setting.',
        examples: ['bob@gmail.com'],
      }),
    ),
    show_paid_stamp: Type.Optional(
      Type.Boolean({
        description: 'Determines if the PAID stamp is shown on the invoice',
        examples: [false],
      }),
    ),
    show_shipping_address: Type.Optional(
      Type.Boolean({
        description: 'Determines if the shipping address is shown on the invoice',
        examples: [false],
      }),
    ),
    company_logo_size: Type.Optional(
      Type.Number({
        description: 'The size of the company logo on the PDF - percentage value between 0 and 100',
        examples: [100],
      }),
    ),
    show_email_footer: Type.Optional(
      Type.Boolean({
        description: 'Determines if the email footer is shown on emails',
        examples: [false],
      }),
    ),
    email_alignment: Type.Optional(
      Type.String({
        description: 'The alignment of the email body text, options include left / center / right',
        examples: ['left'],
      }),
    ),
    auto_bill_standard_invoices: Type.Optional(
      Type.Boolean({
        description:
          'Determines if standard invoices are automatically billed when they are created or due',
        examples: [false],
      }),
    ),
    postmark_secret: Type.Optional(
      Type.String({ description: 'The Postmark secret API key', examples: ['123456'] }),
    ),
    mailgun_secret: Type.Optional(
      Type.String({ description: 'The Mailgun secret API key', examples: ['123456'] }),
    ),
    mailgun_domain: Type.Optional(
      Type.String({ description: 'The Mailgun domain', examples: ['sandbox123456.mailgun.org'] }),
    ),
    send_email_on_mark_paid: Type.Optional(
      Type.Boolean({
        description: 'Determines if an email is sent when an invoice is marked as paid',
        examples: [false],
      }),
    ),
    vendor_portal_enable_uploads: Type.Optional(
      Type.Boolean({
        description: 'Determines if vendors can upload files to the portal',
        examples: [false],
      }),
    ),
    besr_id: Type.Optional(Type.String({ description: 'The BESR ID', examples: ['123456'] })),
    qr_iban: Type.Optional(
      Type.String({ description: 'The IBAN for the QR code', examples: ['CH123456'] }),
    ),
    email_subject_purchase_order: Type.Optional(
      Type.String({
        description: 'The email subject for purchase orders',
        examples: ['Purchase Order'],
      }),
    ),
    email_template_purchase_order: Type.Optional(
      Type.String({
        description: 'The email template for purchase orders',
        examples: ['Please see attached your purchase order.'],
      }),
    ),
    require_purchase_order_signature: Type.Optional(
      Type.Boolean({
        description: 'Determines if a signature is required on purchase orders',
        examples: [false],
      }),
    ),
    purchase_order_public_notes: Type.Optional(
      Type.String({
        description: 'The public notes for purchase orders',
        examples: ['Please see attached your purchase order.'],
      }),
    ),
    purchase_order_terms: Type.Optional(
      Type.String({
        description: 'The terms for purchase orders',
        examples: ['Please see attached your purchase order.'],
      }),
    ),
    purchase_order_footer: Type.Optional(
      Type.String({
        description: 'The footer for purchase orders',
        examples: ['Please see attached your purchase order.'],
      }),
    ),
    purchase_order_design_id: Type.Optional(
      Type.String({ description: 'The design id for purchase orders', examples: ['hd677df'] }),
    ),
    purchase_order_number_pattern: Type.Optional(
      Type.String({
        description: 'The pattern for purchase order numbers',
        examples: ['PO-000000'],
      }),
    ),
    purchase_order_number_counter: Type.Optional(
      Type.Number({ description: 'The counter for purchase order numbers', examples: [1] }),
    ),
    page_numbering_alignment: Type.Optional(
      Type.String({
        description: 'The alignment for page numbering: options include left / center / right',
        examples: ['left'],
      }),
    ),
    page_numbering: Type.Optional(
      Type.Boolean({
        description: 'Determines if page numbering is enabled on Document PDFs',
        examples: [false],
      }),
    ),
    auto_archive_invoice_cancelled: Type.Optional(
      Type.Boolean({
        description: 'Determines if invoices are automatically archived when they are cancelled',
        examples: [false],
      }),
    ),
    email_from_name: Type.Optional(
      Type.String({
        description: 'The FROM name for emails when using Custom emailers',
        examples: ['Bob Smith'],
      }),
    ),
    show_all_tasks_client_portal: Type.Optional(
      Type.Boolean({
        description: 'Determines if all tasks are shown on the client portal',
        examples: [false],
      }),
    ),
    entity_send_time: Type.Optional(
      Type.Integer({
        description:
          'The time that emails are sent. The time is localized to the clients locale, integer values from 1 - 24',
        examples: [9],
      }),
    ),
    shared_invoice_credit_counter: Type.Optional(
      Type.Boolean({
        description: 'Determines if the invoice and credit counter are shared',
        examples: [false],
      }),
    ),
    reply_to_name: Type.Optional(
      Type.String({ description: 'The reply to name for emails', examples: ['Bob Smith'] }),
    ),
    hide_empty_columns_on_pdf: Type.Optional(
      Type.Boolean({
        description: 'Determines if empty columns are hidden on PDFs',
        examples: [false],
      }),
    ),
    enable_reminder_endless: Type.Optional(
      Type.Boolean({
        description: 'Determines if endless reminders are enabled',
        examples: [false],
      }),
    ),
    use_credits_payment: Type.Optional(
      Type.Boolean({
        description: 'Determines if credits can be used as a payment method',
        examples: [false],
      }),
    ),
    recurring_invoice_number_pattern: Type.Optional(
      Type.String({
        description: 'The pattern for recurring invoice numbers',
        examples: ['R-000000'],
      }),
    ),
    recurring_invoice_number_counter: Type.Optional(
      Type.Number({ description: 'The counter for recurring invoice numbers', examples: [1] }),
    ),
    client_portal_under_payment_minimum: Type.Optional(
      Type.Number({ description: 'The minimum payment payment', examples: [10] }),
    ),
    auto_bill_date: Type.Optional(
      Type.String({
        description:
          'Determines when the invoices are auto billed, options are on_send_date (when the invoice is sent) or on_due_date (when the invoice is due))',
        examples: ['on_send_date'],
      }),
    ),
    primary_color: Type.Optional(
      Type.String({
        description: 'The primary color for the client portal / document highlights',
        examples: ['#ffffff'],
      }),
    ),
    secondary_color: Type.Optional(
      Type.String({
        description: 'The secondary color for the client portal / document highlights',
        examples: ['#ffffff'],
      }),
    ),
    client_portal_allow_under_payment: Type.Optional(
      Type.Boolean({
        description: 'Determines if clients can pay invoices under the invoice amount due',
        examples: [false],
      }),
    ),
    client_portal_allow_over_payment: Type.Optional(
      Type.Boolean({
        description: 'Determines if clients can pay invoices over the invoice amount',
        examples: [false],
      }),
    ),
    auto_bill: Type.Optional(
      Type.String({
        description:
          'Determines how autobilling is applied for recurring invoices. off (no auto billed), always (always auto bill), optin (The user must opt in to auto billing), optout (The user must opt out of auto billing',
        examples: ['off'],
      }),
    ),
    client_portal_terms: Type.Optional(
      Type.String({
        description: 'The terms which are displayed on the client portal',
        examples: ['Please see attached your invoice.'],
      }),
    ),
    client_portal_privacy_policy: Type.Optional(
      Type.String({
        description: 'The privacy policy which is displayed on the client portal',
        examples: ['These are the terms of use for using the client portal.'],
      }),
    ),
    client_can_register: Type.Optional(
      Type.Boolean({
        description: 'Determines if clients can register on the client portal',
        examples: [false],
      }),
    ),
    portal_design_id: Type.Optional(
      Type.String({ description: 'The design id for the client portal', examples: ['hd677df'] }),
    ),
    late_fee_endless_percent: Type.Optional(
      Type.Number({ description: 'The late fee percentage for endless late fees', examples: [10] }),
    ),
    late_fee_endless_amount: Type.Optional(
      Type.Number({ description: 'The late fee amount for endless late fees', examples: [10] }),
    ),
    auto_email_invoice: Type.Optional(
      Type.Boolean({
        description: 'Determines if invoices are automatically emailed when they are created',
        examples: [false],
      }),
    ),
    email_signature: Type.Optional(
      Type.String({ description: 'The email signature for emails', examples: ['Bob Smith'] }),
    ),
    global_tag_inheritance: Type.Optional(
      Type.Boolean({
        description:
          'When true, newly created records inherit matching global tags from related records',
        examples: [false],
      }),
    ),
    documents_public_by_default: Type.Optional(
      Type.Boolean({
        description: 'When true, newly uploaded documents are public by default',
        examples: [true],
      }),
    ),
    hidden_payment_types: Type.Optional(
      Type.String({
        description: 'Comma separated payment type ids hidden from the manual payment type pickers',
        examples: ['3,25'],
      }),
    ),
    france_reporting_enabled: Type.Optional(
      Type.Boolean({
        description: 'When true, French tax reporting extras are enabled',
        examples: [false],
      }),
    ),
    france_reporting_schedule: Type.Optional(
      Type.String({
        description: 'The French reporting schedule. ten_day or monthly',
        examples: ['ten_day'],
      }),
    ),
    entity: Type.Optional(
      Type.String({
        description: 'The class of the entity the settings belong to, App\\Models\\Client',
      }),
    ),
    industry_id: Type.Optional(
      Type.String({
        description:
          "Not used: a client's industry is stored in the client's own industry_id field. Kept in the settings for compatibility and usually empty",
      }),
    ),
    size_id: Type.Optional(
      Type.String({
        description:
          "Not used: a client's size is stored in the client's own size_id field. Kept in the settings for compatibility and usually empty",
      }),
    ),
  },
  { ref: 'ClientSettings' },
)

export type ClientSettings = Static<typeof ClientSettingsSchema>

export const TagAssignmentSchema = Type.Object(
  {
    id: Type.String({ description: 'The hashed tag id', examples: ['Opnel5aKBz'] }),
    name: Type.String({ description: 'The tag name', examples: ['Urgent'] }),
    color: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The tag color as a hex value, or null when unset',
          examples: ['#FF0000'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TagAssignment', description: 'A tag assigned to an entity.' },
)

export type TagAssignment = Static<typeof TagAssignmentSchema>

export const ClientSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the client',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    contacts: Type.Optional(Type.Array(ClientContactSchema)),
    user_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the user who created the client',
        examples: ['Ua6Rw4pVbS'],
        readOnly: true,
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the user who has been assigned the client',
        examples: ['Ua6Rw4pVbS'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the client company or organization',
        examples: ["Jim's Housekeeping"],
      }),
    ),
    website: Type.Optional(
      Type.String({
        description: 'The website URL of the client company or organization',
        examples: ['https://www.jims-housekeeping.com'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'Notes that are only visible to the user who created the client',
        examples: ['Client prefers email communication over phone calls'],
      }),
    ),
    client_hash: Type.Optional(
      Type.String({
        description: 'A unique hash value for the client',
        examples: ['asdfkjhk342hjhbfdvmnfb1'],
        readOnly: true,
      }),
    ),
    industry_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the industry the client operates in',
        examples: ['5'],
      }),
    ),
    size_id: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the size category of the client company or organization',
        examples: ['2'],
      }),
    ),
    address1: Type.Optional(
      Type.String({ description: "First line of the client's address", examples: ['123 Main St'] }),
    ),
    address2: Type.Optional(
      Type.String({
        description: "Second line of the client's address, if needed",
        examples: ['Apt 4B'],
      }),
    ),
    city: Type.Optional(
      Type.String({
        description: 'The city the client is located in',
        examples: ['Beverly Hills'],
      }),
    ),
    state: Type.Optional(
      Type.String({
        description: 'The state, province, or locality the client is located in',
        examples: ['California'],
      }),
    ),
    postal_code: Type.Optional(
      Type.String({
        description: 'The postal code or ZIP code of the client',
        examples: ['90210'],
      }),
    ),
    phone: Type.Optional(
      Type.String({ description: "The client's phone number", examples: ['555-3434-3434'] }),
    ),
    country_id: Type.Optional(
      Type.String({
        description:
          "The unique identifier of the client's country, as a string (see CountryType for the values)",
        examples: ['1'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({
        description: 'A custom field for storing additional information',
        examples: ['Preferred contact: Email'],
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description: 'A custom field for storing additional information',
        examples: ['Account manager: John Doe'],
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description: 'A custom field for storing additional information',
        examples: ['VIP client: Yes'],
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description: 'A custom field for storing additional information',
        examples: ['Annual contract value: $50,000'],
      }),
    ),
    vat_number: Type.Optional(
      Type.String({
        description: "The client's VAT (Value Added Tax) number, if applicable",
        examples: ['VAT123456'],
      }),
    ),
    id_number: Type.Optional(
      Type.String({
        description:
          'A unique identification number for the client, such as a tax ID or business registration number',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'A system-assigned unique number for the client, typically used for invoicing purposes',
        examples: ['CL-0001'],
      }),
    ),
    shipping_address1: Type.Optional(
      Type.String({
        description: "First line of the client's shipping address",
        examples: ['5 Wallaby Way'],
      }),
    ),
    shipping_address2: Type.Optional(
      Type.String({
        description: "Second line of the client's shipping address, if needed",
        examples: ['Suite 5'],
      }),
    ),
    shipping_city: Type.Optional(
      Type.String({
        description: "The city of the client's shipping address",
        examples: ['Perth'],
      }),
    ),
    shipping_state: Type.Optional(
      Type.String({
        description: "The state, province, or locality of the client's shipping address",
        examples: ['Western Australia'],
      }),
    ),
    shipping_postal_code: Type.Optional(
      Type.String({
        description: "The postal code or ZIP code of the client's shipping address",
        examples: ['6110'],
      }),
    ),
    shipping_country_id: Type.Optional(
      Type.String({
        description: "The unique identifier of the country for the client's shipping address",
        examples: ['4'],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'A boolean value indicating whether the client has been deleted or not',
        examples: [false],
        readOnly: true,
      }),
    ),
    balance: Type.Optional(
      Type.Number({
        description: 'The outstanding balance the client owes',
        examples: [500],
        readOnly: true,
      }),
    ),
    paid_to_date: Type.Optional(
      Type.Number({
        description: 'The total amount the client has paid to date',
        examples: [2000],
        readOnly: true,
      }),
    ),
    credit_balance: Type.Optional(
      Type.Number({
        description: 'The available credit balance for the client to use on future purchases',
        examples: [100],
        readOnly: true,
      }),
    ),
    last_login: Type.Optional(
      Type.Integer({
        description: "The timestamp of the client's last login",
        examples: [1628686031],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp when the client was created',
        examples: [1617629031],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp when the client was last updated',
        examples: [1628445631],
        readOnly: true,
      }),
    ),
    group_settings_id: Type.Optional(
      Type.String({
        description: 'The group settings assigned to the client',
        examples: ['Opnel5aKBz'],
      }),
    ),
    routing_id: Type.Optional(
      Type.String({
        description: 'The routing address id for e-invoicing for this client',
        examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
      }),
    ),
    is_tax_exempt: Type.Optional(
      Type.Boolean({
        description: 'Flag which defines if the client is exempt from taxes',
        examples: [false],
      }),
    ),
    has_valid_vat_number: Type.Optional(
      Type.Boolean({
        description: 'Flag which defines if the client has a valid VAT number',
        examples: [false],
        readOnly: true,
      }),
    ),
    payment_balance: Type.Optional(
      Type.Number({
        description:
          'Defines the payment balance the client has on file (pre payments / over payments / unapplied amounts)',
        examples: [100],
        readOnly: true,
      }),
    ),
    settings: Type.Optional(ClientSettingsSchema),
    classification: Type.Optional(
      Type.String({
        description: 'Classification or category label for organizational purposes',
        examples: ['VIP'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'Notes that are visible to the client',
        examples: ['These are public notes visible to clients'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the client was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The calculated display name of the client',
        examples: ['Acme Inc'],
        readOnly: true,
      }),
    ),
    tax_info: Type.Optional(Type.Any({ description: 'Calculated tax data for this entity' })),
    e_invoice: Type.Optional(Type.Any({ description: 'E-invoice configuration and data' })),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the client' }),
    ),
    gateway_tokens: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The saved payment methods of the client' }),
    ),
    locations: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The additional addresses of the client' }),
    ),
  },
  { ref: 'Client' },
)

export type Client = Static<typeof ClientSchema>

export const QuoteSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique hashed identifier for the quote',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The unique hashed identifier for the user who created the quote',
        examples: [''],
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({
        description: 'The unique hashed identifier for the user assigned to the quote',
        examples: [''],
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description: 'The unique hashed identifier for the client associated with the quote',
        examples: [''],
      }),
    ),
    status_id: Type.Optional(
      Type.String({
        description: 'The status of the quote represented by a unique identifier',
        examples: [''],
      }),
    ),
    number: Type.Optional(
      Type.String({
        description: 'The unique alpha-numeric quote number for the quote per company',
        examples: ['QUOTE_101'],
      }),
    ),
    po_number: Type.Optional(
      Type.String({
        description: 'The purchase order number associated with the quote',
        examples: ['PO-1234'],
      }),
    ),
    terms: Type.Optional(
      Type.String({
        description: 'The terms and conditions for the quote',
        examples: ['These are some quote terms. Valid for 14 days.'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'Publicly visible notes associated with the quote',
        examples: ['These are public notes which the client may see'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description:
          'Privately visible notes associated with the quote, not disclosed to the client',
        examples: ['These are private notes, not to be disclosed to the client'],
      }),
    ),
    footer: Type.Optional(
      Type.String({
        description: 'The footer text of the quote',
        examples: ['The text goes in the footer of the quote'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({
        description: 'First custom value field for additional information',
        examples: ['A custom value'],
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description: 'Second custom value field for additional information',
        examples: ['A custom value'],
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description: 'Third custom value field for additional information',
        examples: ['A custom value'],
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description: 'Fourth custom value field for additional information',
        examples: ['A custom value'],
      }),
    ),
    tax_name1: Type.Optional(
      Type.String({
        description: 'The name of the first tax applied to the quote',
        examples: ['GST'],
      }),
    ),
    tax_name2: Type.Optional(
      Type.String({
        description: 'The name of the second tax applied to the quote',
        examples: ['VAT'],
      }),
    ),
    tax_rate1: Type.Optional(
      Type.Number({
        description: 'The rate of the first tax applied to the quote',
        examples: [10],
      }),
    ),
    tax_rate2: Type.Optional(
      Type.Number({
        description: 'The rate of the second tax applied to the quote',
        examples: [10],
      }),
    ),
    tax_name3: Type.Optional(
      Type.String({
        description: 'The name of the third tax applied to the quote',
        examples: [''],
      }),
    ),
    tax_rate3: Type.Optional(
      Type.Number({
        description: 'The rate of the third tax applied to the quote',
        examples: [10],
      }),
    ),
    total_taxes: Type.Optional(
      Type.Number({ description: 'The total amount of taxes for the quote', examples: [10] }),
    ),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the quote',
      }),
    ),
    amount: Type.Optional(
      Type.Number({
        description: 'The total amount of the quote before taxes and discounts',
        examples: [10],
      }),
    ),
    balance: Type.Optional(
      Type.Number({
        description: 'The balance due for the quote after accounting for payments',
        examples: [10],
      }),
    ),
    paid_to_date: Type.Optional(
      Type.Number({ description: 'The total amount paid on the quote so far', examples: [10] }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'The discount amount or percentage applied to the quote',
        examples: [10],
      }),
    ),
    partial: Type.Optional(
      Type.Number({ description: 'The partial or deposit amount for the quote', examples: [10] }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag indicating if the discount is a fixed amount or a percentage',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag indicating if the quote has been deleted',
        examples: [false],
      }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag indicating if the taxes used are inclusive or exclusive',
        examples: [true],
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date the quote was created',
        examples: ['1994-07-30'],
      }),
    ),
    last_sent_date: Type.Optional(
      Type.String({
        description: 'The last date the quote was sent to the client, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    next_send_date: Type.Optional(
      Type.String({
        description:
          'The next scheduled date for sending a reminder for the quote, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    partial_due_date: Type.Optional(
      Type.String({
        description: 'The due date for the partial or deposit amount, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        description: 'The due date for the total amount of the quote, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp of the last update to the quote',
        examples: [1434342123],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp of when the quote was archived',
        examples: [1434342123],
      }),
    ),
    custom_surcharge1: Type.Optional(
      Type.Number({ description: 'First custom surcharge amount for the quote', examples: [10] }),
    ),
    custom_surcharge2: Type.Optional(
      Type.Number({ description: 'Second custom surcharge amount for the quote', examples: [10] }),
    ),
    custom_surcharge3: Type.Optional(
      Type.Number({ description: 'Third custom surcharge amount for the quote', examples: [10] }),
    ),
    custom_surcharge4: Type.Optional(
      Type.Number({ description: 'Fourth custom surcharge amount for the quote', examples: [10] }),
    ),
    custom_surcharge_tax1: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
        examples: [true],
      }),
    ),
    custom_surcharge_tax2: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
        examples: [true],
      }),
    ),
    custom_surcharge_tax3: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
        examples: [true],
      }),
    ),
    custom_surcharge_tax4: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
        examples: [true],
      }),
    ),
    location_id: Type.Optional(
      Type.String({
        description: 'The client location id that this invoice relates to',
        examples: ['Opnel5aKBz'],
      }),
    ),
    design_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the design template used for this quote',
        examples: ['Opnel5aKBz'],
      }),
    ),
    exchange_rate: Type.Optional(
      Type.Number({ description: 'The exchange rate used for currency conversion', examples: [1] }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the project associated with this quote',
        examples: ['Opnel5aKBz'],
      }),
    ),
    subscription_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the subscription associated with this quote',
        examples: ['Opnel5aKBz'],
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the vendor associated with this quote',
        examples: ['Opnel5aKBz'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    tax_info: Type.Optional(Type.Any({ description: 'Calculated tax data for this entity' })),
    sync: Type.Optional(
      Type.Union([
        Type.Any({ description: 'External accounting sync metadata for this entity' }),
        Type.Null(),
      ]),
    ),
    entity_type: Type.Optional(
      Type.String({ description: 'The entity type identifier returned by the API' }),
    ),
    has_tasks: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    has_expenses: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    e_invoice: Type.Optional(Type.Any({ description: 'E-invoice configuration and data' })),
    invoice_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the invoice created from this quote',
        examples: ['Opnel5aKBz'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the quote was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    reminder1_sent: Type.Optional(
      Type.String({ description: 'Date the first reminder was sent', examples: ['2024-01-15'] }),
    ),
    reminder2_sent: Type.Optional(
      Type.String({ description: 'Date the second reminder was sent', examples: ['2024-01-22'] }),
    ),
    reminder3_sent: Type.Optional(
      Type.String({ description: 'Date the third reminder was sent', examples: ['2024-01-29'] }),
    ),
    reminder_last_sent: Type.Optional(
      Type.String({ description: 'Date the last reminder was sent', examples: ['2024-01-29'] }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the quote' }),
    ),
    invitations: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The invitations of the quote' }),
    ),
  },
  { ref: 'Quote' },
)

export type Quote = Static<typeof QuoteSchema>

export const ChartForecastRequestSchema = Type.Object(
  {
    date_range: Type.Optional(Type.Unknown()),
    start_date: Type.Optional(Type.String({ format: 'date' })),
    end_date: Type.Optional(Type.String({ format: 'date' })),
    include_drafts: Type.Optional(Type.Boolean()),
    bucket_type: Type.Optional(
      Type.Union([Type.Literal('daily'), Type.Literal('weekly'), Type.Literal('monthly')], {
        default: 'monthly',
      }),
    ),
  },
  { ref: 'ChartForecastRequest' },
)

export type ChartForecastRequest = Static<typeof ChartForecastRequestSchema>

export const DesignDefaultRequestSchema = Type.Object(
  {
    entity: Type.Union([
      Type.Literal('invoice'),
      Type.Literal('quote'),
      Type.Literal('credit'),
      Type.Literal('purchase_order'),
      Type.Literal('recurring_invoice'),
    ]),
    design_id: Type.String({ description: 'Design hashed ID.' }),
    settings_level: Type.Optional(
      Type.Union(
        [Type.Literal('company'), Type.Literal('client'), Type.Literal('group_settings')],
        { default: 'company' },
      ),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'Client hashed ID. Required when settings_level is client.' }),
    ),
    group_settings_id: Type.Optional(
      Type.String({
        description: 'Group settings hashed ID. Required when settings_level is group_settings.',
      }),
    ),
  },
  { ref: 'DesignDefaultRequest' },
)

export type DesignDefaultRequest = Static<typeof DesignDefaultRequestSchema>

export const InvoiceInvitationRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The entity invitation hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    client_contact_id: Type.String({
      description: 'The client contact hashed id',
      examples: ['Opnel5aKBz'],
    }),
    key: Type.Optional(
      Type.String({
        description: 'The invitation key',
        examples: ['Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    link: Type.Optional(
      Type.String({
        description: 'The invitation link',
        examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    sent_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'The invitation sent date', readOnly: true }),
    ),
    viewed_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The invitation viewed date',
        readOnly: true,
      }),
    ),
    opened_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The invitation opened date',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    email_error: Type.Optional(
      Type.String({
        description: 'The email error',
        examples: ['The email error'],
        readOnly: true,
      }),
    ),
    email_status: Type.Optional(Type.String({ description: 'The email status', readOnly: true })),
  },
  { ref: 'InvoiceInvitationRequest' },
)

export type InvoiceInvitationRequest = Static<typeof InvoiceInvitationRequestSchema>

export const InvoiceRequestSchema = Type.Object(
  {
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] }),
    ),
    client_id: Type.String({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
    location_id: Type.Optional(
      Type.String({
        description: 'The location id of the client this request related to',
        examples: ['Opnel5aKBz'],
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'The invoice number - is a unique alpha numeric number per invoice per company',
        examples: ['INV-2024-0001'],
      }),
    ),
    po_number: Type.Optional(
      Type.String({
        description: 'The purchase order associated with this invoice',
        examples: ['PO-2024-0123'],
      }),
    ),
    terms: Type.Optional(
      Type.String({
        description: 'The invoice terms',
        examples: ['Net 30 - Payment is due within 30 days of invoice date'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'The public notes of the invoice',
        examples: ['Thank you for your business. Please include invoice number with payment.'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'The private notes of the invoice',
        examples: ['Client requested expedited delivery - premium rates apply'],
      }),
    ),
    footer: Type.Optional(
      Type.String({
        description: 'The invoice footer notes',
        examples: ['Payment accepted via bank transfer or credit card'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Department: Sales'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Region: North America'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Contract: C-2024-156'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Priority: High'] }),
    ),
    tax_name1: Type.Optional(Type.String({ description: 'The tax name', examples: ['VAT'] })),
    tax_name2: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    tax_rate1: Type.Optional(Type.Number({ description: 'The tax rate', examples: [20] })),
    tax_rate2: Type.Optional(Type.Number({ description: 'The tax rate', examples: [5] })),
    tax_name3: Type.Optional(Type.String({ description: 'The tax name', examples: ['State Tax'] })),
    tax_rate3: Type.Optional(Type.Number({ description: 'The tax rate', examples: [8.5] })),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the invoice',
      }),
    ),
    invitations: Type.Optional(
      Type.Array(InvoiceInvitationRequestSchema, {
        description: 'An array of objects which define the invitations of the invoice',
      }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'The invoice discount, can be an amount or a percentage',
        examples: [15],
      }),
    ),
    partial: Type.Optional(
      Type.Number({ description: 'The deposit/partial amount', examples: [250] }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Flag determining if the discount is an amount or a percentage',
        examples: [true],
      }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Defines the type of taxes used as either inclusive or exclusive',
        examples: [true],
      }),
    ),
    date: Type.Optional(
      Type.String({ format: 'date', description: 'The Invoice Date', examples: ['2024-03-15'] }),
    ),
    partial_due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The due date for the deposit/partial amount',
        examples: ['2024-03-29'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The due date of the invoice',
        examples: ['2024-04-14'],
      }),
    ),
    custom_surcharge1: Type.Optional(
      Type.Number({ description: 'First Custom Surcharge', examples: [25] }),
    ),
    custom_surcharge2: Type.Optional(
      Type.Number({ description: 'Second Custom Surcharge', examples: [35] }),
    ),
    custom_surcharge3: Type.Optional(
      Type.Number({ description: 'Third Custom Surcharge', examples: [45] }),
    ),
    custom_surcharge4: Type.Optional(
      Type.Number({ description: 'Fourth Custom Surcharge', examples: [55] }),
    ),
    custom_surcharge_tax1: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax2: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax3: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax4: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The project associated with this invoice',
        examples: ['Opnel5aKBz'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'InvoiceRequest' },
)

export type InvoiceRequest = Static<typeof InvoiceRequestSchema>

export const ProductRequestSchema = Type.Object(
  {
    assigned_user_id: Type.Optional(
      Type.String({
        description: 'The hashed ID of the user assigned to this product.',
        examples: ['pR0j3'],
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The hashed ID of the project that this product is associated with.',
        examples: ['pR0j3'],
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The hashed ID of the vendor that this product is associated with.',
        examples: ['pR0j3'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'Custom value field 1.', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'Custom value field 2.', examples: ['Custom value 2'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'Custom value field 3.', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'Custom value field 4.', examples: ['Custom value 4'] }),
    ),
    product_key: Type.Optional(
      Type.String({ description: 'The product key.', examples: ['1234'] }),
    ),
    notes: Type.Optional(
      Type.String({
        description: 'Notes about the product.',
        examples: ['These are some notes about the product.'],
      }),
    ),
    cost: Type.Optional(Type.Number({ description: 'The cost of the product.', examples: [10] })),
    price: Type.Optional(Type.Number({ description: 'The price of the product.', examples: [20] })),
    quantity: Type.Optional(
      Type.Number({ description: 'The quantity of the product.', examples: [5], default: 1 }),
    ),
    tax_name1: Type.Optional(
      Type.String({
        description: 'The default tax name associated with this product',
        examples: ['Tax 1'],
      }),
    ),
    tax_rate1: Type.Optional(
      Type.Number({ description: 'The default tax rate for this product', examples: [10] }),
    ),
    tax_name2: Type.Optional(
      Type.String({
        description: 'The default tax name associated with this product',
        examples: ['Tax 2'],
      }),
    ),
    tax_rate2: Type.Optional(
      Type.Number({ description: 'The default tax rate for this product', examples: [5] }),
    ),
    tax_name3: Type.Optional(
      Type.String({
        description: 'The default tax name associated with this product',
        examples: ['Tax 3'],
      }),
    ),
    tax_rate3: Type.Optional(
      Type.Number({ description: 'The default tax rate for this product', examples: [0] }),
    ),
    in_stock_quantity: Type.Optional(
      Type.Integer({
        description:
          'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
        default: 0,
      }),
    ),
    stock_notification: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether stock notifications are enabled for this product',
        default: true,
      }),
    ),
    stock_notification_threshold: Type.Optional(
      Type.Integer({
        description:
          'The minimum quantity threshold for which stock notifications will be triggered',
        default: 0,
      }),
    ),
    max_quantity: Type.Optional(
      Type.Integer({ description: 'The maximum quantity that can be ordered for this product' }),
    ),
    product_image: Type.Optional(Type.String({ description: 'The URL of the product image' })),
    tax_id: Type.Optional(
      Type.String({
        description:
          "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
        examples: ['1'],
        default: '1',
      }),
    ),
    income_account_id: Type.Optional(
      Type.String({
        description:
          'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
        examples: ['42'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'ProductRequest' },
)

export type ProductRequest = Static<typeof ProductRequestSchema>

export const BankIntegrationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The bank integration hashed id',
        examples: ['AS3df3A'],
        readOnly: true,
      }),
    ),
    bank_account_id: Type.Optional(
      Type.Integer({ description: 'The bank account id', examples: [1233434] }),
    ),
    bank_account_name: Type.Optional(
      Type.String({ description: 'The name of the account', examples: ['My Checking Acc'] }),
    ),
    bank_account_number: Type.Optional(
      Type.String({ description: 'The account number', examples: ['111 234 2332'] }),
    ),
    bank_account_status: Type.Optional(
      Type.String({ description: 'The status of the bank account', examples: ['ACTIVE'] }),
    ),
    bank_account_type: Type.Optional(
      Type.String({ description: 'The type of account', examples: ['CREDITCARD'] }),
    ),
    balance: Type.Optional(
      Type.Number({ description: 'The current bank balance if available', examples: [1000000] }),
    ),
    currency: Type.Optional(Type.String({ description: 'iso_3166_3 code', examples: ['USD'] })),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    auto_sync: Type.Optional(
      Type.Boolean({
        description:
          'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the bank integration was created, as a Unix timestamp in seconds',
      }),
    ),
    disabled_upstream: Type.Optional(
      Type.Boolean({
        description:
          'Whether the bank connection was disabled by the provider and needs to be reconnected',
      }),
    ),
    from_date: Type.Optional(
      Type.String({
        description:
          'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
      }),
    ),
    integration_type: Type.Optional(
      Type.String({ description: 'The integration provider, YODLEE or NORDIGEN' }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the bank integration has been deleted' }),
    ),
    nickname: Type.Optional(
      Type.String({
        description:
          'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
      }),
    ),
    nordigen_institution_id: Type.Optional(
      Type.String({
        description:
          'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
      }),
    ),
    provider_id: Type.Optional(
      Type.Integer({
        description:
          'The Yodlee provider account id the integration was created from, 0 when not set',
      }),
    ),
    provider_name: Type.Optional(
      Type.String({
        description:
          'The name of the bank as reported by the bank data provider, an empty string when not set',
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the bank integration was last changed, as a Unix timestamp in seconds',
      }),
    ),
  },
  { ref: 'BankIntegration' },
)

export type BankIntegration = Static<typeof BankIntegrationSchema>

export const CompanyTokenSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The token name', examples: ['Token Name'] })),
    token: Type.Optional(
      Type.String({ description: 'The token value', examples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'] }),
    ),
    is_system: Type.Optional(
      Type.Boolean({
        description: 'Determines whether the token is created by the system rather than a user',
        examples: [true],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the API token was created, as a Unix timestamp in seconds',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The company token hashed id' })),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the company token has been deleted' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the API token was last changed, as a Unix timestamp in seconds',
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The hashed id of the user the token belongs to' }),
    ),
  },
  { ref: 'CompanyToken' },
)

export type CompanyToken = Static<typeof CompanyTokenSchema>

export const PurchaseOrderSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique hashed identifier for the purchase order',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The unique hashed identifier for the user who created the purchase order',
        examples: [''],
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({
        description: 'The unique hashed identifier for the user assigned to the purchase order',
        examples: [''],
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description:
          'The unique hashed identifier for the vendor associated with the purchase order',
        examples: [''],
      }),
    ),
    status_id: Type.Optional(
      Type.String({
        description: 'The status of the purchase order represented by a unique identifier',
        examples: [''],
      }),
    ),
    number: Type.Optional(
      Type.String({
        description: 'The unique alpha-numeric purchase order number per company',
        examples: ['PO_101'],
      }),
    ),
    terms: Type.Optional(
      Type.String({
        description: 'The terms and conditions for the purchase order',
        examples: ['These are some purchase order terms. Valid for 14 days.'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'Publicly visible notes associated with the purchase order',
        examples: ['These are public notes which the vendor may see'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description:
          'Privately visible notes associated with the purchase order, not disclosed to the vendor',
        examples: ['These are private notes, not to be disclosed to the vendor'],
      }),
    ),
    footer: Type.Optional(
      Type.String({
        description: 'The footer text of the purchase order',
        examples: ['The text goes in the footer of the purchase order'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({
        description: 'First custom value field for additional information',
        examples: ['A custom value'],
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description: 'Second custom value field for additional information',
        examples: ['A custom value'],
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description: 'Third custom value field for additional information',
        examples: ['A custom value'],
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description: 'Fourth custom value field for additional information',
        examples: ['A custom value'],
      }),
    ),
    tax_name1: Type.Optional(
      Type.String({
        description: 'The name of the first tax applied to the purchase order',
        examples: ['GST'],
      }),
    ),
    tax_name2: Type.Optional(
      Type.String({
        description: 'The name of the second tax applied to the purchase order',
        examples: ['VAT'],
      }),
    ),
    tax_rate1: Type.Optional(
      Type.Number({
        description: 'The rate of the first tax applied to the purchase order',
        examples: [10],
      }),
    ),
    tax_rate2: Type.Optional(
      Type.Number({
        description: 'The rate of the second tax applied to the purchase order',
        examples: [10],
      }),
    ),
    tax_name3: Type.Optional(
      Type.String({
        description: 'The name of the third tax applied to the purchase order',
        examples: [''],
      }),
    ),
    tax_rate3: Type.Optional(
      Type.Number({
        description: 'The rate of the third tax applied to the purchase order',
        examples: [10],
      }),
    ),
    total_taxes: Type.Optional(
      Type.Number({
        description: 'The total amount of taxes applied to the purchase order',
        examples: [10],
      }),
    ),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the purchase order',
      }),
    ),
    amount: Type.Optional(
      Type.Number({
        description: 'The total amount of the purchase order before taxes and discounts',
        examples: [10],
      }),
    ),
    balance: Type.Optional(
      Type.Number({
        description: 'The balance due for the purchase order after accounting for payments',
        examples: [10],
      }),
    ),
    paid_to_date: Type.Optional(
      Type.Number({
        description: 'The total amount paid on the purchase order so far',
        examples: [10],
      }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'The discount amount or percentage applied to the purchase order',
        examples: [10],
      }),
    ),
    partial: Type.Optional(
      Type.Number({
        description: 'The partial or deposit amount for the purchase order',
        examples: [10],
      }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag indicating if the discount is a fixed amount or a percentage',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag indicating if the purchase order has been deleted',
        examples: [false],
      }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag indicating if the taxes used are inclusive or exclusive',
        examples: [true],
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date the purchase order was created',
        examples: ['1994-07-30'],
      }),
    ),
    last_sent_date: Type.Optional(
      Type.String({
        description:
          'The last date the purchase order was sent to the vendor, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    next_send_date: Type.Optional(
      Type.String({
        description:
          'Not used: no reminders are sent for purchase orders, so this is normally an empty string',
        examples: ['1994-07-30'],
      }),
    ),
    partial_due_date: Type.Optional(
      Type.String({
        description: 'The due date for the partial or deposit amount, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        description:
          'The due date for the total amount of the purchase order, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    archived_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    custom_surcharge1: Type.Optional(
      Type.Number({
        description: 'First custom surcharge amount for the purchase order',
        examples: [10],
      }),
    ),
    custom_surcharge2: Type.Optional(
      Type.Number({
        description: 'Second custom surcharge amount for the purchase order',
        examples: [10],
      }),
    ),
    custom_surcharge3: Type.Optional(
      Type.Number({
        description: 'Third custom surcharge amount for the purchase order',
        examples: [10],
      }),
    ),
    custom_surcharge4: Type.Optional(
      Type.Number({
        description: 'Fourth custom surcharge amount for the purchase order',
        examples: [10],
      }),
    ),
    custom_surcharge_tax1: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
        examples: [true],
      }),
    ),
    custom_surcharge_tax2: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
        examples: [true],
      }),
    ),
    custom_surcharge_tax3: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
        examples: [true],
      }),
    ),
    custom_surcharge_tax4: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
        examples: [true],
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the client associated with this purchase order',
        examples: ['Opnel5aKBz'],
      }),
    ),
    currency_id: Type.Optional(
      Type.String({ description: 'The unique identifier of the currency', examples: ['1'] }),
    ),
    design_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the design template used for this purchase order',
        examples: ['Opnel5aKBz'],
      }),
    ),
    exchange_rate: Type.Optional(
      Type.Number({ description: 'The exchange rate used for currency conversion', examples: [1] }),
    ),
    invoice_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the related invoice',
        examples: ['Opnel5aKBz'],
      }),
    ),
    quote_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the related quote',
        examples: ['Opnel5aKBz'],
      }),
    ),
    location_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the location',
        examples: ['Opnel5aKBz'],
      }),
    ),
    po_number: Type.Optional(
      Type.String({ description: 'The purchase order number', examples: ['PO-2024-001'] }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the project associated with this purchase order',
        examples: ['Opnel5aKBz'],
      }),
    ),
    reminder1_sent: Type.Optional(
      Type.String({
        description:
          'The date the first reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
        examples: ['1994-07-30'],
      }),
    ),
    reminder2_sent: Type.Optional(
      Type.String({
        description:
          'The date the second reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
        examples: ['1994-07-30'],
      }),
    ),
    reminder3_sent: Type.Optional(
      Type.String({
        description:
          'The date the third reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
        examples: ['1994-07-30'],
      }),
    ),
    reminder_last_sent: Type.Optional(
      Type.String({
        description:
          'The date the most recent reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
        examples: ['1994-07-30'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    tax_info: Type.Optional(Type.Any({ description: 'Calculated tax data for this entity' })),
    sync: Type.Optional(
      Type.Union([
        Type.Any({ description: 'External accounting sync metadata for this entity' }),
        Type.Null(),
      ]),
    ),
    entity_type: Type.Optional(
      Type.String({ description: 'The entity type identifier returned by the API' }),
    ),
    has_tasks: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    has_expenses: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    e_invoice: Type.Optional(Type.Any({ description: 'E-invoice configuration and data' })),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the purchase order was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    subscription_id: Type.Optional(
      Type.String({
        description: 'The subscription associated with this purchase order',
        examples: ['Opnel5aKBz'],
      }),
    ),
    expense_id: Type.Optional(
      Type.String({
        description: 'The expense created from this purchase order',
        examples: ['Opnel5aKBz'],
      }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the purchase order' }),
    ),
    invitations: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The invitations of the purchase order' }),
    ),
  },
  { ref: 'PurchaseOrder' },
)

export type PurchaseOrder = Static<typeof PurchaseOrderSchema>

export const DocumentBulkRequestSchema = Type.Object(
  {
    ids: Type.Array(Type.String({ description: 'Document hashed ID.' }), { minItems: 1 }),
    action: Type.Union([
      Type.Literal('archive'),
      Type.Literal('restore'),
      Type.Literal('delete'),
      Type.Literal('download'),
    ]),
  },
  { ref: 'DocumentBulkRequest' },
)

export type DocumentBulkRequest = Static<typeof DocumentBulkRequestSchema>

export const InvoiceInvitationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The entity invitation hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    client_contact_id: Type.Optional(
      Type.String({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] }),
    ),
    key: Type.Optional(
      Type.String({
        description: 'The invitation key',
        examples: ['Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    link: Type.Optional(
      Type.String({
        description: 'The invitation link',
        examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    sent_date: Type.Optional(
      Type.String({
        description: 'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
        readOnly: true,
      }),
    ),
    viewed_date: Type.Optional(
      Type.String({
        description:
          'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
        readOnly: true,
      }),
    ),
    opened_date: Type.Optional(
      Type.String({
        description:
          'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the invitation was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    message_id: Type.Optional(
      Type.String({
        description:
          'The message id the mail provider returned for the last email sent for this invitation',
        readOnly: true,
      }),
    ),
    email_error: Type.Optional(
      Type.String({
        description: 'The email error',
        examples: ['The email error'],
        readOnly: true,
      }),
    ),
    email_status: Type.Optional(Type.String({ description: 'The email status', readOnly: true })),
    can_sign: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
        examples: [false],
        readOnly: true,
      }),
    ),
  },
  { ref: 'InvoiceInvitation' },
)

export type InvoiceInvitation = Static<typeof InvoiceInvitationSchema>

export const VendorContactSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the vendor contact',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'The first name of the contact', examples: ['Harry'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'The last name of the contact', examples: ['Windsor'] }),
    ),
    phone: Type.Optional(
      Type.String({ description: 'The contacts phone number', examples: ['555-123-1234'] }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['2022-10-10'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['$1000'] }),
    ),
    custom_value3: Type.Optional(Type.String({ description: 'A custom value', examples: [''] })),
    custom_value4: Type.Optional(Type.String({ description: 'A custom value', examples: [''] })),
    email: Type.Optional(
      Type.String({ description: 'The contact email address', examples: ['harry@windsor.com'] }),
    ),
    password: Type.Optional(
      Type.String({ description: 'The hashed password of the contact', examples: ['*****'] }),
    ),
    is_primary: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag determining if the contact is the primary contact for the vendor',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    send_email: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether to send emails to this contact',
        examples: [true],
      }),
    ),
    cc_only: Type.Optional(
      Type.Boolean({
        description:
          'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
        examples: [false],
      }),
    ),
    can_sign: Type.Optional(
      Type.Boolean({
        description:
          'When true this contact is permitted to electronically sign purchase order invitations.',
        examples: [false],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    last_login: Type.Optional(
      Type.Integer({
        description:
          'When the contact last logged in to the vendor portal, as a Unix timestamp in seconds; 0 when never',
      }),
    ),
    link: Type.Optional(
      Type.String({ description: 'The vendor portal login link of the contact' }),
    ),
  },
  { ref: 'VendorContact' },
)

export type VendorContact = Static<typeof VendorContactSchema>

export const VendorRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Vendor name', examples: ['ABC Supply Company'] }),
    address1: Type.Optional(
      Type.String({ description: 'Primary address line', examples: ['123 Main Street'] }),
    ),
    address2: Type.Optional(
      Type.String({ description: 'Secondary address line', examples: ['Suite 100'] }),
    ),
    city: Type.Optional(Type.String({ description: 'City', examples: ['New York'] })),
    state: Type.Optional(Type.String({ description: 'State or province', examples: ['NY'] })),
    postal_code: Type.Optional(Type.String({ description: 'Postal code', examples: ['10001'] })),
    country_id: Type.Optional(Type.String({ description: 'Country ID', examples: ['1'] })),
    phone: Type.Optional(
      Type.String({ description: 'Phone number', examples: ['+1-555-123-4567'] }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Email address',
        examples: ['contact@abcsupply.com'],
      }),
    ),
    website: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Website URL',
        examples: ['https://www.abcsupply.com'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'Custom field value 1', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'Custom field value 2', examples: ['Custom value 2'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'Custom field value 3', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'Custom field value 4', examples: ['Custom value 4'] }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the vendor is deleted', examples: [false] }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp when vendor was archived', examples: [1640995200] }),
    ),
    contacts: Type.Optional(
      Type.Array(
        Type.Object({
          first_name: Type.Optional(Type.String({ examples: ['John'] })),
          last_name: Type.Optional(Type.String({ examples: ['Doe'] })),
          email: Type.Optional(
            Type.String({ format: 'email', examples: ['john.doe@abcsupply.com'] }),
          ),
          phone: Type.Optional(Type.String({ examples: ['+1-555-123-4567'] })),
          send_email: Type.Optional(Type.Boolean({ examples: [true] })),
        }),
        { description: 'Array of vendor contacts' },
      ),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'VendorRequest' },
)

export type VendorRequest = Static<typeof VendorRequestSchema>

export const CompanySettingsSchema = Type.Object(
  {
    currency_id: Type.String({ description: 'The default currency id', examples: ['1'] }),
    timezone_id: Type.Optional(Type.String({ description: 'The timezone id', examples: ['15'] })),
    date_format_id: Type.Optional(
      Type.String({ description: 'The date format id', examples: ['15'] }),
    ),
    military_time: Type.Optional(
      Type.Boolean({ description: 'Toggles 12/24 hour time', examples: [true] }),
    ),
    language_id: Type.Optional(Type.String({ description: 'The language id', examples: ['1'] })),
    show_currency_code: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the currency symbol or code is shown',
        examples: [true],
      }),
    ),
    payment_terms: Type.Optional(
      Type.String({
        description:
          'The payment terms in days as a string: -1 sets no payment term, 0 sets payment due immediately. An empty string when not set',
        examples: ['30'],
      }),
    ),
    company_gateway_ids: Type.Optional(
      Type.String({
        description: 'A commad separate list of available gateways',
        examples: ['1,2,3,4'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'A Custom Label', examples: ['Custom Label'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A Custom Label', examples: ['Custom Label'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A Custom Label', examples: ['Custom Label'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A Custom Label', examples: ['Custom Label'] }),
    ),
    default_task_rate: Type.Optional(
      Type.Number({ description: 'The default task rate', examples: [10] }),
    ),
    send_reminders: Type.Optional(
      Type.Boolean({ description: 'Toggles whether reminders are sent', examples: [true] }),
    ),
    enable_client_portal_tasks: Type.Optional(
      Type.Boolean({
        description: 'Show/hide the tasks panel in the client portal',
        examples: [true],
      }),
    ),
    email_style: Type.Optional(
      Type.Union(
        [
          Type.Literal('plain'),
          Type.Literal('light'),
          Type.Literal('dark'),
          Type.Literal('custom'),
        ],
        { description: 'options include plain,light,dark,custom', examples: ['light'] },
      ),
    ),
    reply_to_email: Type.Optional(
      Type.String({
        description: 'The reply to email address, an empty string when not set',
        examples: ['email@gmail.com'],
      }),
    ),
    bcc_email: Type.Optional(
      Type.String({
        description: 'A comma separate list of BCC emails',
        examples: ['email@gmail.com, contact@gmail.com'],
      }),
    ),
    disposition_notification_to: Type.Optional(
      Type.Union([Type.Literal(''), Type.String({ format: 'email' })], {
        description:
          'Address for read receipts. Sent as both the Disposition-Notification-To and Return-Receipt-To (Outlook) headers',
        examples: ['email@gmail.com'],
      }),
    ),
    pdf_email_attachment: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether to attach PDF as attachment',
        examples: [true],
      }),
    ),
    ubl_email_attachment: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether to attach UBL as attachment',
        examples: [true],
      }),
    ),
    email_style_custom: Type.Optional(
      Type.String({ description: 'The custom template', examples: ['<HTML></HTML>'] }),
    ),
    counter_number_applied: Type.Optional(
      Type.Union(
        [Type.Literal('when_saved'), Type.Literal('when_sent'), Type.Literal('when_paid')],
        { description: 'enum when the invoice number counter is set', examples: ['when_sent'] },
      ),
    ),
    quote_number_applied: Type.Optional(
      Type.Union([Type.Literal('when_saved'), Type.Literal('when_sent')], {
        description: 'enum when the quote number counter is set',
        examples: ['when_sent'],
      }),
    ),
    custom_message_dashboard: Type.Optional(
      Type.String({
        description: 'A custom message which is displayed on the dashboard',
        examples: ['Please pay invoices immediately'],
      }),
    ),
    custom_message_unpaid_invoice: Type.Optional(
      Type.String({
        description:
          'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
        examples: ['Please pay invoices immediately'],
      }),
    ),
    custom_message_paid_invoice: Type.Optional(
      Type.String({
        description:
          'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
        examples: ['Thanks for paying this invoice!'],
      }),
    ),
    custom_message_unapproved_quote: Type.Optional(
      Type.String({
        description:
          'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
        examples: ['Please approve quote'],
      }),
    ),
    lock_invoices: Type.Optional(
      Type.Union(
        [
          Type.Literal('off'),
          Type.Literal('when_sent'),
          Type.Literal('when_paid'),
          Type.Literal('end_of_month'),
        ],
        {
          description:
            'Toggles whether invoices are locked once sent and cannot be modified further',
          examples: ['off'],
        },
      ),
    ),
    auto_archive_invoice: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a invoice is archived immediately following payment',
        examples: [true],
      }),
    ),
    auto_archive_quote: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a quote is archived after being converted to a invoice',
        examples: [true],
      }),
    ),
    auto_convert_quote: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a quote is converted to a invoice when approved',
        examples: [true],
      }),
    ),
    inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining whether inclusive or exclusive taxes are used',
        examples: [true],
      }),
    ),
    translations: Type.Optional(
      Type.Object({}, { description: 'JSON payload of customized translations', examples: [{}] }),
    ),
    task_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the task number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    task_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for tasks', examples: [1] }),
    ),
    reminder_send_time: Type.Optional(
      Type.Integer({
        description: 'Time from UTC +0 when the email will be sent to the client',
        examples: [32400],
      }),
    ),
    expense_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the expense number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    expense_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for expenses', examples: [1] }),
    ),
    vendor_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the vendor number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    vendor_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for vendors', examples: [1] }),
    ),
    ticket_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the ticket number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    ticket_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for tickets', examples: [1] }),
    ),
    payment_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the payment number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    payment_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for payments', examples: [1] }),
    ),
    invoice_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the invoice number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    invoice_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for invoices', examples: [1] }),
    ),
    quote_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the quote number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    quote_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for quotes', examples: [1] }),
    ),
    client_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the client number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    client_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for clients', examples: [1] }),
    ),
    credit_number_pattern: Type.Optional(
      Type.String({
        description: 'Allows customisation of the credit number pattern',
        examples: ['{$year}-{$counter}'],
      }),
    ),
    credit_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for credits', examples: [1] }),
    ),
    reset_counter_frequency_id: Type.Optional(
      Type.Union([Type.Integer(), Type.String()], {
        description:
          'How often the number counters are reset, as a frequency id string (see RecurringInvoice frequency_id). 0, the default, never resets them',
        examples: [1],
      }),
    ),
    reset_counter_date: Type.Optional(
      Type.String({
        description:
          'The explicit date which is used to reset counters, an empty string when not set',
        examples: ['2019-01-01'],
      }),
    ),
    counter_padding: Type.Optional(
      Type.Integer({ description: 'Pads the counter with leading zeros', examples: [1] }),
    ),
    shared_invoice_quote_counter: Type.Optional(
      Type.Boolean({
        description: 'Flags whether to share the counter for invoices and quotes',
        examples: [true],
      }),
    ),
    invoice_terms: Type.Optional(
      Type.String({ description: 'The default invoice terms', examples: ['Invoice Terms are...'] }),
    ),
    quote_terms: Type.Optional(
      Type.String({ description: 'The default quote terms', examples: ['Quote Terms are...'] }),
    ),
    invoice_taxes: Type.Optional(
      Type.Integer({
        description: 'The number of Taxes that can be applied to the invoice',
        examples: [1],
      }),
    ),
    invoice_design_id: Type.Optional(
      Type.String({ description: 'The default design id (invoice, quote etc)', examples: ['1'] }),
    ),
    quote_design_id: Type.Optional(
      Type.String({ description: 'The default design id (invoice, quote etc)', examples: ['1'] }),
    ),
    invoice_footer: Type.Optional(
      Type.String({ description: 'The default invoice footer', examples: ['1'] }),
    ),
    invoice_labels: Type.Optional(
      Type.String({ description: 'JSON string of invoice labels', examples: ['1'] }),
    ),
    tax_rate1: Type.Optional(Type.Number({ description: 'The tax rate (float)', examples: [10] })),
    tax_name1: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    tax_rate2: Type.Optional(Type.Number({ description: 'The tax rate (float)', examples: [10] })),
    tax_name2: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    tax_rate3: Type.Optional(Type.Number({ description: 'The tax rate (float)', examples: [10] })),
    tax_name3: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    payment_type_id: Type.Optional(
      Type.String({ description: 'The default payment type id', examples: ['1'] }),
    ),
    email_sending_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('default'),
          Type.Literal('gmail'),
          Type.Literal('office365'),
          Type.Literal('client_postmark'),
          Type.Literal('client_mailgun'),
          Type.Literal('mailgun'),
          Type.Literal('client_brevo'),
        ],
        { description: 'The email driver to use to send email', examples: ['default'] },
      ),
    ),
    gmail_sending_user_id: Type.Optional(
      Type.String({
        description: 'The hashed_id of the user account to send email from',
        examples: ['F76sd34D'],
      }),
    ),
    email_subject_invoice: Type.Optional(
      Type.String({ description: '', examples: ['Your Invoice Subject'] }),
    ),
    email_subject_quote: Type.Optional(
      Type.String({ description: '', examples: ['Your Quote Subject'] }),
    ),
    email_subject_payment: Type.Optional(
      Type.String({ description: '', examples: ['Your Payment Subject'] }),
    ),
    email_template_invoice: Type.Optional(
      Type.String({
        description: 'The full template for invoice emails',
        examples: ['<HTML></HTML>'],
      }),
    ),
    email_template_quote: Type.Optional(
      Type.String({
        description: 'The full template for quote emails',
        examples: ['<HTML></HTML>'],
      }),
    ),
    email_template_payment: Type.Optional(
      Type.String({
        description: 'The full template for payment emails',
        examples: ['<HTML></HTML>'],
      }),
    ),
    email_subject_reminder1: Type.Optional(
      Type.String({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] }),
    ),
    email_subject_reminder2: Type.Optional(
      Type.String({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] }),
    ),
    email_subject_reminder3: Type.Optional(
      Type.String({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] }),
    ),
    email_subject_reminder_endless: Type.Optional(
      Type.String({
        description: 'Email subject for endless reminders',
        examples: ['<HTML></HTML>'],
      }),
    ),
    email_template_reminder1: Type.Optional(
      Type.String({ description: 'The full template for Reminder 1', examples: ['<HTML></HTML>'] }),
    ),
    email_template_reminder2: Type.Optional(
      Type.String({ description: 'The full template for Reminder 2', examples: ['<HTML></HTML>'] }),
    ),
    email_template_reminder3: Type.Optional(
      Type.String({ description: 'The full template for Reminder 3', examples: ['<HTML></HTML>'] }),
    ),
    email_template_reminder_endless: Type.Optional(
      Type.String({
        description: 'The full template for enless reminders',
        examples: ['<HTML></HTML>'],
      }),
    ),
    show_accept_invoice_terms: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the terms dialogue is shown to the client',
        examples: [true],
      }),
    ),
    show_accept_quote_terms: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the terms dialogue is shown to the client',
        examples: [true],
      }),
    ),
    require_invoice_signature: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a invoice signature is required',
        examples: [true],
      }),
    ),
    require_quote_signature: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether a quote signature is required',
        examples: [true],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The company name', examples: ['Acme Co'] })),
    company_logo: Type.Optional(
      Type.String({ description: 'The company logo file', examples: ['logo.png'] }),
    ),
    website: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The company website URL',
        examples: ['https://www.acme.com'],
      }),
    ),
    address1: Type.Optional(
      Type.String({ description: 'The company address line 1', examples: ['Suite 888'] }),
    ),
    address2: Type.Optional(
      Type.String({ description: 'The company address line 2', examples: ['5 Jimbo Way'] }),
    ),
    city: Type.Optional(Type.String({ description: 'The company city', examples: ['Sydney'] })),
    state: Type.Optional(Type.String({ description: 'The company state', examples: ['Florida'] })),
    postal_code: Type.Optional(
      Type.String({ description: 'The company zip/postal code', examples: ['90210'] }),
    ),
    phone: Type.Optional(
      Type.String({ description: 'The company phone', examples: ['555-213-3948'] }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The company email, an empty string when not set',
        examples: ['joe@acme.co'],
      }),
    ),
    country_id: Type.Optional(Type.String({ description: 'The country ID', examples: ['1'] })),
    vat_number: Type.Optional(
      Type.String({ description: 'The company VAT/TAX ID number', examples: ['32 120 377 720'] }),
    ),
    page_size: Type.Optional(
      Type.String({ description: 'The default page size', examples: ['A4'] }),
    ),
    font_size: Type.Optional(Type.Number({ description: 'The font size', examples: [9] })),
    primary_font: Type.Optional(
      Type.String({ description: 'The primary font', examples: ['roboto'] }),
    ),
    secondary_font: Type.Optional(
      Type.String({ description: 'The secondary font', examples: ['roboto'] }),
    ),
    hide_paid_to_date: Type.Optional(
      Type.Boolean({
        description: 'Flags whether to hide the paid to date field',
        examples: [false],
      }),
    ),
    embed_documents: Type.Optional(
      Type.Boolean({
        description: 'Toggled whether to embed documents in the PDF',
        examples: [false],
      }),
    ),
    all_pages_header: Type.Optional(
      Type.Boolean({ description: 'The header for the PDF', examples: [false] }),
    ),
    all_pages_footer: Type.Optional(
      Type.Boolean({ description: 'The footer for the PDF', examples: [false] }),
    ),
    document_email_attachment: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether to attach documents in the email',
        examples: [false],
      }),
    ),
    enable_client_portal_password: Type.Optional(
      Type.Boolean({
        description: 'Toggles password protection of the client portal',
        examples: [false],
      }),
    ),
    enable_email_markup: Type.Optional(
      Type.Boolean({ description: 'Toggles the use of markdown in emails', examples: [false] }),
    ),
    enable_client_portal_dashboard: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the client dashboard is shown in the client portal',
        examples: [false],
      }),
    ),
    enable_client_portal: Type.Optional(
      Type.Boolean({
        description:
          'Toggles whether the entire client portal is displayed to the client, or only the context',
        examples: [false],
      }),
    ),
    email_template_statement: Type.Optional(
      Type.String({
        description: 'The body of the email for statements',
        examples: ['template matter'],
      }),
    ),
    email_subject_statement: Type.Optional(
      Type.String({
        description: 'The subject of the email for statements',
        examples: ['subject matter'],
      }),
    ),
    signature_on_pdf: Type.Optional(
      Type.Boolean({
        description: 'Toggles whether the signature (if available) is displayed on the PDF',
        examples: [false],
      }),
    ),
    quote_footer: Type.Optional(
      Type.String({ description: 'The default quote footer', examples: ['the quote footer'] }),
    ),
    email_subject_custom1: Type.Optional(
      Type.String({
        description: 'Custom reminder template subject',
        examples: ['Custom Subject 1'],
      }),
    ),
    email_subject_custom2: Type.Optional(
      Type.String({
        description: 'Custom reminder template subject',
        examples: ['Custom Subject 2'],
      }),
    ),
    email_subject_custom3: Type.Optional(
      Type.String({
        description: 'Custom reminder template subject',
        examples: ['Custom Subject 3'],
      }),
    ),
    email_template_custom1: Type.Optional(
      Type.String({ description: 'Custom reminder template body', examples: ['<HTML></HTML>'] }),
    ),
    email_template_custom2: Type.Optional(
      Type.String({ description: 'Custom reminder template body', examples: ['<HTML></HTML>'] }),
    ),
    email_template_custom3: Type.Optional(
      Type.String({ description: 'Custom reminder template body', examples: ['<HTML></HTML>'] }),
    ),
    enable_reminder1: Type.Optional(
      Type.Boolean({ description: 'Toggles whether this reminder is enabled', examples: [false] }),
    ),
    enable_reminder2: Type.Optional(
      Type.Boolean({ description: 'Toggles whether this reminder is enabled', examples: [false] }),
    ),
    enable_reminder3: Type.Optional(
      Type.Boolean({ description: 'Toggles whether this reminder is enabled', examples: [false] }),
    ),
    num_days_reminder1: Type.Optional(
      Type.Integer({ description: 'The Reminder interval', examples: [9] }),
    ),
    num_days_reminder2: Type.Optional(
      Type.Integer({ description: 'The Reminder interval', examples: [9] }),
    ),
    num_days_reminder3: Type.Optional(
      Type.Integer({ description: 'The Reminder interval', examples: [9] }),
    ),
    schedule_reminder1: Type.Optional(
      Type.Union(
        [
          Type.Literal('after_invoice_date'),
          Type.Literal('before_due_date'),
          Type.Literal('after_due_date'),
          Type.Literal(''),
        ],
        {
          description:
            "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
          examples: ['after_invoice_date'],
        },
      ),
    ),
    schedule_reminder2: Type.Optional(
      Type.Union(
        [
          Type.Literal('after_invoice_date'),
          Type.Literal('before_due_date'),
          Type.Literal('after_due_date'),
          Type.Literal(''),
        ],
        {
          description:
            "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
          examples: ['after_invoice_date'],
        },
      ),
    ),
    schedule_reminder3: Type.Optional(
      Type.Union(
        [
          Type.Literal('after_invoice_date'),
          Type.Literal('before_due_date'),
          Type.Literal('after_due_date'),
          Type.Literal(''),
        ],
        {
          description:
            "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
          examples: ['after_invoice_date'],
        },
      ),
    ),
    late_fee_amount1: Type.Optional(
      Type.Number({ description: 'The late fee amount for reminder 1', examples: [10] }),
    ),
    late_fee_amount2: Type.Optional(
      Type.Number({ description: 'The late fee amount for reminder 2', examples: [20] }),
    ),
    late_fee_amount3: Type.Optional(
      Type.Number({ description: 'The late fee amount for reminder 2', examples: [100] }),
    ),
    endless_reminder_frequency_id: Type.Optional(
      Type.String({ description: 'The frequency id of the endless reminder', examples: ['1'] }),
    ),
    client_online_payment_notification: Type.Optional(
      Type.Boolean({
        description: 'Determines if a client should receive the notification for a online payment',
        examples: [false],
      }),
    ),
    client_manual_payment_notification: Type.Optional(
      Type.Boolean({
        description:
          'Determines if a client should receive the notification for a manually entered payment',
        examples: [false],
      }),
    ),
    enable_e_invoice: Type.Optional(
      Type.Boolean({ description: 'Determines if e-invoicing is enabled', examples: [false] }),
    ),
    default_expense_payment_type_id: Type.Optional(
      Type.String({ description: 'The default payment type for expenses', examples: ['0'] }),
    ),
    e_invoice_type: Type.Optional(
      Type.String({ description: 'The e-invoice type', examples: ['EN16931'] }),
    ),
    mailgun_endpoint: Type.Optional(
      Type.Union([Type.Literal('api.mailgun.net'), Type.Literal('api.eu.mailgun.net')], {
        description: 'The mailgun endpoint - used to determine whether US or EU endpoints are used',
        examples: ['api.mailgun.net'],
      }),
    ),
    client_initiated_payments: Type.Optional(
      Type.Boolean({
        description: 'Determines if clients can initiate payments directly from the client portal',
        examples: [false],
      }),
    ),
    client_initiated_payments_minimum: Type.Optional(
      Type.Number({ description: 'The minimum amount a client can pay', examples: [10] }),
    ),
    sync_invoice_quote_columns: Type.Optional(
      Type.Boolean({
        description:
          'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
        examples: [false],
      }),
    ),
    show_task_item_description: Type.Optional(
      Type.Boolean({
        description: 'Determines if the task item description is shown on the invoice',
        examples: [false],
      }),
    ),
    allow_billable_task_items: Type.Optional(
      Type.Boolean({
        description: 'Determines if task items can be marked as billable',
        examples: [false],
      }),
    ),
    accept_client_input_quote_approval: Type.Optional(
      Type.Boolean({
        description:
          'Determines if clients can approve quotes and also pass through a PO Number reference',
        examples: [false],
      }),
    ),
    custom_sending_email: Type.Optional(
      Type.String({
        description:
          'The FROM address for emails sent through custom SMTP, Mailgun, Brevo or Postmark, an empty string uses the default',
        examples: ['bob@gmail.com'],
      }),
    ),
    show_paid_stamp: Type.Optional(
      Type.Boolean({
        description: 'Determines if the PAID stamp is shown on the invoice',
        examples: [false],
      }),
    ),
    show_shipping_address: Type.Optional(
      Type.Boolean({
        description: 'Determines if the shipping address is shown on the invoice',
        examples: [false],
      }),
    ),
    company_logo_size: Type.Optional(
      Type.String({
        description:
          'The size of the company logo on the PDF as a CSS size, an empty string when not set',
        examples: ['65%'],
      }),
    ),
    show_email_footer: Type.Optional(
      Type.Boolean({
        description: 'Determines if the email footer is shown on emails',
        examples: [false],
      }),
    ),
    email_alignment: Type.Optional(
      Type.Union([Type.Literal('left'), Type.Literal('center'), Type.Literal('right')], {
        description: 'The alignment of the email body text, options include left / center / right',
        examples: ['left'],
      }),
    ),
    auto_bill_standard_invoices: Type.Optional(
      Type.Boolean({
        description:
          'Determines if standard invoices are automatically billed when they are created or due',
        examples: [false],
      }),
    ),
    postmark_secret: Type.Optional(
      Type.String({ description: 'The Postmark secret API key', examples: ['123456'] }),
    ),
    mailgun_secret: Type.Optional(
      Type.String({ description: 'The Mailgun secret API key', examples: ['123456'] }),
    ),
    mailgun_domain: Type.Optional(
      Type.String({ description: 'The Mailgun domain', examples: ['sandbox123456.mailgun.org'] }),
    ),
    send_email_on_mark_paid: Type.Optional(
      Type.Boolean({
        description: 'Determines if an email is sent when an invoice is marked as paid',
        examples: [false],
      }),
    ),
    vendor_portal_enable_uploads: Type.Optional(
      Type.Boolean({
        description: 'Determines if vendors can upload files to the portal',
        examples: [false],
      }),
    ),
    besr_id: Type.Optional(Type.String({ description: 'The BESR ID', examples: ['123456'] })),
    qr_iban: Type.Optional(
      Type.String({ description: 'The IBAN for the QR code', examples: ['CH123456'] }),
    ),
    email_subject_purchase_order: Type.Optional(
      Type.String({
        description: 'The email subject for purchase orders',
        examples: ['Purchase Order'],
      }),
    ),
    email_template_purchase_order: Type.Optional(
      Type.String({
        description: 'The email template for purchase orders',
        examples: ['Please see attached your purchase order.'],
      }),
    ),
    require_purchase_order_signature: Type.Optional(
      Type.Boolean({
        description: 'Determines if a signature is required on purchase orders',
        examples: [false],
      }),
    ),
    purchase_order_public_notes: Type.Optional(
      Type.String({
        description: 'The public notes for purchase orders',
        examples: ['Please see attached your purchase order.'],
      }),
    ),
    purchase_order_terms: Type.Optional(
      Type.String({
        description: 'The terms for purchase orders',
        examples: ['Please see attached your purchase order.'],
      }),
    ),
    purchase_order_footer: Type.Optional(
      Type.String({
        description: 'The footer for purchase orders',
        examples: ['Please see attached your purchase order.'],
      }),
    ),
    purchase_order_design_id: Type.Optional(
      Type.String({ description: 'The design id for purchase orders', examples: ['hd677df'] }),
    ),
    purchase_order_number_pattern: Type.Optional(
      Type.String({
        description: 'The pattern for purchase order numbers',
        examples: ['PO-000000'],
      }),
    ),
    purchase_order_number_counter: Type.Optional(
      Type.Integer({ description: 'The counter for purchase order numbers', examples: [1] }),
    ),
    page_numbering_alignment: Type.Optional(
      Type.Union([Type.Literal('L'), Type.Literal('C'), Type.Literal('R')], {
        description: 'The alignment for page numbering: L (left), C (center) or R (right)',
        examples: ['C'],
      }),
    ),
    page_numbering: Type.Optional(
      Type.Boolean({
        description: 'Determines if page numbering is enabled on Document PDFs',
        examples: [false],
      }),
    ),
    auto_archive_invoice_cancelled: Type.Optional(
      Type.Boolean({
        description: 'Determines if invoices are automatically archived when they are cancelled',
        examples: [false],
      }),
    ),
    email_from_name: Type.Optional(
      Type.String({
        description: 'The FROM name for emails when using Custom emailers',
        examples: ['Bob Smith'],
      }),
    ),
    show_all_tasks_client_portal: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('uninvoiced'), Type.Literal('invoiced')], {
        description: 'Determines if all tasks are shown on the client portal',
        examples: ['all'],
      }),
    ),
    entity_send_time: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 24,
        description:
          "The hour (1 to 24) scheduled emails such as recurring invoices and reminders are sent at, in the client's time zone. 0 sends them at midnight UTC",
        examples: [9],
      }),
    ),
    shared_invoice_credit_counter: Type.Optional(
      Type.Boolean({
        description: 'Determines if the invoice and credit counter are shared',
        examples: [false],
      }),
    ),
    reply_to_name: Type.Optional(
      Type.String({ description: 'The reply to name for emails', examples: ['Bob Smith'] }),
    ),
    hide_empty_columns_on_pdf: Type.Optional(
      Type.Boolean({
        description: 'Determines if empty columns are hidden on PDFs',
        examples: [false],
      }),
    ),
    enable_reminder_endless: Type.Optional(
      Type.Boolean({
        description: 'Determines if endless reminders are enabled',
        examples: [false],
      }),
    ),
    use_credits_payment: Type.Optional(
      Type.Union([Type.Literal('always'), Type.Literal('option'), Type.Literal('off')], {
        description: 'Determines if credits can be used as a payment method',
        examples: ['off'],
      }),
    ),
    recurring_invoice_number_pattern: Type.Optional(
      Type.String({
        description: 'The pattern for recurring invoice numbers',
        examples: ['R-000000'],
      }),
    ),
    recurring_invoice_number_counter: Type.Optional(
      Type.Integer({ description: 'The counter for recurring invoice numbers', examples: [1] }),
    ),
    client_portal_under_payment_minimum: Type.Optional(
      Type.Number({ description: 'The minimum payment payment', examples: [10] }),
    ),
    auto_bill_date: Type.Optional(
      Type.Union([Type.Literal('on_send_date'), Type.Literal('on_due_date')], {
        description: 'Determines when the invoices are auto billed',
        examples: ['on_send_date'],
      }),
    ),
    primary_color: Type.Optional(
      Type.String({
        pattern: '^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$',
        description: 'The primary color for the client portal / document highlights',
        examples: ['#ffffff'],
      }),
    ),
    secondary_color: Type.Optional(
      Type.String({
        pattern: '^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$',
        description: 'The secondary color for the client portal / document highlights',
        examples: ['#ffffff'],
      }),
    ),
    client_portal_allow_under_payment: Type.Optional(
      Type.Boolean({
        description: 'Determines if clients can pay invoices under the invoice amount due',
        examples: [false],
      }),
    ),
    client_portal_allow_over_payment: Type.Optional(
      Type.Boolean({
        description: 'Determines if clients can pay invoices over the invoice amount',
        examples: [false],
      }),
    ),
    auto_bill: Type.Optional(
      Type.Union(
        [
          Type.Literal('off'),
          Type.Literal('always'),
          Type.Literal('optin'),
          Type.Literal('optout'),
        ],
        {
          description: 'Determines how autobilling is applied for recurring invoices',
          examples: ['off'],
        },
      ),
    ),
    client_portal_terms: Type.Optional(
      Type.String({
        description: 'The terms which are displayed on the client portal',
        examples: ['Please see attached your invoice.'],
      }),
    ),
    client_portal_privacy_policy: Type.Optional(
      Type.String({
        description: 'The privacy policy which is displayed on the client portal',
        examples: ['These are the terms of use for using the client portal.'],
      }),
    ),
    client_can_register: Type.Optional(
      Type.Boolean({
        description: 'Determines if clients can register on the client portal',
        examples: [false],
      }),
    ),
    portal_design_id: Type.Optional(
      Type.String({ description: 'The design id for the client portal', examples: ['hd677df'] }),
    ),
    late_fee_endless_percent: Type.Optional(
      Type.Number({ description: 'The late fee percentage for endless late fees', examples: [10] }),
    ),
    late_fee_endless_amount: Type.Optional(
      Type.Number({ description: 'The late fee amount for endless late fees', examples: [10] }),
    ),
    auto_email_invoice: Type.Optional(
      Type.Boolean({
        description: 'Determines if invoices are automatically emailed when they are created',
        examples: [false],
      }),
    ),
    email_signature: Type.Optional(
      Type.String({ description: 'The email signature for emails', examples: ['Bob Smith'] }),
    ),
    classification: Type.Optional(
      Type.String({ description: 'The classification for the company', examples: ['individual'] }),
    ),
    valid_until: Type.Optional(
      Type.String({ description: 'Default validity period for quotes', examples: ['30 days'] }),
    ),
    credit_terms: Type.Optional(
      Type.String({
        description: 'Default terms for credit notes',
        examples: ['Credit note terms'],
      }),
    ),
    credit_footer: Type.Optional(
      Type.String({
        description: 'Default footer for credit notes',
        examples: ['Credit note footer'],
      }),
    ),
    global_tag_inheritance: Type.Optional(
      Type.Boolean({
        description:
          'When true, newly created records inherit matching global tags from related records',
        examples: [false],
      }),
    ),
    documents_public_by_default: Type.Optional(
      Type.Boolean({
        description: 'When true, newly uploaded documents are public by default',
        examples: [true],
      }),
    ),
    hidden_payment_types: Type.Optional(
      Type.String({
        description: 'Comma separated payment type ids hidden from the manual payment type pickers',
        examples: ['3,25'],
      }),
    ),
    france_reporting_enabled: Type.Optional(
      Type.Boolean({
        description: 'When true, French tax reporting extras are enabled',
        examples: [false],
      }),
    ),
    france_reporting_schedule: Type.Optional(
      Type.String({
        description: 'The French reporting schedule. ten_day or monthly',
        examples: ['ten_day'],
      }),
    ),
    brevo_secret: Type.Optional(
      Type.String({ description: 'The Brevo API key used to send emails' }),
    ),
    client_portal_enable_uploads: Type.Optional(
      Type.Boolean({ description: 'Whether clients can upload documents in the client portal' }),
    ),
    credit_design_id: Type.Optional(
      Type.String({ description: 'The hashed id of the default credit design' }),
    ),
    delivery_note_design_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the template design (a design with is_template set) used to render the delivery note PDF. When it is empty or not a template, the built-in layout is used',
      }),
    ),
    e_expense_forward_email: Type.Optional(
      Type.String({
        description:
          'Email address received e-expenses are forwarded to, for a processing service such as Yuki or WinAuditor',
      }),
    ),
    e_invoice_forward_email: Type.Optional(
      Type.String({
        description:
          'Email address sent e-invoices are forwarded to, for a processing service such as Yuki or WinAuditor',
      }),
    ),
    e_quote_type: Type.Optional(
      Type.String({ description: 'The e-quote standard, for example OrderX_Comfort' }),
    ),
    email_quote_subject_reminder1: Type.Optional(
      Type.String({
        description:
          'Subject line of the first quote reminder email. Empty uses the built-in default subject; template variables such as $number are replaced',
      }),
    ),
    email_quote_template_reminder1: Type.Optional(
      Type.String({
        description:
          'Body of the first quote reminder email. Empty uses the built-in default template; template variables such as $number are replaced',
      }),
    ),
    email_subject_credit: Type.Optional(
      Type.String({
        description:
          'Subject line of the email sent with a credit. Empty uses the built-in default subject; template variables such as $number are replaced',
      }),
    ),
    email_subject_payment_failed: Type.Optional(
      Type.String({
        description:
          'Subject line of the email sent when a payment fails. Empty uses the built-in default subject; template variables such as $number are replaced',
      }),
    ),
    email_subject_payment_partial: Type.Optional(
      Type.String({
        description:
          'Subject line of the email sent when a partial payment is received. Empty uses the built-in default subject; template variables such as $number are replaced',
      }),
    ),
    email_template_credit: Type.Optional(
      Type.String({
        description:
          'Body of the email sent with a credit. Empty uses the built-in default template; template variables such as $number are replaced',
      }),
    ),
    email_template_payment_failed: Type.Optional(
      Type.String({
        description:
          'Body of the email sent when a payment fails. Empty uses the built-in default template; template variables such as $number are replaced',
      }),
    ),
    email_template_payment_partial: Type.Optional(
      Type.String({
        description:
          'Body of the email sent when a partial payment is received. Empty uses the built-in default template; template variables such as $number are replaced',
      }),
    ),
    enable_client_profile_update: Type.Optional(
      Type.Boolean({
        description: "Whether contacts can edit the client's details in the client portal",
      }),
    ),
    enable_quote_reminder1: Type.Optional(
      Type.Boolean({ description: 'Whether the first quote reminder is sent' }),
    ),
    enable_rappen_rounding: Type.Optional(
      Type.Boolean({
        description:
          'Whether invoice totals are rounded to the nearest 0.05 (Swiss Rappen rounding)',
      }),
    ),
    id_number: Type.Optional(
      Type.String({
        description: "The company's registration number, shown on documents as $company.id_number",
      }),
    ),
    late_fee_percent1: Type.Optional(
      Type.Integer({
        description: 'The late fee added with the first reminder, as a percentage of the balance',
      }),
    ),
    late_fee_percent2: Type.Optional(
      Type.Integer({
        description: 'The late fee added with the second reminder, as a percentage of the balance',
      }),
    ),
    late_fee_percent3: Type.Optional(
      Type.Integer({
        description: 'The late fee added with the third reminder, as a percentage of the balance',
      }),
    ),
    merge_e_invoice_to_pdf: Type.Optional(
      Type.Boolean({ description: 'Whether the e-invoice XML is embedded in the PDF' }),
    ),
    page_layout: Type.Optional(
      Type.String({ description: 'The PDF page orientation, portrait or landscape' }),
    ),
    payment_email_all_contacts: Type.Optional(
      Type.Boolean({ description: 'Whether the payment email is sent to all contacts' }),
    ),
    payment_flow: Type.Optional(
      Type.String({ description: 'The client portal payment flow, smooth or default' }),
    ),
    payment_receipt_design_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the template design (a design with is_template set) used to render the payment receipt PDF attached to the payment email. When it is empty or not a template, the built-in layout is used',
      }),
    ),
    payment_refund_design_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the template design (a design with is_template set) used to render the refund receipt PDF attached to the refund email. When it is empty or not a template, the built-in layout is used',
      }),
    ),
    pdf_variables: Type.Optional(
      Type.Any({ description: 'The fields shown in each section of the PDF' }),
    ),
    portal_custom_css: Type.Optional(
      Type.String({ description: 'Custom CSS for the client portal' }),
    ),
    portal_custom_footer: Type.Optional(
      Type.String({ description: 'Custom footer HTML for the client portal' }),
    ),
    portal_custom_head: Type.Optional(
      Type.String({ description: 'Custom HTML added to the head of the client portal' }),
    ),
    portal_custom_js: Type.Optional(
      Type.String({ description: 'Custom JavaScript for the client portal' }),
    ),
    preference_product_notes_for_html_view: Type.Optional(
      Type.Boolean({
        description:
          'Whether the item description is shown instead of the item title in the HTML view of an invoice',
      }),
    ),
    project_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for project numbers' }),
    ),
    project_number_pattern: Type.Optional(
      Type.String({ description: 'Allows customisation of the project number pattern' }),
    ),
    quote_late_fee_amount1: Type.Optional(
      Type.Integer({ description: 'Stored only: no late fee is added to quotes' }),
    ),
    quote_late_fee_percent1: Type.Optional(
      Type.Integer({ description: 'Stored only: no late fee is added to quotes' }),
    ),
    quote_num_days_reminder1: Type.Optional(
      Type.Integer({
        description:
          'The number of days before or after the date chosen by quote_schedule_reminder1 that the first quote reminder is sent',
      }),
    ),
    quote_schedule_reminder1: Type.Optional(
      Type.String({
        description:
          'When the first quote reminder is sent: before_valid_until_date, after_valid_until_date or after_quote_date',
      }),
    ),
    recurring_expense_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for recurring expense numbers' }),
    ),
    recurring_expense_number_pattern: Type.Optional(
      Type.String({ description: 'Allows customisation of the recurring expense number pattern' }),
    ),
    recurring_number_prefix: Type.Optional(
      Type.String({
        description: 'A prefix added to the numbers of invoices generated by recurring invoices',
      }),
    ),
    recurring_quote_number_counter: Type.Optional(
      Type.Integer({ description: 'The incrementing counter for recurring quote numbers' }),
    ),
    recurring_quote_number_pattern: Type.Optional(
      Type.String({ description: 'Allows customisation of the recurring quote number pattern' }),
    ),
    ses_access_key: Type.Optional(Type.String({ description: 'The Amazon SES access key id' })),
    ses_from_address: Type.Optional(
      Type.String({ description: 'The Amazon SES sending address, must be verified in AWS' }),
    ),
    ses_region: Type.Optional(
      Type.String({ description: 'The Amazon SES region, for example us-east-1' }),
    ),
    ses_secret_key: Type.Optional(Type.String({ description: 'The Amazon SES secret key' })),
    ses_topic_arn: Type.Optional(
      Type.String({ description: 'The Amazon SES topic ARN, only needed for webhook tracking' }),
    ),
    show_pdfhtml_on_mobile: Type.Optional(
      Type.Boolean({
        description:
          'Whether the client portal shows invoices as HTML instead of the PDF on mobile devices',
      }),
    ),
    skip_automatic_email_with_peppol: Type.Optional(
      Type.Boolean({
        description:
          'Whether invoices generated by recurring invoices and sent through PEPPOL are not also emailed to the client',
      }),
    ),
    statement_design_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the template design (a design with is_template set) used to render the client statement PDF. When it is empty or not a template, the built-in layout is used',
      }),
    ),
    task_round_to_nearest: Type.Optional(
      Type.Integer({ description: 'The interval in seconds task times are rounded to' }),
    ),
    task_round_up: Type.Optional(
      Type.Boolean({ description: 'Whether task times are rounded up, otherwise down' }),
    ),
    unlock_invoice_documents_after_payment: Type.Optional(
      Type.Boolean({
        description:
          "Whether the invoice's documents are made public, and so visible to the client, once the invoice is paid",
      }),
    ),
    use_unapplied_payment: Type.Optional(
      Type.String({
        description:
          "Whether auto billing first uses the client's unapplied payments: always, option or off",
      }),
    ),
  },
  { ref: 'CompanySettings' },
)

export type CompanySettings = Static<typeof CompanySettingsSchema>

export const CompanyUserRefSchema = Type.Object(
  {
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the company user was created, as a Unix timestamp in seconds',
      }),
    ),
    ninja_portal_url: Type.Optional(
      Type.String({ description: 'The URL of the Invoice Ninja account portal' }),
    ),
    notifications: Type.Optional(
      Type.Any({ description: 'The notification preferences of the user in this company' }),
    ),
    permissions_updated_at: Type.Optional(
      Type.Integer({
        description:
          "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
      }),
    ),
    permissions: Type.Optional(
      Type.String({
        description: 'The user permissions for this company in a comma separated list',
        examples: ['create_invoice,create_client,view_client'],
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Settings that are used for the flutter applications to store user preferences / metadata',
          readOnly: true,
        },
      ),
    ),
    react_settings: Type.Optional(
      Type.Object(
        {},
        { description: 'Dedicated settings object for the react web application', readOnly: true },
      ),
    ),
    flutter_settings: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
          readOnly: true,
        },
      ),
    ),
    is_owner: Type.Optional(
      Type.Boolean({
        description: 'Determines whether the user owns this company',
        examples: [true],
        readOnly: true,
      }),
    ),
    is_admin: Type.Optional(
      Type.Boolean({
        description: 'Determines whether the user is the admin of this company',
        examples: [true],
        readOnly: true,
      }),
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description: 'Determines whether the users access to this company has been locked',
        examples: [true],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The last time the record was modified, format Unix Timestamp',
        examples: [1231232312321],
      }),
    ),
  },
  { ref: 'CompanyUserRef' },
)

export type CompanyUserRef = Static<typeof CompanyUserRefSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the user',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'The first name of the user', examples: ['Brad'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'The last name of the user', examples: ['Pitt'] }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The users email address', examples: ['brad@pitt.com'] }),
    ),
    phone: Type.Optional(
      Type.String({ description: 'The users phone number', examples: ['555-1233-23232'] }),
    ),
    signature: Type.Optional(
      Type.String({ description: 'The users sign off signature', examples: ['Have a nice day!'] }),
    ),
    oauth_provider_id: Type.Optional(
      Type.String({ description: 'The oauth entity id', examples: ['google'], readOnly: true }),
    ),
    language_id: Type.Optional(
      Type.String({ description: 'The language id of the user', examples: ['1'] }),
    ),
    verified_phone_number: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag if the user has their phone verified. Required to settings up 2FA',
        examples: [true],
        readOnly: true,
      }),
    ),
    has_password: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the user has a password',
        examples: [true],
        readOnly: true,
      }),
    ),
    last_confirmed_email_address: Type.Optional(
      Type.String({
        description: 'The last confirmed email address of the user',
        examples: ['bob@gmail.com'],
        readOnly: true,
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['$1000'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['Custom value 4'] }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the user has been deleted',
        examples: [true],
        readOnly: true,
      }),
    ),
    google_2fa_secret: Type.Optional(
      Type.Boolean({
        description: 'Whether the user has two factor authentication enabled',
        examples: [false],
        readOnly: true,
      }),
    ),
    passkey_enabled: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag if passkey auth is enabled for this user',
        examples: [true],
        readOnly: true,
      }),
    ),
    passkey_count: Type.Optional(
      Type.Integer({
        description: 'The number of registered passkeys for this user',
        examples: [2],
        readOnly: true,
      }),
    ),
    company_user: Type.Optional(CompanyUserRefSchema),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'When the user was created, as a Unix timestamp in seconds' }),
    ),
    email_verified_at: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
        }),
        Type.Null(),
      ]),
    ),
    last_login: Type.Optional(
      Type.Integer({
        description: 'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
      }),
    ),
    oauth_user_token: Type.Optional(
      Type.String({
        description: 'Masked as *** when an OAuth token is stored, otherwise an empty string',
      }),
    ),
    referral_code: Type.Optional(
      Type.String({
        description:
          'The code that new accounts sign up with to be counted as referred by this user',
      }),
    ),
    referral_meta: Type.Optional(
      Type.Any({
        description: 'The number of accounts the user referred, by plan: free, pro and enterprise',
      }),
    ),
    settings: Type.Optional(
      Type.Any({
        description:
          "The user's settings, currently calendar_connection with the status and email of the connected calendar",
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the user was last changed, as a Unix timestamp in seconds',
      }),
    ),
    user_logged_in_notification: Type.Optional(
      Type.Boolean({
        description: 'Whether the user is emailed when they log in from a new IP address',
      }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const RecurringInvoiceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the recurring invoice',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['Opnel5aKBz'] }),
    ),
    status_id: Type.Optional(
      Type.String({ description: 'The invoice status variable', examples: ['4'] }),
    ),
    frequency_id: Type.Optional(
      Type.String({ description: 'The recurring invoice frequency', examples: ['4'] }),
    ),
    remaining_cycles: Type.Optional(
      Type.Integer({ description: 'The number of invoices left to be generated', examples: [4] }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'The recurringinvoice number - is a unique alpha numeric number per invoice per company',
        examples: ['INV_101'],
      }),
    ),
    po_number: Type.Optional(
      Type.String({
        description: 'The purchase order associated with this recurring invoice',
        examples: ['PO-1234'],
      }),
    ),
    terms: Type.Optional(
      Type.String({ description: 'The invoice terms', examples: ['These are invoice terms'] }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'The public notes of the invoice',
        examples: ['These are some public notes'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'The private notes of the invoice',
        examples: ['These are some private notes'],
      }),
    ),
    footer: Type.Optional(Type.String({ description: 'The invoice footer notes', examples: [''] })),
    custom_value1: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['2022-10-01'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Something custom'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A custom field value', examples: [''] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A custom field value', examples: [''] }),
    ),
    tax_name1: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_name2: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_rate1: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    tax_rate2: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    tax_name3: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_rate3: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    total_taxes: Type.Optional(
      Type.Number({ description: 'The total taxes for the invoice', examples: [10] }),
    ),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the invoice',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The invoice amount', examples: [10] })),
    balance: Type.Optional(Type.Number({ description: 'The invoice balance', examples: [10] })),
    paid_to_date: Type.Optional(
      Type.Number({ description: 'The amount paid on the invoice to date', examples: [10] }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'The invoice discount, can be an amount or a percentage',
        examples: [10],
      }),
    ),
    partial: Type.Optional(
      Type.Number({ description: 'The deposit/partial amount', examples: [10] }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Flag determining if the discount is an amount or a percentage',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Defines if the invoice has been deleted', examples: [true] }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Defines the type of taxes used as either inclusive or exclusive',
        examples: [true],
      }),
    ),
    date: Type.Optional(
      Type.String({
        description: 'The date of the recurring invoice, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    last_sent_date: Type.Optional(
      Type.String({
        description:
          'The date the last invoice was generated and sent, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    next_send_date: Type.Optional(
      Type.String({
        description:
          'The date the next invoice is generated, in the client time zone, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    partial_due_date: Type.Optional(
      Type.String({
        description: 'The due date for the deposit/partial amount, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        description:
          'The due date of the recurring invoice, an empty string when not set. The generated invoices get their due date from due_date_days',
        examples: ['1994-07-30'],
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    archived_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    custom_surcharge1: Type.Optional(
      Type.Number({ description: 'First Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge2: Type.Optional(
      Type.Number({ description: 'Second Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge3: Type.Optional(
      Type.Number({ description: 'Third Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge4: Type.Optional(
      Type.Number({ description: 'Fourth Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge_tax1: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax2: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax3: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax4: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    location_id: Type.Optional(
      Type.String({
        description: 'The client location id that this invoice relates to',
        examples: ['Opnel5aKBz'],
      }),
    ),
    auto_bill: Type.Optional(
      Type.String({ description: 'Auto-billing configuration setting', examples: ['always'] }),
    ),
    auto_bill_enabled: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether auto-billing is enabled',
        examples: [true],
      }),
    ),
    design_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the design template used for this recurring invoice',
        examples: ['Opnel5aKBz'],
      }),
    ),
    due_date_days: Type.Optional(
      Type.String({
        description:
          "The day of the month the invoices are due, 'terms' to use the payment terms or 'on_receipt'",
        examples: ['terms'],
      }),
    ),
    e_invoice: Type.Optional(Type.Any({ description: 'E-invoice configuration and data' })),
    exchange_rate: Type.Optional(
      Type.Number({ description: 'The exchange rate used for currency conversion', examples: [1] }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the project associated with this recurring invoice',
        examples: ['Opnel5aKBz'],
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the vendor associated with this recurring invoice',
        examples: ['Opnel5aKBz'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    entity_type: Type.Optional(
      Type.String({ description: 'The entity type identifier returned by the API' }),
    ),
    has_tasks: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    has_expenses: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the recurring invoice was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, {
        description: 'The documents attached to the recurring invoice',
      }),
    ),
    invitations: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The invitations of the recurring invoice' }),
    ),
    next_send_datetime: Type.Optional(
      Type.String({
        description:
          'The date and time the next invoice is generated, in UTC (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      }),
    ),
    recurring_dates: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'The upcoming dates a new invoice is created on, only returned with ?show_dates=true; otherwise an empty array',
      }),
    ),
    subscription_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the subscription that created the recurring invoice',
      }),
    ),
  },
  { ref: 'RecurringInvoice' },
)

export type RecurringInvoice = Static<typeof RecurringInvoiceSchema>

export const InvoiceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The invoice hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['Opnel5aKBz'] }),
    ),
    status_id: Type.Optional(
      Type.String({ description: 'The invoice status variable', examples: ['4'] }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'The invoice number - is a unique alpha numeric number per invoice per company',
        examples: ['INV_101'],
      }),
    ),
    po_number: Type.Optional(
      Type.String({
        description: 'The purchase order associated with this invoice',
        examples: ['PO-1234'],
      }),
    ),
    terms: Type.Optional(
      Type.String({ description: 'The invoice terms', examples: ['These are invoice terms'] }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'The public notes of the invoice',
        examples: ['These are some public notes'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'The private notes of the invoice',
        examples: ['These are some private notes'],
      }),
    ),
    footer: Type.Optional(Type.String({ description: 'The invoice footer notes', examples: [''] })),
    custom_value1: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['2022-10-01'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Something custom'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A custom field value', examples: [''] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A custom field value', examples: [''] }),
    ),
    tax_name1: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_name2: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_rate1: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    tax_rate2: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    tax_name3: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_rate3: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    total_taxes: Type.Optional(
      Type.Number({ description: 'The total taxes for the invoice', examples: [10] }),
    ),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the invoice',
      }),
    ),
    invitations: Type.Optional(
      Type.Array(InvoiceInvitationSchema, {
        description: 'An array of objects which define the invitations of the invoice',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The invoice amount', examples: [10] })),
    balance: Type.Optional(Type.Number({ description: 'The invoice balance', examples: [10] })),
    paid_to_date: Type.Optional(
      Type.Number({ description: 'The amount paid on the invoice to date', examples: [10] }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'The invoice discount, can be an amount or a percentage',
        examples: [10],
      }),
    ),
    partial: Type.Optional(
      Type.Number({ description: 'The deposit/partial amount', examples: [10] }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Flag determining if the discount is an amount or a percentage',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Defines if the invoice has been deleted', examples: [true] }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Defines the type of taxes used as either inclusive or exclusive',
        examples: [true],
      }),
    ),
    date: Type.Optional(
      Type.String({ format: 'date', description: 'The Invoice Date', examples: ['1994-07-30'] }),
    ),
    last_sent_date: Type.Optional(
      Type.String({
        description:
          'The last date the invoice was sent out (YYYY-MM-DD), an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    next_send_date: Type.Optional(
      Type.String({
        description: 'The next date a reminder is sent (YYYY-MM-DD), an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    partial_due_date: Type.Optional(
      Type.String({
        description:
          'The due date for the deposit/partial amount (YYYY-MM-DD), an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        description: 'The due date of the invoice (YYYY-MM-DD), an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    archived_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    custom_surcharge1: Type.Optional(
      Type.Number({ description: 'First Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge2: Type.Optional(
      Type.Number({ description: 'Second Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge3: Type.Optional(
      Type.Number({ description: 'Third Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge4: Type.Optional(
      Type.Number({ description: 'Fourth Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge_tax1: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax2: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax3: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax4: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The project associated with this invoice',
        examples: ['Opnel5aKBz'],
      }),
    ),
    auto_bill_enabled: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the invoice is set to auto bill',
        examples: [true],
      }),
    ),
    subscription_id: Type.Optional(
      Type.String({
        description: 'The subscription associated with this invoice',
        examples: ['Opnel5aKBz'],
      }),
    ),
    location_id: Type.Optional(
      Type.String({
        description: 'The client location id that this invoice relates to',
        examples: ['Opnel5aKBz'],
      }),
    ),
    design_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the design template used for this invoice',
        examples: ['Opnel5aKBz'],
      }),
    ),
    e_invoice: Type.Optional(Type.Any({ description: 'E-invoice configuration and data' })),
    recurring_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the recurring invoice that generated this invoice, an empty string when there is none',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, {
        description: 'The documents attached to this invoice',
        readOnly: true,
      }),
    ),
    exchange_rate: Type.Optional(
      Type.Number({ description: 'The exchange rate used for currency conversion', examples: [1] }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the vendor associated with this invoice',
        examples: ['Opnel5aKBz'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    tax_info: Type.Optional(Type.Any({ description: 'Calculated tax data for this entity' })),
    sync: Type.Optional(
      Type.Union([
        Type.Any({ description: 'External accounting sync metadata for this entity' }),
        Type.Null(),
      ]),
    ),
    entity_type: Type.Optional(
      Type.String({ description: 'The entity type identifier returned by the API' }),
    ),
    has_tasks: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    has_expenses: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the invoice was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    backup: Type.Optional(
      Type.Union([Type.Any({ description: 'Invoice backup metadata' }), Type.Null()]),
    ),
    reminder1_sent: Type.Optional(
      Type.String({ description: 'Date the first reminder was sent', examples: ['2024-01-15'] }),
    ),
    reminder2_sent: Type.Optional(
      Type.String({ description: 'Date the second reminder was sent', examples: ['2024-01-22'] }),
    ),
    reminder3_sent: Type.Optional(
      Type.String({ description: 'Date the third reminder was sent', examples: ['2024-01-29'] }),
    ),
    reminder_last_sent: Type.Optional(
      Type.String({ description: 'Date the last reminder was sent', examples: ['2024-01-29'] }),
    ),
    reminder_schedule: Type.Optional(
      Type.String({
        description:
          'A description of the reminder schedule, only returned with ?reminder_schedule=true',
      }),
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description:
          'Whether the invoice is locked by the lock_invoices setting, only returned with ?is_locked=true',
      }),
    ),
    schedule: Type.Optional(
      Type.Array(
        Type.Object({
          date: Type.Optional(
            Type.String({ description: 'The payment date, formatted in the client date format' }),
          ),
          amount: Type.Optional(
            Type.String({ description: 'The formatted amount, or a percentage such as "50 %"' }),
          ),
          auto_bill: Type.Optional(
            Type.Boolean({ description: 'Whether the scheduled payment is auto billed' }),
          ),
        }),
        { description: 'The payment schedule, only returned with ?show_schedule=true' },
      ),
    ),
  },
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const CreditInvitationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The entity invitation hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    client_contact_id: Type.Optional(
      Type.String({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] }),
    ),
    key: Type.Optional(
      Type.String({
        description: 'The invitation key',
        examples: ['Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    link: Type.Optional(
      Type.String({
        description: 'The invitation link',
        examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    sent_date: Type.Optional(
      Type.String({
        description: 'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
        readOnly: true,
      }),
    ),
    viewed_date: Type.Optional(
      Type.String({
        description:
          'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
        readOnly: true,
      }),
    ),
    opened_date: Type.Optional(
      Type.String({
        description:
          'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    email_error: Type.Optional(
      Type.String({
        description: 'The email error',
        examples: ['The email error'],
        readOnly: true,
      }),
    ),
    email_status: Type.Optional(Type.String({ description: 'The email status', readOnly: true })),
    can_sign: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
        examples: [false],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the invitation was created, as a Unix timestamp in seconds',
      }),
    ),
    message_id: Type.Optional(
      Type.String({
        description:
          'The message id the mail provider returned for the last email sent for this invitation',
      }),
    ),
  },
  { ref: 'CreditInvitation' },
)

export type CreditInvitation = Static<typeof CreditInvitationSchema>

export const CreditSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique hashed ID of the credit',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The unique hashed ID of the user associated with the credit',
        examples: ['1a2b3c4d5e'],
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({
        description: 'The unique hashed ID of the assigned user responsible for the credit',
        examples: ['6f7g8h9i0j'],
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description: 'The unique hashed ID of the client associated with the credit',
        examples: ['p1q2r3s4t5'],
      }),
    ),
    status_id: Type.Optional(
      Type.String({
        description: 'The ID representing the current status of the credit',
        examples: ['3'],
      }),
    ),
    invoice_id: Type.Optional(
      Type.String({
        description: 'The unique hashed ID of the linked invoice to which the credit is applied',
        examples: ['u1v2w3x4y5'],
      }),
    ),
    number: Type.Optional(
      Type.String({
        description: 'The unique alphanumeric credit number per company',
        examples: ['QUOTE_101'],
      }),
    ),
    po_number: Type.Optional(
      Type.String({
        description: 'The purchase order number referred to by the credit',
        examples: ['PO_12345'],
      }),
    ),
    terms: Type.Optional(
      Type.String({ description: 'The terms associated with the credit', examples: ['Net 30'] }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'Public notes for the credit',
        examples: ['Thank you for your business.'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'Private notes for internal use, not visible to the client',
        examples: ['Client is requesting a discount.'],
      }),
    ),
    footer: Type.Optional(
      Type.String({
        description: 'The footer text for the credit',
        examples: ['Footer text goes here.'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({
        description: 'Custom value 1 for additional credit information',
        examples: ['Custom data 1'],
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description: 'Custom value 2 for additional credit information',
        examples: ['Custom data 2'],
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description: 'Custom value 3 for additional credit information',
        examples: ['Custom data 3'],
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description: 'Custom value 4 for additional credit information',
        examples: ['Custom data 4'],
      }),
    ),
    tax_name1: Type.Optional(
      Type.String({
        description: 'The name of the first tax applied to the credit',
        examples: ['VAT'],
      }),
    ),
    tax_name2: Type.Optional(
      Type.String({
        description: 'The name of the second tax applied to the credit',
        examples: ['GST'],
      }),
    ),
    tax_rate1: Type.Optional(
      Type.Number({
        description: 'The rate of the first tax applied to the credit',
        examples: [10],
      }),
    ),
    tax_rate2: Type.Optional(
      Type.Number({
        description: 'The rate of the second tax applied to the credit',
        examples: [5],
      }),
    ),
    tax_name3: Type.Optional(
      Type.String({
        description: 'The name of the third tax applied to the credit',
        examples: ['PST'],
      }),
    ),
    tax_rate3: Type.Optional(
      Type.Number({
        description: 'The rate of the third tax applied to the credit',
        examples: [8],
      }),
    ),
    total_taxes: Type.Optional(
      Type.Number({ description: 'The total amount of taxes for the credit', examples: [23] }),
    ),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the credit',
      }),
    ),
    invitations: Type.Optional(
      Type.Array(CreditInvitationSchema, {
        description: 'An array of objects which define the invitations of the credit',
      }),
    ),
    amount: Type.Optional(
      Type.Number({ description: 'The total amount of the credit', examples: [100] }),
    ),
    balance: Type.Optional(
      Type.Number({ description: 'The outstanding balance of the credit', examples: [50] }),
    ),
    paid_to_date: Type.Optional(
      Type.Number({ description: 'The total amount paid to date for the credit', examples: [50] }),
    ),
    discount: Type.Optional(
      Type.Number({ description: 'The discount applied to the credit', examples: [10] }),
    ),
    partial: Type.Optional(
      Type.Number({ description: 'The partial amount applied to the credit', examples: [20] }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the discount applied is a fixed amount or a percentage',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the credit has been deleted',
        examples: [false],
      }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the tax rates applied to the credit are inclusive or exclusive',
        examples: [true],
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date the credit was issued',
        examples: ['1994-07-30'],
      }),
    ),
    last_sent_date: Type.Optional(
      Type.String({
        description: 'The date the credit was last sent out, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    next_send_date: Type.Optional(
      Type.String({
        description:
          'Not used: no reminders are sent for credits, so this is normally an empty string',
        examples: ['1994-07-30'],
      }),
    ),
    partial_due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The due date for the partial amount of the credit',
        examples: ['1994-07-30'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        description:
          'The due date for the total amount of the credit, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp of the last time the credit was updated',
        examples: [1434342123],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp of the last time the credit was archived',
        examples: [1434342123],
      }),
    ),
    custom_surcharge1: Type.Optional(
      Type.Number({ description: 'First custom surcharge amount', examples: [10] }),
    ),
    custom_surcharge2: Type.Optional(
      Type.Number({ description: 'Second Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge3: Type.Optional(
      Type.Number({ description: 'Third Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge4: Type.Optional(
      Type.Number({ description: 'Fourth Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge_tax1: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax2: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax3: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax4: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    location_id: Type.Optional(
      Type.String({
        description: 'The client location id that this invoice relates to',
        examples: ['Opnel5aKBz'],
      }),
    ),
    design_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the design template used for this credit',
        examples: ['Opnel5aKBz'],
      }),
    ),
    exchange_rate: Type.Optional(
      Type.Number({ description: 'The exchange rate used for currency conversion', examples: [1] }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the project associated with this credit',
        examples: ['Opnel5aKBz'],
      }),
    ),
    subscription_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the subscription associated with this credit',
        examples: ['Opnel5aKBz'],
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the vendor associated with this credit',
        examples: ['Opnel5aKBz'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    tax_info: Type.Optional(Type.Any({ description: 'Calculated tax data for this entity' })),
    sync: Type.Optional(
      Type.Union([
        Type.Any({ description: 'External accounting sync metadata for this entity' }),
        Type.Null(),
      ]),
    ),
    entity_type: Type.Optional(
      Type.String({ description: 'The entity type identifier returned by the API' }),
    ),
    has_tasks: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    has_expenses: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Always false in current API versions.',
        examples: [false],
        deprecated: true,
      }),
    ),
    e_invoice: Type.Optional(Type.Any({ description: 'E-invoice configuration and data' })),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the credit was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    backup: Type.Optional(
      Type.Union([Type.Any({ description: 'Invoice backup metadata' }), Type.Null()]),
    ),
    reminder1_sent: Type.Optional(
      Type.String({ description: 'Date the first reminder was sent', examples: ['2024-01-15'] }),
    ),
    reminder2_sent: Type.Optional(
      Type.String({ description: 'Date the second reminder was sent', examples: ['2024-01-22'] }),
    ),
    reminder3_sent: Type.Optional(
      Type.String({ description: 'Date the third reminder was sent', examples: ['2024-01-29'] }),
    ),
    reminder_last_sent: Type.Optional(
      Type.String({ description: 'Date the last reminder was sent', examples: ['2024-01-29'] }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the credit' }),
    ),
  },
  { ref: 'Credit' },
)

export type Credit = Static<typeof CreditSchema>

export const PaymentableSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The paymentable hashed id',
        examples: ['AS3df3A'],
        readOnly: true,
      }),
    ),
    invoice_id: Type.Optional(
      Type.String({ description: 'The invoice hashed id', examples: ['AS3df3A'] }),
    ),
    credit_id: Type.Optional(
      Type.String({ description: 'The credit hashed id', examples: ['AS3df3A'] }),
    ),
    refunded: Type.Optional(
      Type.Number({
        description: 'The amount that has been refunded for this payment',
        examples: [10],
      }),
    ),
    amount: Type.Optional(
      Type.Number({
        description: 'The amount that has been applied to the payment',
        examples: [10],
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    created_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    payment_id: Type.Optional(
      Type.String({ description: 'The hashed id of the payment this allocation belongs to' }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the payment allocation was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
  },
  { ref: 'Paymentable' },
)

export type Paymentable = Static<typeof PaymentableSchema>

export const PaymentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The payment hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['Opnel5aKBz'] }),
    ),
    invitation_id: Type.Optional(
      Type.String({ description: 'The invitation hashed id', examples: ['Opnel5aKBz'] }),
    ),
    client_contact_id: Type.Optional(
      Type.String({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    type_id: Type.Optional(
      Type.String({
        description:
          'The payment type id (see PaymentType for the values), an empty string when not set',
        examples: ['1'],
      }),
    ),
    date: Type.Optional(Type.String({ description: 'The Payment date', examples: ['1-1-2014'] })),
    transaction_reference: Type.Optional(
      Type.String({
        description: 'The transaction reference as defined by the payment gateway',
        examples: ['xcsSxcs124asd'],
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'The private notes of the payment',
        examples: ['The payment was refunded due to error'],
      }),
    ),
    is_manual: Type.Optional(
      Type.Boolean({
        description: 'Flags whether the payment was made manually or processed via a gateway',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Defines if the payment has been deleted', examples: [true] }),
    ),
    amount: Type.Optional(
      Type.Number({ description: 'The amount of this payment', examples: [10] }),
    ),
    refunded: Type.Optional(
      Type.Number({ description: 'The refunded amount of this payment', examples: [10] }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    archived_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    company_gateway_id: Type.Optional(
      Type.String({ description: 'The company gateway id', examples: ['3'] }),
    ),
    paymentables: Type.Optional(
      Type.Array(PaymentableSchema, {
        description: 'The invoices and credits this payment is applied to',
      }),
    ),
    invoices: Type.Optional(Type.Array(InvoicePaymentableSchema, { description: '' })),
    credits: Type.Optional(Type.Array(CreditPaymentableSchema, { description: '' })),
    number: Type.Optional(
      Type.String({
        description:
          'The payment number - is a unique alpha numeric number per payment per company',
        examples: ['PAY_101'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({
        description: 'Custom field for storing additional information',
        examples: ['Payment reference 123'],
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description: 'Custom field for storing additional information',
        examples: ['Approved by John'],
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description: 'Custom field for storing additional information',
        examples: ['Urgent payment'],
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description: 'Custom field for storing additional information',
        examples: ['Q1 2024'],
      }),
    ),
    exchange_currency_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the exchange currency',
        examples: ['2'],
      }),
    ),
    exchange_rate: Type.Optional(
      Type.Number({ description: 'The exchange rate used for currency conversion', examples: [1] }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    applied: Type.Optional(
      Type.Number({
        description: 'The amount of this payment already applied to invoices or credits',
        examples: [50],
        readOnly: true,
      }),
    ),
    transaction_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the related bank transaction',
        examples: ['Opnel5aKBz'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the payment was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    gateway_type_id: Type.Optional(
      Type.String({ description: 'The payment gateway type id', examples: ['1'] }),
    ),
    status_id: Type.Optional(
      Type.String({ description: 'The payment status id', examples: ['4'] }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The project associated with this payment',
        examples: ['Opnel5aKBz'],
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The vendor associated with this payment',
        examples: ['Opnel5aKBz'],
      }),
    ),
    currency_id: Type.Optional(
      Type.String({ description: 'The currency id of the payment', examples: ['1'] }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the payment' }),
    ),
  },
  { ref: 'Payment' },
)

export type Payment = Static<typeof PaymentSchema>

export const ExpenseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The expense hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    project_id: Type.Optional(
      Type.String({ description: 'The associated project_id', examples: ['Opnel5aKBz'] }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['Opnel5aKBz'] }),
    ),
    invoice_id: Type.Optional(
      Type.String({ description: 'The related invoice hashed id', examples: ['Opnel5aKBz'] }),
    ),
    bank_id: Type.Optional(
      Type.String({ description: 'The bank id related to this expense', examples: [''] }),
    ),
    invoice_currency_id: Type.Optional(
      Type.String({ description: 'The currency id of the related invoice', examples: ['1'] }),
    ),
    currency_id: Type.Optional(
      Type.String({ description: 'The currency id of the expense', examples: ['2'] }),
    ),
    payment_type_id: Type.Optional(
      Type.String({ description: 'The payment type id', examples: [''] }),
    ),
    recurring_expense_id: Type.Optional(
      Type.String({
        description: 'The related recurring expense this expense was created from',
        examples: ['Opnel5aKBz'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({ description: 'The private notes of the expense', examples: [''] }),
    ),
    public_notes: Type.Optional(
      Type.String({ description: 'The public notes of the expense', examples: [''] }),
    ),
    transaction_reference: Type.Optional(
      Type.String({ description: 'The transaction references of the expense', examples: [''] }),
    ),
    custom_value1: Type.Optional(Type.String({ description: 'A custom value', examples: [''] })),
    custom_value2: Type.Optional(Type.String({ description: 'A custom value', examples: [''] })),
    custom_value3: Type.Optional(Type.String({ description: 'A custom value', examples: [''] })),
    custom_value4: Type.Optional(Type.String({ description: 'A custom value', examples: [''] })),
    tax_name1: Type.Optional(Type.String({ description: 'Tax Name 1', examples: ['GST'] })),
    tax_name2: Type.Optional(Type.String({ description: 'Tax Name 2', examples: ['VAT'] })),
    tax_name3: Type.Optional(Type.String({ description: 'Tax Name 3', examples: ['IVA'] })),
    tax_rate1: Type.Optional(Type.Number({ description: 'Tax rate 1', examples: [10] })),
    tax_rate2: Type.Optional(Type.Number({ description: 'Tax rate 2', examples: [10] })),
    tax_rate3: Type.Optional(Type.Number({ description: 'Tax rate 3', examples: [10] })),
    amount: Type.Optional(Type.Number({ description: 'The total expense amont', examples: [10] })),
    foreign_amount: Type.Optional(
      Type.Number({ description: 'The total foreign amount of the expense', examples: [10] }),
    ),
    exchange_rate: Type.Optional(
      Type.Number({ description: 'The exchange rate at the time of the expense', examples: [0.8] }),
    ),
    date: Type.Optional(
      Type.String({ description: 'The expense date format Y-m-d', examples: ['2022-12-01'] }),
    ),
    payment_date: Type.Optional(
      Type.String({
        description: 'The date of payment for the expense, format Y-m-d',
        examples: ['2022-12-01'],
      }),
    ),
    should_be_invoiced: Type.Optional(
      Type.Boolean({
        description: 'Flag whether the expense should be invoiced',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean determining whether the expense has been deleted',
        examples: [true],
      }),
    ),
    invoice_documents: Type.Optional(
      Type.Boolean({
        description: 'Passing the expense documents over to the invoice',
        examples: [true],
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    archived_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    calculate_tax_by_amount: Type.Optional(
      Type.Boolean({
        description:
          'Flag indicating whether to calculate tax based on amount rather than percentage',
        examples: [true],
      }),
    ),
    category_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the expense category',
        examples: ['Opnel5aKBz'],
      }),
    ),
    number: Type.Optional(
      Type.String({
        description: 'The unique number assigned to this expense',
        examples: ['EXP-0001'],
      }),
    ),
    tax_amount1: Type.Optional(
      Type.Number({ description: 'The amount of the first tax', examples: [10] }),
    ),
    tax_amount2: Type.Optional(
      Type.Number({ description: 'The amount of the second tax', examples: [5] }),
    ),
    tax_amount3: Type.Optional(
      Type.Number({ description: 'The amount of the third tax', examples: [2.5] }),
    ),
    transaction_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the transaction',
        examples: ['txn_1234567890'],
      }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether taxes are included in the price',
        examples: [true],
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the vendor associated with this expense',
        examples: ['Opnel5aKBz'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    expense_currency_id: Type.Optional(
      Type.String({
        description: 'The currency id of the expense (alias of currency_id)',
        examples: ['2'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the expense was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    entity_type: Type.Optional(
      Type.String({
        description: 'The entity type identifier returned by the API',
        examples: ['expense'],
      }),
    ),
    e_invoice: Type.Optional(Type.Any({ description: 'E-invoice configuration and data' })),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the expense' }),
    ),
  },
  { ref: 'Expense' },
)

export type Expense = Static<typeof ExpenseSchema>

export const ProjectSchema = Type.Object(
  {
    id: Type.String({
      description: 'The project hashed id',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    }),
    user_id: Type.String({ description: 'The user hashed id', examples: ['Opnel5aKBz'] }),
    assigned_user_id: Type.Optional(
      Type.String({
        description: 'The assigned user identifier associated with the project',
        examples: ['Opnel5aKBz'],
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description: 'The client identifier associated with the project',
        examples: ['Opnel5aKBz'],
      }),
    ),
    name: Type.String({ description: 'The name of the project', examples: ['New Project'] }),
    task_rate: Type.Number({
      description: 'The default rate per task for the project',
      examples: [10],
    }),
    due_date: Type.Optional(
      Type.String({
        description: 'The due date for the project, an empty string when not set',
        examples: ['2019-01-01'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({ description: 'Private notes associated with the project' }),
    ),
    budgeted_hours: Type.Number({ description: 'The number of budgeted hours for the project' }),
    custom_value1: Type.Optional(Type.String({ description: 'Custom value field 1' })),
    custom_value2: Type.Optional(Type.String({ description: 'Custom value field 2' })),
    custom_value3: Type.Optional(Type.String({ description: 'Custom value field 3' })),
    custom_value4: Type.Optional(Type.String({ description: 'Custom value field 4' })),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp of the project creation',
        examples: [134341234234],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp of the last project update',
        examples: [134341234234],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp of the project deletion',
        examples: [134341234234],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({ description: 'Public notes associated with the project' }),
    ),
    is_deleted: Type.Boolean({ description: 'A flag indicating if the project is deleted' }),
    number: Type.Optional(Type.String({ description: 'The project number' })),
    color: Type.String({ description: 'The color associated with the project' }),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to the project' }),
    ),
    current_hours: Type.Optional(
      Type.Integer({
        description: 'Logged hours currently recorded against the project',
        examples: [12],
        readOnly: true,
      }),
    ),
    budgeted_amount: Type.Optional(
      Type.Number({
        description: 'The budgeted monetary amount for the project',
        examples: [5000],
      }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the project' }),
    ),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const TaskSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the task',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the user who created the task',
        examples: ['Opnel5aKBz'],
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user of the task', examples: ['Opnel5aKBz'] }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The hashed if of the client', examples: ['Opnel5aKBz'] }),
    ),
    invoice_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the invoice associated with the task',
        examples: ['Opnel5aKBz'],
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the project associated with the task',
        examples: ['Opnel5aKBz'],
      }),
    ),
    number: Type.Optional(
      Type.String({ description: 'The number of the task', examples: ['TASK-123'] }),
    ),
    time_log: Type.Optional(
      Type.String({
        description: 'An array of unix time stamps defining the start and end times of the task',
        examples: ['[[1,2],[3,4]]'],
      }),
    ),
    is_running: Type.Optional(
      Type.Boolean({ description: 'Determines if the task is still running', examples: [true] }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the task has been deleted',
        examples: [true],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The task description', examples: ['A wonder task to work on'] }),
    ),
    duration: Type.Optional(
      Type.Integer({ description: 'The task duration in seconds', examples: [3600] }),
    ),
    due_date: Type.Optional(
      Type.String({
        description: 'The due date of the task, an empty string when not set',
        examples: ['2024-01-31'],
      }),
    ),
    estimated_duration: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The estimated duration of the task in seconds, null when not set',
          examples: [7200],
        }),
        Type.Null(),
      ]),
    ),
    rate: Type.Optional(Type.Number({ description: 'The task rate', examples: [10] })),
    custom_value1: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['2022-10-10'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['$1100'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['I need help'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['INV-3343'] }),
    ),
    is_date_based: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the task is date based',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    meta: Type.Optional(
      Type.Any({
        description:
          'Calendar sync data: calendar_event_id, the id of the calendar event linked to the task. An empty object when there is none',
      }),
    ),
    status_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the task status',
        examples: ['Opnel5aKBz'],
      }),
    ),
    status_order: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Sort order for status display, null when the task has not been sorted',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    status_sort_order: Type.Optional(
      Type.Integer({ description: 'Alternative sort order for status', examples: [1] }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to the task' }),
    ),
    date: Type.Optional(
      Type.String({
        description:
          "The date the task's first time log starts (YYYY-MM-DD), an empty string when the task has no time log",
        examples: ['2024-01-15'],
      }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the task' }),
    ),
    project: Type.Optional(ProjectSchema),
  },
  { ref: 'Task' },
)

export type Task = Static<typeof TaskSchema>

export const VendorSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the vendor. This is a unique identifier for the vendor.',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the user who created the vendor. This is a unique identifier for the user.',
        examples: ['Opnel5aKBz'],
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the assigned user to this vendor. This is a unique identifier for the user.',
        examples: ['Opnel5aKBz'],
      }),
    ),
    contacts: Type.Optional(
      Type.Array(VendorContactSchema, {
        description: 'An array of contacts associated with the vendor.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the vendor.', examples: ['Harry cafe de wheels'] }),
    ),
    classification: Type.Optional(
      Type.String({ description: 'The classification of the vendor.', examples: ['individual'] }),
    ),
    website: Type.Optional(
      Type.String({ description: 'The website of the vendor.', examples: ['www.harry.com'] }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description:
          'The private notes of the vendor. These notes are only visible to users with appropriate permissions.',
        examples: ['Shhh, do not tell the vendor'],
      }),
    ),
    address1: Type.Optional(
      Type.String({ description: "The first line of the vendor's address.", examples: [''] }),
    ),
    address2: Type.Optional(
      Type.String({ description: "The second line of the vendor's address.", examples: [''] }),
    ),
    city: Type.Optional(
      Type.String({ description: "The city of the vendor's address.", examples: [''] }),
    ),
    state: Type.Optional(
      Type.String({ description: "The state of the vendor's address.", examples: [''] }),
    ),
    postal_code: Type.Optional(
      Type.String({ description: "The postal code of the vendor's address.", examples: [''] }),
    ),
    phone: Type.Optional(
      Type.String({ description: 'The phone number of the vendor.', examples: ['555-3434-3434'] }),
    ),
    country_id: Type.Optional(
      Type.String({
        description: 'The country id of the vendor. This is a unique identifier for the country.',
        examples: [''],
      }),
    ),
    currency_id: Type.Optional(
      Type.String({
        description: 'The currency id of the vendor. This is a unique identifier for the currency.',
        examples: ['4'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({
        description: 'The value of the first custom field for the vendor.',
        examples: [''],
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description: 'The value of the second custom field for the vendor.',
        examples: [''],
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description: 'The value of the third custom field for the vendor.',
        examples: [''],
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description: 'The value of the fourth custom field for the vendor.',
        examples: [''],
      }),
    ),
    vat_number: Type.Optional(
      Type.String({ description: 'The VAT number of the vendor.', examples: [''] }),
    ),
    id_number: Type.Optional(
      Type.String({ description: 'The ID number of the vendor.', examples: [''] }),
    ),
    number: Type.Optional(
      Type.String({ description: 'The number of the vendor', examples: ['11234'] }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the vendor has been deleted',
        examples: [true],
      }),
    ),
    language_id: Type.Optional(
      Type.String({
        description: 'The language id of the vendor. This is a unique identifier for the language.',
        examples: ['1'],
      }),
    ),
    last_login: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234], readOnly: true }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The display name of the vendor.',
        examples: ['Bob the vendor'],
        readOnly: true,
      }),
    ),
    is_tax_exempt: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether the vendor is exempt from taxes',
        examples: [false],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'Notes that are visible to the vendor',
        examples: ['These are public notes visible to vendors'],
      }),
    ),
    routing_id: Type.Optional(
      Type.String({
        description: 'The routing identifier for e-invoicing',
        examples: ['0088:12345678901'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the vendor was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the vendor' }),
    ),
  },
  { ref: 'Vendor' },
)

export type Vendor = Static<typeof VendorSchema>

export const ActivitySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The id field of the activity',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    activity_type_id: Type.Optional(
      Type.String({ description: 'The activity type id', examples: ['Opnel5aKBz'] }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['Opnel5aKBz'] }),
    ),
    company_id: Type.Optional(
      Type.String({ description: 'The company hashed id', examples: ['Opnel5aKBz'] }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    invoice_id: Type.Optional(
      Type.String({ description: 'The invoice hashed id', examples: ['Opnel5aKBz'] }),
    ),
    payment_id: Type.Optional(
      Type.String({ description: 'The payment hashed id', examples: ['Opnel5aKBz'] }),
    ),
    credit_id: Type.Optional(
      Type.String({ description: 'The credit hashed id', examples: ['Opnel5aKBz'] }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Unixtimestamp the last time the record was updated',
        examples: [343421434],
      }),
    ),
    expense_id: Type.Optional(
      Type.String({ description: 'The expense hashed id', examples: ['Opnel5aKBz'] }),
    ),
    is_system: Type.Optional(
      Type.Boolean({
        description: 'Defines is the activity was performed by the system',
        examples: [true],
      }),
    ),
    contact_id: Type.Optional(
      Type.String({ description: 'The contact hashed id', examples: ['Opnel5aKBz'] }),
    ),
    task_id: Type.Optional(
      Type.String({ description: 'The task hashed id', examples: ['Opnel5aKBz'] }),
    ),
    notes: Type.Optional(Type.String({ description: 'Activity Notes', examples: ['Opnel5aKBz'] })),
    token_id: Type.Optional(
      Type.String({
        description: 'The hashed ID of the token who performed the action',
        examples: ['Opnel5aKBz'],
      }),
    ),
    ip: Type.Optional(
      Type.String({
        description: 'The IP Address of the user who performed the action',
        examples: ['192.168.1.252'],
      }),
    ),
    user: Type.Optional(UserSchema),
    client: Type.Optional(ClientSchema),
    contact: Type.Optional(ClientContactSchema),
    recurring_invoice: Type.Optional(RecurringInvoiceSchema),
    invoice: Type.Optional(InvoiceSchema),
    credit: Type.Optional(CreditSchema),
    quote: Type.Optional(QuoteSchema),
    payment: Type.Optional(PaymentSchema),
    expense: Type.Optional(ExpenseSchema),
    task: Type.Optional(TaskSchema),
    purchase_order: Type.Optional(PurchaseOrderSchema),
    vendor: Type.Optional(VendorSchema),
    vendor_contact: Type.Optional(VendorContactSchema),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the activity was created, as a Unix timestamp in seconds',
      }),
    ),
    purchase_order_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the purchase order, an empty string when not related',
      }),
    ),
    quote_id: Type.Optional(
      Type.String({ description: 'The hashed id of the quote, an empty string when not related' }),
    ),
    recurring_expense_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the recurring expense, an empty string when not related',
      }),
    ),
    recurring_invoice_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the recurring invoice, an empty string when not related',
      }),
    ),
    vendor_contact_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the vendor contact, an empty string when not related',
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({ description: 'The hashed id of the vendor, an empty string when not related' }),
    ),
  },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const BTRulesSchema = Type.Object(
  {
    data_key: Type.Optional(
      Type.String({ description: 'The key to search', examples: ['description,amount'] }),
    ),
    operator: Type.Optional(
      Type.String({ description: 'The operator flag of the search', examples: ['>'] }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value to search for', examples: ['bob'] }),
    ),
    search_key: Type.Optional(
      Type.String({
        description:
          'The transaction field a debit rule matches: description, amount, participant or participant_name. Credit rules match on value instead',
      }),
    ),
  },
  { ref: 'BTRules' },
)

export type BTRules = Static<typeof BTRulesSchema>

export const BankTransactionRuleSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The bank transaction rules hashed id',
        examples: ['AS3df3A'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the transaction', examples: ['Rule 1'] }),
    ),
    rules: Type.Optional(
      Type.Array(BTRulesSchema, {
        description: 'A mapped collection of the sub rules for the BankTransactionRule',
      }),
    ),
    auto_convert: Type.Optional(
      Type.Boolean({
        description: 'Flags whether the rule converts the transaction automatically',
        examples: [true],
      }),
    ),
    matches_on_all: Type.Optional(
      Type.Boolean({
        description: 'Flags whether all subrules are required for the match',
        examples: [true],
      }),
    ),
    applies_to: Type.Optional(
      Type.String({
        description: 'Flags whether the rule applies to a CREDIT or DEBIT',
        examples: ['CREDIT'],
      }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['AS3df3A'] }),
    ),
    vendor_id: Type.Optional(
      Type.String({ description: 'The vendor hashed id', examples: ['AS3df3A'] }),
    ),
    category_id: Type.Optional(
      Type.String({ description: 'The category hashed id', examples: ['AS3df3A'] }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the bank transaction rule was created, as a Unix timestamp in seconds',
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the bank transaction rule has been deleted' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
      }),
    ),
  },
  { ref: 'BankTransactionRule' },
)

export type BankTransactionRule = Static<typeof BankTransactionRuleSchema>

export const BankTransactionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The bank integration hashed id',
        examples: ['AS3df3A'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['AS3df3A'] }),
    ),
    transaction_id: Type.Optional(
      Type.Integer({ description: 'The id of the transaction rule', examples: [343434] }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The transaction amount', examples: [10] })),
    currency_id: Type.Optional(
      Type.String({ description: 'The currency ID of the currency', examples: ['1'] }),
    ),
    account_type: Type.Optional(
      Type.String({ description: 'The account type', examples: ['creditCard'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the transaction',
        examples: ['Potato purchases for kevin'],
      }),
    ),
    category_id: Type.Optional(Type.Integer({ description: 'The category id', examples: [1] })),
    category_type: Type.Optional(
      Type.String({ description: 'The category description', examples: ['Expenses'] }),
    ),
    base_type: Type.Optional(
      Type.String({ description: 'Either CREDIT or DEBIT', examples: ['CREDIT'] }),
    ),
    date: Type.Optional(
      Type.String({ description: 'The date of the transaction', examples: ['2022-09-01'] }),
    ),
    bank_account_id: Type.Optional(
      Type.Integer({ description: 'The ID number of the bank account', examples: [1] }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    bank_integration_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the bank account (bank integration) the transaction was imported from',
        examples: ['AS3df3A'],
      }),
    ),
    ninja_category_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the mapped Invoice Ninja expense category',
        examples: ['Opnel5aKBz'],
      }),
    ),
    status_id: Type.Optional(
      Type.String({ description: 'The bank transaction status id', examples: ['1'] }),
    ),
    participant: Type.Optional(
      Type.String({
        description: 'The counterparty account identifier from the bank feed',
        examples: ['DE89370400440532013000'],
      }),
    ),
    participant_name: Type.Optional(
      Type.String({
        description: 'The counterparty name from the bank feed',
        examples: ['ACME Supplies'],
      }),
    ),
    invoice_ids: Type.Optional(
      Type.String({
        description: 'Comma-separated hashed invoice ids matched to this transaction',
        examples: ['JxboYBLegw,JxboYBLeXX'],
      }),
    ),
    expense_id: Type.Optional(
      Type.String({
        description: 'The hashed expense id created from this transaction',
        examples: ['Opnel5aKBz'],
      }),
    ),
    payment_id: Type.Optional(
      Type.String({
        description: 'The hashed payment id matched to this transaction',
        examples: ['Opnel5aKBz'],
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The hashed vendor id matched to this transaction',
        examples: ['Opnel5aKBz'],
      }),
    ),
    bank_transaction_rule_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the rule that matched this transaction',
        examples: ['Opnel5aKBz'],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the bank transaction is deleted', examples: [false] }),
    ),
    nordigen_transaction_id: Type.Optional(
      Type.String({
        description: 'The upstream Nordigen/GoCardless transaction id',
        examples: ['20220101-abc123'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the bank transaction was created, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the bank transaction was last changed, as a Unix timestamp in seconds',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        examples: [1434342123],
        readOnly: true,
      }),
    ),
  },
  { ref: 'BankTransaction' },
)

export type BankTransaction = Static<typeof BankTransactionSchema>

export const GatewaySchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    visible: Type.Optional(Type.Boolean()),
    sort_order: Type.Optional(Type.Integer()),
    default_gateway_type_id: Type.Optional(Type.String()),
    site_url: Type.Optional(Type.String()),
    is_offsite: Type.Optional(Type.Boolean()),
    is_secure: Type.Optional(Type.Boolean()),
    fields: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.Integer()),
    options: Type.Optional(
      Type.Union(
        [
          Type.Record(
            Type.String(),
            Type.Object({
              refund: Type.Optional(Type.Boolean()),
              token_billing: Type.Optional(Type.Boolean()),
              webhooks: Type.Optional(Type.Array(Type.String())),
            }),
          ),
          Type.Array(Type.Object({}), { maxItems: 0 }),
        ],
        {
          description:
            'Capabilities keyed by gateway type id; an empty array when none are defined',
        },
      ),
    ),
  },
  { ref: 'Gateway', description: 'Payment gateway provider details' },
)

export type Gateway = Static<typeof GatewaySchema>

export const FeesAndLimitsSchema = Type.Object(
  {
    min_limit: Type.Optional(
      Type.Number({ description: 'The minimum amount accepted for this gateway', examples: [2] }),
    ),
    max_limit: Type.Optional(
      Type.Number({ description: 'The maximum amount accepted for this gateway', examples: [2] }),
    ),
    fee_amount: Type.Optional(
      Type.Number({ description: 'The gateway fee amount', examples: [2] }),
    ),
    fee_percent: Type.Optional(
      Type.Number({ description: 'The gateway fee percentage', examples: [2] }),
    ),
    fee_tax_name1: Type.Optional(Type.String({ description: 'Fee tax name', examples: ['GST'] })),
    fee_tax_name2: Type.Optional(Type.String({ description: 'Fee tax name', examples: ['VAT'] })),
    fee_tax_name3: Type.Optional(
      Type.String({ description: 'Fee tax name', examples: ['CA Sales Tax'] }),
    ),
    fee_tax_rate1: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    fee_tax_rate2: Type.Optional(Type.Number({ description: 'The tax rate', examples: [17.5] })),
    fee_tax_rate3: Type.Optional(Type.Number({ description: 'The tax rate', examples: [25] })),
    fee_cap: Type.Optional(
      Type.Number({
        description: 'If set the fee amount will be no higher than this amount',
        examples: [2],
      }),
    ),
    adjust_fee_percent: Type.Optional(
      Type.Boolean({
        description: 'Adjusts the fee to match the exact gateway fee.',
        examples: [true],
      }),
    ),
    is_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether this payment type is enabled on the gateway',
        examples: [true],
      }),
    ),
  },
  { ref: 'FeesAndLimits' },
)

export type FeesAndLimits = Static<typeof FeesAndLimitsSchema>

export const CompanyGatewaySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the company gateway',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    gateway_key: Type.Optional(
      Type.String({ description: 'The gateway key (hash)', examples: ['2'] }),
    ),
    gateway: Type.Optional(GatewaySchema),
    accepted_credit_cards: Type.Optional(
      Type.Integer({ description: 'Bitmask representation of cards', examples: [32] }),
    ),
    require_billing_address: Type.Optional(
      Type.Boolean({
        description: 'Determines if the the billing address is required prior to payment.',
        examples: [true],
      }),
    ),
    require_shipping_address: Type.Optional(
      Type.Boolean({
        description: 'Determines if the the billing address is required prior to payment.',
        examples: [true],
      }),
    ),
    config: Type.Optional(
      Type.String({
        description: 'The configuration map for the gateway',
        examples: ['dfadsfdsafsafd'],
      }),
    ),
    update_details: Type.Optional(
      Type.Boolean({
        description: 'Determines if the client details should be updated.',
        examples: [true],
      }),
    ),
    fees_and_limits: Type.Optional(
      Type.Record(Type.String(), FeesAndLimitsSchema, {
        description: 'The fees and limits for the configured gateway, keyed by gateway type id',
      }),
    ),
    always_show_required_fields: Type.Optional(
      Type.Boolean({
        description:
          "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'When the gateway was created, as a Unix timestamp in seconds' }),
    ),
    custom_value1: Type.Optional(
      Type.String({
        description:
          'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description:
          'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description:
          'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description:
          'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the company gateway has been deleted' }),
    ),
    label: Type.Optional(
      Type.String({
        description: "The name of this gateway configuration, defaults to the gateway's name",
      }),
    ),
    require_client_name: Type.Optional(
      Type.Boolean({
        description:
          'Whether the client must enter the client name before paying with this gateway',
      }),
    ),
    require_client_phone: Type.Optional(
      Type.Boolean({
        description:
          'Whether the client must enter the client phone number before paying with this gateway',
      }),
    ),
    require_contact_email: Type.Optional(
      Type.Boolean({
        description:
          'Whether the client must enter the contact email before paying with this gateway',
      }),
    ),
    require_contact_name: Type.Optional(
      Type.Boolean({
        description:
          'Whether the client must enter the contact name before paying with this gateway',
      }),
    ),
    require_custom_value1: Type.Optional(
      Type.Boolean({
        description:
          'Whether the client must fill in client custom field 1 before paying with this gateway',
      }),
    ),
    require_custom_value2: Type.Optional(
      Type.Boolean({
        description:
          'Whether the client must fill in client custom field 2 before paying with this gateway',
      }),
    ),
    require_custom_value3: Type.Optional(
      Type.Boolean({
        description:
          'Whether the client must fill in client custom field 3 before paying with this gateway',
      }),
    ),
    require_custom_value4: Type.Optional(
      Type.Boolean({
        description:
          'Whether the client must fill in client custom field 4 before paying with this gateway',
      }),
    ),
    require_cvv: Type.Optional(
      Type.Boolean({ description: "Whether the Authorize.net card form asks for the card's CVV" }),
    ),
    require_postal_code: Type.Optional(
      Type.Boolean({
        description: 'Whether the client must enter a postal code before paying with this gateway',
      }),
    ),
    require_zip: Type.Optional(
      Type.Boolean({
        description:
          'Legacy flag, not used by the payment flow. require_postal_code is used instead',
      }),
    ),
    settings: Type.Optional(
      Type.Any({ description: 'Gateway settings that override the company settings' }),
    ),
    show_billing_address: Type.Optional(
      Type.Boolean({
        description: 'Deprecated and not used. require_billing_address is used instead',
      }),
    ),
    show_shipping_address: Type.Optional(
      Type.Boolean({
        description: 'Deprecated and not used. require_shipping_address is used instead',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({ description: 'Whether the gateway runs in test mode' }),
    ),
    token_billing: Type.Optional(
      Type.String({ description: 'When card details are saved: always, optin, optout or off' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the gateway was last changed, as a Unix timestamp in seconds',
      }),
    ),
  },
  { ref: 'CompanyGateway' },
)

export type CompanyGateway = Static<typeof CompanyGatewaySchema>

export const DesignSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The design hashed id', examples: ['AS3df3A'], readOnly: true }),
    ),
    name: Type.Optional(Type.String({ description: 'The design name', examples: ['Beauty'] })),
    design: Type.Optional(
      Type.Object(
        {
          includes: Type.Optional(
            Type.String({
              description:
                'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            }),
          ),
          header: Type.Optional(
            Type.String({
              description:
                'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            }),
          ),
          body: Type.Optional(
            Type.String({
              description:
                'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            }),
          ),
          product: Type.Optional(
            Type.String({
              description:
                'Legacy product table section, kept for older designs. It is not used when the PDF is built',
            }),
          ),
          task: Type.Optional(
            Type.String({
              description:
                'Legacy task table section, kept for older designs. It is not used when the PDF is built',
            }),
          ),
          footer: Type.Optional(
            Type.String({
              description:
                'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            }),
          ),
        },
        { description: 'The HTML sections of the design' },
      ),
    ),
    is_custom: Type.Optional(
      Type.Boolean({
        description: 'Flag to determine if the design is a custom user design',
        examples: [true],
      }),
    ),
    is_active: Type.Optional(
      Type.Boolean({
        description: 'Flag to determine if the design is available for use',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Flag to determine if the design is deleted', examples: [true] }),
    ),
    created_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [134341234234] })),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [134341234234] })),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    entities: Type.Optional(
      Type.String({
        description: 'A comma separated list of the entities the design can be used for',
      }),
    ),
    is_free: Type.Optional(
      Type.Boolean({
        description: 'Whether the design is one of the built-in free designs (ids 1 to 4)',
      }),
    ),
    is_template: Type.Optional(
      Type.Boolean({
        description:
          'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
      }),
    ),
  },
  { ref: 'Design' },
)

export type Design = Static<typeof DesignSchema>

export const LocationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The location hashed id', examples: ['Kd5S2M'], readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The location name', examples: ['Warehouse A'] }),
    ),
    address1: Type.Optional(
      Type.String({
        description: 'The first line of the address',
        examples: ['123 Business Street'],
      }),
    ),
    address2: Type.Optional(
      Type.String({ description: 'The second line of the address', examples: ['Suite 100'] }),
    ),
    city: Type.Optional(Type.String({ description: 'The city name', examples: ['San Francisco'] })),
    state: Type.Optional(Type.String({ description: 'The state or region', examples: ['CA'] })),
    postal_code: Type.Optional(
      Type.String({ description: 'The postal or zip code', examples: ['94107'] }),
    ),
    country_id: Type.Optional(
      Type.String({ description: 'The ID of the associated country', examples: ['840'] }),
    ),
    custom_value1: Type.Optional(
      Type.Union([Type.String({ description: 'Custom field value 1' }), Type.Null()]),
    ),
    custom_value2: Type.Optional(
      Type.Union([Type.String({ description: 'Custom field value 2' }), Type.Null()]),
    ),
    custom_value3: Type.Optional(
      Type.Union([Type.String({ description: 'Custom field value 3' }), Type.Null()]),
    ),
    custom_value4: Type.Optional(
      Type.Union([Type.String({ description: 'Custom field value 4' }), Type.Null()]),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the location has been deleted',
        examples: [false],
      }),
    ),
    is_shipping_location: Type.Optional(
      Type.Boolean({ description: 'Indicates if this is a shipping location', examples: [true] }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['Opnel5aKBz'] }),
    ),
    vendor_id: Type.Optional(
      Type.String({ description: 'The vendor hashed id', examples: ['Opnel5aKBz'] }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Timestamp of when the location was created',
        examples: [1623456789],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Timestamp of when the location was last updated',
        examples: [1623456999],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the location was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    tax_data: Type.Optional(
      Type.Any({
        description:
          "Sales tax data the tax provider looked up for the location's address, an empty object when none",
      }),
    ),
  },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const PaymentTermSchema = Type.Object(
  {
    num_days: Type.Optional(
      Type.Integer({ description: 'The payment term length in days', examples: [1] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The payment term length in string format', examples: ['NET 1'] }),
    ),
    created_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [134341234234] })),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [134341234234] })),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [134341234234] }),
    ),
    id: Type.Optional(Type.String({ description: 'The payment term hashed id' })),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the payment term has been deleted' }),
    ),
  },
  { ref: 'PaymentTerm' },
)

export type PaymentTerm = Static<typeof PaymentTermSchema>

export const ProductSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The hashed product ID.', examples: ['eP01N'], readOnly: true }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The hashed ID of the user that created this product.',
        examples: ['n30m4'],
        readOnly: true,
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({
        description: 'The hashed ID of the user assigned to this product.',
        examples: ['pR0j3'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'Custom value field 1.', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'Custom value field 2.', examples: ['Custom value 2'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'Custom value field 3.', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'Custom value field 4.', examples: ['Custom value 4'] }),
    ),
    product_key: Type.Optional(
      Type.String({ description: 'The product key.', examples: ['1234'] }),
    ),
    notes: Type.Optional(
      Type.String({
        description: 'Notes about the product.',
        examples: ['These are some notes about the product.'],
      }),
    ),
    cost: Type.Optional(
      Type.Number({
        description: 'The cost of the product. (Your purchase price for this product)',
        examples: [10],
      }),
    ),
    price: Type.Optional(
      Type.Number({
        description: 'The price of the product that you are charging.',
        examples: [20],
      }),
    ),
    quantity: Type.Optional(
      Type.Number({
        description: 'The quantity of the product. (used as a default)',
        examples: [5],
      }),
    ),
    tax_name1: Type.Optional(
      Type.String({ description: 'The name of tax 1.', examples: ['Tax 1'] }),
    ),
    tax_rate1: Type.Optional(Type.Number({ description: 'The rate of tax 1.', examples: [10] })),
    tax_name2: Type.Optional(
      Type.String({ description: 'The name of tax 2.', examples: ['Tax 2'] }),
    ),
    tax_rate2: Type.Optional(Type.Number({ description: 'The rate of tax 2.', examples: [5] })),
    tax_name3: Type.Optional(
      Type.String({ description: 'The name of tax 3.', examples: ['Tax 3'] }),
    ),
    tax_rate3: Type.Optional(Type.Number({ description: 'The rate of tax 3.', examples: [0] })),
    archived_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp when the product was archived.',
        examples: [1647604800],
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The timestamp when the product was created.',
        examples: [1647604800],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1647691496], readOnly: true }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the product has been deleted',
        examples: [false],
        readOnly: true,
      }),
    ),
    in_stock_quantity: Type.Optional(
      Type.Integer({
        description: 'The quantity of the product that is currently in stock',
        default: 0,
      }),
    ),
    stock_notification: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether stock notifications are enabled for this product',
        default: true,
      }),
    ),
    stock_notification_threshold: Type.Optional(
      Type.Integer({
        description:
          'The minimum quantity threshold for which stock notifications will be triggered',
        default: 0,
      }),
    ),
    max_quantity: Type.Optional(
      Type.Integer({ description: 'The maximum quantity that can be ordered for this product' }),
    ),
    product_image: Type.Optional(Type.String({ description: 'The URL of the product image' })),
    tax_id: Type.Optional(
      Type.String({
        description:
          "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
        examples: ['1'],
        default: '1',
      }),
    ),
    income_account_id: Type.Optional(
      Type.String({
        description:
          'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
        examples: ['42'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the product' }),
    ),
  },
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const RecurringExpenseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the recurring expense',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the user who created the recurring expense',
        examples: ['Opnel5aKBz'],
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the user assigned to this recurring expense',
        examples: ['Opnel5aKBz'],
      }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The hashed id of the client', examples: ['Opnel5aKBz'] }),
    ),
    invoice_id: Type.Optional(
      Type.String({ description: 'The hashed id of the invoice', examples: ['Opnel5aKBz'] }),
    ),
    bank_id: Type.Optional(
      Type.String({
        description: 'The id of the bank associated with this recurring expense',
        examples: ['22'],
      }),
    ),
    invoice_currency_id: Type.Optional(
      Type.String({
        description: 'The currency id of the invoice associated with this recurring expense',
        examples: ['1'],
      }),
    ),
    payment_type_id: Type.Optional(
      Type.String({ description: 'The payment type id', examples: ['1'] }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'The recurring expense private notes',
        examples: ['Private and confidential'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'The recurring expense public notes',
        examples: ['This is the best client in the world'],
      }),
    ),
    transaction_reference: Type.Optional(
      Type.String({
        description: 'The recurring expense transaction reference',
        examples: ['EXP-1223-2333'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'Custom value field', examples: ['$1000'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'Custom value field', examples: ['2022-10-10'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'Custom value field', examples: ['short text'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'Custom value field', examples: ['very long text'] }),
    ),
    tax_name1: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    tax_name2: Type.Optional(Type.String({ description: 'The tax name', examples: ['VAT'] })),
    tax_rate1: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    tax_rate2: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    tax_name3: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_rate3: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    amount: Type.Optional(
      Type.Number({ description: 'The total amount of the recurring expense', examples: [10] }),
    ),
    frequency_id: Type.Optional(
      Type.String({
        description:
          'How often an expense is created, as a frequency id string (see RecurringInvoice frequency_id), an empty string when not set',
        examples: ['1'],
      }),
    ),
    remaining_cycles: Type.Optional(
      Type.Integer({
        description: 'The number of remaining cycles for this recurring expense',
        examples: [1],
      }),
    ),
    foreign_amount: Type.Optional(
      Type.Number({
        description: 'The foreign currency amount of the recurring expense',
        examples: [10],
      }),
    ),
    exchange_rate: Type.Optional(
      Type.Number({ description: 'The exchange rate for the expernse', examples: [0.8] }),
    ),
    date: Type.Optional(Type.String({ description: 'The date of the expense', examples: [''] })),
    payment_date: Type.Optional(
      Type.String({ description: 'The date the expense was paid', examples: [''] }),
    ),
    should_be_invoiced: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the expense should be invoiced',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the recurring expense is deleted',
        examples: [true],
      }),
    ),
    last_sent_date: Type.Optional(
      Type.String({
        description: 'The date the last expense was created, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    next_send_date: Type.Optional(
      Type.String({
        description: 'The date the next expense is created, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    invoice_documents: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag determining if the documents associated with this expense should be passed onto the invoice if it is converted to an invoice',
        examples: [true],
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    archived_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    calculate_tax_by_amount: Type.Optional(
      Type.Boolean({
        description:
          'Flag indicating whether to calculate tax based on amount rather than percentage',
        examples: [true],
      }),
    ),
    category_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the expense category',
        examples: ['Opnel5aKBz'],
      }),
    ),
    currency_id: Type.Optional(
      Type.String({ description: 'The unique identifier of the currency', examples: ['1'] }),
    ),
    number: Type.Optional(
      Type.String({
        description: 'The unique number assigned to this recurring expense',
        examples: ['RE-0001'],
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the project associated with this recurring expense',
        examples: ['Opnel5aKBz'],
      }),
    ),
    tax_amount1: Type.Optional(
      Type.Number({ description: 'The amount of the first tax', examples: [10] }),
    ),
    tax_amount2: Type.Optional(
      Type.Number({ description: 'The amount of the second tax', examples: [5] }),
    ),
    tax_amount3: Type.Optional(
      Type.Number({ description: 'The amount of the third tax', examples: [2.5] }),
    ),
    transaction_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the transaction',
        examples: ['txn_1234567890'],
      }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether taxes are included in the price',
        examples: [true],
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the vendor associated with this recurring expense',
        examples: ['Opnel5aKBz'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the recurring expense was created, as a Unix timestamp in seconds',
      }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, {
        description: 'The documents attached to the recurring expense',
      }),
    ),
    entity_type: Type.Optional(
      Type.String({ description: 'The type of the record, always "recurringExpense"' }),
    ),
    recurring_dates: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'The upcoming dates a new expense is created on, only returned with ?show_dates=true; otherwise an empty array',
      }),
    ),
    recurring_expense_currency_id: Type.Optional(
      Type.String({ description: 'Deprecated, always an empty string' }),
    ),
    status_id: Type.Optional(
      Type.String({
        description:
          'The status of the recurring expense: 1 draft, 2 active, 3 paused, 4 completed',
      }),
    ),
  },
  { ref: 'RecurringExpense' },
)

export type RecurringExpense = Static<typeof RecurringExpenseSchema>

export const SubscriptionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the subscription',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the user associated with the subscription',
        examples: ['Ua6Rw4pVbS'],
      }),
    ),
    frequency_id: Type.Optional(
      Type.String({
        description: 'integer const representation of the frequency',
        examples: ['1'],
      }),
    ),
    auto_bill: Type.Optional(Type.String({ description: 'enum setting', examples: ['always'] })),
    promo_code: Type.Optional(
      Type.String({
        description: 'Promotional code applied to the subscription',
        examples: ['PROMOCODE4U'],
      }),
    ),
    promo_discount: Type.Optional(
      Type.Number({
        description: 'Discount percentage or amount applied to the subscription',
        examples: [10],
      }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the discount is a fixed amount',
        examples: [true],
      }),
    ),
    allow_cancellation: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the subscription can be cancelled',
        examples: [true],
      }),
    ),
    per_seat_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the subscription pricing is per seat',
        examples: [true],
      }),
    ),
    currency_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the currency used in the subscription, an empty string when not set',
        examples: ['1'],
      }),
    ),
    max_seats_limit: Type.Optional(
      Type.Integer({
        description: 'Maximum number of seats allowed for the subscription',
        examples: [100],
      }),
    ),
    trial_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the subscription has a trial period',
        examples: [true],
      }),
    ),
    trial_duration: Type.Optional(
      Type.Integer({ description: 'Duration of the trial period in days', examples: [14] }),
    ),
    allow_query_overrides: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether query overrides are allowed for the subscription',
        examples: [true],
      }),
    ),
    allow_plan_changes: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether plan changes are allowed for the subscription',
        examples: [true],
      }),
    ),
    refund_period: Type.Optional(
      Type.Integer({
        description: 'Number of days within which refunds can be requested',
        examples: [30],
      }),
    ),
    webhook_configuration: Type.Optional(
      Type.Any({
        description:
          'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the subscription has been deleted',
        examples: [false],
      }),
    ),
    archived_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    created_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [134341234234] })),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [134341234234] })),
    assigned_user_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the user the subscription is assigned to; empty if none',
      }),
    ),
    company_id: Type.Optional(
      Type.String({ description: 'The hashed id of the company the subscription belongs to' }),
    ),
    group_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the group settings applied to clients who subscribe',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the subscription, shown in the billing portal' }),
    ),
    optional_product_ids: Type.Optional(
      Type.String({
        description: 'A comma separated list of the hashed ids of optional one-off products',
      }),
    ),
    optional_recurring_product_ids: Type.Optional(
      Type.String({
        description: 'A comma separated list of the hashed ids of optional recurring products',
      }),
    ),
    plan_map: Type.Optional(Type.String({ description: 'Deprecated, always an empty string' })),
    price: Type.Optional(
      Type.Number({
        description: 'The price charged in the billing portal when no promo code is applied',
      }),
    ),
    product_ids: Type.Optional(
      Type.String({ description: 'A comma separated list of the hashed ids of one-off products' }),
    ),
    promo_price: Type.Optional(
      Type.Number({
        description: 'The price charged in the billing portal once the promo_code is entered',
      }),
    ),
    purchase_page: Type.Optional(
      Type.String({ description: 'The client portal URL to purchase the subscription' }),
    ),
    recurring_product_ids: Type.Optional(
      Type.String({
        description: 'A comma separated list of the hashed ids of recurring products',
      }),
    ),
    registration_required: Type.Optional(
      Type.Boolean({ description: 'Whether clients have to register before purchasing' }),
    ),
    remaining_cycles: Type.Optional(
      Type.Integer({ description: 'The number of billing cycles, -1 for endless' }),
    ),
    steps: Type.Optional(
      Type.String({
        description:
          'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
      }),
    ),
    use_inventory_management: Type.Optional(
      Type.Boolean({
        description:
          'Whether the billing portal checks product stock and blocks products that are out of stock',
      }),
    ),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SystemLogSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The account hashed id', examples: ['AS3df3A'], readOnly: true }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user_id hashed id', examples: ['AS3df3A'] }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client_id hashed id', examples: ['AS3df3A'] }),
    ),
    event_id: Type.Optional(Type.Integer({ description: 'The Log Type ID', examples: [1] })),
    category_id: Type.Optional(
      Type.Integer({ description: 'The Category Type ID', examples: [1] }),
    ),
    type_id: Type.Optional(Type.Integer({ description: 'The Type Type ID', examples: [1] })),
    log: Type.Optional(
      Type.Union([Type.Any(), Type.Array(Type.Any()), Type.String()], {
        description: 'The log entry: an object, or a string for plain messages',
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    created_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    company_id: Type.Optional(
      Type.String({ description: 'The hashed id of the company the log entry belongs to' }),
    ),
  },
  { ref: 'SystemLog' },
)

export type SystemLog = Static<typeof SystemLogSchema>

export const CompanySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique hashed identifier for the company',
        examples: ['WJxbojagwO'],
        readOnly: true,
      }),
    ),
    size_id: Type.Optional(
      Type.String({
        description: "The unique identifier representing the company's size category",
        examples: ['2'],
      }),
    ),
    industry_id: Type.Optional(
      Type.String({
        description: "The unique identifier representing the company's industry category",
        examples: ['5'],
      }),
    ),
    slack_webhook_url: Type.Optional(
      Type.String({
        description: "The URL for the company's Slack webhook notifications",
        examples: ['https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX'],
      }),
    ),
    google_analytics_key: Type.Optional(
      Type.String({
        description: "The company's Google Analytics tracking ID",
        examples: ['UA-123456789-1'],
      }),
    ),
    portal_mode: Type.Optional(
      Type.String({
        description:
          'The mode determining how client-facing URLs are structured (e.g., subdomain, domain, or iframe)',
        examples: ['subdomain'],
      }),
    ),
    subdomain: Type.Optional(
      Type.String({
        description:
          "The subdomain prefix for the company's domain (e.g., 'acme' in acme.domain.com)",
        examples: ['acme'],
      }),
    ),
    portal_domain: Type.Optional(
      Type.String({
        description: 'The fully qualified domain used for client-facing URLs',
        examples: ['https://subdomain.invoicing.co'],
      }),
    ),
    enabled_tax_rates: Type.Optional(
      Type.Integer({ description: 'The number of tax rates used per entity', examples: [2] }),
    ),
    fill_products: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to auto-fill product descriptions based on the product key',
        examples: [true],
      }),
    ),
    convert_products: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to convert products between different types or units',
        examples: [true],
      }),
    ),
    update_products: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to update product descriptions when the description changes',
        examples: [true],
      }),
    ),
    show_product_details: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to display product details in the user interface',
        examples: [true],
      }),
    ),
    show_product_cost: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to display product cost is shown in the user interface',
        examples: [true],
      }),
    ),
    custom_fields: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A mapping of custom fields for various objects within the company\n\n**note** \nThe custom fields object is formatted as follows\n\n  key : value\n  entity(integer) : label|type\n\n  for example:\n  "company1": "Number|single_line_text",\n\n  This defines the first company custom field, with label Number which has a custom field type of a single text line\n\n  Supported entity types\n\n  invoice\n  product\n  client\n  contact\n  task\n  user\n  project\n  vendor \n  expense\n  payment     \n\n  Supported input types values\n\n  single_line_text\n  date\n  switch\n\n  For text areas, you only need to supply the label ie "TextArea", the | and type values are not required.\n  For the dropdown the data format is as follows:\n\n  label|your,drop,down,values,in,comma,separated,format\n',
        },
      ),
    ),
    enable_product_cost: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to show or hide the product cost field in the user interface',
        examples: [true],
      }),
    ),
    enable_product_quantity: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to show or hide the product quantity field in the user interface',
        examples: [true],
      }),
    ),
    default_quantity: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to use a default quantity for products',
        examples: [true],
      }),
    ),
    custom_surcharge_taxes1: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to apply taxes on custom surcharge amounts for the first custom surcharge field',
        examples: [true],
      }),
    ),
    custom_surcharge_taxes2: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to apply taxes on custom surcharge amounts for the second custom surcharge field',
        examples: [true],
      }),
    ),
    custom_surcharge_taxes3: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to apply taxes on custom surcharge amounts for the third custom surcharge field',
        examples: [true],
      }),
    ),
    custom_surcharge_taxes4: Type.Optional(
      Type.Any({
        description:
          'A flag determining whether to apply taxes on custom surcharge amounts for the fourth custom',
      }),
    ),
    company_key: Type.Optional(
      Type.String({
        description: 'The static company key hash used to identify the Company',
        examples: ['Vnb14bRlwiFjc5ckte6cfbygTRkn5IMQ'],
        readOnly: true,
      }),
    ),
    client_can_register: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether clients can register for the client portal',
        examples: [true],
      }),
    ),
    enabled_modules: Type.Optional(
      Type.Integer({
        description:
          'Bitmask representation of the modules that are enabled in the application\n\n```\nself::ENTITY_RECURRING_INVOICE => 1,\nself::ENTITY_CREDIT => 2,\nself::ENTITY_QUOTE => 4,\nself::ENTITY_TASK => 8,\nself::ENTITY_EXPENSE => 16,\nself::ENTITY_PROJECT => 32,\nself::ENTITY_VENDOR => 64,\nself::ENTITY_TICKET => 128,\nself::ENTITY_PROPOSAL => 256,\nself::ENTITY_RECURRING_EXPENSE => 512,\nself::ENTITY_RECURRING_TASK => 1024,\nself::ENTITY_RECURRING_QUOTE => 2048,\n```\n\nThe default per_page value is 20.\n',
        examples: [2048],
      }),
    ),
    first_day_of_week: Type.Optional(
      Type.String({ description: 'The first day of the week for the company', examples: ['1'] }),
    ),
    first_month_of_year: Type.Optional(
      Type.String({
        description: 'The first month for the company financial year',
        examples: ['1'],
      }),
    ),
    enabled_item_tax_rates: Type.Optional(
      Type.Integer({ description: 'The number of tax rates used per item', examples: [2] }),
    ),
    is_large: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether the company is considered large',
        examples: [true],
      }),
    ),
    mark_expenses_invoiceable: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to mark expenses as invoiceable by default',
        examples: [true],
      }),
    ),
    mark_expenses_paid: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to mark expenses as paid by default',
        examples: [true],
      }),
    ),
    invoice_expense_documents: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to include expense documents on invoices by default',
        examples: [true],
      }),
    ),
    auto_start_tasks: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to auto-start tasks by default',
        examples: [true],
      }),
    ),
    invoice_task_timelog: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to include task time logs on invoices by default',
        examples: [true],
      }),
    ),
    invoice_task_documents: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to include task documents on invoices by default',
        examples: [true],
      }),
    ),
    show_tasks_table: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to show the tasks table on invoices by default',
        examples: [true],
      }),
    ),
    is_disabled: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether the company is disabled',
        examples: [true],
      }),
    ),
    default_task_is_date_based: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to default tasks to be date-based',
        examples: [true],
      }),
    ),
    enable_product_discount: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to show or hide the product discount field in the user interface',
        examples: [true],
      }),
    ),
    calculate_expense_tax_by_amount: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to calculate expense taxes by amount',
        examples: [true],
      }),
    ),
    expense_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to include taxes in the expense amount',
        examples: [true],
      }),
    ),
    session_timeout: Type.Optional(
      Type.Integer({ description: 'The session timeout for the company', examples: [60] }),
    ),
    oauth_password_required: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to require a password for `dangerous` actions when using OAuth',
        examples: [true],
      }),
    ),
    invoice_task_datelog: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to include task date logs on invoices by default',
        examples: [true],
      }),
    ),
    default_password_timeout: Type.Optional(
      Type.Integer({ description: 'The default password timeout for the company', examples: [60] }),
    ),
    show_task_end_date: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to show the task end date on invoices by default',
        examples: [true],
      }),
    ),
    markdown_enabled: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether markdown is enabled for the company',
        examples: [true],
      }),
    ),
    report_include_drafts: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to include draft invoices in reports',
        examples: [true],
      }),
    ),
    client_registration_fields: Type.Optional(
      Type.Array(
        Type.Object({
          key: Type.Optional(
            Type.String({
              description:
                'The client or contact field this entry controls, e.g. first_name, email, phone, password, name or address1',
              examples: ['first_name'],
            }),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether the field must be filled in to register' }),
          ),
          visible: Type.Optional(
            Type.Boolean({ description: 'Whether the field is shown on the registration form' }),
          ),
        }),
        {
          description:
            'The fields of the client portal registration form, as a list of {key, required, visible} entries',
        },
      ),
    ),
    stop_on_unpaid_recurring: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to stop recurring invoices when they are unpaid',
        examples: [true],
      }),
    ),
    use_quote_terms_on_conversion: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to use quote terms on conversion to an invoice',
        examples: [true],
      }),
    ),
    enable_applying_payments: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to enable applying payments to invoices',
        examples: [true],
      }),
    ),
    track_inventory: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to track inventory for the company',
        examples: [true],
      }),
    ),
    inventory_notification_threshold: Type.Optional(
      Type.Integer({
        description: 'The inventory notification threshold for the company',
        examples: [60],
      }),
    ),
    stock_notification: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to send stock notifications for the company',
        examples: [true],
      }),
    ),
    matomo_url: Type.Optional(
      Type.String({
        description: 'The Matomo URL for the company',
        examples: ['https://matomo.example.com'],
      }),
    ),
    matomo_id: Type.Optional(
      Type.String({ description: 'The Matomo ID for the company', examples: ['1'] }),
    ),
    enabled_expense_tax_rates: Type.Optional(
      Type.Integer({ description: 'The number of tax rates used per expense', examples: [2] }),
    ),
    invoice_task_project: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to include the project on invoices by default',
        examples: [true],
      }),
    ),
    report_include_deleted: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to include deleted invoices in reports',
        examples: [true],
      }),
    ),
    invoice_task_lock: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to lock tasks when invoiced',
        examples: [true],
      }),
    ),
    convert_payment_currency: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to convert the payment currency',
        examples: [true],
      }),
    ),
    convert_expense_currency: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to convert the expense currency',
        examples: [true],
      }),
    ),
    notify_vendor_when_paid: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to notify the vendor when an expense is paid',
        examples: [true],
      }),
    ),
    invoice_task_hours: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to include the task hours on invoices by default',
        examples: [true],
      }),
    ),
    calculate_taxes: Type.Optional(
      Type.Boolean({
        description: 'A flag determining whether to calculate taxes for the company',
        examples: [true],
      }),
    ),
    tax_data: Type.Optional(Type.Object({}, { description: 'The tax data for the company' })),
    origin_tax_data: Type.Optional(
      Type.Object({}, { description: 'The origin tax data for the company' }),
    ),
    invoice_task_project_header: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to include the project header on invoices by default',
        examples: [true],
      }),
    ),
    invoice_task_item_description: Type.Optional(
      Type.Boolean({
        description:
          'A flag determining whether to include the item description on invoices by default',
        examples: [true],
      }),
    ),
    expense_mailbox: Type.Optional(
      Type.String({
        description: 'The email address for the expense mailbox',
        examples: ['expenses@company.com'],
      }),
    ),
    expense_mailbox_active: Type.Optional(
      Type.Boolean({ description: 'Whether the expense mailbox is active', examples: [true] }),
    ),
    inbound_mailbox_allow_company_users: Type.Optional(
      Type.Boolean({
        description: 'Whether company users are allowed to use the inbound mailbox',
        examples: [true],
      }),
    ),
    inbound_mailbox_allow_vendors: Type.Optional(
      Type.Boolean({
        description: 'Whether vendors are allowed to use the inbound mailbox',
        examples: [false],
      }),
    ),
    inbound_mailbox_allow_clients: Type.Optional(
      Type.Boolean({
        description: 'Whether clients are allowed to use the inbound mailbox',
        examples: [true],
      }),
    ),
    inbound_mailbox_allow_unknown: Type.Optional(
      Type.Boolean({
        description: 'Whether unknown senders are allowed to use the inbound mailbox',
        examples: [false],
      }),
    ),
    inbound_mailbox_whitelist: Type.Optional(
      Type.String({
        description: 'Comma-separated list of whitelisted email addresses for the inbound mailbox',
        examples: ['user1@example.com,user2@example.com'],
      }),
    ),
    inbound_mailbox_blacklist: Type.Optional(
      Type.String({
        description: 'Comma-separated list of blacklisted email addresses for the inbound mailbox',
        examples: ['spam@example.com,unwanted@example.com'],
      }),
    ),
    smtp_host: Type.Optional(
      Type.String({
        description: 'The SMTP host for sending emails',
        examples: ['smtp.gmail.com'],
      }),
    ),
    smtp_port: Type.Optional(
      Type.Integer({ description: 'The SMTP port for sending emails', examples: [587] }),
    ),
    smtp_encryption: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('tls'), Type.Literal('ssl'), Type.Literal('')], {
          description:
            'The encryption used for the custom SMTP server, for example tls or ssl; tls is used when it is not set',
          examples: ['tls'],
        }),
        Type.Null(),
      ]),
    ),
    smtp_local_domain: Type.Optional(
      Type.String({ description: 'The local domain for SMTP', examples: ['company.com'] }),
    ),
    smtp_verify_peer: Type.Optional(
      Type.Boolean({ description: 'Whether to verify the SMTP peer', examples: [true] }),
    ),
    e_invoice: Type.Optional(Type.Any({ description: 'E-invoice settings for the company' })),
    legal_entity_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The id of the company's legal entity on the Storecove e-invoicing network, null when the company is not registered",
          examples: [1234],
        }),
        Type.Null(),
      ]),
    ),
    convert_rate_to_client: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether to convert rates to the client currency',
        examples: [true],
      }),
    ),
    enable_shop_api: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether the shop API is enabled',
        examples: [true],
      }),
    ),
    markdown_email_enabled: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether markdown formatting is enabled in emails',
        examples: [true],
      }),
    ),
    use_comma_as_decimal_place: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether to use comma as decimal separator instead of period',
        examples: [true],
      }),
    ),
    settings: Type.Optional(CompanySettingsSchema),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Always 0: companies cannot be archived' }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'When the company was created, as a Unix timestamp in seconds' }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the company' }),
    ),
    enable_modules: Type.Optional(
      Type.Boolean({ description: 'Whether DocuNinja is enabled for the company' }),
    ),
    expense_amount_is_pretax: Type.Optional(
      Type.Boolean({ description: 'Deprecated, always true' }),
    ),
    google_analytics_url: Type.Optional(
      Type.String({ description: 'Deprecated, the Google Analytics key' }),
    ),
    has_e_invoice_certificate: Type.Optional(
      Type.Boolean({
        description:
          'Whether an e-invoicing certificate has been uploaded. The certificate itself is never returned',
      }),
    ),
    has_e_invoice_certificate_passphrase: Type.Optional(
      Type.Boolean({
        description:
          'Whether a passphrase for the e-invoicing certificate is stored. The passphrase itself is never returned',
      }),
    ),
    hide_empty_columns_on_pdf: Type.Optional(
      Type.Boolean({
        description: 'Deprecated, always false. The setting is settings.hide_empty_columns_on_pdf',
      }),
    ),
    quickbooks: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The QuickBooks Online connection and sync settings without the access and refresh tokens, null when QuickBooks is not connected',
        }),
        Type.Null(),
      ]),
    ),
    smtp_password: Type.Optional(
      Type.String({
        description: 'Masked as ******** when an SMTP password is set, otherwise an empty string',
      }),
    ),
    smtp_username: Type.Optional(
      Type.String({
        description: 'Masked as ******** when an SMTP username is set, otherwise an empty string',
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the company was last changed, as a Unix timestamp in seconds',
      }),
    ),
    use_credits_payment: Type.Optional(
      Type.String({
        description: "Deprecated, always 'always'. The setting is settings.use_credits_payment",
      }),
    ),
    activities: Type.Optional(
      Type.Array(ActivitySchema, {
        description: 'The activities of the company, returned with include=activities',
      }),
    ),
    bank_integrations: Type.Optional(
      Type.Array(BankIntegrationSchema, {
        description:
          'The bank integrations of the company, returned with include=bank_integrations',
      }),
    ),
    bank_transaction_rules: Type.Optional(
      Type.Array(BankTransactionRuleSchema, {
        description:
          'The bank transaction rules of the company, returned with include=bank_transaction_rules',
      }),
    ),
    bank_transactions: Type.Optional(
      Type.Array(BankTransactionSchema, {
        description:
          'The bank transactions of the company, returned with include=bank_transactions',
      }),
    ),
    clients: Type.Optional(
      Type.Array(ClientSchema, {
        description: 'The clients of the company, returned with include=clients',
      }),
    ),
    company_gateways: Type.Optional(
      Type.Array(CompanyGatewaySchema, {
        description: 'The payment gateways of the company, returned with include=company_gateways',
      }),
    ),
    credits: Type.Optional(
      Type.Array(CreditSchema, {
        description: 'The credits of the company, returned with include=credits',
      }),
    ),
    designs: Type.Optional(
      Type.Array(DesignSchema, {
        description: 'The designs of the company, returned with include=designs',
      }),
    ),
    expense_categories: Type.Optional(
      Type.Array(ExpenseCategorySchema, {
        description:
          'The expense categories of the company, returned with include=expense_categories',
      }),
    ),
    expenses: Type.Optional(
      Type.Array(ExpenseSchema, {
        description: 'The expenses of the company, returned with include=expenses',
      }),
    ),
    groups: Type.Optional(
      Type.Array(GroupSettingSchema, {
        description: 'The group settings of the company, returned with include=groups',
      }),
    ),
    invoices: Type.Optional(
      Type.Array(InvoiceSchema, {
        description: 'The invoices of the company, returned with include=invoices',
      }),
    ),
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'The locations of the company, returned with include=locations',
      }),
    ),
    payment_terms: Type.Optional(
      Type.Array(PaymentTermSchema, {
        description: 'The payment terms of the company, returned with include=payment_terms',
      }),
    ),
    payments: Type.Optional(
      Type.Array(PaymentSchema, {
        description: 'The payments of the company, returned with include=payments',
      }),
    ),
    products: Type.Optional(
      Type.Array(ProductSchema, {
        description: 'The products of the company, returned with include=products',
      }),
    ),
    projects: Type.Optional(
      Type.Array(ProjectSchema, {
        description: 'The projects of the company, returned with include=projects',
      }),
    ),
    purchase_orders: Type.Optional(
      Type.Array(PurchaseOrderSchema, {
        description: 'The purchase orders of the company, returned with include=purchase_orders',
      }),
    ),
    quotes: Type.Optional(
      Type.Array(QuoteSchema, {
        description: 'The quotes of the company, returned with include=quotes',
      }),
    ),
    recurring_expenses: Type.Optional(
      Type.Array(RecurringExpenseSchema, {
        description:
          'The recurring expenses of the company, returned with include=recurring_expenses',
      }),
    ),
    recurring_invoices: Type.Optional(
      Type.Array(RecurringInvoiceSchema, {
        description:
          'The recurring invoices of the company, returned with include=recurring_invoices',
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(SubscriptionSchema, {
        description: 'The subscriptions of the company, returned with include=subscriptions',
      }),
    ),
    system_logs: Type.Optional(
      Type.Array(SystemLogSchema, {
        description: 'The system logs of the company, returned with include=system_logs',
      }),
    ),
    task_schedulers: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'The task schedulers of the company, returned with include=task_schedulers',
      }),
    ),
    task_statuses: Type.Optional(
      Type.Array(TaskStatusSchema, {
        description: 'The task statuses of the company, returned with include=task_statuses',
      }),
    ),
    tasks: Type.Optional(
      Type.Array(TaskSchema, {
        description: 'The tasks of the company, returned with include=tasks',
      }),
    ),
    tax_rates: Type.Optional(
      Type.Array(TaxRateSchema, {
        description: 'The tax rates of the company, returned with include=tax_rates',
      }),
    ),
    tokens_hashed: Type.Optional(
      Type.Array(CompanyTokenSchema, {
        description:
          'The API tokens of the company with the token masked, returned with include=tokens_hashed',
      }),
    ),
    users: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'The users of the company, returned with include=users',
      }),
    ),
    vendors: Type.Optional(
      Type.Array(VendorSchema, {
        description: 'The vendors of the company, returned with include=vendors',
      }),
    ),
    webhooks: Type.Optional(
      Type.Array(WebhookSchema, {
        description: 'The webhooks of the company, returned with include=webhooks',
      }),
    ),
  },
  { ref: 'Company' },
)

export type Company = Static<typeof CompanySchema>

export const CompanyLedgerSchema = Type.Object(
  {
    notes: Type.Optional(
      Type.String({
        description: 'The notes which reference this entry of the ledger',
        examples: ['Credit note for invoice #3212'],
      }),
    ),
    balance: Type.Optional(Type.Number({ description: 'The client balance', examples: [10] })),
    adjustment: Type.Optional(
      Type.Number({ description: 'The amount the client balance is adjusted by', examples: [10] }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    created_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    activity_id: Type.Optional(
      Type.Integer({
        description: 'The unhashed numeric id of the activity that created the entry',
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Always 0: ledger entries cannot be archived' }),
    ),
    credit_id: Type.Optional(
      Type.String({
        description: 'The credit hashed id, present when the entry belongs to a credit',
      }),
    ),
    invoice_id: Type.Optional(
      Type.String({
        description: 'The invoice hashed id, present when the entry belongs to an invoice',
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description: 'The client hashed id, present when the entry belongs to a client',
      }),
    ),
    payment_id: Type.Optional(
      Type.String({
        description: 'The payment hashed id, present when the entry belongs to a payment',
      }),
    ),
  },
  { ref: 'CompanyLedger' },
)

export type CompanyLedger = Static<typeof CompanyLedgerSchema>

export const CompanyRequestSchema = Type.Intersect(
  [
    CompanySchema,
    Type.Object({
      e_invoice_certificate_passphrase: Type.Optional(
        Type.String({
          description: 'The e-invoice certificate passphrase for the company',
          examples: ['secret'],
        }),
      ),
      e_invoicing_token: Type.Optional(
        Type.String({
          description: 'Authentication token for e-invoicing services',
          examples: ['eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9'],
        }),
      ),
    }),
  ],
  {
    ref: 'CompanyRequest',
    description:
      'The company fields a request can send: the Company fields, plus inputs the API accepts but does not return',
  },
)

export type CompanyRequest = Static<typeof CompanyRequestSchema>

export const PurchaseOrderRequestSchema = Type.Object(
  {
    vendor_id: Type.String({ description: 'The hashed ID of the vendor', examples: ['D2J234DFA'] }),
    date: Type.Optional(
      Type.String({ format: 'date', description: 'Purchase order date', examples: ['2024-01-01'] }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Due date for the purchase order',
        examples: ['2024-01-31'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'Private notes for the purchase order',
        examples: ['Internal notes about this purchase order'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'Public notes for the purchase order',
        examples: ['Please deliver to our warehouse'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'Custom field value 1', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'Custom field value 2', examples: ['Custom value 2'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'Custom field value 3', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'Custom field value 4', examples: ['Custom value 4'] }),
    ),
    line_items: Type.Optional(
      Type.Array(
        Type.Object({
          quantity: Type.Optional(Type.Number({ examples: [10] })),
          cost: Type.Optional(Type.Number({ examples: [25] })),
          product_key: Type.Optional(Type.String({ examples: ['PROD_001'] })),
          notes: Type.Optional(Type.String({ examples: ['Office supplies'] })),
          discount: Type.Optional(Type.Number({ examples: [0] })),
          is_amount_discount: Type.Optional(Type.Boolean({ examples: [true] })),
          tax_name1: Type.Optional(Type.String({ examples: ['Sales Tax'] })),
          tax_rate1: Type.Optional(Type.Number({ examples: [8.5] })),
          tax_name2: Type.Optional(Type.String({ examples: [''] })),
          tax_rate2: Type.Optional(Type.Number({ examples: [0] })),
          tax_name3: Type.Optional(Type.String({ examples: [''] })),
          tax_rate3: Type.Optional(Type.Number({ examples: [0] })),
          sort_id: Type.Optional(Type.String({ examples: ['0'] })),
          custom_value1: Type.Optional(Type.String({ examples: ['Department: IT'] })),
          custom_value2: Type.Optional(Type.String({ examples: ['Priority: High'] })),
          custom_value3: Type.Optional(Type.String({ examples: ['Approved by Manager'] })),
          custom_value4: Type.Optional(Type.String({ examples: ['Budget Code: IT-2024'] })),
          type_id: Type.Optional(Type.String({ examples: ['1'] })),
          tax_id: Type.Optional(Type.String({ examples: ['1'] })),
        }),
        { description: 'Array of line items for the purchase order' },
      ),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'PurchaseOrderRequest' },
)

export type PurchaseOrderRequest = Static<typeof PurchaseOrderRequestSchema>

export const BulkActionSchema = Type.Array(Type.Integer({ examples: [0] }), { ref: 'BulkAction' })

export type BulkAction = Static<typeof BulkActionSchema>

export const TaxRateRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'Unique among active tax rates in the authenticated company.',
    }),
    rate: Type.Number(),
  },
  { ref: 'TaxRateRequest' },
)

export type TaxRateRequest = Static<typeof TaxRateRequestSchema>

export const AccountSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The account hashed id', examples: ['AS3df3A'], readOnly: true }),
    ),
    account_sms_verified: Type.Optional(
      Type.Boolean({
        description: 'Whether the account phone number has been verified by SMS',
        examples: [true],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Always 0: accounts cannot be archived' }),
    ),
    can_trial: Type.Optional(
      Type.Boolean({
        description:
          'Whether the account can still start a free trial: it is less than 14 days old and has never had a plan or trial',
      }),
    ),
    current_version: Type.Optional(
      Type.String({ description: 'The version of Invoice Ninja this server runs' }),
    ),
    debug_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether debug mode is enabled on this server' }),
    ),
    default_company_id: Type.Optional(
      Type.String({ description: 'The hashed id of the company the account opens by default' }),
    ),
    default_url: Type.Optional(
      Type.String({ description: 'The base URL of this Invoice Ninja installation (APP_URL)' }),
    ),
    disable_auto_update: Type.Optional(
      Type.Boolean({ description: 'Whether automatic self-updates are disabled on this server' }),
    ),
    docuninja_num_users: Type.Optional(
      Type.Integer({ description: 'The number of DocuNinja users included in the plan' }),
    ),
    e_invoice_quota: Type.Optional(
      Type.Integer({
        description:
          'The number of e-invoices the account can still send through the e-invoicing network',
      }),
    ),
    email_quota: Type.Optional(
      Type.Integer({
        description:
          'The number of emails the account may send per day, 0 when the account is flagged',
      }),
    ),
    emails_sent: Type.Optional(
      Type.Integer({ description: 'The number of emails the account has sent today' }),
    ),
    has_iap_plan: Type.Optional(
      Type.Boolean({
        description:
          'Whether the account pays for its plan through an in-app purchase (App Store or Google Play)',
      }),
    ),
    hosted_client_count: Type.Optional(
      Type.Integer({ description: 'The maximum number of clients allowed on the hosted plan' }),
    ),
    hosted_company_count: Type.Optional(
      Type.Integer({ description: 'The maximum number of companies allowed on the hosted plan' }),
    ),
    is_docker: Type.Optional(
      Type.Boolean({
        description: 'Whether this server runs the official Docker image (IS_DOCKER is set)',
      }),
    ),
    is_hosted: Type.Optional(
      Type.Boolean({
        description: 'Whether this is the hosted platform rather than a self-hosted installation',
      }),
    ),
    is_migrated: Type.Optional(
      Type.Boolean({
        description:
          'Whether the account was migrated from Invoice Ninja v4. Migrated accounts get no trial days',
      }),
    ),
    is_premium: Type.Optional(
      Type.Boolean({
        description:
          'Hosted only: whether the account is on a paid plan, not in a trial and more than a month old. Always false on self-hosted installations',
      }),
    ),
    is_scheduler_running: Type.Optional(
      Type.Boolean({
        description:
          'Whether the cron scheduler has run on this server. Always true on the hosted platform',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description: 'A random 32 character key generated when the account is created',
      }),
    ),
    latest_version: Type.Optional(
      Type.String({ description: 'The latest released version of Invoice Ninja' }),
    ),
    nordigen_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the server is configured for Nordigen (GoCardless) bank integrations',
      }),
    ),
    num_users: Type.Optional(
      Type.Integer({ description: 'The number of users included in the plan' }),
    ),
    payment_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the payment for the current plan, an empty string when there is none',
      }),
    ),
    plan: Type.Optional(
      Type.String({
        description:
          'The active plan, for example pro or enterprise, an empty string when there is no plan or it has expired',
      }),
    ),
    plan_expires: Type.Optional(
      Type.String({
        description: 'The date the plan expires (YYYY-MM-DD), an empty string when not set',
      }),
    ),
    plan_paid: Type.Optional(
      Type.String({
        description:
          'The date the current plan term was paid (YYYY-MM-DD), an empty string when not set',
      }),
    ),
    plan_price: Type.Optional(
      Type.Number({
        description:
          'The price of the hosted plan per plan_term (month or year); 0 when there is no paid plan',
      }),
    ),
    plan_started: Type.Optional(
      Type.String({
        description: 'The date the plan started (YYYY-MM-DD), an empty string when not set',
      }),
    ),
    plan_term: Type.Optional(
      Type.String({ description: 'The billing term of the plan, month or year' }),
    ),
    referral_code: Type.Optional(
      Type.String({
        description:
          'The referral code the account signed up with (the rc parameter), an empty string when none',
      }),
    ),
    report_errors: Type.Optional(
      Type.Boolean({ description: 'Whether errors are reported to Invoice Ninja' }),
    ),
    set_react_as_default_ap: Type.Optional(
      Type.Boolean({ description: 'Whether the React app is the default web app' }),
    ),
    tax_api_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the server is configured for the Zip-Tax sales tax API',
      }),
    ),
    trial_days_left: Type.Optional(
      Type.Integer({
        description: 'The number of days left in the trial, always 0 on the hosted platform',
      }),
    ),
    trial_plan: Type.Optional(
      Type.String({
        description:
          'The plan being trialled, for example pro or enterprise, an empty string when there is no trial',
      }),
    ),
    trial_started: Type.Optional(
      Type.String({
        description: 'The date the trial started (YYYY-MM-DD), an empty string when not set',
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the account was last changed, as a Unix timestamp in seconds',
      }),
    ),
    upload_extensions: Type.Optional(
      Type.String({
        description:
          'A comma separated list of the file extensions that can be uploaded as documents',
      }),
    ),
    user_agent: Type.Optional(
      Type.String({ description: 'The user agent of the browser the account was created with' }),
    ),
    utm_content: Type.Optional(
      Type.String({ description: 'The utm_content campaign parameter recorded at sign up' }),
    ),
    utm_medium: Type.Optional(
      Type.String({ description: 'The utm_medium campaign parameter recorded at sign up' }),
    ),
    utm_source: Type.Optional(
      Type.String({ description: 'The utm_source campaign parameter recorded at sign up' }),
    ),
    utm_term: Type.Optional(
      Type.String({ description: 'The utm_term campaign parameter recorded at sign up' }),
    ),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const ClientContactRequestSchema = Type.Object(
  {
    first_name: Type.Optional(
      Type.String({ description: 'The first name of the contact', examples: ['Sarah'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'The last name of the contact', examples: ['Johnson'] }),
    ),
    phone: Type.Optional(
      Type.String({
        description: 'The phone number of the contact',
        examples: ['+1-555-123-4567'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'A Custom field value', examples: ['Preferred Customer'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A Custom field value', examples: ['West Region'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A Custom field value', examples: ['Referral: Jane Smith'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A Custom field value', examples: ['Account #12345'] }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email of the contact',
        examples: ['sarah.johnson@example.com'],
      }),
    ),
    password: Type.Optional(
      Type.String({
        description: 'The hashed password of the contact',
        examples: ['$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'],
      }),
    ),
    send_email: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag that determines if this contact should receive emails',
        examples: [true],
      }),
    ),
    cc_only: Type.Optional(
      Type.Boolean({
        description:
          'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
        examples: [false],
      }),
    ),
    can_sign: Type.Optional(
      Type.Boolean({
        description: 'When true this contact is permitted to electronically sign invitations.',
        examples: [false],
      }),
    ),
  },
  { ref: 'ClientContactRequest' },
)

export type ClientContactRequest = Static<typeof ClientContactRequestSchema>

export const ClientRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the client',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    contacts: Type.Optional(
      Type.Array(ClientContactRequestSchema, {
        description: 'A list of contacts associated with the client',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the client company or organization',
        examples: ['Bob & Co Housekeeping'],
      }),
    ),
    website: Type.Optional(
      Type.String({
        description: 'The website URL of the client company or organization',
        examples: ['https://www.boandco-housekeeping.com'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'Notes that are only visible to the user who created the client',
        examples: ['Client prefers email communication over phone calls'],
      }),
    ),
    industry_id: Type.Optional(
      Type.Number({
        description: 'The unique identifier of the industry the client operates in',
        examples: [5],
      }),
    ),
    size_id: Type.Optional(
      Type.Number({
        description:
          'The unique identifier for the size category of the client company or organization',
        examples: [2],
      }),
    ),
    address1: Type.Optional(
      Type.String({ description: "First line of the client's address", examples: ['123 Main St'] }),
    ),
    address2: Type.Optional(
      Type.String({
        description: "Second line of the client's address, if needed",
        examples: ['Apt 4B'],
      }),
    ),
    city: Type.Optional(
      Type.String({
        description: 'The city the client is located in',
        examples: ['Beverly Hills'],
      }),
    ),
    state: Type.Optional(
      Type.String({
        description: 'The state, province, or locality the client is located in',
        examples: ['California'],
      }),
    ),
    postal_code: Type.Optional(
      Type.String({
        description: 'The postal code or ZIP code of the client',
        examples: ['90210'],
      }),
    ),
    phone: Type.Optional(
      Type.String({ description: "The client's phone number", examples: ['555-3434-3434'] }),
    ),
    country_id: Type.Optional(CountryTypeSchema),
    custom_value1: Type.Optional(
      Type.String({
        description: 'A custom field for storing additional information',
        examples: ['Preferred contact: Email'],
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description: 'A custom field for storing additional information',
        examples: ['Account manager: John Doe'],
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description: 'A custom field for storing additional information',
        examples: ['VIP client: Yes'],
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description: 'A custom field for storing additional information',
        examples: ['Annual contract value: $50,000'],
      }),
    ),
    vat_number: Type.Optional(
      Type.String({
        description: "The client's VAT (Value Added Tax) number, if applicable",
        examples: ['VAT123456'],
      }),
    ),
    id_number: Type.Optional(
      Type.String({
        description:
          'A unique identification number for the client, such as a tax ID or business registration number',
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'A system-assigned unique number for the client, typically used for invoicing purposes',
        examples: ['CL-0001'],
      }),
    ),
    shipping_address1: Type.Optional(
      Type.String({
        description: "First line of the client's shipping address",
        examples: ['5 Wallaby Way'],
      }),
    ),
    shipping_address2: Type.Optional(
      Type.String({
        description: "Second line of the client's shipping address, if needed",
        examples: ['Suite 5'],
      }),
    ),
    shipping_city: Type.Optional(
      Type.String({
        description: "The city of the client's shipping address",
        examples: ['Perth'],
      }),
    ),
    shipping_state: Type.Optional(
      Type.String({
        description: "The state, province, or locality of the client's shipping address",
        examples: ['Western Australia'],
      }),
    ),
    shipping_postal_code: Type.Optional(
      Type.String({
        description: "The postal code or ZIP code of the client's shipping address",
        examples: ['6110'],
      }),
    ),
    shipping_country_id: Type.Optional(
      Type.Integer({
        description:
          "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
        examples: [4],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'A boolean value indicating whether the client has been deleted or not',
        examples: [false],
        readOnly: true,
      }),
    ),
    group_settings_id: Type.Optional(
      Type.String({
        description: 'The group settings assigned to the client',
        examples: ['Opnel5aKBz'],
      }),
    ),
    routing_id: Type.Optional(
      Type.String({
        description: 'The routing address id for e-invoicing for this client',
        examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
      }),
    ),
    is_tax_exempt: Type.Optional(
      Type.Boolean({
        description: 'Flag which defines if the client is exempt from taxes',
        examples: [false],
      }),
    ),
    has_valid_vat_number: Type.Optional(
      Type.Boolean({
        description: 'Flag which defines if the client has a valid VAT number',
        examples: [false],
      }),
    ),
    classification: Type.Optional(
      Type.String({ description: 'The classification of the client', examples: ['individual'] }),
    ),
    settings: Type.Optional(ClientSettingsSchema),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'ClientRequest' },
)

export type ClientRequest = Static<typeof ClientRequestSchema>

export const ChartDateRequestSchema = Type.Object(
  {
    date_range: Type.Optional(
      Type.Union([
        Type.Literal('last7_days'),
        Type.Literal('last30_days'),
        Type.Literal('last365_days'),
        Type.Literal('this_month'),
        Type.Literal('last_month'),
        Type.Literal('this_quarter'),
        Type.Literal('last_quarter'),
        Type.Literal('this_year'),
        Type.Literal('last_year'),
        Type.Literal('all_time'),
        Type.Literal('custom'),
      ]),
    ),
    start_date: Type.Optional(Type.String({ format: 'date' })),
    end_date: Type.Optional(Type.String({ format: 'date' })),
    include_drafts: Type.Optional(Type.Boolean()),
  },
  { ref: 'ChartDateRequest' },
)

export type ChartDateRequest = Static<typeof ChartDateRequestSchema>

export const GenericBulkActionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description: 'The action to perform ie. archive / restore / delete',
        examples: ['archive'],
      }),
    ),
    ids: Type.Optional(
      Type.Array(
        Type.String({
          description: 'string array of client hashed ids',
          examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
        }),
      ),
    ),
  },
  { ref: 'GenericBulkAction' },
)

export type GenericBulkAction = Static<typeof GenericBulkActionSchema>

export const CreditInvitationRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The entity invitation hashed id',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    client_contact_id: Type.String({
      description: 'The client contact hashed id',
      examples: ['Opnel5aKBz'],
    }),
    key: Type.Optional(
      Type.String({
        description: 'The invitation key',
        examples: ['Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    link: Type.Optional(
      Type.String({
        description: 'The invitation link',
        examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    sent_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'The invitation sent date', readOnly: true }),
    ),
    viewed_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The invitation viewed date',
        readOnly: true,
      }),
    ),
    opened_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The invitation opened date',
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1434342123], readOnly: true }),
    ),
    email_error: Type.Optional(
      Type.String({
        description: 'The email error',
        examples: ['The email error'],
        readOnly: true,
      }),
    ),
    email_status: Type.Optional(Type.String({ description: 'The email status', readOnly: true })),
  },
  { ref: 'CreditInvitationRequest' },
)

export type CreditInvitationRequest = Static<typeof CreditInvitationRequestSchema>

export const TagSchema = Type.Object(
  {
    id: Type.String({ description: 'The hashed tag id', examples: ['Opnel5aKBz'], readOnly: true }),
    entity_type: Type.Union(
      [
        Type.Literal('App\\Models\\Company'),
        Type.Literal('App\\Models\\BankTransaction'),
        Type.Literal('App\\Models\\Client'),
        Type.Literal('App\\Models\\Credit'),
        Type.Literal('App\\Models\\Expense'),
        Type.Literal('App\\Models\\Invoice'),
        Type.Literal('App\\Models\\Payment'),
        Type.Literal('App\\Models\\Product'),
        Type.Literal('App\\Models\\Project'),
        Type.Literal('App\\Models\\PurchaseOrder'),
        Type.Literal('App\\Models\\Quote'),
        Type.Literal('App\\Models\\RecurringExpense'),
        Type.Literal('App\\Models\\RecurringInvoice'),
        Type.Literal('App\\Models\\Task'),
        Type.Literal('App\\Models\\Vendor'),
      ],
      {
        description: 'The fully qualified class name this tag may be assigned to',
        examples: ['App\\Models\\Task'],
      },
    ),
    name: Type.String({
      pattern: '^[^,]+$',
      maxLength: 191,
      description:
        'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
      examples: ['Urgent'],
    }),
    color: Type.Union([
      Type.String({
        pattern: '^#(?:[0-9a-fA-F]{3}){1,2}$',
        description: 'The tag color as a 3 or 6 digit hex value, or null when unset',
        examples: ['#FF0000'],
      }),
      Type.Null(),
    ]),
    is_deleted: Type.Boolean({
      description: 'A boolean flag determining if the tag has been deleted',
      examples: [false],
      readOnly: true,
    }),
    created_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1710410400], readOnly: true }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [1710410400], readOnly: true }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp', examples: [0], readOnly: true }),
    ),
  },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const TagRequestSchema = Type.Object(
  {
    entity_type: Type.Union(
      [
        Type.Literal('App\\Models\\Company'),
        Type.Literal('App\\Models\\BankTransaction'),
        Type.Literal('App\\Models\\Client'),
        Type.Literal('App\\Models\\Credit'),
        Type.Literal('App\\Models\\Expense'),
        Type.Literal('App\\Models\\Invoice'),
        Type.Literal('App\\Models\\Payment'),
        Type.Literal('App\\Models\\Product'),
        Type.Literal('App\\Models\\Project'),
        Type.Literal('App\\Models\\PurchaseOrder'),
        Type.Literal('App\\Models\\Quote'),
        Type.Literal('App\\Models\\RecurringExpense'),
        Type.Literal('App\\Models\\RecurringInvoice'),
        Type.Literal('App\\Models\\Task'),
        Type.Literal('App\\Models\\Vendor'),
      ],
      {
        description: 'Required on create. Immutable after creation.',
        examples: ['App\\Models\\Task'],
      },
    ),
    name: Type.String({
      pattern: '^[^,]+$',
      maxLength: 191,
      description:
        'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
      examples: ['Urgent'],
    }),
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#(?:[0-9a-fA-F]{3}){1,2}$',
          description: 'The tag color as a 3 or 6 digit hex value, or null to clear it.',
          examples: ['#FF0000'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TagRequest' },
)

export type TagRequest = Static<typeof TagRequestSchema>

export const TagBulkActionSchema = Type.Object(
  {
    ids: Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
      description: 'Array of hashed tag IDs to action',
    }),
    action: Type.Optional(
      Type.Union([Type.Literal('archive'), Type.Literal('restore'), Type.Literal('delete')], {
        description: 'Bulk action to perform. May be supplied in the query string or request body.',
        examples: ['archive'],
      }),
    ),
  },
  { ref: 'TagBulkAction' },
)

export type TagBulkAction = Static<typeof TagBulkActionSchema>

export const ProjectBurnupRequestSchema = Type.Object(
  {
    date_range: Type.Optional(Type.Unknown()),
    start_date: Type.Optional(Type.String({ format: 'date' })),
    end_date: Type.Optional(Type.String({ format: 'date' })),
    include_drafts: Type.Optional(Type.Boolean()),
    bucket_type: Type.Optional(
      Type.Union([Type.Literal('daily'), Type.Literal('weekly'), Type.Literal('monthly')], {
        default: 'daily',
      }),
    ),
  },
  { ref: 'ProjectBurnupRequest' },
)

export type ProjectBurnupRequest = Static<typeof ProjectBurnupRequestSchema>

export const RecurringInvoiceRequestSchema = Type.Object(
  {
    client_id: Type.String({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Recurring invoice date',
        examples: ['2024-01-01'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Due date for the recurring invoice',
        examples: ['2024-01-31'],
      }),
    ),
    frequency_id: Type.String({
      description: 'Frequency ID for recurring invoice',
      examples: ['1'],
    }),
    remaining_cycles: Type.Optional(
      Type.String({ description: 'Number of remaining cycles', examples: ['5'] }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'Private notes for the recurring invoice',
        examples: ['Internal notes about this recurring invoice'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'Public notes for the recurring invoice',
        examples: ['Thank you for your business!'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'Custom field value 1', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'Custom field value 2', examples: ['Custom value 2'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'Custom field value 3', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'Custom field value 4', examples: ['Custom value 4'] }),
    ),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the invoice',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'RecurringInvoiceRequest' },
)

export type RecurringInvoiceRequest = Static<typeof RecurringInvoiceRequestSchema>

export const PaymentRequestSchema = Type.Object(
  {
    category_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the payment category',
        examples: ['Opnel5aKBz'],
      }),
    ),
    idempotency_key: Type.Optional(
      Type.String({
        description: 'Unique key to ensure idempotent payment processing',
        examples: ['key_1234567890abcdef'],
      }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['Opnel5aKBz'] }),
    ),
    client_contact_id: Type.Optional(
      Type.String({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    type_id: Type.Optional(PaymentTypeSchema),
    date: Type.Optional(
      Type.String({ format: 'date', description: 'The Payment date', examples: ['2024-01-01'] }),
    ),
    transaction_reference: Type.Optional(
      Type.String({
        description: 'The transaction reference as defined by the payment gateway',
        examples: ['xcsSxcs124asd'],
      }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'The private notes of the payment',
        examples: ['The payment was refunded due to error'],
      }),
    ),
    amount: Type.Optional(
      Type.Number({ description: 'The amount of this payment', examples: [10] }),
    ),
    invoices: Type.Optional(Type.Array(InvoicePaymentableSchema, { description: '' })),
    credits: Type.Optional(Type.Array(CreditPaymentableSchema, { description: '' })),
    number: Type.Optional(
      Type.String({
        description:
          'The payment number - is a unique alpha numeric number per payment per company',
        examples: ['PAY_101'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'PaymentRequest' },
)

export type PaymentRequest = Static<typeof PaymentRequestSchema>

export const RecurringQuoteSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the recurring quote',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The client hashed id', examples: ['Opnel5aKBz'] }),
    ),
    status_id: Type.Optional(
      Type.String({ description: 'The quote status variable', examples: ['4'] }),
    ),
    frequency_id: Type.Optional(
      Type.String({ description: 'The recurring quote frequency', examples: ['4'] }),
    ),
    remaining_cycles: Type.Optional(
      Type.Integer({ description: 'The number of quotes left to be generated', examples: [4] }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'The recurringquote number - is a unique alpha numeric number per quote per company',
        examples: ['INV_101'],
      }),
    ),
    po_number: Type.Optional(
      Type.String({
        description: 'The purchase order associated with this recurring quote',
        examples: ['PO-1234'],
      }),
    ),
    terms: Type.Optional(
      Type.String({ description: 'The quote terms', examples: ['These are quote terms'] }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'The public notes of the quote',
        examples: ['These are some public notes'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'The private notes of the quote',
        examples: ['These are some private notes'],
      }),
    ),
    footer: Type.Optional(Type.String({ description: 'The quote footer notes', examples: [''] })),
    custom_value1: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['2022-10-01'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Something custom'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A custom field value', examples: [''] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A custom field value', examples: [''] }),
    ),
    tax_name1: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_name2: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_rate1: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    tax_rate2: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    tax_name3: Type.Optional(Type.String({ description: 'The tax name', examples: [''] })),
    tax_rate3: Type.Optional(Type.Number({ description: 'The tax rate', examples: [10] })),
    total_taxes: Type.Optional(
      Type.Number({ description: 'The total taxes for the quote', examples: [10] }),
    ),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the quote',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The quote amount', examples: [10] })),
    balance: Type.Optional(Type.Number({ description: 'The quote balance', examples: [10] })),
    paid_to_date: Type.Optional(
      Type.Number({ description: 'The amount paid on the quote to date', examples: [10] }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'The quote discount, can be an amount or a percentage',
        examples: [10],
      }),
    ),
    partial: Type.Optional(
      Type.Number({ description: 'The deposit/partial amount', examples: [10] }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Flag determining if the discount is an amount or a percentage',
        examples: [true],
      }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Defines if the quote has been deleted', examples: [true] }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Defines the type of taxes used as either inclusive or exclusive',
        examples: [true],
      }),
    ),
    date: Type.Optional(
      Type.String({
        description: 'The date of the recurring quote, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    last_sent_date: Type.Optional(
      Type.String({
        description: 'The date the last quote was generated and sent, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    next_send_date: Type.Optional(
      Type.String({
        description:
          'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    partial_due_date: Type.Optional(
      Type.String({
        description: 'The due date for the deposit/partial amount, an empty string when not set',
        examples: ['1994-07-30'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        description:
          'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
        examples: ['1994-07-30'],
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    archived_at: Type.Optional(Type.Integer({ description: 'Timestamp', examples: [1434342123] })),
    custom_surcharge1: Type.Optional(
      Type.Number({ description: 'First Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge2: Type.Optional(
      Type.Number({ description: 'Second Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge3: Type.Optional(
      Type.Number({ description: 'Third Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge4: Type.Optional(
      Type.Number({ description: 'Fourth Custom Surcharge', examples: [10] }),
    ),
    custom_surcharge_tax1: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax2: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax3: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax4: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    auto_bill: Type.Optional(
      Type.String({
        description:
          "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
      }),
    ),
    auto_bill_enabled: Type.Optional(
      Type.Boolean({ description: 'True when auto_bill is always or optout' }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the recurring quote was created, as a Unix timestamp in seconds',
      }),
    ),
    design_id: Type.Optional(
      Type.String({
        description:
          'The hashed id of the design used to render the quotes this recurring quote generates',
      }),
    ),
    documents: Type.Optional(
      Type.Array(DocumentSchema, { description: 'The documents attached to the recurring quote' }),
    ),
    due_date_days: Type.Optional(
      Type.String({
        description:
          "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
      }),
    ),
    entity_type: Type.Optional(
      Type.String({ description: 'The type of the record, always "recurringQuote"' }),
    ),
    exchange_rate: Type.Optional(
      Type.Number({
        description: 'The exchange rate between the client currency and the company currency',
      }),
    ),
    has_expenses: Type.Optional(
      Type.Boolean({
        description:
          'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
      }),
    ),
    has_tasks: Type.Optional(
      Type.Boolean({
        description:
          'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
      }),
    ),
    invitations: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The invitations of the recurring quote' }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the project the recurring quote belongs to; empty if none',
      }),
    ),
    recurring_dates: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The upcoming dates quotes are generated on' }),
    ),
    subscription_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the subscription that created the recurring quote',
      }),
    ),
    vendor_id: Type.Optional(
      Type.String({
        description: 'The hashed id of the vendor linked to the recurring quote; empty if none',
      }),
    ),
  },
  { ref: 'RecurringQuote' },
)

export type RecurringQuote = Static<typeof RecurringQuoteSchema>

export const ProjectRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Project name', examples: ['Website Redesign Project'] }),
    client_id: Type.String({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
    description: Type.Optional(
      Type.String({
        description: 'Project description',
        examples: ['Complete redesign of company website'],
      }),
    ),
    budgeted_hours: Type.Optional(
      Type.Number({ description: 'Budgeted hours for the project', examples: [120.5] }),
    ),
    task_rate: Type.Optional(
      Type.Number({ description: 'Hourly rate for tasks in this project', examples: [75] }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Due date for the project',
        examples: ['2024-03-31'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'Custom field value 1', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'Custom field value 2', examples: ['Custom value 2'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'Custom field value 3', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'Custom field value 4', examples: ['Custom value 4'] }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the project is deleted', examples: [false] }),
    ),
    archived_at: Type.Optional(
      Type.Integer({ description: 'Timestamp when project was archived', examples: [1640995200] }),
    ),
    color: Type.Optional(
      Type.String({ description: 'Project color for UI display', examples: ['#FF5733'] }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'ProjectRequest' },
)

export type ProjectRequest = Static<typeof ProjectRequestSchema>

export const ProductBulkActionSchema = Type.Object(
  {
    action: Type.String({
      description: 'The action to perform ie. archive / restore / delete / set_tax_id',
      examples: ['archive'],
    }),
    ids: Type.Array(
      Type.String({
        description: 'string array of client hashed ids',
        examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
      }),
    ),
    tax_id: Type.Optional(
      Type.String({
        description:
          "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
        examples: ['1'],
      }),
    ),
  },
  { ref: 'ProductBulkAction' },
)

export type ProductBulkAction = Static<typeof ProductBulkActionSchema>

export const FillableInvoiceSchema = Type.Object(
  {
    assigned_user_id: Type.Optional(
      Type.String({ description: "The assigned user's hashed ID", examples: ['a1b2c3d4'] }),
    ),
    client_id: Type.Optional(
      Type.String({ description: "The client's hashed ID", examples: ['x1y2z3a4'] }),
    ),
    number: Type.Optional(
      Type.String({
        description: 'The unique alphanumeric invoice number for each invoice per company',
        examples: ['INV_101'],
      }),
    ),
    po_number: Type.Optional(
      Type.String({
        description: 'The purchase order number associated with the invoice',
        examples: ['PO12345'],
      }),
    ),
    terms: Type.Optional(
      Type.String({
        description: 'The terms and conditions for the invoice',
        examples: ['Net 30'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'Public notes visible to the client on the invoice',
        examples: ['Thank you for your business.'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'Private notes for internal use only',
        examples: ['Client is a slow payer.'],
      }),
    ),
    footer: Type.Optional(
      Type.String({
        description: 'The footer text displayed on the invoice',
        examples: ['Authorized Signature'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({
        description: 'First custom value for additional information',
        examples: ['Project ABC'],
      }),
    ),
    custom_value2: Type.Optional(
      Type.String({
        description: 'Second custom value for additional information',
        examples: ['Department XYZ'],
      }),
    ),
    custom_value3: Type.Optional(
      Type.String({
        description: 'Third custom value for additional information',
        examples: ['Location 123'],
      }),
    ),
    custom_value4: Type.Optional(
      Type.String({
        description: 'Fourth custom value for additional information',
        examples: ['Currency USD'],
      }),
    ),
    tax_name1: Type.Optional(
      Type.String({
        description: 'Name of the first tax applied to the invoice',
        examples: ['VAT'],
      }),
    ),
    tax_name2: Type.Optional(
      Type.String({
        description: 'Name of the second tax applied to the invoice',
        examples: ['GST'],
      }),
    ),
    tax_rate1: Type.Optional(
      Type.Number({ description: 'Rate of the first tax applied to the invoice', examples: [10] }),
    ),
    tax_rate2: Type.Optional(
      Type.Number({ description: 'Rate of the second tax applied to the invoice', examples: [5] }),
    ),
    tax_name3: Type.Optional(
      Type.String({
        description: 'Name of the third tax applied to the invoice',
        examples: ['PST'],
      }),
    ),
    tax_rate3: Type.Optional(
      Type.Number({ description: 'Rate of the third tax applied to the invoice', examples: [8] }),
    ),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the invoice',
      }),
    ),
    discount: Type.Optional(
      Type.Number({ description: 'The discount applied to the invoice', examples: [10] }),
    ),
    partial: Type.Optional(
      Type.Number({ description: 'The partial amount applied to the invoice', examples: [20] }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the discount applied is a fixed amount or a percentage',
        examples: [true],
      }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the tax rates applied to the invoice are inclusive or exclusive',
        examples: [true],
      }),
    ),
    date: Type.Optional(
      Type.String({ description: 'The date the invoice was issued', examples: ['1994-07-30'] }),
    ),
    partial_due_date: Type.Optional(
      Type.String({
        description: 'The due date for the partial payment',
        examples: ['1994-08-15'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({ description: 'The due date for the invoice', examples: ['1994-08-30'] }),
    ),
    custom_surcharge1: Type.Optional(
      Type.Number({ description: 'First custom surcharge applied to the invoice', examples: [10] }),
    ),
    custom_surcharge2: Type.Optional(
      Type.Number({
        description: 'Second custom surcharge applied to the invoice',
        examples: [15],
      }),
    ),
    custom_surcharge3: Type.Optional(
      Type.Number({ description: 'Third custom surcharge applied to the invoice', examples: [5] }),
    ),
    custom_surcharge4: Type.Optional(
      Type.Number({
        description: 'Fourth custom surcharge applied to the invoice',
        examples: [20],
      }),
    ),
  },
  { ref: 'FillableInvoice' },
)

export type FillableInvoice = Static<typeof FillableInvoiceSchema>

export const CreditRequestSchema = Type.Object(
  {
    user_id: Type.Optional(
      Type.String({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] }),
    ),
    assigned_user_id: Type.Optional(
      Type.String({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] }),
    ),
    client_id: Type.String({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
    number: Type.Optional(
      Type.String({
        description: 'The credit number - is a unique alpha numeric number per credit per company',
        examples: ['INV-2024-0001'],
      }),
    ),
    po_number: Type.Optional(
      Type.String({
        description: 'The purchase order associated with this credit',
        examples: ['PO-2024-0123'],
      }),
    ),
    terms: Type.Optional(
      Type.String({
        description: 'The credit terms',
        examples: ['Net 30 - Payment is due within 30 days of credit date'],
      }),
    ),
    public_notes: Type.Optional(
      Type.String({
        description: 'The public notes of the credit',
        examples: ['Thank you for your business. Please include credit number with payment.'],
      }),
    ),
    private_notes: Type.Optional(
      Type.String({
        description: 'The private notes of the credit',
        examples: ['Client requested expedited delivery - premium rates apply'],
      }),
    ),
    footer: Type.Optional(
      Type.String({
        description: 'The credit footer notes',
        examples: ['Payment accepted via bank transfer or credit card'],
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Department: Sales'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Region: North America'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Contract: C-2024-156'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A custom field value', examples: ['Priority: High'] }),
    ),
    tax_name1: Type.Optional(Type.String({ description: 'The tax name', examples: ['VAT'] })),
    tax_name2: Type.Optional(Type.String({ description: 'The tax name', examples: ['GST'] })),
    tax_rate1: Type.Optional(Type.Number({ description: 'The tax rate', examples: [20] })),
    tax_rate2: Type.Optional(Type.Number({ description: 'The tax rate', examples: [5] })),
    tax_name3: Type.Optional(Type.String({ description: 'The tax name', examples: ['State Tax'] })),
    tax_rate3: Type.Optional(Type.Number({ description: 'The tax rate', examples: [8.5] })),
    line_items: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'An array of objects which define the line items of the credit',
      }),
    ),
    invitations: Type.Optional(
      Type.Array(CreditInvitationRequestSchema, {
        description: 'An array of objects which define the invitations of the credit',
      }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'The credit discount, can be an amount or a percentage',
        examples: [15],
      }),
    ),
    partial: Type.Optional(
      Type.Number({ description: 'The deposit/partial amount', examples: [250] }),
    ),
    is_amount_discount: Type.Optional(
      Type.Boolean({
        description: 'Flag determining if the discount is an amount or a percentage',
        examples: [true],
      }),
    ),
    uses_inclusive_taxes: Type.Optional(
      Type.Boolean({
        description: 'Defines the type of taxes used as either inclusive or exclusive',
        examples: [true],
      }),
    ),
    date: Type.Optional(
      Type.String({ format: 'date', description: 'The credit Date', examples: ['2024-03-15'] }),
    ),
    partial_due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The due date for the deposit/partial amount',
        examples: ['2024-03-29'],
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The due date of the credit',
        examples: ['2024-04-14'],
      }),
    ),
    custom_surcharge1: Type.Optional(
      Type.Number({ description: 'First Custom Surcharge', examples: [25] }),
    ),
    custom_surcharge2: Type.Optional(
      Type.Number({ description: 'Second Custom Surcharge', examples: [35] }),
    ),
    custom_surcharge3: Type.Optional(
      Type.Number({ description: 'Third Custom Surcharge', examples: [45] }),
    ),
    custom_surcharge4: Type.Optional(
      Type.Number({ description: 'Fourth Custom Surcharge', examples: [55] }),
    ),
    custom_surcharge_tax1: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax2: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax3: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    custom_surcharge_tax4: Type.Optional(
      Type.Boolean({
        description: 'Toggles charging taxes on custom surcharge amounts',
        examples: [true],
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        description: 'The project associated with this credit',
        examples: ['Opnel5aKBz'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Opnel5aKBz'] }), {
        description:
          'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      }),
    ),
  },
  { ref: 'CreditRequest' },
)

export type CreditRequest = Static<typeof CreditRequestSchema>

export const UserRefSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The hashed id of the user',
        examples: ['Opnel5aKBz'],
        readOnly: true,
      }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'The first name of the user', examples: ['Brad'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'The last name of the user', examples: ['Pitt'] }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The users email address', examples: ['brad@pitt.com'] }),
    ),
    phone: Type.Optional(
      Type.String({ description: 'The users phone number', examples: ['555-1233-23232'] }),
    ),
    signature: Type.Optional(
      Type.String({ description: 'The users sign off signature', examples: ['Have a nice day!'] }),
    ),
    oauth_provider_id: Type.Optional(
      Type.String({ description: 'The oauth entity id', examples: ['google'], readOnly: true }),
    ),
    language_id: Type.Optional(
      Type.String({ description: 'The language id of the user', examples: ['1'] }),
    ),
    verified_phone_number: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag if the user has their phone verified. Required to settings up 2FA',
        examples: [true],
        readOnly: true,
      }),
    ),
    has_password: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the user has a password',
        examples: [true],
        readOnly: true,
      }),
    ),
    last_confirmed_email_address: Type.Optional(
      Type.String({
        description: 'The last confirmed email address of the user',
        examples: ['bob@gmail.com'],
        readOnly: true,
      }),
    ),
    custom_value1: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['Custom value 1'] }),
    ),
    custom_value2: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['$1000'] }),
    ),
    custom_value3: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['Custom value 3'] }),
    ),
    custom_value4: Type.Optional(
      Type.String({ description: 'A custom value', examples: ['Custom value 4'] }),
    ),
    is_deleted: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag determining if the user has been deleted',
        examples: [true],
        readOnly: true,
      }),
    ),
    google_2fa_secret: Type.Optional(
      Type.Boolean({
        description: 'Whether the user has two factor authentication enabled',
        examples: [false],
        readOnly: true,
      }),
    ),
    passkey_enabled: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag if passkey auth is enabled for this user',
        examples: [true],
        readOnly: true,
      }),
    ),
    passkey_count: Type.Optional(
      Type.Integer({
        description: 'The number of registered passkeys for this user',
        examples: [2],
        readOnly: true,
      }),
    ),
    oauth_user_token: Type.Optional(
      Type.String({
        description: 'Masked as *** when an OAuth token is stored, otherwise an empty string',
        examples: ['***'],
      }),
    ),
    user_logged_in_notification: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating whether to send login notifications',
        examples: [true],
      }),
    ),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    company_user: Type.Optional(
      Type.Any({
        description:
          'The company user of the user in the current company, returned with include=company_user',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'When the user was created, as a Unix timestamp in seconds' }),
    ),
    email_verified_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
        }),
        Type.Null(),
      ]),
    ),
    last_login: Type.Optional(
      Type.Integer({
        description: 'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
      }),
    ),
    referral_code: Type.Optional(
      Type.String({
        description:
          'The code that new accounts sign up with to be counted as referred by this user',
      }),
    ),
    referral_meta: Type.Optional(
      Type.Any({
        description: 'The number of accounts the user referred, by plan: free, pro and enterprise',
      }),
    ),
    settings: Type.Optional(
      Type.Any({
        description:
          "The user's settings, currently calendar_connection with the status and email of the connected calendar",
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'When the user was last changed, as a Unix timestamp in seconds',
      }),
    ),
  },
  { ref: 'UserRef' },
)

export type UserRef = Static<typeof UserRefSchema>

export const UserRequestSchema = Type.Intersect(
  [
    UserSchema,
    Type.Object({
      avatar: Type.Optional(
        Type.String({
          description: 'The users avatar',
          examples: ['https://url.to.your/avatar.png'],
        }),
      ),
      accepted_terms_version: Type.Optional(
        Type.String({
          description: 'The version of the invoice ninja terms that has been accepted by the user',
          examples: ['1.0.1'],
        }),
      ),
      oauth_user_id: Type.Optional(
        Type.String({
          description: 'The provider id of the oauth entity',
          examples: ['jkhasdf789as6f675sdf768sdfs'],
        }),
      ),
    }),
  ],
  {
    ref: 'UserRequest',
    description:
      'The user fields a request can send: the User fields, plus inputs the API accepts but does not return',
  },
)

export type UserRequest = Static<typeof UserRequestSchema>

export const CompanyUserSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.String({
        description: 'The user permissions for this company in a comma separated list',
        examples: ['create_invoice,create_client,view_client'],
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Settings that are used for the flutter applications to store user preferences / metadata',
          readOnly: true,
        },
      ),
    ),
    react_settings: Type.Optional(
      Type.Object(
        {},
        { description: 'Dedicated settings object for the react web application', readOnly: true },
      ),
    ),
    flutter_settings: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
          readOnly: true,
        },
      ),
    ),
    is_owner: Type.Optional(
      Type.Boolean({
        description: 'Determines whether the user owns this company',
        examples: [true],
        readOnly: true,
      }),
    ),
    is_admin: Type.Optional(
      Type.Boolean({
        description: 'Determines whether the user is the admin of this company',
        examples: [true],
        readOnly: true,
      }),
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description: 'Determines whether the users access to this company has been locked',
        examples: [true],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The last time the record was modified, format Unix Timestamp',
        examples: [1231232312321],
      }),
    ),
    account: Type.Optional(AccountSchema),
    company: Type.Optional(CompanySchema),
    user: Type.Optional(UserRefSchema),
    token: Type.Optional(CompanyTokenSchema),
    archived_at: Type.Optional(
      Type.Integer({
        description:
          'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'When the company user was created, as a Unix timestamp in seconds',
      }),
    ),
    ninja_portal_url: Type.Optional(
      Type.String({ description: 'The URL of the Invoice Ninja account portal' }),
    ),
    notifications: Type.Optional(
      Type.Any({ description: 'The notification preferences of the user in this company' }),
    ),
    permissions_updated_at: Type.Optional(
      Type.Integer({
        description:
          "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
      }),
    ),
  },
  { ref: 'CompanyUser' },
)

export type CompanyUser = Static<typeof CompanyUserSchema>

export const ExpenseRequestSchema = Type.Intersect(
  [
    ExpenseSchema,
    Type.Object({
      purchase_order_id: Type.Optional(
        Type.String({
          description: 'The unique identifier of the associated purchase order',
          examples: ['Opnel5aKBz'],
        }),
      ),
    }),
  ],
  {
    ref: 'ExpenseRequest',
    description:
      'The expense fields a request can send: the Expense fields, plus inputs the API accepts but does not return',
  },
)

export type ExpenseRequest = Static<typeof ExpenseRequestSchema>

export const InvoicePaymentScheduleRequestSchema = Type.Object(
  {
    next_run: Type.String({ format: 'date' }),
    frequency_id: Type.Optional(
      Type.Integer({
        description:
          'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
      }),
    ),
    remaining_cycles: Type.Optional(Type.Integer({ description: 'Required with frequency_id.' })),
    parameters: Type.Optional(
      Type.Object({
        auto_bill: Type.Optional(Type.Boolean({ default: false })),
        schedule: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Integer(),
              date: Type.String({ format: 'date' }),
              amount: Type.Number(),
              is_amount: Type.Boolean(),
            }),
          ),
        ),
      }),
    ),
    schedule: Type.Optional(
      Type.Array(
        Type.Object({
          date: Type.String({ format: 'date' }),
          amount: Type.Number(),
          is_amount: Type.Boolean(),
        }),
        {
          description:
            'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
        },
      ),
    ),
  },
  {
    ref: 'InvoicePaymentScheduleRequest',
    description:
      'Supply frequency_id with remaining_cycles, or explicit schedule entries. The server supplies parameters.invoice_id from the route and normalizes the schedule.',
  },
)

export type InvoicePaymentScheduleRequest = Static<typeof InvoicePaymentScheduleRequestSchema>

export const TaskSortRequestSchema = Type.Object(
  {
    status_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Hashed task status ids in their new order; each status gets its position as status_order',
        examples: [['Wpmbk5ezJn', 'Opnel5aKBz']],
      }),
    ),
    task_ids: Type.Record(Type.String(), Type.Array(Type.String()), {
      description:
        'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
      examples: [{ Wpmbk5ezJn: ['D2J234DFA', 'E3K345EFB'], Opnel5aKBz: ['F4L456FGC'] }],
    }),
  },
  { ref: 'TaskSortRequest' },
)

export type TaskSortRequest = Static<typeof TaskSortRequestSchema>

export const RecurringExpenseRequestSchema = Type.Intersect(
  [
    RecurringExpenseSchema,
    Type.Object({
      next_send_date_client: Type.Optional(
        Type.String({
          format: 'date',
          description: 'The next scheduled send date for the client',
          examples: ['2024-12-31'],
        }),
      ),
    }),
  ],
  {
    ref: 'RecurringExpenseRequest',
    description:
      'The recurring expense fields a request can send: the RecurringExpense fields, plus inputs the API accepts but does not return',
  },
)

export type RecurringExpenseRequest = Static<typeof RecurringExpenseRequestSchema>

export const DocumentUpdateRequestSchema = Type.Object(
  { name: Type.Optional(Type.String()), is_public: Type.Optional(Type.Boolean()) },
  { ref: 'DocumentUpdateRequest' },
)

export type DocumentUpdateRequest = Static<typeof DocumentUpdateRequestSchema>

export const EntityEmailHistoryRequestSchema = Type.Object(
  {
    entity: Type.Union([
      Type.Literal('invoice'),
      Type.Literal('quote'),
      Type.Literal('credit'),
      Type.Literal('recurring_invoice'),
      Type.Literal('purchase_order'),
    ]),
    entity_id: Type.String({
      description: 'Entity hashed ID belonging to the authenticated company.',
    }),
  },
  { ref: 'EntityEmailHistoryRequest' },
)

export type EntityEmailHistoryRequest = Static<typeof EntityEmailHistoryRequestSchema>

export const XAPISECRETParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['password'] })),
)
export const XRequestedWithParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['XMLHttpRequest'] })),
)
export const XAPITOKENParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['TOKEN'] })),
)
export const XAPIPASSWORDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['supersecretpassword'] })),
)
export const BankIntegrationIncludeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ClientIncludeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ActivityIncludeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LoginIncludeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PerPageMetaParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PageMetaParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IncludeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['first_load'] })),
)
export const IncludeStaticParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['include_static=true'] })),
)
export const ClearCacheParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['clear_cache=true'] })),
)
export const IndexParamsSchema = resolver(toStandardSchemaV1(Type.String({ examples: ['user'] })))
export const ApiVersionParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SortClientsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['name|desc', 'balance|asc']] })),
)
export const SortInvoicesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['number|asc', 'balance|desc']] })),
)
export const SortQuotesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['number|asc', 'id|desc']] })),
)
export const SortPaymentsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['date|desc', 'amount|asc']] })),
)
export const SortProductsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['product_key|asc', 'id|desc']] })),
)
export const SortRecurringInvoicesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.String(), { examples: [['number|asc', 'next_send_date|desc']] }),
  ),
)
export const SortLocationsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['name|desc']] })),
)
export const SortProjectsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['name|asc', 'due_date|desc']] })),
)
export const SortCreditsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['number|asc', 'balance|desc']] })),
)
export const SortVendorsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['name|asc', 'id|desc']] })),
)
export const SortTasksParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['due_date|asc', 'id|desc']] })),
)
export const SortPurchaseOrdersParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['number|asc', 'date|desc']] })),
)
export const SortBankIntegrationsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['id|desc']] })),
)
export const SortBankTransactionsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['date|desc', 'amount|asc']] })),
)
export const SortBankTransactionRulesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['id|desc']] })),
)
export const SortCompanyGatewaysParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['label|asc']] })),
)
export const SortDesignsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['name|asc']] })),
)
export const SortDocumentsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['created_at|desc']] })),
)
export const SortExpenseCategoriesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['name|asc']] })),
)
export const SortExpensesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['date|desc', 'amount|asc']] })),
)
export const SortGroupSettingsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['id|desc']] })),
)
export const SortPaymentTermsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['number_of_days|asc']] })),
)
export const SortRecurringExpensesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['next_send_date|asc']] })),
)
export const SortRecurringQuotesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['number|asc']] })),
)
export const SortSubscriptionsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['created_at|desc']] })),
)
export const SortSystemLogsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['created_at|desc']] })),
)
export const SortTaskStatusesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['sort_order|asc']] })),
)
export const SortTaxRatesParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['name|asc']] })),
)
export const SortTokensParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['name|asc']] })),
)
export const SortUsersParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['first_name|asc', 'email|asc']] })),
)
export const SortWebhooksParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['created_at|desc']] })),
)
export const StatusParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ClientIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CreatedAtParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const UpdatedAtParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IsDeletedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const VendorIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterDeletedClientsParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const XMINIMUMCLIENTVERSIONHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const XRateLimitRemainingHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const XRateLimitLimitHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))

export const _400Response = {
  description: 'Invalid user input',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputErrorSchema)) },
  },
}
export const _401Response = {
  description: 'Authentication error',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)) },
  },
}
export const _403Response = {
  description: 'Authorization error',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationErrorSchema)) },
  },
}
export const _422Response = {
  description: 'Validation error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) } },
}
export const _429Response = {
  description: 'Rate Limit Exceeded',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RateLimiterErrorSchema)) } },
}
export const DefaultResponse = {
  description: 'Unexpected Error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
