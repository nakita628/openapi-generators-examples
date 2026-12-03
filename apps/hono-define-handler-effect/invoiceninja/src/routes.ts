import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CreditPaymentableSchema = Schema.Struct({
  credit_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  amount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The credit amount', jsonSchemaExamples: ['2'] }),
  ),
})

export type CreditPaymentable = Schema.Schema.Type<typeof CreditPaymentableSchema>

export const GenericReportSchemaSchema = Schema.Struct({
  date_range: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The string representation of the date range of data to be returned',
      jsonSchemaExamples: ['last7'],
    }),
  ),
  date_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date column to search between.',
      jsonSchemaExamples: ['created_at'],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start date to search between',
      jsonSchemaExamples: ['2000-10-31'],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end date to search between',
      jsonSchemaExamples: ['2'],
    }),
  ),
  report_keys: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Array of Keys to export',
        jsonSchemaExamples: ["['name','date']"],
      }),
    ),
  ),
})

export type GenericReportSchema = Schema.Schema.Type<typeof GenericReportSchemaSchema>

export const DocumentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The document hashed id',
      jsonSchemaExamples: ['AS3df3A'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user hashed id', jsonSchemaExamples: [''] }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: [''],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project associated with this document',
      jsonSchemaExamples: [''],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The vendor associated with this documents',
      jsonSchemaExamples: [''],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The document name', jsonSchemaExamples: ['Beauty'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The document url', jsonSchemaExamples: ['Beauty'] }),
  ),
  preview: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The document preview url',
      jsonSchemaExamples: ['Beauty'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The document type', jsonSchemaExamples: ['Beauty'] }),
  ),
  disk: Schema.optionalKey(
    Schema.String.annotate({ description: 'The document disk', jsonSchemaExamples: ['Beauty'] }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'The document hashed', jsonSchemaExamples: ['Beauty'] }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to determine if the document is deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to determine if the document is a default doc',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the document was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The image height in pixels, 0 for other files',
    }),
  ),
  is_public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the document is shared with the client in the client portal and on the PDF. Defaults to the documents_public_by_default setting',
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to download the document' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The file size in bytes' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The image width in pixels, 0 for other files',
    }),
  ),
  documentable_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the record the document is attached to',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  documentable_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the record the document is attached to, in snake case',
      jsonSchemaExamples: ['invoice'],
    }),
  ),
})

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const GroupSettingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group setting hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the group',
      jsonSchemaExamples: ['A groupies group'],
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The settings object', jsonSchemaExamples: [{}] }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the group setting was created, as a Unix timestamp in seconds',
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({
      description: 'The documents attached to the group setting',
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the group setting has been deleted' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the group setting was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export type GroupSetting = Schema.Schema.Type<typeof GroupSettingSchema>

export const InvoicePaymentableSchema = Schema.Struct({
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({ description: '______', jsonSchemaExamples: ['Opnel5aKBz'] }),
  ),
  amount: Schema.optionalKey(
    Schema.String.annotate({ description: '______', jsonSchemaExamples: ['2'] }),
  ),
})

export type InvoicePaymentable = Schema.Schema.Type<typeof InvoicePaymentableSchema>

export const TaskSchedulerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The scheduled task hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name the user gave the scheduled task',
      jsonSchemaExamples: ['Monthly statements'],
    }),
  ),
  frequency_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How often the task runs, as a frequency id string: 1 daily, 2 weekly, 3 every two weeks, 4 every four weeks, 5 monthly, 6 every two months, 7 every three months, 8 every four months, 9 every six months, 10 yearly, 11 every two years, 12 every three years',
      jsonSchemaExamples: ['5'],
    }),
  ),
  next_run: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The next date the task runs (YYYY-MM-DD), in the company time zone',
      jsonSchemaExamples: ['2030-01-01'],
    }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'What the task does: email_statement, email_record, email_report, invoice_outstanding_tasks or payment_schedule',
      jsonSchemaExamples: ['client_statement'],
    }),
  ),
  is_paused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the task is paused and skipped until it is resumed',
      jsonSchemaExamples: [false],
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The options for the template, for example clients, date_range and entity for email_statement, or report_name for email_report',
    }),
  ),
  remaining_cycles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of runs left, -1 for endless',
      jsonSchemaExamples: [-1],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the scheduled task has been deleted',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the scheduled task was last changed, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the scheduled task was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the scheduled task was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
})

export type TaskScheduler = Schema.Schema.Type<typeof TaskSchedulerSchema>

export const TaskSchedulerSchemaSchema = Schema.Struct({
  paused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The scheduler paused state',
      jsonSchemaExamples: [false],
    }),
  ),
  repeat_every: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)',
      jsonSchemaExamples: ['DAY'],
    }),
  ),
  start_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when we should start the scheduler, default is today',
      jsonSchemaExamples: [1652898504],
    }),
  ),
  job: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Job, we can find list of available jobs in Scheduler model',
      jsonSchemaExamples: ['create_credit_report'],
    }),
  ),
  date_range: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The string representation of the date range of data to be returned',
      jsonSchemaExamples: ['last7'],
    }),
  ),
  date_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date column to search between.',
      jsonSchemaExamples: ['created_at'],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start date to search between',
      jsonSchemaExamples: ['2022-10-31'],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end date to search between',
      jsonSchemaExamples: ['2022-10-31'],
    }),
  ),
  report_keys: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Array of Keys to export',
        jsonSchemaExamples: ["['name','date']"],
      }),
    ),
  ),
})

export type TaskSchedulerSchema = Schema.Schema.Type<typeof TaskSchedulerSchemaSchema>

export const UpdateTaskSchedulerSchemaSchema = Schema.Struct({
  paused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The scheduler paused state',
      jsonSchemaExamples: [false],
    }),
  ),
  repeat_every: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)',
      jsonSchemaExamples: ['DAY'],
    }),
  ),
  start_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when we should start the scheduler, default is today',
      jsonSchemaExamples: [1652898504],
    }),
  ),
  job: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Job, we can find list of available jobs in Scheduler model',
      jsonSchemaExamples: ['create_credit_report'],
    }),
  ),
  date_range: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The string representation of the date range of data to be returned',
      jsonSchemaExamples: ['last7'],
    }),
  ),
  date_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date column to search between.',
      jsonSchemaExamples: ['created_at'],
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start date to search between',
      jsonSchemaExamples: ['2022-10-31'],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end date to search between',
      jsonSchemaExamples: ['2022-10-31'],
    }),
  ),
})

export type UpdateTaskSchedulerSchema = Schema.Schema.Type<typeof UpdateTaskSchedulerSchemaSchema>

export const UpdateJobForASchedulerSchemaSchema = Schema.Struct({
  job: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set action name, action names can be found in Scheduler Model',
      jsonSchemaExamples: ['create_client_report'],
    }),
  ),
})

export type UpdateJobForASchedulerSchema = Schema.Schema.Type<
  typeof UpdateJobForASchedulerSchemaSchema
>

export const TaskStatusSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task status hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task status name',
      jsonSchemaExamples: ['Backlog'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task status color - hex value',
      jsonSchemaExamples: ['#000000'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean flag determining if the task status has been deleted',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  status_order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The sort order of the status, null when the statuses have not been sorted',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type TaskStatus = Schema.Schema.Type<typeof TaskStatusSchema>

export const TaxRateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Thie hashed id of the tax',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the tax has been deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the tax rate was created, as a Unix timestamp in seconds',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the tax rate was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export type TaxRate = Schema.Schema.Type<typeof TaxRateSchema>

export const TemplateSchema = Schema.Struct({
  html: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The template HTML',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
})

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const AuthenticationErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'These credentials do not match our records / Invalid Token',
      jsonSchemaExamples: ['These credentials do not match our records / Invalid Token'],
    }),
  ),
})

export type AuthenticationError = Schema.Schema.Type<typeof AuthenticationErrorSchema>

export const ValidationErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message',
      jsonSchemaExamples: ['The given data was invalid.'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const AuthorizationErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Insufficient permissions for this resource.',
      jsonSchemaExamples: ['Insufficient permissions for this resource.'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export type AuthorizationError = Schema.Schema.Type<typeof AuthorizationErrorSchema>

export const RateLimiterErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rate limit exceeded.',
      jsonSchemaExamples: ['Rate limit exceeded.'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export type RateLimiterError = Schema.Schema.Type<typeof RateLimiterErrorSchema>

export const InvalidInputErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Invalid input', jsonSchemaExamples: ['Invalid input'] }),
  ),
  errors: Schema.optionalKey(
    Schema.Struct({ value: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export type InvalidInputError = Schema.Schema.Type<typeof InvalidInputErrorSchema>

export const WebhookSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subscription hashed id',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subscription event id',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  target_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The api endpoint', jsonSchemaExamples: ['AS3df3A'] }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({ description: 'JSON or UBL', jsonSchemaExamples: ['JSON'] }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  company_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hashed id of the company the webhook belongs to' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the webhook was created, as a Unix timestamp in seconds',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, Schema.String),
      Schema.Array(Schema.Unknown).check(Schema.isMaxLength(0)),
    ]).annotate({
      description:
        'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
      jsonSchemaExamples: [{ 'X-Custom-Header': 'value' }],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the webhook has been deleted' }),
  ),
  rest_method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP method used to call the target URL, post or put',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the webhook was last changed, as a Unix timestamp in seconds',
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hashed id of the user who created the webhook' }),
  ),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const PaymentTypeSchema = Schema.Literals([
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
  '31',
  '32',
  '33',
]).annotate({
  description: 'The payment type used to complete this payment',
  jsonSchemaExamples: ['1'],
})

export type PaymentType = Schema.Schema.Type<typeof PaymentTypeSchema>

export const CurrencyTypeSchema = Schema.Union([
  Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Available currency types:\n- 1: US Dollar\n- 2: British Pound\n- 3: Euro\n- 4: South African Rand\n- 5: Danish Krone\n- 6: Israeli Shekel\n- 7: Swedish Krona\n- 8: Kenyan Shilling\n- 9: Canadian Dollar\n- 10: Philippine Peso\n- 11: Indian Rupee\n- 12: Australian Dollar\n- 13: Singapore Dollar\n- 14: Norske Kroner\n- 15: New Zealand Dollar\n- 16: Vietnamese Dong\n- 17: Swiss Franc\n- 18: Guatemalan Quetzal\n- 19: Malaysian Ringgit\n- 20: Brazilian Real\n- 21: Thai Baht\n- 22: Nigerian Naira\n- 23: Argentine Peso\n- 24: Bangladeshi Taka\n- 25: United Arab Emirates Dirham\n- 26: Hong Kong Dollar\n- 27: Indonesian Rupiah\n- 28: Mexican Peso\n- 29: Egyptian Pound\n- 30: Colombian Peso\n- 31: West African Franc\n- 32: Chinese Renminbi\n- 33: Rwandan Franc\n- 34: Tanzanian Shilling\n- 35: Netherlands Antillean Guilder\n- 36: Trinidad and Tobago Dollar\n- 37: East Caribbean Dollar\n- 38: Ghanaian Cedi\n- 39: Bulgarian Lev\n- 40: Aruban Florin\n- 41: Turkish Lira\n- 42: Romanian New Leu\n- 43: Croatian Kuna\n- 44: Saudi Riyal\n- 45: Japanese Yen\n- 46: Maldivian Rufiyaa\n- 47: Costa Rican Colón\n- 48: Pakistani Rupee\n- 49: Polish Zloty\n- 50: Sri Lankan Rupee\n- 51: Czech Koruna\n- 52: Uruguayan Peso\n- 53: Namibian Dollar\n- 54: Tunisian Dinar\n- 55: Russian Ruble\n- 56: Mozambican Metical\n- 57: Omani Rial\n- 58: Ukrainian Hryvnia\n- 59: Macanese Pataca\n- 60: Taiwan New Dollar\n- 61: Dominican Peso\n- 62: Chilean Peso\n- 63: Icelandic Króna\n- 64: Papua New Guinean Kina\n- 65: Jordanian Dinar\n- 66: Myanmar Kyat\n- 67: Peruvian Sol\n- 68: Botswana Pula\n- 69: Hungarian Forint\n- 70: Ugandan Shilling\n- 71: Barbadian Dollar\n- 72: Brunei Dollar\n- 73: Georgian Lari\n- 74: Qatari Riyal\n- 75: Honduran Lempira\n- 76: Surinamese Dollar\n- 77: Bahraini Dinar\n- 78: Venezuelan Bolivars\n- 79: South Korean Won\n- 80: Moroccan Dirham\n- 81: Jamaican Dollar\n- 82: Angolan Kwanza\n- 83: Haitian Gourde\n- 84: Zambian Kwacha\n- 85: Nepalese Rupee\n- 86: CFP Franc\n- 87: Mauritian Rupee\n- 88: Cape Verdean Escudo\n- 89: Kuwaiti Dinar\n- 90: Algerian Dinar\n- 91: Macedonian Denar\n- 92: Fijian Dollar\n- 93: Bolivian Boliviano\n- 94: Albanian Lek\n- 95: Serbian Dinar\n- 96: Lebanese Pound\n- 97: Armenian Dram\n- 98: Azerbaijan Manat\n- 99: Bosnia and Herzegovina Convertible Mark\n- 100: Belarusian Ruble\n- 101: Gibraltar Pound\n- 102: Moldovan Leu\n- 103: Kazakhstani Tenge\n- 104: Ethiopian Birr\n- 105: Gambia Dalasi\n- 106: Paraguayan Guarani\n- 107: Malawi Kwacha\n- 108: Zimbabwean Dollar\n- 109: Cambodian Riel\n- 110: Vanuatu Vatu\n- 111: Cuban Peso\n- 112: Cayman Island Dollar\n- 113: Swazi lilangeni\n- 114: BZ Dollar\n- 115: Libyan Dinar\n- 116: Silver Troy Ounce\n- 117: Gold Troy Ounce\n- 118: Nicaraguan Córdoba\n- 119: Malagasy ariary\n- 120: Tongan Pa anga\n- 121: Lao kip\n- 122: Bhutan Ngultrum\n- 123: Mauritanian Ouguiya\n- 124: Bermudian Dollar\n- 125: Central African CFA Franc\n- 126: Congolese Franc\n- 127: Djiboutian Franc\n- 128: Eritrean Nakfa\n- 129: Falkland Islands Pound\n- 130: Guinean Franc\n- 131: Iraqi Dinar\n- 132: Lesotho Loti\n- 133: Mongolian Tugrik\n- 134: Seychellois Rupee\n- 135: Solomon Islands Dollar\n- 136: Somali Shilling\n- 137: South Sudanese Pound\n- 138: Sudanese Pound\n- 139: Tajikistani Somoni\n- 140: Turkmenistani Manat\n- 141: Uzbekistani Som\n- 142: Samoan Tala\n',
  }),
])

export type CurrencyType = Schema.Schema.Type<typeof CurrencyTypeSchema>

export const LanguageTypeSchema = Schema.Union([
  Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Available language types:\n- 1: English - United States\n- 2: Italian\n- 3: German\n- 4: French\n- 5: Portuguese - Brazilian\n- 6: Dutch\n- 7: Spanish\n- 8: Norwegian\n- 9: Danish\n- 10: Japanese\n- 11: Swedish\n- 12: Spanish - Spain\n- 13: French - Canada\n- 14: Lithuanian\n- 15: Polish\n- 16: Czech\n- 17: Croatian\n- 18: Albanian\n- 19: Greek\n- 20: English - United Kingdom\n- 21: Portuguese - Portugal\n- 22: Slovenian\n- 23: Finnish\n- 24: Romanian\n- 25: Turkish - Turkey\n- 26: Thai\n- 27: Macedonian\n- 28: Chinese - Taiwan\n- 29: Russian (Russia)\n- 30: Arabic\n- 31: Persian\n- 32: Latvian\n- 33: Serbian\n- 34: Slovak\n- 35: Estonian\n- 36: Bulgarian\n- 37: Hebrew\n- 38: Khmer\n- 39: Hungarian\n- 40: French - Swiss\n- 41: Lao\n- 42: Vietnamese\n',
  }),
])

export type LanguageType = Schema.Schema.Type<typeof LanguageTypeSchema>

export const TimezoneTypeSchema = Schema.Union([
  Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Available timezone types:\n- 1: Pacific/Midway\n- 2: Pacific/Pago_Pago\n- 3: Pacific/Honolulu\n- 4: America/Anchorage\n- 5: America/Los_Angeles\n- 6: America/Tijuana\n- 7: America/Phoenix\n- 8: America/Denver\n- 9: America/Chihuahua\n- 10: America/Mazatlan\n- 11: America/Mexico_City\n- 12: America/Monterrey\n- 13: America/Regina\n- 14: America/Chicago\n- 15: America/New_York\n- 16: America/Indiana/Indianapolis\n- 17: America/Bogota\n- 18: America/Lima\n- 19: America/Caracas\n- 20: America/Halifax\n- 21: America/La_Paz\n- 22: America/Santiago\n- 23: America/St_Johns\n- 24: America/Argentina/Buenos_Aires\n- 25: America/Godthab\n- 26: America/Sao_Paulo\n- 27: Atlantic/Stanley\n- 28: Atlantic/Azores\n- 29: Atlantic/Cape_Verde\n- 30: Africa/Casablanca\n- 31: Europe/Dublin\n- 32: Europe/Lisbon\n- 33: Europe/London\n- 34: Africa/Monrovia\n- 35: Europe/Amsterdam\n- 36: Europe/Belgrade\n- 37: Europe/Berlin\n- 38: Europe/Bratislava\n- 39: Europe/Brussels\n- 40: Europe/Budapest\n- 41: Europe/Copenhagen\n- 42: Europe/Ljubljana\n- 43: Europe/Madrid\n- 44: Europe/Paris\n- 45: Europe/Prague\n- 46: Europe/Rome\n- 47: Europe/Sarajevo\n- 48: Europe/Skopje\n- 49: Europe/Stockholm\n- 50: Europe/Vienna\n- 51: Europe/Warsaw\n- 52: Europe/Zagreb\n- 53: Europe/Athens\n- 54: Europe/Bucharest\n- 55: Africa/Cairo\n- 56: Africa/Harare\n- 57: Europe/Helsinki\n- 58: Asia/Jerusalem\n- 59: Europe/Kyiv\n- 60: Europe/Minsk\n- 61: Europe/Riga\n- 62: Europe/Sofia\n- 63: Europe/Tallinn\n- 64: Europe/Vilnius\n- 65: Europe/Istanbul\n- 66: Asia/Baghdad\n- 67: Asia/Kuwait\n- 68: Africa/Nairobi\n- 69: Asia/Riyadh\n- 70: Asia/Tehran\n- 71: Europe/Moscow\n- 72: Asia/Baku\n- 73: Europe/Volgograd\n- 74: Asia/Muscat\n- 75: Asia/Tbilisi\n- 76: Asia/Yerevan\n- 77: Asia/Kabul\n- 78: Asia/Karachi\n- 79: Asia/Tashkent\n- 80: Asia/Kolkata\n- 81: Asia/Kathmandu\n- 82: Asia/Yekaterinburg\n- 83: Asia/Almaty\n- 84: Asia/Dhaka\n- 85: Asia/Novosibirsk\n- 86: Asia/Bangkok\n- 87: Asia/Ho_Chi_Minh\n- 88: Asia/Jakarta\n- 89: Asia/Krasnoyarsk\n- 90: Asia/Chongqing\n- 91: Asia/Hong_Kong\n- 92: Asia/Kuala_Lumpur\n- 93: Australia/Perth\n- 94: Asia/Singapore\n- 95: Asia/Taipei\n- 96: Asia/Ulaanbaatar\n- 97: Asia/Urumqi\n- 98: Asia/Irkutsk\n- 99: Asia/Seoul\n- 100: Asia/Tokyo\n- 101: Australia/Adelaide\n- 102: Australia/Darwin\n- 103: Asia/Yakutsk\n- 104: Australia/Brisbane\n- 110: Australia/Sydney\n- 106: Pacific/Guam\n- 107: Australia/Hobart\n- 108: Australia/Melbourne\n- 109: Pacific/Port_Moresby\n- 111: Asia/Vladivostok\n- 112: Asia/Magadan\n- 113: Pacific/Auckland\n- 114: Pacific/Fiji\n- 115: Asia/Dubai\n',
  }),
])

export type TimezoneType = Schema.Schema.Type<typeof TimezoneTypeSchema>

export const CountryTypeSchema = Schema.Union([
  Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Available country types:\n- 4: Afghanistan (AF/AFG)\n- 8: Albania (AL/ALB)\n- 10: Antarctica (AQ/ATA)\n- 12: Algeria (DZ/DZA)\n- 16: American Samoa (AS/ASM)\n- 20: Andorra (AD/AND)\n- 24: Angola (AO/AGO)\n- 28: Antigua and Barbuda (AG/ATG)\n- 31: Azerbaijan (AZ/AZE)\n- 32: Argentina (AR/ARG)\n- 36: Australia (AU/AUS)\n- 40: Austria (AT/AUT)\n- 44: Bahamas (BS/BHS)\n- 48: Bahrain (BH/BHR)\n- 50: Bangladesh (BD/BGD)\n- 51: Armenia (AM/ARM)\n- 52: Barbados (BB/BRB)\n- 56: Belgium (BE/BEL)\n- 60: Bermuda (BM/BMU)\n- 64: Bhutan (BT/BTN)\n- 68: Bolivia, Plurinational State of (BO/BOL)\n- 70: Bosnia and Herzegovina (BA/BIH)\n- 72: Botswana (BW/BWA)\n- 74: Bouvet Island (BV/BVT)\n- 76: Brazil (BR/BRA)\n- 84: Belize (BZ/BLZ)\n- 86: British Indian Ocean Territory (IO/IOT)\n- 90: Solomon Islands (SB/SLB)\n- 92: Virgin Islands, British (VG/VGB)\n- 96: Brunei Darussalam (BN/BRN)\n- 100: Bulgaria (BG/BGR)\n- 104: Myanmar (MM/MMR)\n- 108: Burundi (BI/BDI)\n- 112: Belarus (BY/BLR)\n- 116: Cambodia (KH/KHM)\n- 120: Cameroon (CM/CMR)\n- 124: Canada (CA/CAN)\n- 132: Cape Verde (CV/CPV)\n- 136: Cayman Islands (KY/CYM)\n- 140: Central African Republic (CF/CAF)\n- 144: Sri Lanka (LK/LKA)\n- 148: Chad (TD/TCD)\n- 152: Chile (CL/CHL)\n- 156: China (CN/CHN)\n- 158: Taiwan (TW/TWN)\n- 162: Christmas Island (CX/CXR)\n- 166: Cocos (Keeling) Islands (CC/CCK)\n- 170: Colombia (CO/COL)\n- 174: Comoros (KM/COM)\n- 175: Mayotte (YT/MYT)\n- 178: Congo (CG/COG)\n- 180: Congo, the Democratic Republic of the (CD/COD)\n- 184: Cook Islands (CK/COK)\n- 188: Costa Rica (CR/CRI)\n- 191: Croatia (HR/HRV)\n- 192: Cuba (CU/CUB)\n- 196: Cyprus (CY/CYP)\n- 203: Czech Republic (CZ/CZE)\n- 204: Benin (BJ/BEN)\n- 208: Denmark (DK/DNK)\n- 212: Dominica (DM/DMA)\n- 214: Dominican Republic (DO/DOM)\n- 218: Ecuador (EC/ECU)\n- 222: El Salvador (SV/SLV)\n- 226: Equatorial Guinea (GQ/GNQ)\n- 231: Ethiopia (ET/ETH)\n- 232: Eritrea (ER/ERI)\n- 233: Estonia (EE/EST)\n- 234: Faroe Islands (FO/FRO)\n- 238: Falkland Islands (Malvinas) (FK/FLK)\n- 239: South Georgia and the South Sandwich Islands (GS/SGS)\n- 242: Fiji (FJ/FJI)\n- 246: Finland (FI/FIN)\n- 248: Åland Islands (AX/ALA)\n- 250: France (FR/FRA)\n- 254: French Guiana (GF/GUF)\n- 258: French Polynesia (PF/PYF)\n- 260: French Southern Territories (TF/ATF)\n- 262: Djibouti (DJ/DJI)\n- 266: Gabon (GA/GAB)\n- 268: Georgia (GE/GEO)\n- 270: Gambia (GM/GMB)\n- 275: Palestine (PS/PSE)\n- 276: Germany (DE/DEU)\n- 288: Ghana (GH/GHA)\n- 292: Gibraltar (GI/GIB)\n- 296: Kiribati (KI/KIR)\n- 300: Greece (GR/GRC)\n- 304: Greenland (GL/GRL)\n- 308: Grenada (GD/GRD)\n- 312: Guadeloupe (GP/GLP)\n- 316: Guam (GU/GUM)\n- 320: Guatemala (GT/GTM)\n- 324: Guinea (GN/GIN)\n- 328: Guyana (GY/GUY)\n- 332: Haiti (HT/HTI)\n- 334: Heard Island and McDonald Islands (HM/HMD)\n- 336: Holy See (Vatican City State) (VA/VAT)\n- 340: Honduras (HN/HND)\n- 344: Hong Kong (HK/HKG)\n- 348: Hungary (HU/HUN)\n- 352: Iceland (IS/ISL)\n- 356: India (IN/IND)\n- 360: Indonesia (ID/IDN)\n- 364: Iran, Islamic Republic of (IR/IRN)\n- 368: Iraq (IQ/IRQ)\n- 372: Ireland (IE/IRL)\n- 376: Israel (IL/ISR)\n- 380: Italy (IT/ITA)\n- 384: Côte d'Ivoire (CI/CIV)\n- 388: Jamaica (JM/JAM)\n- 392: Japan (JP/JPN)\n- 398: Kazakhstan (KZ/KAZ)\n- 400: Jordan (JO/JOR)\n- 404: Kenya (KE/KEN)\n- 408: Korea, Democratic People's Republic of (KP/PRK)\n- 410: Korea, Republic of (KR/KOR)\n- 414: Kuwait (KW/KWT)\n- 417: Kyrgyzstan (KG/KGZ)\n- 418: Lao People's Democratic Republic (LA/LAO)\n- 422: Lebanon (LB/LBN)\n- 426: Lesotho (LS/LSO)\n- 428: Latvia (LV/LVA)\n- 430: Liberia (LR/LBR)\n- 434: Libya (LY/LBY)\n- 438: Liechtenstein (LI/LIE)\n- 440: Lithuania (LT/LTU)\n- 442: Luxembourg (LU/LUX)\n- 446: Macao (MO/MAC)\n- 450: Madagascar (MG/MDG)\n- 454: Malawi (MW/MWI)\n- 458: Malaysia (MY/MYS)\n- 462: Maldives (MV/MDV)\n- 466: Mali (ML/MLI)\n- 470: Malta (MT/MLT)\n- 474: Martinique (MQ/MTQ)\n- 478: Mauritania (MR/MRT)\n- 480: Mauritius (MU/MUS)\n- 484: Mexico (MX/MEX)\n- 492: Monaco (MC/MCO)\n- 496: Mongolia (MN/MNG)\n- 498: Moldova, Republic of (MD/MDA)\n- 499: Montenegro (ME/MNE)\n- 500: Montserrat (MS/MSR)\n- 504: Morocco (MA/MAR)\n- 508: Mozambique (MZ/MOZ)\n- 512: Oman (OM/OMN)\n- 516: Namibia (NA/NAM)\n- 520: Nauru (NR/NRU)\n- 524: Nepal (NP/NPL)\n- 528: Netherlands (NL/NLD)\n- 531: Curaçao (CW/CUW)\n- 533: Aruba (AW/ABW)\n- 534: Sint Maarten (Dutch part) (SX/SXM)\n- 535: Bonaire, Sint Eustatius and Saba (BQ/BES)\n- 540: New Caledonia (NC/NCL)\n- 548: Vanuatu (VU/VUT)\n- 554: New Zealand (NZ/NZL)\n- 558: Nicaragua (NI/NIC)\n- 562: Niger (NE/NER)\n- 566: Nigeria (NG/NGA)\n- 570: Niue (NU/NIU)\n- 574: Norfolk Island (NF/NFK)\n- 578: Norway (NO/NOR)\n- 580: Northern Mariana Islands (MP/MNP)\n- 581: United States Minor Outlying Islands (UM/UMI)\n- 583: Micronesia, Federated States of (FM/FSM)\n- 584: Marshall Islands (MH/MHL)\n- 585: Palau (PW/PLW)\n- 586: Pakistan (PK/PAK)\n- 591: Panama (PA/PAN)\n- 598: Papua New Guinea (PG/PNG)\n- 600: Paraguay (PY/PRY)\n- 604: Peru (PE/PER)\n- 608: Philippines (PH/PHL)\n- 612: Pitcairn (PN/PCN)\n- 616: Poland (PL/POL)\n- 620: Portugal (PT/PRT)\n- 624: Guinea-Bissau (GW/GNB)\n- 626: Timor-Leste (TL/TLS)\n- 630: Puerto Rico (PR/PRI)\n- 634: Qatar (QA/QAT)\n- 638: Réunion (RE/REU)\n- 642: Romania (RO/ROU)\n- 643: Russian Federation (RU/RUS)\n- 646: Rwanda (RW/RWA)\n- 652: Saint Barthélemy (BL/BLM)\n- 654: Saint Helena, Ascension and Tristan da Cunha (SH/SHN)\n- 659: Saint Kitts and Nevis (KN/KNA)\n- 660: Anguilla (AI/AIA)\n- 662: Saint Lucia (LC/LCA)\n- 663: Saint Martin (French part) (MF/MAF)\n- 666: Saint Pierre and Miquelon (PM/SPM)\n- 670: Saint Vincent and the Grenadines (VC/VCT)\n- 674: San Marino (SM/SMR)\n- 678: Sao Tome and Principe (ST/STP)\n- 682: Saudi Arabia (SA/SAU)\n- 686: Senegal (SN/SEN)\n- 688: Serbia (RS/SRB)\n- 690: Seychelles (SC/SYC)\n- 694: Sierra Leone (SL/SLE)\n- 702: Singapore (SG/SGP)\n- 703: Slovakia (SK/SVK)\n- 704: Viet Nam (VN/VNM)\n- 705: Slovenia (SI/SVN)\n- 706: Somalia (SO/SOM)\n- 710: South Africa (ZA/ZAF)\n- 716: Zimbabwe (ZW/ZWE)\n- 724: Spain (ES/ESP)\n- 728: South Sudan (SS/SSD)\n- 729: Sudan (SD/SDN)\n- 732: Western Sahara (EH/ESH)\n- 740: Suriname (SR/SUR)\n- 744: Svalbard and Jan Mayen (SJ/SJM)\n- 748: Swaziland (SZ/SWZ)\n- 752: Sweden (SE/SWE)\n- 756: Switzerland (CH/CHE)\n- 760: Syrian Arab Republic (SY/SYR)\n- 762: Tajikistan (TJ/TJK)\n- 764: Thailand (TH/THA)\n- 768: Togo (TG/TGO)\n- 772: Tokelau (TK/TKL)\n- 776: Tonga (TO/TON)\n- 780: Trinidad and Tobago (TT/TTO)\n- 784: United Arab Emirates (AE/ARE)\n- 788: Tunisia (TN/TUN)\n- 792: Turkey (TR/TUR)\n- 795: Turkmenistan (TM/TKM)\n- 796: Turks and Caicos Islands (TC/TCA)\n- 798: Tuvalu (TV/TUV)\n- 800: Uganda (UG/UGA)\n- 804: Ukraine (UA/UKR)\n- 807: Macedonia, the former Yugoslav Republic of (MK/MKD)\n- 818: Egypt (EG/EGY)\n- 826: United Kingdom (GB/GBR)\n- 831: Guernsey (GG/GGY)\n- 832: Jersey (JE/JEY)\n- 833: Isle of Man (IM/IMN)\n- 834: Tanzania, United Republic of (TZ/TZA)\n- 840: United States (US/USA)\n- 850: Virgin Islands, U.S. (VI/VIR)\n- 854: Burkina Faso (BF/BFA)\n- 858: Uruguay (UY/URY)\n- 860: Uzbekistan (UZ/UZB)\n- 862: Venezuela, Bolivarian Republic of (VE/VEN)\n- 876: Wallis and Futuna (WF/WLF)\n- 882: Samoa (WS/WSM)\n- 887: Yemen (YE/YEM)\n- 894: Zambia (ZM/ZMB)\n",
  }),
])

export type CountryType = Schema.Schema.Type<typeof CountryTypeSchema>

export const PaginationSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of items',
      jsonSchemaExamples: [1],
      readOnly: true,
    }),
  ),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of items per page',
      jsonSchemaExamples: [1],
      readOnly: true,
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of items per page',
      jsonSchemaExamples: [1],
      readOnly: true,
    }),
  ),
  current_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number',
      jsonSchemaExamples: [1],
      readOnly: true,
    }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages',
      jsonSchemaExamples: [1],
      readOnly: true,
    }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The pagination links', readOnly: true }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const MetaSchema = Schema.Struct({ pagination: Schema.optionalKey(PaginationSchema) })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const TaskRequestSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'Task description',
    jsonSchemaExamples: ['Complete project documentation'],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed ID of the client',
      jsonSchemaExamples: ['D2J234DFA'],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed ID of the project',
      jsonSchemaExamples: ['P2J234DFA'],
    }),
  ),
  time_log: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time logged for the task',
      jsonSchemaExamples: ['2.5'],
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Status ID of the task',
      jsonSchemaExamples: [1],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 1',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 2',
      jsonSchemaExamples: ['Custom value 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 3',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 4',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the task is deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when task was archived',
      jsonSchemaExamples: [1640995200],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Due date for the task', jsonSchemaExamples: ['2024-01-31'] }),
  ),
  estimated_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Estimated duration for the task in seconds',
      jsonSchemaExamples: [7200],
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Priority level of the task',
      jsonSchemaExamples: [1],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type TaskRequest = Schema.Schema.Type<typeof TaskRequestSchema>

export const LocationRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location name',
      jsonSchemaExamples: ['Warehouse A'],
    }),
  ),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first line of the address',
      jsonSchemaExamples: ['123 Business Street'],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second line of the address',
      jsonSchemaExamples: ['Suite 100'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city name', jsonSchemaExamples: ['San Francisco'] }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state or region', jsonSchemaExamples: ['CA'] }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The postal or zip code',
      jsonSchemaExamples: ['94107'],
    }),
  ),
  country_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the associated country',
      jsonSchemaExamples: ['840'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 1' }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 2' }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 3' }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 4' }),
  ),
  is_shipping_location: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this is a shipping location',
      jsonSchemaExamples: [true],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The vendor hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
})

export type LocationRequest = Schema.Schema.Type<typeof LocationRequestSchema>

export const InvoiceItemSchema = Schema.Struct({
  quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The quantity of the product offered for this line item',
      jsonSchemaExamples: [1],
    }),
  ),
  cost: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The cost of the product offered for this line item',
      jsonSchemaExamples: [10],
    }),
  ),
  product_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The product key of the product offered for this line item (Referred to as Product in the product tab)',
      jsonSchemaExamples: ['Product key'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma-separated snapshot of the product tag names for this line item',
      jsonSchemaExamples: ['Retail,Priority Customer'],
    }),
  ),
  product_cost: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The cost of the product offered for this line item (Referred to as Cost in the product tab)',
      jsonSchemaExamples: [10],
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The notes/description for the product offered for this line item',
      jsonSchemaExamples: ['Item notes'],
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The discount applied to the product offered for this line item',
      jsonSchemaExamples: [5],
    }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the discount applied to the product offered for this line item is a fixed amount or a percentage',
      jsonSchemaExamples: [false],
    }),
  ),
  is_optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether this line item is an optional quote item that the client may select or decline',
      jsonSchemaExamples: [false],
    }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the first tax applied to the product offered for this line item',
      jsonSchemaExamples: ['GST'],
    }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the first tax applied to the product offered for this line item',
      jsonSchemaExamples: [10],
    }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the second tax applied to the product offered for this line item',
      jsonSchemaExamples: ['VAT'],
    }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the second tax applied to the product offered for this line item',
      jsonSchemaExamples: [5],
    }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the third tax applied to the product offered for this line item',
      jsonSchemaExamples: ['CA Sales Tax'],
    }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the third tax applied to the product offered for this line item',
      jsonSchemaExamples: [3],
    }),
  ),
  sort_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated',
      jsonSchemaExamples: ['0'],
      jsonSchemaDeprecated: true,
    }),
  ),
  line_total: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount of the product offered for this line item',
      jsonSchemaExamples: [10],
      readOnly: true,
    }),
  ),
  gross_line_total: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount of the product offered for this line item before discounts',
      jsonSchemaExamples: [15],
      readOnly: true,
    }),
  ),
  tax_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount of tax applied to the product offered for this line item',
      jsonSchemaExamples: [1],
      readOnly: true,
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first custom value of the product offered for this line item',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second custom value of the product offered for this line item',
      jsonSchemaExamples: ['Custom value 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The third custom value of the product offered for this line item',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fourth custom value of the product offered for this line item',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  type_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description:
      '1 = product, 2 = service, 3 unpaid gateway fee, 4 paid gateway fee, 5 late fee, 6 expense',
    jsonSchemaExamples: ['1'],
  }),
  tax_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description:
      'The tax ID of the product: 1 product, 2 service, 3 digital, 4 shipping, 5 exempt, 5 reduced tax, 7 override, 8 zero rate, 9 reverse tax',
    jsonSchemaExamples: ['1'],
  }),
  net_cost: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The cost of the line item net of inclusive taxes',
      jsonSchemaExamples: [10],
      readOnly: true,
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the line item, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  task_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the task this line item was created from, an empty string when there is none',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  expense_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the expense this line item was created from, an empty string when there is none',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  unit_code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('C62'))).annotate({
    description: 'The UN/ECE Recommendation 20 unit code used in e-invoices',
    jsonSchemaExamples: ['C62'],
  }),
  income_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the income account this line item is booked to in a connected accounting system such as QuickBooks, an empty string when not set',
      jsonSchemaExamples: [''],
    }),
  ),
})

export type InvoiceItem = Schema.Schema.Type<typeof InvoiceItemSchema>

export const QuoteRequestSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description: 'The hashed ID of the client',
    jsonSchemaExamples: ['D2J234DFA'],
  }),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Quote date', jsonSchemaExamples: ['2024-01-01'] }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Due date for the quote', jsonSchemaExamples: ['2024-01-31'] }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Private notes for the quote',
      jsonSchemaExamples: ['Internal notes about this quote'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public notes for the quote',
      jsonSchemaExamples: ['Thank you for your business!'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 1',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 2',
      jsonSchemaExamples: ['Custom value 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 3',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 4',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the quote',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type QuoteRequest = Schema.Schema.Type<typeof QuoteRequestSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Something terrible went wrong',
      jsonSchemaExamples: ['Unexpected error'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP error code, ie 5xx 4xx',
      jsonSchemaExamples: [500],
    }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ClientGatewayTokenSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the client gateway token',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The payment token', jsonSchemaExamples: ['2'] }),
  ),
  company_gateway_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the company gateway',
      jsonSchemaExamples: ['2'],
    }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag determining if the token is the default payment method',
      jsonSchemaExamples: [true],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the client gateway token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the client gateway token was created, as a Unix timestamp in seconds',
    }),
  ),
  gateway_customer_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the customer at the payment gateway, for example a Stripe customer id (cus_...)',
    }),
  ),
  gateway_type_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The gateway type id, for example 1 for credit card' }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the client gateway token has been deleted' }),
  ),
  meta: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Details of the payment method, such as the card brand, last 4 digits and expiry',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the client gateway token was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export type ClientGatewayToken = Schema.Schema.Type<typeof ClientGatewayTokenSchema>

export const ClientGatewayTokenRequestSchema = (() => {
  const M0 = ClientGatewayTokenSchema
  const M1 = Schema.Struct({
    client_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The hashed_id of the client',
        jsonSchemaExamples: ['2'],
      }),
    ),
    routing_number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'THe bank account routing number',
        jsonSchemaExamples: ['2'],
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
})().annotate({
  description:
    'The client gateway token fields a request can send: the ClientGatewayToken fields, plus inputs the API accepts but does not return',
})

export type ClientGatewayTokenRequest = Schema.Schema.Type<typeof ClientGatewayTokenRequestSchema>

export const ExpenseCategorySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expense hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expense category name',
      jsonSchemaExamples: ['Accounting'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user hashed id', jsonSchemaExamples: ['XS987sD'] }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag determining whether the expense category has been deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The updated at timestamp',
      jsonSchemaExamples: [2],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The created at timestamp',
      jsonSchemaExamples: [2],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'The colour of the category as a hex code' }),
  ),
})

export type ExpenseCategory = Schema.Schema.Type<typeof ExpenseCategorySchema>

export const ClientContactSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed if of the contact',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the contact',
      jsonSchemaExamples: ['John'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the contact',
      jsonSchemaExamples: ['Doe'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the contact',
      jsonSchemaExamples: ['555-152-4524'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom field value', jsonSchemaExamples: [''] }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom field value', jsonSchemaExamples: [''] }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom field value', jsonSchemaExamples: [''] }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom field value', jsonSchemaExamples: [''] }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email of the contact', jsonSchemaExamples: [''] }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed password of the contact',
      jsonSchemaExamples: ['*****'],
    }),
  ),
  contact_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the contact',
      jsonSchemaExamples: ['JD0X52bkfZlJRiroCJ0tcSiAjsJTntZ5uqKdiZ0a'],
      readOnly: true,
    }),
  ),
  is_primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines is this contact is the primary contact for the client',
      jsonSchemaExamples: [true],
    }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean value defines if the contact has been locked out.',
      jsonSchemaExamples: [true],
    }),
  ),
  send_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean value determines is this contact should receive emails',
      jsonSchemaExamples: [true],
    }),
  ),
  cc_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
      jsonSchemaExamples: [false],
    }),
  ),
  can_sign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true this contact is permitted to electronically sign invitations (invoices, quotes, credits, purchase orders, recurring invoices).',
      jsonSchemaExamples: [false],
    }),
  ),
  last_login: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({ description: 'The client portal login link of the contact' }),
  ),
})

export type ClientContact = Schema.Schema.Type<typeof ClientContactSchema>

export const ClientSettingsSchema = Schema.Struct({
  currency_id: Schema.String.annotate({
    description: 'The default currency id',
    jsonSchemaExamples: ['1'],
  }),
  timezone_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timezone id', jsonSchemaExamples: ['15'] }),
  ),
  date_format_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date format id', jsonSchemaExamples: ['15'] }),
  ),
  military_time: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Toggles 12/24 hour time', jsonSchemaExamples: [true] }),
  ),
  language_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language id', jsonSchemaExamples: ['1'] }),
  ),
  show_currency_code: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the currency symbol or code is shown',
      jsonSchemaExamples: [true],
    }),
  ),
  payment_terms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '-1 sets no payment term, 0 sets payment due immediately, positive integers indicates payment terms in days',
      jsonSchemaExamples: [1],
    }),
  ),
  company_gateway_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A commad separate list of available gateways',
      jsonSchemaExamples: ['1,2,3,4'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom Label', jsonSchemaExamples: ['Custom Label'] }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom Label', jsonSchemaExamples: ['Custom Label'] }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom Label', jsonSchemaExamples: ['Custom Label'] }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom Label', jsonSchemaExamples: ['Custom Label'] }),
  ),
  default_task_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The default task rate', jsonSchemaExamples: [10] }),
  ),
  send_reminders: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether reminders are sent',
      jsonSchemaExamples: [true],
    }),
  ),
  enable_client_portal_tasks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show/hide the tasks panel in the client portal',
      jsonSchemaExamples: [true],
    }),
  ),
  email_style: Schema.optionalKey(
    Schema.String.annotate({
      description: 'options include plain,light,dark,custom',
      jsonSchemaExamples: ['light'],
    }),
  ),
  reply_to_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reply to email address',
      jsonSchemaExamples: ['email@gmail.com'],
    }),
  ),
  bcc_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma separate list of BCC emails',
      jsonSchemaExamples: ['email@gmail.com, contact@gmail.com'],
    }),
  ),
  pdf_email_attachment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether to attach PDF as attachment',
      jsonSchemaExamples: [true],
    }),
  ),
  ubl_email_attachment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether to attach UBL as attachment',
      jsonSchemaExamples: [true],
    }),
  ),
  email_style_custom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom template',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  counter_number_applied: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'enum when the invoice number counter is set, ie when_saved, when_sent, when_paid',
      jsonSchemaExamples: ['when_sent'],
    }),
  ),
  quote_number_applied: Schema.optionalKey(
    Schema.String.annotate({
      description: 'enum when the quote number counter is set, ie when_saved, when_sent',
      jsonSchemaExamples: ['when_sent'],
    }),
  ),
  custom_message_dashboard: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom message which is displayed on the dashboard',
      jsonSchemaExamples: ['Please pay invoices immediately'],
    }),
  ),
  custom_message_unpaid_invoice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
      jsonSchemaExamples: ['Please pay invoices immediately'],
    }),
  ),
  custom_message_paid_invoice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
      jsonSchemaExamples: ['Thanks for paying this invoice!'],
    }),
  ),
  custom_message_unapproved_quote: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
      jsonSchemaExamples: ['Please approve quote'],
    }),
  ),
  lock_invoices: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether invoices are locked once sent and cannot be modified further',
      jsonSchemaExamples: [true],
    }),
  ),
  auto_archive_invoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a invoice is archived immediately following payment',
      jsonSchemaExamples: [true],
    }),
  ),
  auto_archive_quote: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a quote is archived after being converted to a invoice',
      jsonSchemaExamples: [true],
    }),
  ),
  auto_convert_quote: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a quote is converted to a invoice when approved',
      jsonSchemaExamples: [true],
    }),
  ),
  inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining whether inclusive or exclusive taxes are used',
      jsonSchemaExamples: [true],
    }),
  ),
  task_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the task number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  task_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for tasks',
      jsonSchemaExamples: [1],
    }),
  ),
  reminder_send_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time from UTC +0 when the email will be sent to the client',
      jsonSchemaExamples: [32400],
    }),
  ),
  expense_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the expense number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  expense_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for expenses',
      jsonSchemaExamples: [1],
    }),
  ),
  vendor_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the vendor number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  vendor_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for vendors',
      jsonSchemaExamples: [1],
    }),
  ),
  ticket_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the ticket number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  ticket_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for tickets',
      jsonSchemaExamples: [1],
    }),
  ),
  payment_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the payment number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  payment_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for payments',
      jsonSchemaExamples: [1],
    }),
  ),
  invoice_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the invoice number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  invoice_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for invoices',
      jsonSchemaExamples: [1],
    }),
  ),
  quote_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the quote number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  quote_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for quotes',
      jsonSchemaExamples: [1],
    }),
  ),
  client_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the client number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  client_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for clients',
      jsonSchemaExamples: [1],
    }),
  ),
  credit_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the credit number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  credit_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for credits',
      jsonSchemaExamples: [1],
    }),
  ),
  reset_counter_frequency_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'CONSTANT which is used to apply the frequency which the counters are reset',
      jsonSchemaExamples: [1],
    }),
  ),
  reset_counter_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The explicit date which is used to reset counters',
      jsonSchemaExamples: ['2019-01-01'],
    }),
  ),
  counter_padding: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Pads the counter with leading zeros',
      jsonSchemaExamples: [1],
    }),
  ),
  shared_invoice_quote_counter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flags whether to share the counter for invoices and quotes',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default invoice terms',
      jsonSchemaExamples: ['Invoice Terms are...'],
    }),
  ),
  quote_terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default quote terms',
      jsonSchemaExamples: ['Quote Terms are...'],
    }),
  ),
  invoice_taxes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Taxes can be applied to the invoice',
      jsonSchemaExamples: [1],
    }),
  ),
  invoice_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default design id (invoice, quote etc)',
      jsonSchemaExamples: ['1'],
    }),
  ),
  quote_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default design id (invoice, quote etc)',
      jsonSchemaExamples: ['1'],
    }),
  ),
  invoice_footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default invoice footer',
      jsonSchemaExamples: ['1'],
    }),
  ),
  invoice_labels: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON string of invoice labels',
      jsonSchemaExamples: ['1'],
    }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The tax rate (float)', jsonSchemaExamples: [10] }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The tax rate (float)', jsonSchemaExamples: [10] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The tax rate (float)', jsonSchemaExamples: [10] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  payment_type_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default payment type id',
      jsonSchemaExamples: ['1'],
    }),
  ),
  email_sending_method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email driver to use to send email, options include default, gmail',
      jsonSchemaExamples: ['default'],
    }),
  ),
  gmail_sending_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed_id of the user account to send email from',
      jsonSchemaExamples: ['F76sd34D'],
    }),
  ),
  email_subject_invoice: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['Your Invoice Subject'] }),
  ),
  email_subject_quote: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['Your Quote Subject'] }),
  ),
  email_subject_payment: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['Your Payment Subject'] }),
  ),
  email_template_invoice: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for invoice emails',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_quote: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for quote emails',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_payment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for payment emails',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_subject_reminder1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email subject for Reminder',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_subject_reminder2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email subject for Reminder',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_subject_reminder3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email subject for Reminder',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_subject_reminder_endless: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email subject for endless reminders',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_reminder1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for Reminder 1',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_reminder2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for Reminder 2',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_reminder3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for Reminder 3',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_reminder_endless: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for enless reminders',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  show_accept_invoice_terms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the terms dialogue is shown to the client',
      jsonSchemaExamples: [true],
    }),
  ),
  show_accept_quote_terms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the terms dialogue is shown to the client',
      jsonSchemaExamples: [true],
    }),
  ),
  require_invoice_signature: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a invoice signature is required',
      jsonSchemaExamples: [true],
    }),
  ),
  require_quote_signature: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a quote signature is required',
      jsonSchemaExamples: [true],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company name', jsonSchemaExamples: ['Acme Co'] }),
  ),
  company_logo: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The company logo file', jsonSchemaExamples: [{}] }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company website URL',
      jsonSchemaExamples: ['https://www.acme.com'],
    }),
  ),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company address line 1',
      jsonSchemaExamples: ['Suite 888'],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company address line 2',
      jsonSchemaExamples: ['5 Jimbo Way'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company city', jsonSchemaExamples: ['Sydney'] }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company state', jsonSchemaExamples: ['Florisa'] }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company zip/postal code',
      jsonSchemaExamples: ['90210'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company phone',
      jsonSchemaExamples: ['555-213-3948'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company email',
      jsonSchemaExamples: ['joe@acme.co'],
    }),
  ),
  country_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country ID', jsonSchemaExamples: ['1'] }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company VAT/TAX ID number',
      jsonSchemaExamples: ['32 120 377 720'],
    }),
  ),
  page_size: Schema.optionalKey(
    Schema.String.annotate({ description: 'The default page size', jsonSchemaExamples: ['A4'] }),
  ),
  font_size: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The font size', jsonSchemaExamples: [9] }),
  ),
  primary_font: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary font', jsonSchemaExamples: ['roboto'] }),
  ),
  secondary_font: Schema.optionalKey(
    Schema.String.annotate({ description: 'The secondary font', jsonSchemaExamples: ['roboto'] }),
  ),
  hide_paid_to_date: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flags whether to hide the paid to date field',
      jsonSchemaExamples: [false],
    }),
  ),
  embed_documents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggled whether to embed documents in the PDF',
      jsonSchemaExamples: [false],
    }),
  ),
  all_pages_header: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The header for the PDF', jsonSchemaExamples: [false] }),
  ),
  all_pages_footer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The footer for the PDF', jsonSchemaExamples: [false] }),
  ),
  document_email_attachment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether to attach documents in the email',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_client_portal_password: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles password protection of the client portal',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_email_markup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles the use of markdown in emails',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_client_portal_dashboard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the client dashboard is shown in the client portal',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_client_portal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Toggles whether the entire client portal is displayed to the client, or only the context',
      jsonSchemaExamples: [false],
    }),
  ),
  email_template_statement: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body of the email for statements',
      jsonSchemaExamples: ['template matter'],
    }),
  ),
  email_subject_statement: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject of the email for statements',
      jsonSchemaExamples: ['subject matter'],
    }),
  ),
  signature_on_pdf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the signature (if available) is displayed on the PDF',
      jsonSchemaExamples: [false],
    }),
  ),
  quote_footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default quote footer',
      jsonSchemaExamples: ['the quote footer'],
    }),
  ),
  email_subject_custom1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template subject',
      jsonSchemaExamples: ['Custom Subject 1'],
    }),
  ),
  email_subject_custom2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template subject',
      jsonSchemaExamples: ['Custom Subject 2'],
    }),
  ),
  email_subject_custom3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template subject',
      jsonSchemaExamples: ['Custom Subject 3'],
    }),
  ),
  email_template_custom1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template body',
      jsonSchemaExamples: ['<HTML>'],
    }),
  ),
  email_template_custom2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template body',
      jsonSchemaExamples: ['<HTML>'],
    }),
  ),
  email_template_custom3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template body',
      jsonSchemaExamples: ['<HTML>'],
    }),
  ),
  enable_reminder1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether this reminder is enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_reminder2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether this reminder is enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_reminder3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether this reminder is enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  num_days_reminder1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Reminder interval', jsonSchemaExamples: [9] }),
  ),
  num_days_reminder2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Reminder interval', jsonSchemaExamples: [9] }),
  ),
  num_days_reminder3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Reminder interval', jsonSchemaExamples: [9] }),
  ),
  schedule_reminder1: Schema.optionalKey(
    Schema.String.annotate({
      description: '(enum: after_invoice_date, before_due_date, after_due_date)',
      jsonSchemaExamples: ['after_invoice_date'],
    }),
  ),
  schedule_reminder2: Schema.optionalKey(
    Schema.String.annotate({
      description: '(enum: after_invoice_date, before_due_date, after_due_date)',
      jsonSchemaExamples: ['after_invoice_date'],
    }),
  ),
  schedule_reminder3: Schema.optionalKey(
    Schema.String.annotate({
      description: '(enum: after_invoice_date, before_due_date, after_due_date)',
      jsonSchemaExamples: ['after_invoice_date'],
    }),
  ),
  late_fee_amount1: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The late fee amount for reminder 1',
      jsonSchemaExamples: [10],
    }),
  ),
  late_fee_amount2: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The late fee amount for reminder 2',
      jsonSchemaExamples: [20],
    }),
  ),
  late_fee_amount3: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The late fee amount for reminder 2',
      jsonSchemaExamples: [100],
    }),
  ),
  endless_reminder_frequency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The frequency id of the endless reminder',
      jsonSchemaExamples: ['1'],
    }),
  ),
  client_online_payment_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if a client should receive the notification for a online payment',
      jsonSchemaExamples: [false],
    }),
  ),
  client_manual_payment_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if a client should receive the notification for a manually entered payment',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_e_invoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if e-invoicing is enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  default_expense_payment_type_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default payment type for expenses',
      jsonSchemaExamples: ['0'],
    }),
  ),
  e_invoice_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The e-invoice type', jsonSchemaExamples: ['EN16931'] }),
  ),
  mailgun_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mailgun endpoint - used to determine whether US or EU endpoints are used',
      jsonSchemaExamples: ['api.mailgun.net or api.eu.mailgun.net'],
    }),
  ),
  client_initiated_payments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if clients can initiate payments directly from the client portal',
      jsonSchemaExamples: [false],
    }),
  ),
  client_initiated_payments_minimum: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The minimum amount a client can pay',
      jsonSchemaExamples: [10],
    }),
  ),
  sync_invoice_quote_columns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
      jsonSchemaExamples: [false],
    }),
  ),
  show_task_item_description: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the task item description is shown on the invoice',
      jsonSchemaExamples: [false],
    }),
  ),
  allow_billable_task_items: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if task items can be marked as billable',
      jsonSchemaExamples: [false],
    }),
  ),
  accept_client_input_quote_approval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if clients can approve quotes and also pass through a PO Number reference',
      jsonSchemaExamples: [false],
    }),
  ),
  custom_sending_email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When using Mailgun or Postmark, the FROM email address can be customized using this setting.',
      jsonSchemaExamples: ['bob@gmail.com'],
    }),
  ),
  show_paid_stamp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the PAID stamp is shown on the invoice',
      jsonSchemaExamples: [false],
    }),
  ),
  show_shipping_address: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the shipping address is shown on the invoice',
      jsonSchemaExamples: [false],
    }),
  ),
  company_logo_size: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The size of the company logo on the PDF - percentage value between 0 and 100',
      jsonSchemaExamples: [100],
    }),
  ),
  show_email_footer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the email footer is shown on emails',
      jsonSchemaExamples: [false],
    }),
  ),
  email_alignment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The alignment of the email body text, options include left / center / right',
      jsonSchemaExamples: ['left'],
    }),
  ),
  auto_bill_standard_invoices: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if standard invoices are automatically billed when they are created or due',
      jsonSchemaExamples: [false],
    }),
  ),
  postmark_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Postmark secret API key',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  mailgun_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Mailgun secret API key',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  mailgun_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Mailgun domain',
      jsonSchemaExamples: ['sandbox123456.mailgun.org'],
    }),
  ),
  send_email_on_mark_paid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if an email is sent when an invoice is marked as paid',
      jsonSchemaExamples: [false],
    }),
  ),
  vendor_portal_enable_uploads: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if vendors can upload files to the portal',
      jsonSchemaExamples: [false],
    }),
  ),
  besr_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BESR ID', jsonSchemaExamples: ['123456'] }),
  ),
  qr_iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IBAN for the QR code',
      jsonSchemaExamples: ['CH123456'],
    }),
  ),
  email_subject_purchase_order: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email subject for purchase orders',
      jsonSchemaExamples: ['Purchase Order'],
    }),
  ),
  email_template_purchase_order: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email template for purchase orders',
      jsonSchemaExamples: ['Please see attached your purchase order.'],
    }),
  ),
  require_purchase_order_signature: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if a signature is required on purchase orders',
      jsonSchemaExamples: [false],
    }),
  ),
  purchase_order_public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public notes for purchase orders',
      jsonSchemaExamples: ['Please see attached your purchase order.'],
    }),
  ),
  purchase_order_terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The terms for purchase orders',
      jsonSchemaExamples: ['Please see attached your purchase order.'],
    }),
  ),
  purchase_order_footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The footer for purchase orders',
      jsonSchemaExamples: ['Please see attached your purchase order.'],
    }),
  ),
  purchase_order_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The design id for purchase orders',
      jsonSchemaExamples: ['hd677df'],
    }),
  ),
  purchase_order_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The pattern for purchase order numbers',
      jsonSchemaExamples: ['PO-000000'],
    }),
  ),
  purchase_order_number_counter: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The counter for purchase order numbers',
      jsonSchemaExamples: [1],
    }),
  ),
  page_numbering_alignment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The alignment for page numbering: options include left / center / right',
      jsonSchemaExamples: ['left'],
    }),
  ),
  page_numbering: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if page numbering is enabled on Document PDFs',
      jsonSchemaExamples: [false],
    }),
  ),
  auto_archive_invoice_cancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if invoices are automatically archived when they are cancelled',
      jsonSchemaExamples: [false],
    }),
  ),
  email_from_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The FROM name for emails when using Custom emailers',
      jsonSchemaExamples: ['Bob Smith'],
    }),
  ),
  show_all_tasks_client_portal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if all tasks are shown on the client portal',
      jsonSchemaExamples: [false],
    }),
  ),
  entity_send_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time that emails are sent. The time is localized to the clients locale, integer values from 1 - 24',
      jsonSchemaExamples: [9],
    }),
  ),
  shared_invoice_credit_counter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the invoice and credit counter are shared',
      jsonSchemaExamples: [false],
    }),
  ),
  reply_to_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reply to name for emails',
      jsonSchemaExamples: ['Bob Smith'],
    }),
  ),
  hide_empty_columns_on_pdf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if empty columns are hidden on PDFs',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_reminder_endless: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if endless reminders are enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  use_credits_payment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if credits can be used as a payment method',
      jsonSchemaExamples: [false],
    }),
  ),
  recurring_invoice_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The pattern for recurring invoice numbers',
      jsonSchemaExamples: ['R-000000'],
    }),
  ),
  recurring_invoice_number_counter: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The counter for recurring invoice numbers',
      jsonSchemaExamples: [1],
    }),
  ),
  client_portal_under_payment_minimum: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The minimum payment payment',
      jsonSchemaExamples: [10],
    }),
  ),
  auto_bill_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Determines when the invoices are auto billed, options are on_send_date (when the invoice is sent) or on_due_date (when the invoice is due))',
      jsonSchemaExamples: ['on_send_date'],
    }),
  ),
  primary_color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The primary color for the client portal / document highlights',
      jsonSchemaExamples: ['#ffffff'],
    }),
  ),
  secondary_color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secondary color for the client portal / document highlights',
      jsonSchemaExamples: ['#ffffff'],
    }),
  ),
  client_portal_allow_under_payment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if clients can pay invoices under the invoice amount due',
      jsonSchemaExamples: [false],
    }),
  ),
  client_portal_allow_over_payment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if clients can pay invoices over the invoice amount',
      jsonSchemaExamples: [false],
    }),
  ),
  auto_bill: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Determines how autobilling is applied for recurring invoices. off (no auto billed), always (always auto bill), optin (The user must opt in to auto billing), optout (The user must opt out of auto billing',
      jsonSchemaExamples: ['off'],
    }),
  ),
  client_portal_terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The terms which are displayed on the client portal',
      jsonSchemaExamples: ['Please see attached your invoice.'],
    }),
  ),
  client_portal_privacy_policy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The privacy policy which is displayed on the client portal',
      jsonSchemaExamples: ['These are the terms of use for using the client portal.'],
    }),
  ),
  client_can_register: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if clients can register on the client portal',
      jsonSchemaExamples: [false],
    }),
  ),
  portal_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The design id for the client portal',
      jsonSchemaExamples: ['hd677df'],
    }),
  ),
  late_fee_endless_percent: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The late fee percentage for endless late fees',
      jsonSchemaExamples: [10],
    }),
  ),
  late_fee_endless_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The late fee amount for endless late fees',
      jsonSchemaExamples: [10],
    }),
  ),
  auto_email_invoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if invoices are automatically emailed when they are created',
      jsonSchemaExamples: [false],
    }),
  ),
  email_signature: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email signature for emails',
      jsonSchemaExamples: ['Bob Smith'],
    }),
  ),
  global_tag_inheritance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, newly created records inherit matching global tags from related records',
      jsonSchemaExamples: [false],
    }),
  ),
  documents_public_by_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, newly uploaded documents are public by default',
      jsonSchemaExamples: [true],
    }),
  ),
  hidden_payment_types: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma separated payment type ids hidden from the manual payment type pickers',
      jsonSchemaExamples: ['3,25'],
    }),
  ),
  france_reporting_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, French tax reporting extras are enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  france_reporting_schedule: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The French reporting schedule. ten_day or monthly',
      jsonSchemaExamples: ['ten_day'],
    }),
  ),
  entity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The class of the entity the settings belong to, App\\Models\\Client',
    }),
  ),
  industry_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Not used: a client's industry is stored in the client's own industry_id field. Kept in the settings for compatibility and usually empty",
    }),
  ),
  size_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Not used: a client's size is stored in the client's own size_id field. Kept in the settings for compatibility and usually empty",
    }),
  ),
})

export type ClientSettings = Schema.Schema.Type<typeof ClientSettingsSchema>

export const TagAssignmentSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The hashed tag id',
    jsonSchemaExamples: ['Opnel5aKBz'],
  }),
  name: Schema.String.annotate({ description: 'The tag name', jsonSchemaExamples: ['Urgent'] }),
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The tag color as a hex value, or null when unset',
      jsonSchemaExamples: ['#FF0000'],
    }),
  ),
}).annotate({ description: 'A tag assigned to an entity.' })

export type TagAssignment = Schema.Schema.Type<typeof TagAssignmentSchema>

export const ClientSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the client',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  contacts: Schema.optionalKey(Schema.Array(ClientContactSchema)),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the user who created the client',
      jsonSchemaExamples: ['Ua6Rw4pVbS'],
      readOnly: true,
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the user who has been assigned the client',
      jsonSchemaExamples: ['Ua6Rw4pVbS'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the client company or organization',
      jsonSchemaExamples: ["Jim's Housekeeping"],
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The website URL of the client company or organization',
      jsonSchemaExamples: ['https://www.jims-housekeeping.com'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes that are only visible to the user who created the client',
      jsonSchemaExamples: ['Client prefers email communication over phone calls'],
    }),
  ),
  client_hash: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique hash value for the client',
      jsonSchemaExamples: ['asdfkjhk342hjhbfdvmnfb1'],
      readOnly: true,
    }),
  ),
  industry_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the industry the client operates in',
      jsonSchemaExamples: ['5'],
    }),
  ),
  size_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the size category of the client company or organization',
      jsonSchemaExamples: ['2'],
    }),
  ),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: "First line of the client's address",
      jsonSchemaExamples: ['123 Main St'],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: "Second line of the client's address, if needed",
      jsonSchemaExamples: ['Apt 4B'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The city the client is located in',
      jsonSchemaExamples: ['Beverly Hills'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The state, province, or locality the client is located in',
      jsonSchemaExamples: ['California'],
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The postal code or ZIP code of the client',
      jsonSchemaExamples: ['90210'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client's phone number",
      jsonSchemaExamples: ['555-3434-3434'],
    }),
  ),
  country_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the client's country, as a string (see CountryType for the values)",
      jsonSchemaExamples: ['1'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field for storing additional information',
      jsonSchemaExamples: ['Preferred contact: Email'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field for storing additional information',
      jsonSchemaExamples: ['Account manager: John Doe'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field for storing additional information',
      jsonSchemaExamples: ['VIP client: Yes'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field for storing additional information',
      jsonSchemaExamples: ['Annual contract value: $50,000'],
    }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client's VAT (Value Added Tax) number, if applicable",
      jsonSchemaExamples: ['VAT123456'],
    }),
  ),
  id_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identification number for the client, such as a tax ID or business registration number',
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A system-assigned unique number for the client, typically used for invoicing purposes',
      jsonSchemaExamples: ['CL-0001'],
    }),
  ),
  shipping_address1: Schema.optionalKey(
    Schema.String.annotate({
      description: "First line of the client's shipping address",
      jsonSchemaExamples: ['5 Wallaby Way'],
    }),
  ),
  shipping_address2: Schema.optionalKey(
    Schema.String.annotate({
      description: "Second line of the client's shipping address, if needed",
      jsonSchemaExamples: ['Suite 5'],
    }),
  ),
  shipping_city: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city of the client's shipping address",
      jsonSchemaExamples: ['Perth'],
    }),
  ),
  shipping_state: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state, province, or locality of the client's shipping address",
      jsonSchemaExamples: ['Western Australia'],
    }),
  ),
  shipping_postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code or ZIP code of the client's shipping address",
      jsonSchemaExamples: ['6110'],
    }),
  ),
  shipping_country_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the country for the client's shipping address",
      jsonSchemaExamples: ['4'],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean value indicating whether the client has been deleted or not',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The outstanding balance the client owes',
      jsonSchemaExamples: [500],
      readOnly: true,
    }),
  ),
  paid_to_date: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount the client has paid to date',
      jsonSchemaExamples: [2000],
      readOnly: true,
    }),
  ),
  credit_balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The available credit balance for the client to use on future purchases',
      jsonSchemaExamples: [100],
      readOnly: true,
    }),
  ),
  last_login: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The timestamp of the client's last login",
      jsonSchemaExamples: [1628686031],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp when the client was created',
      jsonSchemaExamples: [1617629031],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp when the client was last updated',
      jsonSchemaExamples: [1628445631],
      readOnly: true,
    }),
  ),
  group_settings_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group settings assigned to the client',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  routing_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The routing address id for e-invoicing for this client',
      jsonSchemaExamples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
    }),
  ),
  is_tax_exempt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag which defines if the client is exempt from taxes',
      jsonSchemaExamples: [false],
    }),
  ),
  has_valid_vat_number: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag which defines if the client has a valid VAT number',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  payment_balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Defines the payment balance the client has on file (pre payments / over payments / unapplied amounts)',
      jsonSchemaExamples: [100],
      readOnly: true,
    }),
  ),
  settings: Schema.optionalKey(ClientSettingsSchema),
  classification: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Classification or category label for organizational purposes',
      jsonSchemaExamples: ['VIP'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes that are visible to the client',
      jsonSchemaExamples: ['These are public notes visible to clients'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the client was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The calculated display name of the client',
      jsonSchemaExamples: ['Acme Inc'],
      readOnly: true,
    }),
  ),
  tax_info: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Calculated tax data for this entity' }),
  ),
  e_invoice: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'E-invoice configuration and data' }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the client' }),
  ),
  gateway_tokens: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The saved payment methods of the client',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The additional addresses of the client',
    }),
  ),
})

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const QuoteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed identifier for the quote',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed identifier for the user who created the quote',
      jsonSchemaExamples: [''],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed identifier for the user assigned to the quote',
      jsonSchemaExamples: [''],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed identifier for the client associated with the quote',
      jsonSchemaExamples: [''],
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the quote represented by a unique identifier',
      jsonSchemaExamples: [''],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique alpha-numeric quote number for the quote per company',
      jsonSchemaExamples: ['QUOTE_101'],
    }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase order number associated with the quote',
      jsonSchemaExamples: ['PO-1234'],
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The terms and conditions for the quote',
      jsonSchemaExamples: ['These are some quote terms. Valid for 14 days.'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Publicly visible notes associated with the quote',
      jsonSchemaExamples: ['These are public notes which the client may see'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Privately visible notes associated with the quote, not disclosed to the client',
      jsonSchemaExamples: ['These are private notes, not to be disclosed to the client'],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The footer text of the quote',
      jsonSchemaExamples: ['The text goes in the footer of the quote'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First custom value field for additional information',
      jsonSchemaExamples: ['A custom value'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Second custom value field for additional information',
      jsonSchemaExamples: ['A custom value'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Third custom value field for additional information',
      jsonSchemaExamples: ['A custom value'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fourth custom value field for additional information',
      jsonSchemaExamples: ['A custom value'],
    }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the first tax applied to the quote',
      jsonSchemaExamples: ['GST'],
    }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the second tax applied to the quote',
      jsonSchemaExamples: ['VAT'],
    }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the first tax applied to the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the second tax applied to the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the third tax applied to the quote',
      jsonSchemaExamples: [''],
    }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the third tax applied to the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  total_taxes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount of taxes for the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the quote',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount of the quote before taxes and discounts',
      jsonSchemaExamples: [10],
    }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The balance due for the quote after accounting for payments',
      jsonSchemaExamples: [10],
    }),
  ),
  paid_to_date: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount paid on the quote so far',
      jsonSchemaExamples: [10],
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The discount amount or percentage applied to the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  partial: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The partial or deposit amount for the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag indicating if the discount is a fixed amount or a percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag indicating if the quote has been deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag indicating if the taxes used are inclusive or exclusive',
      jsonSchemaExamples: [true],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date the quote was created',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  last_sent_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last date the quote was sent to the client, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  next_send_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The next scheduled date for sending a reminder for the quote, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  partial_due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date for the partial or deposit amount, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date for the total amount of the quote, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp of the last update to the quote',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp of when the quote was archived',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  custom_surcharge1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'First custom surcharge amount for the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  custom_surcharge2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Second custom surcharge amount for the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  custom_surcharge3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Third custom surcharge amount for the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  custom_surcharge4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Fourth custom surcharge amount for the quote',
      jsonSchemaExamples: [10],
    }),
  ),
  custom_surcharge_tax1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax4: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
      jsonSchemaExamples: [true],
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client location id that this invoice relates to',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the design template used for this quote',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The exchange rate used for currency conversion',
      jsonSchemaExamples: [1],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the project associated with this quote',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the subscription associated with this quote',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the vendor associated with this quote',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  tax_info: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Calculated tax data for this entity' }),
  ),
  sync: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'External accounting sync metadata for this entity',
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  has_expenses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  e_invoice: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'E-invoice configuration and data' }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the invoice created from this quote',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the quote was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  reminder1_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the first reminder was sent',
      jsonSchemaExamples: ['2024-01-15'],
    }),
  ),
  reminder2_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the second reminder was sent',
      jsonSchemaExamples: ['2024-01-22'],
    }),
  ),
  reminder3_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the third reminder was sent',
      jsonSchemaExamples: ['2024-01-29'],
    }),
  ),
  reminder_last_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the last reminder was sent',
      jsonSchemaExamples: ['2024-01-29'],
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the quote' }),
  ),
  invitations: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'The invitations of the quote' }),
  ),
})

export type Quote = Schema.Schema.Type<typeof QuoteSchema>

export const ChartForecastRequestSchema = Schema.Struct({
  date_range: Schema.optionalKey(Schema.Unknown),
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
  include_drafts: Schema.optionalKey(Schema.Boolean),
  bucket_type: Schema.Literals(['daily', 'weekly', 'monthly']).pipe(
    Schema.withDecodingDefault(Effect.succeed('monthly')),
  ),
})

export type ChartForecastRequest = Schema.Schema.Type<typeof ChartForecastRequestSchema>

export const DesignDefaultRequestSchema = Schema.Struct({
  entity: Schema.Literals(['invoice', 'quote', 'credit', 'purchase_order', 'recurring_invoice']),
  design_id: Schema.String.annotate({ description: 'Design hashed ID.' }),
  settings_level: Schema.Literals(['company', 'client', 'group_settings']).pipe(
    Schema.withDecodingDefault(Effect.succeed('company')),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client hashed ID. Required when settings_level is client.',
    }),
  ),
  group_settings_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group settings hashed ID. Required when settings_level is group_settings.',
    }),
  ),
})

export type DesignDefaultRequest = Schema.Schema.Type<typeof DesignDefaultRequestSchema>

export const InvoiceInvitationRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity invitation hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  client_contact_id: Schema.String.annotate({
    description: 'The client contact hashed id',
    jsonSchemaExamples: ['Opnel5aKBz'],
  }),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation key',
      jsonSchemaExamples: ['Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation link',
      jsonSchemaExamples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    }),
  ),
  sent_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The invitation sent date', readOnly: true }),
  ),
  viewed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The invitation viewed date', readOnly: true }),
  ),
  opened_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The invitation opened date', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  email_error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email error',
      jsonSchemaExamples: ['The email error'],
      readOnly: true,
    }),
  ),
  email_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email status', readOnly: true }),
  ),
})

export type InvoiceInvitationRequest = Schema.Schema.Type<typeof InvoiceInvitationRequestSchema>

export const InvoiceRequestSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['AxP7K9nY5z'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: ['Bw2M8vR4qL'],
    }),
  ),
  client_id: Schema.String.annotate({
    description: 'The client hashed id',
    jsonSchemaExamples: ['Ht5N9cX3jK'],
  }),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location id of the client this request related to',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice number - is a unique alpha numeric number per invoice per company',
      jsonSchemaExamples: ['INV-2024-0001'],
    }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase order associated with this invoice',
      jsonSchemaExamples: ['PO-2024-0123'],
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice terms',
      jsonSchemaExamples: ['Net 30 - Payment is due within 30 days of invoice date'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public notes of the invoice',
      jsonSchemaExamples: [
        'Thank you for your business. Please include invoice number with payment.',
      ],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private notes of the invoice',
      jsonSchemaExamples: ['Client requested expedited delivery - premium rates apply'],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice footer notes',
      jsonSchemaExamples: ['Payment accepted via bank transfer or credit card'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Department: Sales'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Region: North America'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Contract: C-2024-156'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Priority: High'],
    }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['VAT'] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [20] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [5] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['State Tax'] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [8.5] }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  invitations: Schema.optionalKey(
    Schema.Array(InvoiceInvitationRequestSchema).annotate({
      description: 'An array of objects which define the invitations of the invoice',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The invoice discount, can be an amount or a percentage',
      jsonSchemaExamples: [15],
    }),
  ),
  partial: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [250] }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag determining if the discount is an amount or a percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      jsonSchemaExamples: [true],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The Invoice Date', jsonSchemaExamples: ['2024-03-15'] }),
  ),
  partial_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The due date for the deposit/partial amount',
      jsonSchemaExamples: ['2024-03-29'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The due date of the invoice', jsonSchemaExamples: ['2024-04-14'] }),
  ),
  custom_surcharge1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [25] }),
  ),
  custom_surcharge2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [35] }),
  ),
  custom_surcharge3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [45] }),
  ),
  custom_surcharge4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [55] }),
  ),
  custom_surcharge_tax1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax4: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project associated with this invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type InvoiceRequest = Schema.Schema.Type<typeof InvoiceRequestSchema>

export const ProductRequestSchema = Schema.Struct({
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed ID of the user assigned to this product.',
      jsonSchemaExamples: ['pR0j3'],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed ID of the project that this product is associated with.',
      jsonSchemaExamples: ['pR0j3'],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed ID of the vendor that this product is associated with.',
      jsonSchemaExamples: ['pR0j3'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field 1.',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field 2.',
      jsonSchemaExamples: ['Custom value 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field 3.',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field 4.',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  product_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The product key.', jsonSchemaExamples: ['1234'] }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes about the product.',
      jsonSchemaExamples: ['These are some notes about the product.'],
    }),
  ),
  cost: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The cost of the product.', jsonSchemaExamples: [10] }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The price of the product.', jsonSchemaExamples: [20] }),
  ),
  quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description: 'The quantity of the product.',
    jsonSchemaExamples: [5],
  }),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default tax name associated with this product',
      jsonSchemaExamples: ['Tax 1'],
    }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The default tax rate for this product',
      jsonSchemaExamples: [10],
    }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default tax name associated with this product',
      jsonSchemaExamples: ['Tax 2'],
    }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The default tax rate for this product',
      jsonSchemaExamples: [5],
    }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default tax name associated with this product',
      jsonSchemaExamples: ['Tax 3'],
    }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The default tax rate for this product',
      jsonSchemaExamples: [0],
    }),
  ),
  in_stock_quantity: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
    }),
  stock_notification: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Indicates whether stock notifications are enabled for this product' }),
  stock_notification_threshold: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'The minimum quantity threshold for which stock notifications will be triggered',
    }),
  max_quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum quantity that can be ordered for this product',
    }),
  ),
  product_image: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the product image' }),
  ),
  tax_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description:
      "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
    jsonSchemaExamples: ['1'],
  }),
  income_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
      jsonSchemaExamples: ['42'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type ProductRequest = Schema.Schema.Type<typeof ProductRequestSchema>

export const BankIntegrationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The bank integration hashed id',
      jsonSchemaExamples: ['AS3df3A'],
      readOnly: true,
    }),
  ),
  bank_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The bank account id',
      jsonSchemaExamples: [1233434],
    }),
  ),
  bank_account_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the account',
      jsonSchemaExamples: ['My Checking Acc'],
    }),
  ),
  bank_account_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number',
      jsonSchemaExamples: ['111 234 2332'],
    }),
  ),
  bank_account_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bank account',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
  bank_account_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of account',
      jsonSchemaExamples: ['CREDITCARD'],
    }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The current bank balance if available',
      jsonSchemaExamples: [1000000],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'iso_3166_3 code', jsonSchemaExamples: ['USD'] }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  auto_sync: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the bank integration was created, as a Unix timestamp in seconds',
    }),
  ),
  disabled_upstream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the bank connection was disabled by the provider and needs to be reconnected',
    }),
  ),
  from_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  integration_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The integration provider, YODLEE or NORDIGEN' }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the bank integration has been deleted' }),
  ),
  nickname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
    }),
  ),
  nordigen_institution_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
    }),
  ),
  provider_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The Yodlee provider account id the integration was created from, 0 when not set',
    }),
  ),
  provider_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the bank as reported by the bank data provider, an empty string when not set',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the bank integration was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export type BankIntegration = Schema.Schema.Type<typeof BankIntegrationSchema>

export const CompanyTokenSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token name', jsonSchemaExamples: ['Token Name'] }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token value',
      jsonSchemaExamples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'],
    }),
  ),
  is_system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the token is created by the system rather than a user',
      jsonSchemaExamples: [true],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the API token was created, as a Unix timestamp in seconds',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The company token hashed id' })),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the company token has been deleted' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the API token was last changed, as a Unix timestamp in seconds',
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hashed id of the user the token belongs to' }),
  ),
})

export type CompanyToken = Schema.Schema.Type<typeof CompanyTokenSchema>

export const PurchaseOrderSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed identifier for the purchase order',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed identifier for the user who created the purchase order',
      jsonSchemaExamples: [''],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed identifier for the user assigned to the purchase order',
      jsonSchemaExamples: [''],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed identifier for the vendor associated with the purchase order',
      jsonSchemaExamples: [''],
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the purchase order represented by a unique identifier',
      jsonSchemaExamples: [''],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique alpha-numeric purchase order number per company',
      jsonSchemaExamples: ['PO_101'],
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The terms and conditions for the purchase order',
      jsonSchemaExamples: ['These are some purchase order terms. Valid for 14 days.'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Publicly visible notes associated with the purchase order',
      jsonSchemaExamples: ['These are public notes which the vendor may see'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Privately visible notes associated with the purchase order, not disclosed to the vendor',
      jsonSchemaExamples: ['These are private notes, not to be disclosed to the vendor'],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The footer text of the purchase order',
      jsonSchemaExamples: ['The text goes in the footer of the purchase order'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First custom value field for additional information',
      jsonSchemaExamples: ['A custom value'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Second custom value field for additional information',
      jsonSchemaExamples: ['A custom value'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Third custom value field for additional information',
      jsonSchemaExamples: ['A custom value'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fourth custom value field for additional information',
      jsonSchemaExamples: ['A custom value'],
    }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the first tax applied to the purchase order',
      jsonSchemaExamples: ['GST'],
    }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the second tax applied to the purchase order',
      jsonSchemaExamples: ['VAT'],
    }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the first tax applied to the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the second tax applied to the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the third tax applied to the purchase order',
      jsonSchemaExamples: [''],
    }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the third tax applied to the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  total_taxes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount of taxes applied to the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the purchase order',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount of the purchase order before taxes and discounts',
      jsonSchemaExamples: [10],
    }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The balance due for the purchase order after accounting for payments',
      jsonSchemaExamples: [10],
    }),
  ),
  paid_to_date: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount paid on the purchase order so far',
      jsonSchemaExamples: [10],
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The discount amount or percentage applied to the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  partial: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The partial or deposit amount for the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag indicating if the discount is a fixed amount or a percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag indicating if the purchase order has been deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag indicating if the taxes used are inclusive or exclusive',
      jsonSchemaExamples: [true],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date the purchase order was created',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  last_sent_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last date the purchase order was sent to the vendor, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  next_send_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Not used: no reminders are sent for purchase orders, so this is normally an empty string',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  partial_due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date for the partial or deposit amount, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The due date for the total amount of the purchase order, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  custom_surcharge1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'First custom surcharge amount for the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  custom_surcharge2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Second custom surcharge amount for the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  custom_surcharge3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Third custom surcharge amount for the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  custom_surcharge4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Fourth custom surcharge amount for the purchase order',
      jsonSchemaExamples: [10],
    }),
  ),
  custom_surcharge_tax1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax4: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
      jsonSchemaExamples: [true],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the client associated with this purchase order',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the currency',
      jsonSchemaExamples: ['1'],
    }),
  ),
  design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the design template used for this purchase order',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The exchange rate used for currency conversion',
      jsonSchemaExamples: [1],
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the related invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  quote_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the related quote',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the location',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase order number',
      jsonSchemaExamples: ['PO-2024-001'],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the project associated with this purchase order',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  reminder1_sent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the first reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  reminder2_sent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the second reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  reminder3_sent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the third reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  reminder_last_sent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the most recent reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  tax_info: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Calculated tax data for this entity' }),
  ),
  sync: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'External accounting sync metadata for this entity',
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  has_expenses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  e_invoice: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'E-invoice configuration and data' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the purchase order was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subscription associated with this purchase order',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  expense_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expense created from this purchase order',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({
      description: 'The documents attached to the purchase order',
    }),
  ),
  invitations: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The invitations of the purchase order',
    }),
  ),
})

export type PurchaseOrder = Schema.Schema.Type<typeof PurchaseOrderSchema>

export const DocumentBulkRequestSchema = Schema.Struct({
  ids: Schema.Array(Schema.String.annotate({ description: 'Document hashed ID.' })).check(
    Schema.isMinLength(1),
  ),
  action: Schema.Literals(['archive', 'restore', 'delete', 'download']),
})

export type DocumentBulkRequest = Schema.Schema.Type<typeof DocumentBulkRequestSchema>

export const InvoiceInvitationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity invitation hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  client_contact_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client contact hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation key',
      jsonSchemaExamples: ['Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation link',
      jsonSchemaExamples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    }),
  ),
  sent_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  viewed_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  opened_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the invitation was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The message id the mail provider returned for the last email sent for this invitation',
      readOnly: true,
    }),
  ),
  email_error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email error',
      jsonSchemaExamples: ['The email error'],
      readOnly: true,
    }),
  ),
  email_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email status', readOnly: true }),
  ),
  can_sign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
})

export type InvoiceInvitation = Schema.Schema.Type<typeof InvoiceInvitationSchema>

export const VendorContactSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the vendor contact',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the contact',
      jsonSchemaExamples: ['Harry'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the contact',
      jsonSchemaExamples: ['Windsor'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The contacts phone number',
      jsonSchemaExamples: ['555-123-1234'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: ['2022-10-10'] }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: ['$1000'] }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: [''] }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: [''] }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The contact email address',
      jsonSchemaExamples: ['harry@windsor.com'],
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed password of the contact',
      jsonSchemaExamples: ['*****'],
    }),
  ),
  is_primary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the contact is the primary contact for the vendor',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  send_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether to send emails to this contact',
      jsonSchemaExamples: [true],
    }),
  ),
  cc_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
      jsonSchemaExamples: [false],
    }),
  ),
  can_sign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true this contact is permitted to electronically sign purchase order invitations.',
      jsonSchemaExamples: [false],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  last_login: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the contact last logged in to the vendor portal, as a Unix timestamp in seconds; 0 when never',
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({ description: 'The vendor portal login link of the contact' }),
  ),
})

export type VendorContact = Schema.Schema.Type<typeof VendorContactSchema>

export const VendorRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Vendor name',
    jsonSchemaExamples: ['ABC Supply Company'],
  }),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary address line',
      jsonSchemaExamples: ['123 Main Street'],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Secondary address line',
      jsonSchemaExamples: ['Suite 100'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'City', jsonSchemaExamples: ['New York'] }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'State or province', jsonSchemaExamples: ['NY'] }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code', jsonSchemaExamples: ['10001'] }),
  ),
  country_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country ID', jsonSchemaExamples: ['1'] }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Phone number',
      jsonSchemaExamples: ['+1-555-123-4567'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email address', jsonSchemaExamples: ['contact@abcsupply.com'] }),
  ),
  website: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Website URL',
      jsonSchemaExamples: ['https://www.abcsupply.com'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 1',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 2',
      jsonSchemaExamples: ['Custom value 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 3',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 4',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the vendor is deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when vendor was archived',
      jsonSchemaExamples: [1640995200],
    }),
  ),
  contacts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['John'] })),
        last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Doe'] })),
        email: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ jsonSchemaExamples: ['john.doe@abcsupply.com'] }),
        ),
        phone: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['+1-555-123-4567'] }),
        ),
        send_email: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    ).annotate({ description: 'Array of vendor contacts' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type VendorRequest = Schema.Schema.Type<typeof VendorRequestSchema>

export const CompanySettingsSchema = Schema.Struct({
  currency_id: Schema.String.annotate({
    description: 'The default currency id',
    jsonSchemaExamples: ['1'],
  }),
  timezone_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timezone id', jsonSchemaExamples: ['15'] }),
  ),
  date_format_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date format id', jsonSchemaExamples: ['15'] }),
  ),
  military_time: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Toggles 12/24 hour time', jsonSchemaExamples: [true] }),
  ),
  language_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language id', jsonSchemaExamples: ['1'] }),
  ),
  show_currency_code: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the currency symbol or code is shown',
      jsonSchemaExamples: [true],
    }),
  ),
  payment_terms: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The payment terms in days as a string: -1 sets no payment term, 0 sets payment due immediately. An empty string when not set',
      jsonSchemaExamples: ['30'],
    }),
  ),
  company_gateway_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A commad separate list of available gateways',
      jsonSchemaExamples: ['1,2,3,4'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom Label', jsonSchemaExamples: ['Custom Label'] }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom Label', jsonSchemaExamples: ['Custom Label'] }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom Label', jsonSchemaExamples: ['Custom Label'] }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Custom Label', jsonSchemaExamples: ['Custom Label'] }),
  ),
  default_task_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The default task rate', jsonSchemaExamples: [10] }),
  ),
  send_reminders: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether reminders are sent',
      jsonSchemaExamples: [true],
    }),
  ),
  enable_client_portal_tasks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show/hide the tasks panel in the client portal',
      jsonSchemaExamples: [true],
    }),
  ),
  email_style: Schema.optionalKey(
    Schema.Literals(['plain', 'light', 'dark', 'custom']).annotate({
      description: 'options include plain,light,dark,custom',
      jsonSchemaExamples: ['light'],
    }),
  ),
  reply_to_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reply to email address, an empty string when not set',
      jsonSchemaExamples: ['email@gmail.com'],
    }),
  ),
  bcc_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma separate list of BCC emails',
      jsonSchemaExamples: ['email@gmail.com, contact@gmail.com'],
    }),
  ),
  disposition_notification_to: Schema.optionalKey(
    Schema.Union([
      Schema.Literal(''),
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ]).annotate({
      description:
        'Address for read receipts. Sent as both the Disposition-Notification-To and Return-Receipt-To (Outlook) headers',
      jsonSchemaExamples: ['email@gmail.com'],
    }),
  ),
  pdf_email_attachment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether to attach PDF as attachment',
      jsonSchemaExamples: [true],
    }),
  ),
  ubl_email_attachment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether to attach UBL as attachment',
      jsonSchemaExamples: [true],
    }),
  ),
  email_style_custom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom template',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  counter_number_applied: Schema.optionalKey(
    Schema.Literals(['when_saved', 'when_sent', 'when_paid']).annotate({
      description: 'enum when the invoice number counter is set',
      jsonSchemaExamples: ['when_sent'],
    }),
  ),
  quote_number_applied: Schema.optionalKey(
    Schema.Literals(['when_saved', 'when_sent']).annotate({
      description: 'enum when the quote number counter is set',
      jsonSchemaExamples: ['when_sent'],
    }),
  ),
  custom_message_dashboard: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom message which is displayed on the dashboard',
      jsonSchemaExamples: ['Please pay invoices immediately'],
    }),
  ),
  custom_message_unpaid_invoice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
      jsonSchemaExamples: ['Please pay invoices immediately'],
    }),
  ),
  custom_message_paid_invoice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
      jsonSchemaExamples: ['Thanks for paying this invoice!'],
    }),
  ),
  custom_message_unapproved_quote: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
      jsonSchemaExamples: ['Please approve quote'],
    }),
  ),
  lock_invoices: Schema.optionalKey(
    Schema.Literals(['off', 'when_sent', 'when_paid', 'end_of_month']).annotate({
      description: 'Toggles whether invoices are locked once sent and cannot be modified further',
      jsonSchemaExamples: ['off'],
    }),
  ),
  auto_archive_invoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a invoice is archived immediately following payment',
      jsonSchemaExamples: [true],
    }),
  ),
  auto_archive_quote: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a quote is archived after being converted to a invoice',
      jsonSchemaExamples: [true],
    }),
  ),
  auto_convert_quote: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a quote is converted to a invoice when approved',
      jsonSchemaExamples: [true],
    }),
  ),
  inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining whether inclusive or exclusive taxes are used',
      jsonSchemaExamples: [true],
    }),
  ),
  translations: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'JSON payload of customized translations',
      jsonSchemaExamples: [{}],
    }),
  ),
  task_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the task number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  task_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for tasks',
      jsonSchemaExamples: [1],
    }),
  ),
  reminder_send_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time from UTC +0 when the email will be sent to the client',
      jsonSchemaExamples: [32400],
    }),
  ),
  expense_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the expense number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  expense_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for expenses',
      jsonSchemaExamples: [1],
    }),
  ),
  vendor_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the vendor number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  vendor_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for vendors',
      jsonSchemaExamples: [1],
    }),
  ),
  ticket_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the ticket number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  ticket_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for tickets',
      jsonSchemaExamples: [1],
    }),
  ),
  payment_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the payment number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  payment_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for payments',
      jsonSchemaExamples: [1],
    }),
  ),
  invoice_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the invoice number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  invoice_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for invoices',
      jsonSchemaExamples: [1],
    }),
  ),
  quote_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the quote number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  quote_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for quotes',
      jsonSchemaExamples: [1],
    }),
  ),
  client_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the client number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  client_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for clients',
      jsonSchemaExamples: [1],
    }),
  ),
  credit_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the credit number pattern',
      jsonSchemaExamples: ['{$year}-{$counter}'],
    }),
  ),
  credit_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for credits',
      jsonSchemaExamples: [1],
    }),
  ),
  reset_counter_frequency_id: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
      description:
        'How often the number counters are reset, as a frequency id string (see RecurringInvoice frequency_id). 0, the default, never resets them',
      jsonSchemaExamples: [1],
    }),
  ),
  reset_counter_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The explicit date which is used to reset counters, an empty string when not set',
      jsonSchemaExamples: ['2019-01-01'],
    }),
  ),
  counter_padding: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Pads the counter with leading zeros',
      jsonSchemaExamples: [1],
    }),
  ),
  shared_invoice_quote_counter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flags whether to share the counter for invoices and quotes',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default invoice terms',
      jsonSchemaExamples: ['Invoice Terms are...'],
    }),
  ),
  quote_terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default quote terms',
      jsonSchemaExamples: ['Quote Terms are...'],
    }),
  ),
  invoice_taxes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of Taxes that can be applied to the invoice',
      jsonSchemaExamples: [1],
    }),
  ),
  invoice_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default design id (invoice, quote etc)',
      jsonSchemaExamples: ['1'],
    }),
  ),
  quote_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default design id (invoice, quote etc)',
      jsonSchemaExamples: ['1'],
    }),
  ),
  invoice_footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default invoice footer',
      jsonSchemaExamples: ['1'],
    }),
  ),
  invoice_labels: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON string of invoice labels',
      jsonSchemaExamples: ['1'],
    }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate (float)', jsonSchemaExamples: [10] }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate (float)', jsonSchemaExamples: [10] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate (float)', jsonSchemaExamples: [10] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  payment_type_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default payment type id',
      jsonSchemaExamples: ['1'],
    }),
  ),
  email_sending_method: Schema.optionalKey(
    Schema.Literals([
      'default',
      'gmail',
      'office365',
      'client_postmark',
      'client_mailgun',
      'mailgun',
      'client_brevo',
    ]).annotate({
      description: 'The email driver to use to send email',
      jsonSchemaExamples: ['default'],
    }),
  ),
  gmail_sending_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed_id of the user account to send email from',
      jsonSchemaExamples: ['F76sd34D'],
    }),
  ),
  email_subject_invoice: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['Your Invoice Subject'] }),
  ),
  email_subject_quote: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['Your Quote Subject'] }),
  ),
  email_subject_payment: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['Your Payment Subject'] }),
  ),
  email_template_invoice: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for invoice emails',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_quote: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for quote emails',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_payment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for payment emails',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_subject_reminder1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email subject for Reminder',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_subject_reminder2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email subject for Reminder',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_subject_reminder3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email subject for Reminder',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_subject_reminder_endless: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email subject for endless reminders',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_reminder1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for Reminder 1',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_reminder2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for Reminder 2',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_reminder3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for Reminder 3',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_reminder_endless: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full template for enless reminders',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  show_accept_invoice_terms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the terms dialogue is shown to the client',
      jsonSchemaExamples: [true],
    }),
  ),
  show_accept_quote_terms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the terms dialogue is shown to the client',
      jsonSchemaExamples: [true],
    }),
  ),
  require_invoice_signature: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a invoice signature is required',
      jsonSchemaExamples: [true],
    }),
  ),
  require_quote_signature: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether a quote signature is required',
      jsonSchemaExamples: [true],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company name', jsonSchemaExamples: ['Acme Co'] }),
  ),
  company_logo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company logo file',
      jsonSchemaExamples: ['logo.png'],
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The company website URL',
      jsonSchemaExamples: ['https://www.acme.com'],
    }),
  ),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company address line 1',
      jsonSchemaExamples: ['Suite 888'],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company address line 2',
      jsonSchemaExamples: ['5 Jimbo Way'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company city', jsonSchemaExamples: ['Sydney'] }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company state', jsonSchemaExamples: ['Florida'] }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company zip/postal code',
      jsonSchemaExamples: ['90210'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company phone',
      jsonSchemaExamples: ['555-213-3948'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company email, an empty string when not set',
      jsonSchemaExamples: ['joe@acme.co'],
    }),
  ),
  country_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country ID', jsonSchemaExamples: ['1'] }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company VAT/TAX ID number',
      jsonSchemaExamples: ['32 120 377 720'],
    }),
  ),
  page_size: Schema.optionalKey(
    Schema.String.annotate({ description: 'The default page size', jsonSchemaExamples: ['A4'] }),
  ),
  font_size: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The font size', jsonSchemaExamples: [9] }),
  ),
  primary_font: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary font', jsonSchemaExamples: ['roboto'] }),
  ),
  secondary_font: Schema.optionalKey(
    Schema.String.annotate({ description: 'The secondary font', jsonSchemaExamples: ['roboto'] }),
  ),
  hide_paid_to_date: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flags whether to hide the paid to date field',
      jsonSchemaExamples: [false],
    }),
  ),
  embed_documents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggled whether to embed documents in the PDF',
      jsonSchemaExamples: [false],
    }),
  ),
  all_pages_header: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The header for the PDF', jsonSchemaExamples: [false] }),
  ),
  all_pages_footer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The footer for the PDF', jsonSchemaExamples: [false] }),
  ),
  document_email_attachment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether to attach documents in the email',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_client_portal_password: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles password protection of the client portal',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_email_markup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles the use of markdown in emails',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_client_portal_dashboard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the client dashboard is shown in the client portal',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_client_portal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Toggles whether the entire client portal is displayed to the client, or only the context',
      jsonSchemaExamples: [false],
    }),
  ),
  email_template_statement: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body of the email for statements',
      jsonSchemaExamples: ['template matter'],
    }),
  ),
  email_subject_statement: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject of the email for statements',
      jsonSchemaExamples: ['subject matter'],
    }),
  ),
  signature_on_pdf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether the signature (if available) is displayed on the PDF',
      jsonSchemaExamples: [false],
    }),
  ),
  quote_footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default quote footer',
      jsonSchemaExamples: ['the quote footer'],
    }),
  ),
  email_subject_custom1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template subject',
      jsonSchemaExamples: ['Custom Subject 1'],
    }),
  ),
  email_subject_custom2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template subject',
      jsonSchemaExamples: ['Custom Subject 2'],
    }),
  ),
  email_subject_custom3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template subject',
      jsonSchemaExamples: ['Custom Subject 3'],
    }),
  ),
  email_template_custom1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template body',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_custom2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template body',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  email_template_custom3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom reminder template body',
      jsonSchemaExamples: ['<HTML></HTML>'],
    }),
  ),
  enable_reminder1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether this reminder is enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_reminder2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether this reminder is enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_reminder3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles whether this reminder is enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  num_days_reminder1: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Reminder interval',
      jsonSchemaExamples: [9],
    }),
  ),
  num_days_reminder2: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Reminder interval',
      jsonSchemaExamples: [9],
    }),
  ),
  num_days_reminder3: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Reminder interval',
      jsonSchemaExamples: [9],
    }),
  ),
  schedule_reminder1: Schema.optionalKey(
    Schema.Literals(['after_invoice_date', 'before_due_date', 'after_due_date', '']).annotate({
      description:
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      jsonSchemaExamples: ['after_invoice_date'],
    }),
  ),
  schedule_reminder2: Schema.optionalKey(
    Schema.Literals(['after_invoice_date', 'before_due_date', 'after_due_date', '']).annotate({
      description:
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      jsonSchemaExamples: ['after_invoice_date'],
    }),
  ),
  schedule_reminder3: Schema.optionalKey(
    Schema.Literals(['after_invoice_date', 'before_due_date', 'after_due_date', '']).annotate({
      description:
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      jsonSchemaExamples: ['after_invoice_date'],
    }),
  ),
  late_fee_amount1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The late fee amount for reminder 1', jsonSchemaExamples: [10] }),
  ),
  late_fee_amount2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The late fee amount for reminder 2', jsonSchemaExamples: [20] }),
  ),
  late_fee_amount3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The late fee amount for reminder 2', jsonSchemaExamples: [100] }),
  ),
  endless_reminder_frequency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The frequency id of the endless reminder',
      jsonSchemaExamples: ['1'],
    }),
  ),
  client_online_payment_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if a client should receive the notification for a online payment',
      jsonSchemaExamples: [false],
    }),
  ),
  client_manual_payment_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if a client should receive the notification for a manually entered payment',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_e_invoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if e-invoicing is enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  default_expense_payment_type_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default payment type for expenses',
      jsonSchemaExamples: ['0'],
    }),
  ),
  e_invoice_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The e-invoice type', jsonSchemaExamples: ['EN16931'] }),
  ),
  mailgun_endpoint: Schema.optionalKey(
    Schema.Literals(['api.mailgun.net', 'api.eu.mailgun.net']).annotate({
      description: 'The mailgun endpoint - used to determine whether US or EU endpoints are used',
      jsonSchemaExamples: ['api.mailgun.net'],
    }),
  ),
  client_initiated_payments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if clients can initiate payments directly from the client portal',
      jsonSchemaExamples: [false],
    }),
  ),
  client_initiated_payments_minimum: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The minimum amount a client can pay', jsonSchemaExamples: [10] }),
  ),
  sync_invoice_quote_columns: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
      jsonSchemaExamples: [false],
    }),
  ),
  show_task_item_description: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the task item description is shown on the invoice',
      jsonSchemaExamples: [false],
    }),
  ),
  allow_billable_task_items: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if task items can be marked as billable',
      jsonSchemaExamples: [false],
    }),
  ),
  accept_client_input_quote_approval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if clients can approve quotes and also pass through a PO Number reference',
      jsonSchemaExamples: [false],
    }),
  ),
  custom_sending_email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The FROM address for emails sent through custom SMTP, Mailgun, Brevo or Postmark, an empty string uses the default',
      jsonSchemaExamples: ['bob@gmail.com'],
    }),
  ),
  show_paid_stamp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the PAID stamp is shown on the invoice',
      jsonSchemaExamples: [false],
    }),
  ),
  show_shipping_address: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the shipping address is shown on the invoice',
      jsonSchemaExamples: [false],
    }),
  ),
  company_logo_size: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The size of the company logo on the PDF as a CSS size, an empty string when not set',
      jsonSchemaExamples: ['65%'],
    }),
  ),
  show_email_footer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the email footer is shown on emails',
      jsonSchemaExamples: [false],
    }),
  ),
  email_alignment: Schema.optionalKey(
    Schema.Literals(['left', 'center', 'right']).annotate({
      description: 'The alignment of the email body text, options include left / center / right',
      jsonSchemaExamples: ['left'],
    }),
  ),
  auto_bill_standard_invoices: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if standard invoices are automatically billed when they are created or due',
      jsonSchemaExamples: [false],
    }),
  ),
  postmark_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Postmark secret API key',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  mailgun_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Mailgun secret API key',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  mailgun_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Mailgun domain',
      jsonSchemaExamples: ['sandbox123456.mailgun.org'],
    }),
  ),
  send_email_on_mark_paid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if an email is sent when an invoice is marked as paid',
      jsonSchemaExamples: [false],
    }),
  ),
  vendor_portal_enable_uploads: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if vendors can upload files to the portal',
      jsonSchemaExamples: [false],
    }),
  ),
  besr_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BESR ID', jsonSchemaExamples: ['123456'] }),
  ),
  qr_iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IBAN for the QR code',
      jsonSchemaExamples: ['CH123456'],
    }),
  ),
  email_subject_purchase_order: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email subject for purchase orders',
      jsonSchemaExamples: ['Purchase Order'],
    }),
  ),
  email_template_purchase_order: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email template for purchase orders',
      jsonSchemaExamples: ['Please see attached your purchase order.'],
    }),
  ),
  require_purchase_order_signature: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if a signature is required on purchase orders',
      jsonSchemaExamples: [false],
    }),
  ),
  purchase_order_public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public notes for purchase orders',
      jsonSchemaExamples: ['Please see attached your purchase order.'],
    }),
  ),
  purchase_order_terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The terms for purchase orders',
      jsonSchemaExamples: ['Please see attached your purchase order.'],
    }),
  ),
  purchase_order_footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The footer for purchase orders',
      jsonSchemaExamples: ['Please see attached your purchase order.'],
    }),
  ),
  purchase_order_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The design id for purchase orders',
      jsonSchemaExamples: ['hd677df'],
    }),
  ),
  purchase_order_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The pattern for purchase order numbers',
      jsonSchemaExamples: ['PO-000000'],
    }),
  ),
  purchase_order_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The counter for purchase order numbers',
      jsonSchemaExamples: [1],
    }),
  ),
  page_numbering_alignment: Schema.optionalKey(
    Schema.Literals(['L', 'C', 'R']).annotate({
      description: 'The alignment for page numbering: L (left), C (center) or R (right)',
      jsonSchemaExamples: ['C'],
    }),
  ),
  page_numbering: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if page numbering is enabled on Document PDFs',
      jsonSchemaExamples: [false],
    }),
  ),
  auto_archive_invoice_cancelled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if invoices are automatically archived when they are cancelled',
      jsonSchemaExamples: [false],
    }),
  ),
  email_from_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The FROM name for emails when using Custom emailers',
      jsonSchemaExamples: ['Bob Smith'],
    }),
  ),
  show_all_tasks_client_portal: Schema.optionalKey(
    Schema.Literals(['all', 'uninvoiced', 'invoiced']).annotate({
      description: 'Determines if all tasks are shown on the client portal',
      jsonSchemaExamples: ['all'],
    }),
  ),
  entity_send_time: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(24),
    ).annotate({
      description:
        "The hour (1 to 24) scheduled emails such as recurring invoices and reminders are sent at, in the client's time zone. 0 sends them at midnight UTC",
      jsonSchemaExamples: [9],
    }),
  ),
  shared_invoice_credit_counter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the invoice and credit counter are shared',
      jsonSchemaExamples: [false],
    }),
  ),
  reply_to_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reply to name for emails',
      jsonSchemaExamples: ['Bob Smith'],
    }),
  ),
  hide_empty_columns_on_pdf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if empty columns are hidden on PDFs',
      jsonSchemaExamples: [false],
    }),
  ),
  enable_reminder_endless: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if endless reminders are enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  use_credits_payment: Schema.optionalKey(
    Schema.Literals(['always', 'option', 'off']).annotate({
      description: 'Determines if credits can be used as a payment method',
      jsonSchemaExamples: ['off'],
    }),
  ),
  recurring_invoice_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The pattern for recurring invoice numbers',
      jsonSchemaExamples: ['R-000000'],
    }),
  ),
  recurring_invoice_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The counter for recurring invoice numbers',
      jsonSchemaExamples: [1],
    }),
  ),
  client_portal_under_payment_minimum: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The minimum payment payment', jsonSchemaExamples: [10] }),
  ),
  auto_bill_date: Schema.optionalKey(
    Schema.Literals(['on_send_date', 'on_due_date']).annotate({
      description: 'Determines when the invoices are auto billed',
      jsonSchemaExamples: ['on_send_date'],
    }),
  ),
  primary_color: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)).annotate({
      description: 'The primary color for the client portal / document highlights',
      jsonSchemaExamples: ['#ffffff'],
    }),
  ),
  secondary_color: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)).annotate({
      description: 'The secondary color for the client portal / document highlights',
      jsonSchemaExamples: ['#ffffff'],
    }),
  ),
  client_portal_allow_under_payment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if clients can pay invoices under the invoice amount due',
      jsonSchemaExamples: [false],
    }),
  ),
  client_portal_allow_over_payment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if clients can pay invoices over the invoice amount',
      jsonSchemaExamples: [false],
    }),
  ),
  auto_bill: Schema.optionalKey(
    Schema.Literals(['off', 'always', 'optin', 'optout']).annotate({
      description: 'Determines how autobilling is applied for recurring invoices',
      jsonSchemaExamples: ['off'],
    }),
  ),
  client_portal_terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The terms which are displayed on the client portal',
      jsonSchemaExamples: ['Please see attached your invoice.'],
    }),
  ),
  client_portal_privacy_policy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The privacy policy which is displayed on the client portal',
      jsonSchemaExamples: ['These are the terms of use for using the client portal.'],
    }),
  ),
  client_can_register: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if clients can register on the client portal',
      jsonSchemaExamples: [false],
    }),
  ),
  portal_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The design id for the client portal',
      jsonSchemaExamples: ['hd677df'],
    }),
  ),
  late_fee_endless_percent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The late fee percentage for endless late fees',
      jsonSchemaExamples: [10],
    }),
  ),
  late_fee_endless_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The late fee amount for endless late fees',
      jsonSchemaExamples: [10],
    }),
  ),
  auto_email_invoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if invoices are automatically emailed when they are created',
      jsonSchemaExamples: [false],
    }),
  ),
  email_signature: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email signature for emails',
      jsonSchemaExamples: ['Bob Smith'],
    }),
  ),
  classification: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The classification for the company',
      jsonSchemaExamples: ['individual'],
    }),
  ),
  valid_until: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default validity period for quotes',
      jsonSchemaExamples: ['30 days'],
    }),
  ),
  credit_terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default terms for credit notes',
      jsonSchemaExamples: ['Credit note terms'],
    }),
  ),
  credit_footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default footer for credit notes',
      jsonSchemaExamples: ['Credit note footer'],
    }),
  ),
  global_tag_inheritance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, newly created records inherit matching global tags from related records',
      jsonSchemaExamples: [false],
    }),
  ),
  documents_public_by_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, newly uploaded documents are public by default',
      jsonSchemaExamples: [true],
    }),
  ),
  hidden_payment_types: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma separated payment type ids hidden from the manual payment type pickers',
      jsonSchemaExamples: ['3,25'],
    }),
  ),
  france_reporting_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, French tax reporting extras are enabled',
      jsonSchemaExamples: [false],
    }),
  ),
  france_reporting_schedule: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The French reporting schedule. ten_day or monthly',
      jsonSchemaExamples: ['ten_day'],
    }),
  ),
  brevo_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Brevo API key used to send emails' }),
  ),
  client_portal_enable_uploads: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether clients can upload documents in the client portal',
    }),
  ),
  credit_design_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hashed id of the default credit design' }),
  ),
  delivery_note_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the delivery note PDF. When it is empty or not a template, the built-in layout is used',
    }),
  ),
  e_expense_forward_email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address received e-expenses are forwarded to, for a processing service such as Yuki or WinAuditor',
    }),
  ),
  e_invoice_forward_email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address sent e-invoices are forwarded to, for a processing service such as Yuki or WinAuditor',
    }),
  ),
  e_quote_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The e-quote standard, for example OrderX_Comfort' }),
  ),
  email_quote_subject_reminder1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subject line of the first quote reminder email. Empty uses the built-in default subject; template variables such as $number are replaced',
    }),
  ),
  email_quote_template_reminder1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Body of the first quote reminder email. Empty uses the built-in default template; template variables such as $number are replaced',
    }),
  ),
  email_subject_credit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subject line of the email sent with a credit. Empty uses the built-in default subject; template variables such as $number are replaced',
    }),
  ),
  email_subject_payment_failed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subject line of the email sent when a payment fails. Empty uses the built-in default subject; template variables such as $number are replaced',
    }),
  ),
  email_subject_payment_partial: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subject line of the email sent when a partial payment is received. Empty uses the built-in default subject; template variables such as $number are replaced',
    }),
  ),
  email_template_credit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Body of the email sent with a credit. Empty uses the built-in default template; template variables such as $number are replaced',
    }),
  ),
  email_template_payment_failed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Body of the email sent when a payment fails. Empty uses the built-in default template; template variables such as $number are replaced',
    }),
  ),
  email_template_payment_partial: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Body of the email sent when a partial payment is received. Empty uses the built-in default template; template variables such as $number are replaced',
    }),
  ),
  enable_client_profile_update: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether contacts can edit the client's details in the client portal",
    }),
  ),
  enable_quote_reminder1: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the first quote reminder is sent' }),
  ),
  enable_rappen_rounding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether invoice totals are rounded to the nearest 0.05 (Swiss Rappen rounding)',
    }),
  ),
  id_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's registration number, shown on documents as $company.id_number",
    }),
  ),
  late_fee_percent1: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The late fee added with the first reminder, as a percentage of the balance',
    }),
  ),
  late_fee_percent2: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The late fee added with the second reminder, as a percentage of the balance',
    }),
  ),
  late_fee_percent3: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The late fee added with the third reminder, as a percentage of the balance',
    }),
  ),
  merge_e_invoice_to_pdf: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the e-invoice XML is embedded in the PDF' }),
  ),
  page_layout: Schema.optionalKey(
    Schema.String.annotate({ description: 'The PDF page orientation, portrait or landscape' }),
  ),
  payment_email_all_contacts: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the payment email is sent to all contacts' }),
  ),
  payment_flow: Schema.optionalKey(
    Schema.String.annotate({ description: 'The client portal payment flow, smooth or default' }),
  ),
  payment_receipt_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the payment receipt PDF attached to the payment email. When it is empty or not a template, the built-in layout is used',
    }),
  ),
  payment_refund_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the refund receipt PDF attached to the refund email. When it is empty or not a template, the built-in layout is used',
    }),
  ),
  pdf_variables: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The fields shown in each section of the PDF' }),
  ),
  portal_custom_css: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom CSS for the client portal' }),
  ),
  portal_custom_footer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom footer HTML for the client portal' }),
  ),
  portal_custom_head: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom HTML added to the head of the client portal' }),
  ),
  portal_custom_js: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom JavaScript for the client portal' }),
  ),
  preference_product_notes_for_html_view: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the item description is shown instead of the item title in the HTML view of an invoice',
    }),
  ),
  project_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for project numbers',
    }),
  ),
  project_number_pattern: Schema.optionalKey(
    Schema.String.annotate({ description: 'Allows customisation of the project number pattern' }),
  ),
  quote_late_fee_amount1: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Stored only: no late fee is added to quotes',
    }),
  ),
  quote_late_fee_percent1: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Stored only: no late fee is added to quotes',
    }),
  ),
  quote_num_days_reminder1: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of days before or after the date chosen by quote_schedule_reminder1 that the first quote reminder is sent',
    }),
  ),
  quote_schedule_reminder1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When the first quote reminder is sent: before_valid_until_date, after_valid_until_date or after_quote_date',
    }),
  ),
  recurring_expense_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for recurring expense numbers',
    }),
  ),
  recurring_expense_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the recurring expense number pattern',
    }),
  ),
  recurring_number_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A prefix added to the numbers of invoices generated by recurring invoices',
    }),
  ),
  recurring_quote_number_counter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The incrementing counter for recurring quote numbers',
    }),
  ),
  recurring_quote_number_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Allows customisation of the recurring quote number pattern',
    }),
  ),
  ses_access_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Amazon SES access key id' }),
  ),
  ses_from_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Amazon SES sending address, must be verified in AWS',
    }),
  ),
  ses_region: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Amazon SES region, for example us-east-1' }),
  ),
  ses_secret_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Amazon SES secret key' }),
  ),
  ses_topic_arn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Amazon SES topic ARN, only needed for webhook tracking',
    }),
  ),
  show_pdfhtml_on_mobile: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the client portal shows invoices as HTML instead of the PDF on mobile devices',
    }),
  ),
  skip_automatic_email_with_peppol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether invoices generated by recurring invoices and sent through PEPPOL are not also emailed to the client',
    }),
  ),
  statement_design_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the client statement PDF. When it is empty or not a template, the built-in layout is used',
    }),
  ),
  task_round_to_nearest: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The interval in seconds task times are rounded to',
    }),
  ),
  task_round_up: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether task times are rounded up, otherwise down' }),
  ),
  unlock_invoice_documents_after_payment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the invoice's documents are made public, and so visible to the client, once the invoice is paid",
    }),
  ),
  use_unapplied_payment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Whether auto billing first uses the client's unapplied payments: always, option or off",
    }),
  ),
})

export type CompanySettings = Schema.Schema.Type<typeof CompanySettingsSchema>

export const CompanyUserRefSchema = Schema.Struct({
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the company user was created, as a Unix timestamp in seconds',
    }),
  ),
  ninja_portal_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the Invoice Ninja account portal' }),
  ),
  notifications: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The notification preferences of the user in this company',
    }),
  ),
  permissions_updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user permissions for this company in a comma separated list',
      jsonSchemaExamples: ['create_invoice,create_client,view_client'],
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Settings that are used for the flutter applications to store user preferences / metadata',
      readOnly: true,
    }),
  ),
  react_settings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Dedicated settings object for the react web application',
      readOnly: true,
    }),
  ),
  flutter_settings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
      readOnly: true,
    }),
  ),
  is_owner: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the user owns this company',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  is_admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the user is the admin of this company',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the users access to this company has been locked',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The last time the record was modified, format Unix Timestamp',
      jsonSchemaExamples: [1231232312321],
    }),
  ),
})

export type CompanyUserRef = Schema.Schema.Type<typeof CompanyUserRefSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the user',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the user',
      jsonSchemaExamples: ['Brad'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the user',
      jsonSchemaExamples: ['Pitt'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The users email address',
      jsonSchemaExamples: ['brad@pitt.com'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The users phone number',
      jsonSchemaExamples: ['555-1233-23232'],
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The users sign off signature',
      jsonSchemaExamples: ['Have a nice day!'],
    }),
  ),
  oauth_provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The oauth entity id',
      jsonSchemaExamples: ['google'],
      readOnly: true,
    }),
  ),
  language_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language id of the user',
      jsonSchemaExamples: ['1'],
    }),
  ),
  verified_phone_number: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag if the user has their phone verified. Required to settings up 2FA',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  has_password: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the user has a password',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  last_confirmed_email_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last confirmed email address of the user',
      jsonSchemaExamples: ['bob@gmail.com'],
      readOnly: true,
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom value',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: ['$1000'] }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom value',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom value',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the user has been deleted',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  google_2fa_secret: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user has two factor authentication enabled',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  passkey_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag if passkey auth is enabled for this user',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  passkey_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of registered passkeys for this user',
      jsonSchemaExamples: [2],
      readOnly: true,
    }),
  ),
  company_user: Schema.optionalKey(CompanyUserRefSchema),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the user was created, as a Unix timestamp in seconds',
    }),
  ),
  email_verified_at: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
    }),
  ),
  last_login: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
    }),
  ),
  oauth_user_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Masked as *** when an OAuth token is stored, otherwise an empty string',
    }),
  ),
  referral_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code that new accounts sign up with to be counted as referred by this user',
    }),
  ),
  referral_meta: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The number of accounts the user referred, by plan: free, pro and enterprise',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The user's settings, currently calendar_connection with the status and email of the connected calendar",
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the user was last changed, as a Unix timestamp in seconds',
    }),
  ),
  user_logged_in_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user is emailed when they log in from a new IP address',
    }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const RecurringInvoiceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the recurring invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice status variable',
      jsonSchemaExamples: ['4'],
    }),
  ),
  frequency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recurring invoice frequency',
      jsonSchemaExamples: ['4'],
    }),
  ),
  remaining_cycles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of invoices left to be generated',
      jsonSchemaExamples: [4],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The recurringinvoice number - is a unique alpha numeric number per invoice per company',
      jsonSchemaExamples: ['INV_101'],
    }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase order associated with this recurring invoice',
      jsonSchemaExamples: ['PO-1234'],
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice terms',
      jsonSchemaExamples: ['These are invoice terms'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public notes of the invoice',
      jsonSchemaExamples: ['These are some public notes'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private notes of the invoice',
      jsonSchemaExamples: ['These are some private notes'],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({ description: 'The invoice footer notes', jsonSchemaExamples: [''] }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['2022-10-01'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Something custom'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom field value', jsonSchemaExamples: [''] }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom field value', jsonSchemaExamples: [''] }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  total_taxes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The total taxes for the invoice', jsonSchemaExamples: [10] }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The invoice amount', jsonSchemaExamples: [10] }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The invoice balance', jsonSchemaExamples: [10] }),
  ),
  paid_to_date: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The amount paid on the invoice to date', jsonSchemaExamples: [10] }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The invoice discount, can be an amount or a percentage',
      jsonSchemaExamples: [10],
    }),
  ),
  partial: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [10] }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag determining if the discount is an amount or a percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the invoice has been deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      jsonSchemaExamples: [true],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the recurring invoice, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  last_sent_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the last invoice was generated and sent, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  next_send_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the next invoice is generated, in the client time zone, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  partial_due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date for the deposit/partial amount, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The due date of the recurring invoice, an empty string when not set. The generated invoices get their due date from due_date_days',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  custom_surcharge1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge_tax1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax4: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client location id that this invoice relates to',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  auto_bill: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Auto-billing configuration setting',
      jsonSchemaExamples: ['always'],
    }),
  ),
  auto_bill_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether auto-billing is enabled',
      jsonSchemaExamples: [true],
    }),
  ),
  design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the design template used for this recurring invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  due_date_days: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The day of the month the invoices are due, 'terms' to use the payment terms or 'on_receipt'",
      jsonSchemaExamples: ['terms'],
    }),
  ),
  e_invoice: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'E-invoice configuration and data' }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The exchange rate used for currency conversion',
      jsonSchemaExamples: [1],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the project associated with this recurring invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the vendor associated with this recurring invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  has_expenses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the recurring invoice was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({
      description: 'The documents attached to the recurring invoice',
    }),
  ),
  invitations: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The invitations of the recurring invoice',
    }),
  ),
  next_send_datetime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the next invoice is generated, in UTC (YYYY-MM-DD HH:MM:SS), an empty string when not set',
    }),
  ),
  recurring_dates: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description:
        'The upcoming dates a new invoice is created on, only returned with ?show_dates=true; otherwise an empty array',
    }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the subscription that created the recurring invoice',
    }),
  ),
})

export type RecurringInvoice = Schema.Schema.Type<typeof RecurringInvoiceSchema>

export const InvoiceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice status variable',
      jsonSchemaExamples: ['4'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice number - is a unique alpha numeric number per invoice per company',
      jsonSchemaExamples: ['INV_101'],
    }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase order associated with this invoice',
      jsonSchemaExamples: ['PO-1234'],
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice terms',
      jsonSchemaExamples: ['These are invoice terms'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public notes of the invoice',
      jsonSchemaExamples: ['These are some public notes'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private notes of the invoice',
      jsonSchemaExamples: ['These are some private notes'],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({ description: 'The invoice footer notes', jsonSchemaExamples: [''] }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['2022-10-01'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Something custom'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom field value', jsonSchemaExamples: [''] }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom field value', jsonSchemaExamples: [''] }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  total_taxes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The total taxes for the invoice', jsonSchemaExamples: [10] }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  invitations: Schema.optionalKey(
    Schema.Array(InvoiceInvitationSchema).annotate({
      description: 'An array of objects which define the invitations of the invoice',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The invoice amount', jsonSchemaExamples: [10] }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The invoice balance', jsonSchemaExamples: [10] }),
  ),
  paid_to_date: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The amount paid on the invoice to date', jsonSchemaExamples: [10] }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The invoice discount, can be an amount or a percentage',
      jsonSchemaExamples: [10],
    }),
  ),
  partial: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [10] }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag determining if the discount is an amount or a percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the invoice has been deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      jsonSchemaExamples: [true],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The Invoice Date', jsonSchemaExamples: ['1994-07-30'] }),
  ),
  last_sent_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last date the invoice was sent out (YYYY-MM-DD), an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  next_send_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The next date a reminder is sent (YYYY-MM-DD), an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  partial_due_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The due date for the deposit/partial amount (YYYY-MM-DD), an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date of the invoice (YYYY-MM-DD), an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  custom_surcharge1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge_tax1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax4: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project associated with this invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  auto_bill_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the invoice is set to auto bill',
      jsonSchemaExamples: [true],
    }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subscription associated with this invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client location id that this invoice relates to',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the design template used for this invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  e_invoice: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'E-invoice configuration and data' }),
  ),
  recurring_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the recurring invoice that generated this invoice, an empty string when there is none',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({
      description: 'The documents attached to this invoice',
      readOnly: true,
    }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The exchange rate used for currency conversion',
      jsonSchemaExamples: [1],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the vendor associated with this invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  tax_info: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Calculated tax data for this entity' }),
  ),
  sync: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'External accounting sync metadata for this entity',
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  has_expenses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the invoice was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  backup: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({ description: 'Invoice backup metadata' }),
  ),
  reminder1_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the first reminder was sent',
      jsonSchemaExamples: ['2024-01-15'],
    }),
  ),
  reminder2_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the second reminder was sent',
      jsonSchemaExamples: ['2024-01-22'],
    }),
  ),
  reminder3_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the third reminder was sent',
      jsonSchemaExamples: ['2024-01-29'],
    }),
  ),
  reminder_last_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the last reminder was sent',
      jsonSchemaExamples: ['2024-01-29'],
    }),
  ),
  reminder_schedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of the reminder schedule, only returned with ?reminder_schedule=true',
    }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the invoice is locked by the lock_invoices setting, only returned with ?is_locked=true',
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The payment date, formatted in the client date format',
          }),
        ),
        amount: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The formatted amount, or a percentage such as "50 %"',
          }),
        ),
        auto_bill: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the scheduled payment is auto billed' }),
        ),
      }),
    ).annotate({ description: 'The payment schedule, only returned with ?show_schedule=true' }),
  ),
})

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const CreditInvitationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity invitation hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  client_contact_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client contact hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation key',
      jsonSchemaExamples: ['Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation link',
      jsonSchemaExamples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    }),
  ),
  sent_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  viewed_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  opened_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  email_error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email error',
      jsonSchemaExamples: ['The email error'],
      readOnly: true,
    }),
  ),
  email_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email status', readOnly: true }),
  ),
  can_sign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the invitation was created, as a Unix timestamp in seconds',
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The message id the mail provider returned for the last email sent for this invitation',
    }),
  ),
})

export type CreditInvitation = Schema.Schema.Type<typeof CreditInvitationSchema>

export const CreditSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed ID of the credit',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed ID of the user associated with the credit',
      jsonSchemaExamples: ['1a2b3c4d5e'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed ID of the assigned user responsible for the credit',
      jsonSchemaExamples: ['6f7g8h9i0j'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed ID of the client associated with the credit',
      jsonSchemaExamples: ['p1q2r3s4t5'],
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID representing the current status of the credit',
      jsonSchemaExamples: ['3'],
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed ID of the linked invoice to which the credit is applied',
      jsonSchemaExamples: ['u1v2w3x4y5'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique alphanumeric credit number per company',
      jsonSchemaExamples: ['QUOTE_101'],
    }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase order number referred to by the credit',
      jsonSchemaExamples: ['PO_12345'],
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The terms associated with the credit',
      jsonSchemaExamples: ['Net 30'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public notes for the credit',
      jsonSchemaExamples: ['Thank you for your business.'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Private notes for internal use, not visible to the client',
      jsonSchemaExamples: ['Client is requesting a discount.'],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The footer text for the credit',
      jsonSchemaExamples: ['Footer text goes here.'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value 1 for additional credit information',
      jsonSchemaExamples: ['Custom data 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value 2 for additional credit information',
      jsonSchemaExamples: ['Custom data 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value 3 for additional credit information',
      jsonSchemaExamples: ['Custom data 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value 4 for additional credit information',
      jsonSchemaExamples: ['Custom data 4'],
    }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the first tax applied to the credit',
      jsonSchemaExamples: ['VAT'],
    }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the second tax applied to the credit',
      jsonSchemaExamples: ['GST'],
    }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the first tax applied to the credit',
      jsonSchemaExamples: [10],
    }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the second tax applied to the credit',
      jsonSchemaExamples: [5],
    }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the third tax applied to the credit',
      jsonSchemaExamples: ['PST'],
    }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The rate of the third tax applied to the credit',
      jsonSchemaExamples: [8],
    }),
  ),
  total_taxes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount of taxes for the credit',
      jsonSchemaExamples: [23],
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the credit',
    }),
  ),
  invitations: Schema.optionalKey(
    Schema.Array(CreditInvitationSchema).annotate({
      description: 'An array of objects which define the invitations of the credit',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The total amount of the credit', jsonSchemaExamples: [100] }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The outstanding balance of the credit', jsonSchemaExamples: [50] }),
  ),
  paid_to_date: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount paid to date for the credit',
      jsonSchemaExamples: [50],
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The discount applied to the credit', jsonSchemaExamples: [10] }),
  ),
  partial: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The partial amount applied to the credit',
      jsonSchemaExamples: [20],
    }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the discount applied is a fixed amount or a percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the credit has been deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the tax rates applied to the credit are inclusive or exclusive',
      jsonSchemaExamples: [true],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date the credit was issued',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  last_sent_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the credit was last sent out, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  next_send_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Not used: no reminders are sent for credits, so this is normally an empty string',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  partial_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The due date for the partial amount of the credit',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date for the total amount of the credit, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp of the last time the credit was updated',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp of the last time the credit was archived',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  custom_surcharge1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'First custom surcharge amount', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge_tax1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax4: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client location id that this invoice relates to',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  design_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the design template used for this credit',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The exchange rate used for currency conversion',
      jsonSchemaExamples: [1],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the project associated with this credit',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the subscription associated with this credit',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the vendor associated with this credit',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  tax_info: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Calculated tax data for this entity' }),
  ),
  sync: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'External accounting sync metadata for this entity',
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  has_expenses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Always false in current API versions.',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  e_invoice: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'E-invoice configuration and data' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the credit was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  backup: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({ description: 'Invoice backup metadata' }),
  ),
  reminder1_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the first reminder was sent',
      jsonSchemaExamples: ['2024-01-15'],
    }),
  ),
  reminder2_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the second reminder was sent',
      jsonSchemaExamples: ['2024-01-22'],
    }),
  ),
  reminder3_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the third reminder was sent',
      jsonSchemaExamples: ['2024-01-29'],
    }),
  ),
  reminder_last_sent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the last reminder was sent',
      jsonSchemaExamples: ['2024-01-29'],
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the credit' }),
  ),
})

export type Credit = Schema.Schema.Type<typeof CreditSchema>

export const PaymentableSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The paymentable hashed id',
      jsonSchemaExamples: ['AS3df3A'],
      readOnly: true,
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice hashed id',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  credit_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit hashed id',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  refunded: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount that has been refunded for this payment',
      jsonSchemaExamples: [10],
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount that has been applied to the payment',
      jsonSchemaExamples: [10],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the payment this allocation belongs to',
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the payment allocation was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
})

export type Paymentable = Schema.Schema.Type<typeof PaymentableSchema>

export const PaymentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  invitation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_contact_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client contact hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  type_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The payment type id (see PaymentType for the values), an empty string when not set',
      jsonSchemaExamples: ['1'],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Payment date', jsonSchemaExamples: ['1-1-2014'] }),
  ),
  transaction_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The transaction reference as defined by the payment gateway',
      jsonSchemaExamples: ['xcsSxcs124asd'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private notes of the payment',
      jsonSchemaExamples: ['The payment was refunded due to error'],
    }),
  ),
  is_manual: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flags whether the payment was made manually or processed via a gateway',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the payment has been deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of this payment', jsonSchemaExamples: [10] }),
  ),
  refunded: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The refunded amount of this payment',
      jsonSchemaExamples: [10],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  company_gateway_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company gateway id', jsonSchemaExamples: ['3'] }),
  ),
  paymentables: Schema.optionalKey(
    Schema.Array(PaymentableSchema).annotate({
      description: 'The invoices and credits this payment is applied to',
    }),
  ),
  invoices: Schema.optionalKey(
    Schema.Array(InvoicePaymentableSchema).annotate({ description: '' }),
  ),
  credits: Schema.optionalKey(Schema.Array(CreditPaymentableSchema).annotate({ description: '' })),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment number - is a unique alpha numeric number per payment per company',
      jsonSchemaExamples: ['PAY_101'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field for storing additional information',
      jsonSchemaExamples: ['Payment reference 123'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field for storing additional information',
      jsonSchemaExamples: ['Approved by John'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field for storing additional information',
      jsonSchemaExamples: ['Urgent payment'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field for storing additional information',
      jsonSchemaExamples: ['Q1 2024'],
    }),
  ),
  exchange_currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the exchange currency',
      jsonSchemaExamples: ['2'],
    }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The exchange rate used for currency conversion',
      jsonSchemaExamples: [1],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  applied: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of this payment already applied to invoices or credits',
      jsonSchemaExamples: [50],
      readOnly: true,
    }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the related bank transaction',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the payment was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  gateway_type_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment gateway type id',
      jsonSchemaExamples: ['1'],
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The payment status id', jsonSchemaExamples: ['4'] }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project associated with this payment',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The vendor associated with this payment',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency id of the payment',
      jsonSchemaExamples: ['1'],
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the payment' }),
  ),
})

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const ExpenseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expense hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The associated project_id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The related invoice hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  bank_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The bank id related to this expense',
      jsonSchemaExamples: [''],
    }),
  ),
  invoice_currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency id of the related invoice',
      jsonSchemaExamples: ['1'],
    }),
  ),
  currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency id of the expense',
      jsonSchemaExamples: ['2'],
    }),
  ),
  payment_type_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The payment type id', jsonSchemaExamples: [''] }),
  ),
  recurring_expense_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The related recurring expense this expense was created from',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private notes of the expense',
      jsonSchemaExamples: [''],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public notes of the expense',
      jsonSchemaExamples: [''],
    }),
  ),
  transaction_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The transaction references of the expense',
      jsonSchemaExamples: [''],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: [''] }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: [''] }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: [''] }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: [''] }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tax Name 1', jsonSchemaExamples: ['GST'] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tax Name 2', jsonSchemaExamples: ['VAT'] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tax Name 3', jsonSchemaExamples: ['IVA'] }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Tax rate 1', jsonSchemaExamples: [10] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Tax rate 2', jsonSchemaExamples: [10] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Tax rate 3', jsonSchemaExamples: [10] }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The total expense amont', jsonSchemaExamples: [10] }),
  ),
  foreign_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total foreign amount of the expense',
      jsonSchemaExamples: [10],
    }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The exchange rate at the time of the expense',
      jsonSchemaExamples: [0.8],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expense date format Y-m-d',
      jsonSchemaExamples: ['2022-12-01'],
    }),
  ),
  payment_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of payment for the expense, format Y-m-d',
      jsonSchemaExamples: ['2022-12-01'],
    }),
  ),
  should_be_invoiced: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag whether the expense should be invoiced',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean determining whether the expense has been deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_documents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Passing the expense documents over to the invoice',
      jsonSchemaExamples: [true],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  calculate_tax_by_amount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag indicating whether to calculate tax based on amount rather than percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the expense category',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique number assigned to this expense',
      jsonSchemaExamples: ['EXP-0001'],
    }),
  ),
  tax_amount1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The amount of the first tax', jsonSchemaExamples: [10] }),
  ),
  tax_amount2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The amount of the second tax', jsonSchemaExamples: [5] }),
  ),
  tax_amount3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The amount of the third tax', jsonSchemaExamples: [2.5] }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the transaction',
      jsonSchemaExamples: ['txn_1234567890'],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether taxes are included in the price',
      jsonSchemaExamples: [true],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the vendor associated with this expense',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  expense_currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency id of the expense (alias of currency_id)',
      jsonSchemaExamples: ['2'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the expense was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity type identifier returned by the API',
      jsonSchemaExamples: ['expense'],
    }),
  ),
  e_invoice: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'E-invoice configuration and data' }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the expense' }),
  ),
})

export type Expense = Schema.Schema.Type<typeof ExpenseSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The project hashed id',
    jsonSchemaExamples: ['Opnel5aKBz'],
    readOnly: true,
  }),
  user_id: Schema.String.annotate({
    description: 'The user hashed id',
    jsonSchemaExamples: ['Opnel5aKBz'],
  }),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user identifier associated with the project',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client identifier associated with the project',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the project',
    jsonSchemaExamples: ['New Project'],
  }),
  task_rate: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description: 'The default rate per task for the project',
    jsonSchemaExamples: [10],
  }),
  due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date for the project, an empty string when not set',
      jsonSchemaExamples: ['2019-01-01'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Private notes associated with the project' }),
  ),
  budgeted_hours: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'The number of budgeted hours for the project' }),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom value field 1' }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom value field 2' }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom value field 3' }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom value field 4' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp of the project creation',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp of the last project update',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp of the project deletion',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Public notes associated with the project' }),
  ),
  is_deleted: Schema.Boolean.annotate({
    description: 'A flag indicating if the project is deleted',
  }),
  number: Schema.optionalKey(Schema.String.annotate({ description: 'The project number' })),
  color: Schema.String.annotate({ description: 'The color associated with the project' }),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to the project' }),
  ),
  current_hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Logged hours currently recorded against the project',
      jsonSchemaExamples: [12],
      readOnly: true,
    }),
  ),
  budgeted_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The budgeted monetary amount for the project',
      jsonSchemaExamples: [5000],
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the project' }),
  ),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const TaskSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the task',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the user who created the task',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user of the task',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed if of the client',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the invoice associated with the task',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the project associated with the task',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of the task',
      jsonSchemaExamples: ['TASK-123'],
    }),
  ),
  time_log: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An array of unix time stamps defining the start and end times of the task',
      jsonSchemaExamples: ['[[1,2],[3,4]]'],
    }),
  ),
  is_running: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the task is still running',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the task has been deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task description',
      jsonSchemaExamples: ['A wonder task to work on'],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The task duration in seconds',
      jsonSchemaExamples: [3600],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date of the task, an empty string when not set',
      jsonSchemaExamples: ['2024-01-31'],
    }),
  ),
  estimated_duration: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The estimated duration of the task in seconds, null when not set',
      jsonSchemaExamples: [7200],
    }),
  ),
  rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The task rate', jsonSchemaExamples: [10] }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: ['2022-10-10'] }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: ['$1100'] }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: ['I need help'] }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: ['INV-3343'] }),
  ),
  is_date_based: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the task is date based',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Calendar sync data: calendar_event_id, the id of the calendar event linked to the task. An empty object when there is none',
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the task status',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  status_order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Sort order for status display, null when the task has not been sorted',
      jsonSchemaExamples: [1],
    }),
  ),
  status_sort_order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Alternative sort order for status',
      jsonSchemaExamples: [1],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to the task' }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date the task's first time log starts (YYYY-MM-DD), an empty string when the task has no time log",
      jsonSchemaExamples: ['2024-01-15'],
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the task' }),
  ),
  project: Schema.optionalKey(ProjectSchema),
})

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const VendorSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the vendor. This is a unique identifier for the vendor.',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the user who created the vendor. This is a unique identifier for the user.',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the assigned user to this vendor. This is a unique identifier for the user.',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  contacts: Schema.optionalKey(
    Schema.Array(VendorContactSchema).annotate({
      description: 'An array of contacts associated with the vendor.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the vendor.',
      jsonSchemaExamples: ['Harry cafe de wheels'],
    }),
  ),
  classification: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The classification of the vendor.',
      jsonSchemaExamples: ['individual'],
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The website of the vendor.',
      jsonSchemaExamples: ['www.harry.com'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The private notes of the vendor. These notes are only visible to users with appropriate permissions.',
      jsonSchemaExamples: ['Shhh, do not tell the vendor'],
    }),
  ),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of the vendor's address.",
      jsonSchemaExamples: [''],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of the vendor's address.",
      jsonSchemaExamples: [''],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city of the vendor's address.",
      jsonSchemaExamples: [''],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the vendor's address.",
      jsonSchemaExamples: [''],
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of the vendor's address.",
      jsonSchemaExamples: [''],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the vendor.',
      jsonSchemaExamples: ['555-3434-3434'],
    }),
  ),
  country_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country id of the vendor. This is a unique identifier for the country.',
      jsonSchemaExamples: [''],
    }),
  ),
  currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency id of the vendor. This is a unique identifier for the currency.',
      jsonSchemaExamples: ['4'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the first custom field for the vendor.',
      jsonSchemaExamples: [''],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the second custom field for the vendor.',
      jsonSchemaExamples: [''],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the third custom field for the vendor.',
      jsonSchemaExamples: [''],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the fourth custom field for the vendor.',
      jsonSchemaExamples: [''],
    }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The VAT number of the vendor.',
      jsonSchemaExamples: [''],
    }),
  ),
  id_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID number of the vendor.',
      jsonSchemaExamples: [''],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of the vendor',
      jsonSchemaExamples: ['11234'],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the vendor has been deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  language_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language id of the vendor. This is a unique identifier for the language.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  last_login: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
      readOnly: true,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the vendor.',
      jsonSchemaExamples: ['Bob the vendor'],
      readOnly: true,
    }),
  ),
  is_tax_exempt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether the vendor is exempt from taxes',
      jsonSchemaExamples: [false],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes that are visible to the vendor',
      jsonSchemaExamples: ['These are public notes visible to vendors'],
    }),
  ),
  routing_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The routing identifier for e-invoicing',
      jsonSchemaExamples: ['0088:12345678901'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the vendor was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the vendor' }),
  ),
})

export type Vendor = Schema.Schema.Type<typeof VendorSchema>

export const ActivitySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id field of the activity',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  activity_type_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The activity type id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  company_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  credit_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unixtimestamp the last time the record was updated',
      jsonSchemaExamples: [343421434],
    }),
  ),
  expense_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expense hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  is_system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines is the activity was performed by the system',
      jsonSchemaExamples: [true],
    }),
  ),
  contact_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The contact hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  task_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Activity Notes', jsonSchemaExamples: ['Opnel5aKBz'] }),
  ),
  token_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed ID of the token who performed the action',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IP Address of the user who performed the action',
      jsonSchemaExamples: ['192.168.1.252'],
    }),
  ),
  user: Schema.optionalKey(UserSchema),
  client: Schema.optionalKey(ClientSchema),
  contact: Schema.optionalKey(ClientContactSchema),
  recurring_invoice: Schema.optionalKey(RecurringInvoiceSchema),
  invoice: Schema.optionalKey(InvoiceSchema),
  credit: Schema.optionalKey(CreditSchema),
  quote: Schema.optionalKey(QuoteSchema),
  payment: Schema.optionalKey(PaymentSchema),
  expense: Schema.optionalKey(ExpenseSchema),
  task: Schema.optionalKey(TaskSchema),
  purchase_order: Schema.optionalKey(PurchaseOrderSchema),
  vendor: Schema.optionalKey(VendorSchema),
  vendor_contact: Schema.optionalKey(VendorContactSchema),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the activity was created, as a Unix timestamp in seconds',
    }),
  ),
  purchase_order_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the purchase order, an empty string when not related',
    }),
  ),
  quote_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the quote, an empty string when not related',
    }),
  ),
  recurring_expense_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the recurring expense, an empty string when not related',
    }),
  ),
  recurring_invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the recurring invoice, an empty string when not related',
    }),
  ),
  vendor_contact_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the vendor contact, an empty string when not related',
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the vendor, an empty string when not related',
    }),
  ),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const BTRulesSchema = Schema.Struct({
  data_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key to search',
      jsonSchemaExamples: ['description,amount'],
    }),
  ),
  operator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The operator flag of the search',
      jsonSchemaExamples: ['>'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value to search for', jsonSchemaExamples: ['bob'] }),
  ),
  search_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The transaction field a debit rule matches: description, amount, participant or participant_name. Credit rules match on value instead',
    }),
  ),
})

export type BTRules = Schema.Schema.Type<typeof BTRulesSchema>

export const BankTransactionRuleSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The bank transaction rules hashed id',
      jsonSchemaExamples: ['AS3df3A'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the transaction',
      jsonSchemaExamples: ['Rule 1'],
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(BTRulesSchema).annotate({
      description: 'A mapped collection of the sub rules for the BankTransactionRule',
    }),
  ),
  auto_convert: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flags whether the rule converts the transaction automatically',
      jsonSchemaExamples: [true],
    }),
  ),
  matches_on_all: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flags whether all subrules are required for the match',
      jsonSchemaExamples: [true],
    }),
  ),
  applies_to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Flags whether the rule applies to a CREDIT or DEBIT',
      jsonSchemaExamples: ['CREDIT'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The vendor hashed id',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category hashed id',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the bank transaction rule was created, as a Unix timestamp in seconds',
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the bank transaction rule has been deleted' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export type BankTransactionRule = Schema.Schema.Type<typeof BankTransactionRuleSchema>

export const BankTransactionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The bank integration hashed id',
      jsonSchemaExamples: ['AS3df3A'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user hashed id', jsonSchemaExamples: ['AS3df3A'] }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the transaction rule',
      jsonSchemaExamples: [343434],
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The transaction amount', jsonSchemaExamples: [10] }),
  ),
  currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency ID of the currency',
      jsonSchemaExamples: ['1'],
    }),
  ),
  account_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account type', jsonSchemaExamples: ['creditCard'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the transaction',
      jsonSchemaExamples: ['Potato purchases for kevin'],
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The category id',
      jsonSchemaExamples: [1],
    }),
  ),
  category_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category description',
      jsonSchemaExamples: ['Expenses'],
    }),
  ),
  base_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Either CREDIT or DEBIT',
      jsonSchemaExamples: ['CREDIT'],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the transaction',
      jsonSchemaExamples: ['2022-09-01'],
    }),
  ),
  bank_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the bank account',
      jsonSchemaExamples: [1],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  bank_integration_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the bank account (bank integration) the transaction was imported from',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  ninja_category_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the mapped Invoice Ninja expense category',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The bank transaction status id',
      jsonSchemaExamples: ['1'],
    }),
  ),
  participant: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The counterparty account identifier from the bank feed',
      jsonSchemaExamples: ['DE89370400440532013000'],
    }),
  ),
  participant_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The counterparty name from the bank feed',
      jsonSchemaExamples: ['ACME Supplies'],
    }),
  ),
  invoice_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated hashed invoice ids matched to this transaction',
      jsonSchemaExamples: ['JxboYBLegw,JxboYBLeXX'],
    }),
  ),
  expense_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed expense id created from this transaction',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed payment id matched to this transaction',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed vendor id matched to this transaction',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  bank_transaction_rule_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the rule that matched this transaction',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the bank transaction is deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  nordigen_transaction_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The upstream Nordigen/GoCardless transaction id',
      jsonSchemaExamples: ['20220101-abc123'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the bank transaction was created, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the bank transaction was last changed, as a Unix timestamp in seconds',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
})

export type BankTransaction = Schema.Schema.Type<typeof BankTransactionSchema>

export const GatewaySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  visible: Schema.optionalKey(Schema.Boolean),
  sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  default_gateway_type_id: Schema.optionalKey(Schema.String),
  site_url: Schema.optionalKey(Schema.String),
  is_offsite: Schema.optionalKey(Schema.Boolean),
  is_secure: Schema.optionalKey(Schema.Boolean),
  fields: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  options: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Struct({
          refund: Schema.optionalKey(Schema.Boolean),
          token_billing: Schema.optionalKey(Schema.Boolean),
          webhooks: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
      Schema.Array(Schema.Struct({})).check(Schema.isMaxLength(0)),
    ]).annotate({
      description: 'Capabilities keyed by gateway type id; an empty array when none are defined',
    }),
  ),
}).annotate({ description: 'Payment gateway provider details' })

export type Gateway = Schema.Schema.Type<typeof GatewaySchema>

export const FeesAndLimitsSchema = Schema.Struct({
  min_limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The minimum amount accepted for this gateway',
      jsonSchemaExamples: [2],
    }),
  ),
  max_limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The maximum amount accepted for this gateway',
      jsonSchemaExamples: [2],
    }),
  ),
  fee_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The gateway fee amount', jsonSchemaExamples: [2] }),
  ),
  fee_percent: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The gateway fee percentage', jsonSchemaExamples: [2] }),
  ),
  fee_tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fee tax name', jsonSchemaExamples: ['GST'] }),
  ),
  fee_tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fee tax name', jsonSchemaExamples: ['VAT'] }),
  ),
  fee_tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fee tax name', jsonSchemaExamples: ['CA Sales Tax'] }),
  ),
  fee_tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  fee_tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [17.5] }),
  ),
  fee_tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [25] }),
  ),
  fee_cap: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'If set the fee amount will be no higher than this amount',
      jsonSchemaExamples: [2],
    }),
  ),
  adjust_fee_percent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Adjusts the fee to match the exact gateway fee.',
      jsonSchemaExamples: [true],
    }),
  ),
  is_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this payment type is enabled on the gateway',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type FeesAndLimits = Schema.Schema.Type<typeof FeesAndLimitsSchema>

export const CompanyGatewaySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the company gateway',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  gateway_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The gateway key (hash)', jsonSchemaExamples: ['2'] }),
  ),
  gateway: Schema.optionalKey(
    GatewaySchema.annotate({ description: 'The gateway provider details, when included' }),
  ),
  accepted_credit_cards: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Bitmask representation of cards',
      jsonSchemaExamples: [32],
    }),
  ),
  require_billing_address: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the the billing address is required prior to payment.',
      jsonSchemaExamples: [true],
    }),
  ),
  require_shipping_address: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the the billing address is required prior to payment.',
      jsonSchemaExamples: [true],
    }),
  ),
  config: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The configuration map for the gateway',
      jsonSchemaExamples: ['dfadsfdsafsafd'],
    }),
  ),
  update_details: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the client details should be updated.',
      jsonSchemaExamples: [true],
    }),
  ),
  fees_and_limits: Schema.optionalKey(
    Schema.Record(Schema.String, FeesAndLimitsSchema).annotate({
      description: 'The fees and limits for the configured gateway, keyed by gateway type id',
    }),
  ),
  always_show_required_fields: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the gateway was created, as a Unix timestamp in seconds',
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the company gateway has been deleted' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of this gateway configuration, defaults to the gateway's name",
    }),
  ),
  require_client_name: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the client must enter the client name before paying with this gateway',
    }),
  ),
  require_client_phone: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the client must enter the client phone number before paying with this gateway',
    }),
  ),
  require_contact_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the client must enter the contact email before paying with this gateway',
    }),
  ),
  require_contact_name: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the client must enter the contact name before paying with this gateway',
    }),
  ),
  require_custom_value1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the client must fill in client custom field 1 before paying with this gateway',
    }),
  ),
  require_custom_value2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the client must fill in client custom field 2 before paying with this gateway',
    }),
  ),
  require_custom_value3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the client must fill in client custom field 3 before paying with this gateway',
    }),
  ),
  require_custom_value4: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the client must fill in client custom field 4 before paying with this gateway',
    }),
  ),
  require_cvv: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the Authorize.net card form asks for the card's CVV",
    }),
  ),
  require_postal_code: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the client must enter a postal code before paying with this gateway',
    }),
  ),
  require_zip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Legacy flag, not used by the payment flow. require_postal_code is used instead',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Gateway settings that override the company settings' }),
  ),
  show_billing_address: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated and not used. require_billing_address is used instead',
    }),
  ),
  show_shipping_address: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated and not used. require_shipping_address is used instead',
    }),
  ),
  test_mode: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the gateway runs in test mode' }),
  ),
  token_billing: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When card details are saved: always, optin, optout or off',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the gateway was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export type CompanyGateway = Schema.Schema.Type<typeof CompanyGatewaySchema>

export const DesignSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The design hashed id',
      jsonSchemaExamples: ['AS3df3A'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The design name', jsonSchemaExamples: ['Beauty'] }),
  ),
  design: Schema.optionalKey(
    Schema.Struct({
      includes: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        }),
      ),
      header: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        }),
      ),
      body: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        }),
      ),
      product: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Legacy product table section, kept for older designs. It is not used when the PDF is built',
        }),
      ),
      task: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Legacy task table section, kept for older designs. It is not used when the PDF is built',
        }),
      ),
      footer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        }),
      ),
    }).annotate({ description: 'The HTML sections of the design' }),
  ),
  is_custom: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to determine if the design is a custom user design',
      jsonSchemaExamples: [true],
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to determine if the design is available for use',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to determine if the design is deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma separated list of the entities the design can be used for',
    }),
  ),
  is_free: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the design is one of the built-in free designs (ids 1 to 4)',
    }),
  ),
  is_template: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
    }),
  ),
})

export type Design = Schema.Schema.Type<typeof DesignSchema>

export const LocationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location hashed id',
      jsonSchemaExamples: ['Kd5S2M'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location name',
      jsonSchemaExamples: ['Warehouse A'],
    }),
  ),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first line of the address',
      jsonSchemaExamples: ['123 Business Street'],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second line of the address',
      jsonSchemaExamples: ['Suite 100'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city name', jsonSchemaExamples: ['San Francisco'] }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state or region', jsonSchemaExamples: ['CA'] }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The postal or zip code',
      jsonSchemaExamples: ['94107'],
    }),
  ),
  country_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the associated country',
      jsonSchemaExamples: ['840'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 1' }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 2' }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 3' }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 4' }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the location has been deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  is_shipping_location: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this is a shipping location',
      jsonSchemaExamples: [true],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The vendor hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp of when the location was created',
      jsonSchemaExamples: [1623456789],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp of when the location was last updated',
      jsonSchemaExamples: [1623456999],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the location was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  tax_data: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "Sales tax data the tax provider looked up for the location's address, an empty object when none",
    }),
  ),
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const PaymentTermSchema = Schema.Struct({
  num_days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The payment term length in days',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment term length in string format',
      jsonSchemaExamples: ['NET 1'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The payment term hashed id' })),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the payment term has been deleted' }),
  ),
})

export type PaymentTerm = Schema.Schema.Type<typeof PaymentTermSchema>

export const ProductSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed product ID.',
      jsonSchemaExamples: ['eP01N'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed ID of the user that created this product.',
      jsonSchemaExamples: ['n30m4'],
      readOnly: true,
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed ID of the user assigned to this product.',
      jsonSchemaExamples: ['pR0j3'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field 1.',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field 2.',
      jsonSchemaExamples: ['Custom value 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field 3.',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field 4.',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  product_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The product key.', jsonSchemaExamples: ['1234'] }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes about the product.',
      jsonSchemaExamples: ['These are some notes about the product.'],
    }),
  ),
  cost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The cost of the product. (Your purchase price for this product)',
      jsonSchemaExamples: [10],
    }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The price of the product that you are charging.',
      jsonSchemaExamples: [20],
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The quantity of the product. (used as a default)',
      jsonSchemaExamples: [5],
    }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of tax 1.', jsonSchemaExamples: ['Tax 1'] }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The rate of tax 1.', jsonSchemaExamples: [10] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of tax 2.', jsonSchemaExamples: ['Tax 2'] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The rate of tax 2.', jsonSchemaExamples: [5] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of tax 3.', jsonSchemaExamples: ['Tax 3'] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The rate of tax 3.', jsonSchemaExamples: [0] }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp when the product was archived.',
      jsonSchemaExamples: [1647604800],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp when the product was created.',
      jsonSchemaExamples: [1647604800],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1647691496],
      readOnly: true,
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the product has been deleted',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  in_stock_quantity: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'The quantity of the product that is currently in stock' }),
  stock_notification: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Indicates whether stock notifications are enabled for this product' }),
  stock_notification_threshold: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'The minimum quantity threshold for which stock notifications will be triggered',
    }),
  max_quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum quantity that can be ordered for this product',
    }),
  ),
  product_image: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the product image' }),
  ),
  tax_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description:
      "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
    jsonSchemaExamples: ['1'],
  }),
  income_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
      jsonSchemaExamples: ['42'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the product' }),
  ),
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const RecurringExpenseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the recurring expense',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the user who created the recurring expense',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the user assigned to this recurring expense',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the client',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the invoice',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  bank_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the bank associated with this recurring expense',
      jsonSchemaExamples: ['22'],
    }),
  ),
  invoice_currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency id of the invoice associated with this recurring expense',
      jsonSchemaExamples: ['1'],
    }),
  ),
  payment_type_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The payment type id', jsonSchemaExamples: ['1'] }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recurring expense private notes',
      jsonSchemaExamples: ['Private and confidential'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recurring expense public notes',
      jsonSchemaExamples: ['This is the best client in the world'],
    }),
  ),
  transaction_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recurring expense transaction reference',
      jsonSchemaExamples: ['EXP-1223-2333'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom value field', jsonSchemaExamples: ['$1000'] }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field',
      jsonSchemaExamples: ['2022-10-10'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field',
      jsonSchemaExamples: ['short text'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom value field',
      jsonSchemaExamples: ['very long text'],
    }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['VAT'] }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The total amount of the recurring expense',
      jsonSchemaExamples: [10],
    }),
  ),
  frequency_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How often an expense is created, as a frequency id string (see RecurringInvoice frequency_id), an empty string when not set',
      jsonSchemaExamples: ['1'],
    }),
  ),
  remaining_cycles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of remaining cycles for this recurring expense',
      jsonSchemaExamples: [1],
    }),
  ),
  foreign_amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The foreign currency amount of the recurring expense',
      jsonSchemaExamples: [10],
    }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The exchange rate for the expernse', jsonSchemaExamples: [0.8] }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date of the expense', jsonSchemaExamples: [''] }),
  ),
  payment_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the expense was paid',
      jsonSchemaExamples: [''],
    }),
  ),
  should_be_invoiced: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the expense should be invoiced',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the recurring expense is deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  last_sent_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the last expense was created, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  next_send_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the next expense is created, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  invoice_documents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag determining if the documents associated with this expense should be passed onto the invoice if it is converted to an invoice',
      jsonSchemaExamples: [true],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  calculate_tax_by_amount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag indicating whether to calculate tax based on amount rather than percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the expense category',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the currency',
      jsonSchemaExamples: ['1'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique number assigned to this recurring expense',
      jsonSchemaExamples: ['RE-0001'],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the project associated with this recurring expense',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  tax_amount1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The amount of the first tax', jsonSchemaExamples: [10] }),
  ),
  tax_amount2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The amount of the second tax', jsonSchemaExamples: [5] }),
  ),
  tax_amount3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The amount of the third tax', jsonSchemaExamples: [2.5] }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the transaction',
      jsonSchemaExamples: ['txn_1234567890'],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether taxes are included in the price',
      jsonSchemaExamples: [true],
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the vendor associated with this recurring expense',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagAssignmentSchema).annotate({ description: 'Tags assigned to this entity' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the recurring expense was created, as a Unix timestamp in seconds',
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({
      description: 'The documents attached to the recurring expense',
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the record, always "recurringExpense"' }),
  ),
  recurring_dates: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description:
        'The upcoming dates a new expense is created on, only returned with ?show_dates=true; otherwise an empty array',
    }),
  ),
  recurring_expense_currency_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated, always an empty string' }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the recurring expense: 1 draft, 2 active, 3 paused, 4 completed',
    }),
  ),
})

export type RecurringExpense = Schema.Schema.Type<typeof RecurringExpenseSchema>

export const SubscriptionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the subscription',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the user associated with the subscription',
      jsonSchemaExamples: ['Ua6Rw4pVbS'],
    }),
  ),
  frequency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'integer const representation of the frequency',
      jsonSchemaExamples: ['1'],
    }),
  ),
  auto_bill: Schema.optionalKey(
    Schema.String.annotate({ description: 'enum setting', jsonSchemaExamples: ['always'] }),
  ),
  promo_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Promotional code applied to the subscription',
      jsonSchemaExamples: ['PROMOCODE4U'],
    }),
  ),
  promo_discount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Discount percentage or amount applied to the subscription',
      jsonSchemaExamples: [10],
    }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the discount is a fixed amount',
      jsonSchemaExamples: [true],
    }),
  ),
  allow_cancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the subscription can be cancelled',
      jsonSchemaExamples: [true],
    }),
  ),
  per_seat_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the subscription pricing is per seat',
      jsonSchemaExamples: [true],
    }),
  ),
  currency_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the currency used in the subscription, an empty string when not set',
      jsonSchemaExamples: ['1'],
    }),
  ),
  max_seats_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of seats allowed for the subscription',
      jsonSchemaExamples: [100],
    }),
  ),
  trial_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the subscription has a trial period',
      jsonSchemaExamples: [true],
    }),
  ),
  trial_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Duration of the trial period in days',
      jsonSchemaExamples: [14],
    }),
  ),
  allow_query_overrides: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether query overrides are allowed for the subscription',
      jsonSchemaExamples: [true],
    }),
  ),
  allow_plan_changes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether plan changes are allowed for the subscription',
      jsonSchemaExamples: [true],
    }),
  ),
  refund_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of days within which refunds can be requested',
      jsonSchemaExamples: [30],
    }),
  ),
  webhook_configuration: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the subscription has been deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [134341234234],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the user the subscription is assigned to; empty if none',
    }),
  ),
  company_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the company the subscription belongs to',
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the group settings applied to clients who subscribe',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the subscription, shown in the billing portal',
    }),
  ),
  optional_product_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma separated list of the hashed ids of optional one-off products',
    }),
  ),
  optional_recurring_product_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma separated list of the hashed ids of optional recurring products',
    }),
  ),
  plan_map: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated, always an empty string' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The price charged in the billing portal when no promo code is applied',
    }),
  ),
  product_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma separated list of the hashed ids of one-off products',
    }),
  ),
  promo_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The price charged in the billing portal once the promo_code is entered',
    }),
  ),
  purchase_page: Schema.optionalKey(
    Schema.String.annotate({ description: 'The client portal URL to purchase the subscription' }),
  ),
  recurring_product_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma separated list of the hashed ids of recurring products',
    }),
  ),
  registration_required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether clients have to register before purchasing' }),
  ),
  remaining_cycles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of billing cycles, -1 for endless',
    }),
  ),
  steps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
    }),
  ),
  use_inventory_management: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the billing portal checks product stock and blocks products that are out of stock',
    }),
  ),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SystemLogSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account hashed id',
      jsonSchemaExamples: ['AS3df3A'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user_id hashed id',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client_id hashed id',
      jsonSchemaExamples: ['AS3df3A'],
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Log Type ID',
      jsonSchemaExamples: [1],
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Category Type ID',
      jsonSchemaExamples: [1],
    }),
  ),
  type_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Type Type ID',
      jsonSchemaExamples: [1],
    }),
  ),
  log: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Array(Schema.Unknown), Schema.String]).annotate({
      description: 'The log entry: an object, or a string for plain messages',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  company_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the company the log entry belongs to',
    }),
  ),
})

export type SystemLog = Schema.Schema.Type<typeof SystemLogSchema>

export const CompanySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique hashed identifier for the company',
      jsonSchemaExamples: ['WJxbojagwO'],
      readOnly: true,
    }),
  ),
  size_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier representing the company's size category",
      jsonSchemaExamples: ['2'],
    }),
  ),
  industry_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier representing the company's industry category",
      jsonSchemaExamples: ['5'],
    }),
  ),
  slack_webhook_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL for the company's Slack webhook notifications",
      jsonSchemaExamples: [
        'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
      ],
    }),
  ),
  google_analytics_key: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's Google Analytics tracking ID",
      jsonSchemaExamples: ['UA-123456789-1'],
    }),
  ),
  portal_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The mode determining how client-facing URLs are structured (e.g., subdomain, domain, or iframe)',
      jsonSchemaExamples: ['subdomain'],
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subdomain prefix for the company's domain (e.g., 'acme' in acme.domain.com)",
      jsonSchemaExamples: ['acme'],
    }),
  ),
  portal_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fully qualified domain used for client-facing URLs',
      jsonSchemaExamples: ['https://subdomain.invoicing.co'],
    }),
  ),
  enabled_tax_rates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of tax rates used per entity',
      jsonSchemaExamples: [2],
    }),
  ),
  fill_products: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to auto-fill product descriptions based on the product key',
      jsonSchemaExamples: [true],
    }),
  ),
  convert_products: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to convert products between different types or units',
      jsonSchemaExamples: [true],
    }),
  ),
  update_products: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to update product descriptions when the description changes',
      jsonSchemaExamples: [true],
    }),
  ),
  show_product_details: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to display product details in the user interface',
      jsonSchemaExamples: [true],
    }),
  ),
  show_product_cost: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to display product cost is shown in the user interface',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A mapping of custom fields for various objects within the company\n\n**note** \nThe custom fields object is formatted as follows\n\n  key : value\n  entity(integer) : label|type\n\n  for example:\n  "company1": "Number|single_line_text",\n\n  This defines the first company custom field, with label Number which has a custom field type of a single text line\n\n  Supported entity types\n\n  invoice\n  product\n  client\n  contact\n  task\n  user\n  project\n  vendor \n  expense\n  payment     \n\n  Supported input types values\n\n  single_line_text\n  date\n  switch\n\n  For text areas, you only need to supply the label ie "TextArea", the | and type values are not required.\n  For the dropdown the data format is as follows:\n\n  label|your,drop,down,values,in,comma,separated,format\n',
    }),
  ),
  enable_product_cost: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to show or hide the product cost field in the user interface',
      jsonSchemaExamples: [true],
    }),
  ),
  enable_product_quantity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to show or hide the product quantity field in the user interface',
      jsonSchemaExamples: [true],
    }),
  ),
  default_quantity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to use a default quantity for products',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_taxes1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the first custom surcharge field',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_taxes2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the second custom surcharge field',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_taxes3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the third custom surcharge field',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_taxes4: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the fourth custom',
    }),
  ),
  company_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The static company key hash used to identify the Company',
      jsonSchemaExamples: ['Vnb14bRlwiFjc5ckte6cfbygTRkn5IMQ'],
      readOnly: true,
    }),
  ),
  client_can_register: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether clients can register for the client portal',
      jsonSchemaExamples: [true],
    }),
  ),
  enabled_modules: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Bitmask representation of the modules that are enabled in the application\n\n```\nself::ENTITY_RECURRING_INVOICE => 1,\nself::ENTITY_CREDIT => 2,\nself::ENTITY_QUOTE => 4,\nself::ENTITY_TASK => 8,\nself::ENTITY_EXPENSE => 16,\nself::ENTITY_PROJECT => 32,\nself::ENTITY_VENDOR => 64,\nself::ENTITY_TICKET => 128,\nself::ENTITY_PROPOSAL => 256,\nself::ENTITY_RECURRING_EXPENSE => 512,\nself::ENTITY_RECURRING_TASK => 1024,\nself::ENTITY_RECURRING_QUOTE => 2048,\n```\n\nThe default per_page value is 20.\n',
      jsonSchemaExamples: [2048],
    }),
  ),
  first_day_of_week: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first day of the week for the company',
      jsonSchemaExamples: ['1'],
    }),
  ),
  first_month_of_year: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first month for the company financial year',
      jsonSchemaExamples: ['1'],
    }),
  ),
  enabled_item_tax_rates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of tax rates used per item',
      jsonSchemaExamples: [2],
    }),
  ),
  is_large: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether the company is considered large',
      jsonSchemaExamples: [true],
    }),
  ),
  mark_expenses_invoiceable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to mark expenses as invoiceable by default',
      jsonSchemaExamples: [true],
    }),
  ),
  mark_expenses_paid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to mark expenses as paid by default',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_expense_documents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to include expense documents on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  auto_start_tasks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to auto-start tasks by default',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_task_timelog: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to include task time logs on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_task_documents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to include task documents on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  show_tasks_table: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to show the tasks table on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  is_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether the company is disabled',
      jsonSchemaExamples: [true],
    }),
  ),
  default_task_is_date_based: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to default tasks to be date-based',
      jsonSchemaExamples: [true],
    }),
  ),
  enable_product_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to show or hide the product discount field in the user interface',
      jsonSchemaExamples: [true],
    }),
  ),
  calculate_expense_tax_by_amount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to calculate expense taxes by amount',
      jsonSchemaExamples: [true],
    }),
  ),
  expense_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to include taxes in the expense amount',
      jsonSchemaExamples: [true],
    }),
  ),
  session_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The session timeout for the company',
      jsonSchemaExamples: [60],
    }),
  ),
  oauth_password_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to require a password for `dangerous` actions when using OAuth',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_task_datelog: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to include task date logs on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  default_password_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The default password timeout for the company',
      jsonSchemaExamples: [60],
    }),
  ),
  show_task_end_date: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to show the task end date on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  markdown_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether markdown is enabled for the company',
      jsonSchemaExamples: [true],
    }),
  ),
  report_include_drafts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to include draft invoices in reports',
      jsonSchemaExamples: [true],
    }),
  ),
  client_registration_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The client or contact field this entry controls, e.g. first_name, email, phone, password, name or address1',
            jsonSchemaExamples: ['first_name'],
          }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the field must be filled in to register',
          }),
        ),
        visible: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the field is shown on the registration form',
          }),
        ),
      }),
    ).annotate({
      description:
        'The fields of the client portal registration form, as a list of {key, required, visible} entries',
    }),
  ),
  stop_on_unpaid_recurring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to stop recurring invoices when they are unpaid',
      jsonSchemaExamples: [true],
    }),
  ),
  use_quote_terms_on_conversion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to use quote terms on conversion to an invoice',
      jsonSchemaExamples: [true],
    }),
  ),
  enable_applying_payments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to enable applying payments to invoices',
      jsonSchemaExamples: [true],
    }),
  ),
  track_inventory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to track inventory for the company',
      jsonSchemaExamples: [true],
    }),
  ),
  inventory_notification_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The inventory notification threshold for the company',
      jsonSchemaExamples: [60],
    }),
  ),
  stock_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to send stock notifications for the company',
      jsonSchemaExamples: [true],
    }),
  ),
  matomo_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Matomo URL for the company',
      jsonSchemaExamples: ['https://matomo.example.com'],
    }),
  ),
  matomo_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Matomo ID for the company',
      jsonSchemaExamples: ['1'],
    }),
  ),
  enabled_expense_tax_rates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of tax rates used per expense',
      jsonSchemaExamples: [2],
    }),
  ),
  invoice_task_project: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to include the project on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  report_include_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to include deleted invoices in reports',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_task_lock: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to lock tasks when invoiced',
      jsonSchemaExamples: [true],
    }),
  ),
  convert_payment_currency: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to convert the payment currency',
      jsonSchemaExamples: [true],
    }),
  ),
  convert_expense_currency: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to convert the expense currency',
      jsonSchemaExamples: [true],
    }),
  ),
  notify_vendor_when_paid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to notify the vendor when an expense is paid',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_task_hours: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to include the task hours on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  calculate_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag determining whether to calculate taxes for the company',
      jsonSchemaExamples: [true],
    }),
  ),
  tax_data: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The tax data for the company' }),
  ),
  origin_tax_data: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The origin tax data for the company' }),
  ),
  invoice_task_project_header: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to include the project header on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  invoice_task_item_description: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag determining whether to include the item description on invoices by default',
      jsonSchemaExamples: [true],
    }),
  ),
  expense_mailbox: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address for the expense mailbox',
      jsonSchemaExamples: ['expenses@company.com'],
    }),
  ),
  expense_mailbox_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the expense mailbox is active',
      jsonSchemaExamples: [true],
    }),
  ),
  inbound_mailbox_allow_company_users: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether company users are allowed to use the inbound mailbox',
      jsonSchemaExamples: [true],
    }),
  ),
  inbound_mailbox_allow_vendors: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether vendors are allowed to use the inbound mailbox',
      jsonSchemaExamples: [false],
    }),
  ),
  inbound_mailbox_allow_clients: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether clients are allowed to use the inbound mailbox',
      jsonSchemaExamples: [true],
    }),
  ),
  inbound_mailbox_allow_unknown: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether unknown senders are allowed to use the inbound mailbox',
      jsonSchemaExamples: [false],
    }),
  ),
  inbound_mailbox_whitelist: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of whitelisted email addresses for the inbound mailbox',
      jsonSchemaExamples: ['user1@example.com,user2@example.com'],
    }),
  ),
  inbound_mailbox_blacklist: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of blacklisted email addresses for the inbound mailbox',
      jsonSchemaExamples: ['spam@example.com,unwanted@example.com'],
    }),
  ),
  smtp_host: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The SMTP host for sending emails',
      jsonSchemaExamples: ['smtp.gmail.com'],
    }),
  ),
  smtp_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The SMTP port for sending emails',
      jsonSchemaExamples: [587],
    }),
  ),
  smtp_encryption: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['tls', 'ssl', ''])).annotate({
      description:
        'The encryption used for the custom SMTP server, for example tls or ssl; tls is used when it is not set',
      jsonSchemaExamples: ['tls'],
    }),
  ),
  smtp_local_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The local domain for SMTP',
      jsonSchemaExamples: ['company.com'],
    }),
  ),
  smtp_verify_peer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to verify the SMTP peer',
      jsonSchemaExamples: [true],
    }),
  ),
  e_invoice: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'E-invoice settings for the company' }),
  ),
  legal_entity_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The id of the company's legal entity on the Storecove e-invoicing network, null when the company is not registered",
      jsonSchemaExamples: [1234],
    }),
  ),
  convert_rate_to_client: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether to convert rates to the client currency',
      jsonSchemaExamples: [true],
    }),
  ),
  enable_shop_api: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether the shop API is enabled',
      jsonSchemaExamples: [true],
    }),
  ),
  markdown_email_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether markdown formatting is enabled in emails',
      jsonSchemaExamples: [true],
    }),
  ),
  use_comma_as_decimal_place: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether to use comma as decimal separator instead of period',
      jsonSchemaExamples: [true],
    }),
  ),
  settings: Schema.optionalKey(CompanySettingsSchema),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Always 0: companies cannot be archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the company was created, as a Unix timestamp in seconds',
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({ description: 'The documents attached to the company' }),
  ),
  enable_modules: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether DocuNinja is enabled for the company' }),
  ),
  expense_amount_is_pretax: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated, always true' }),
  ),
  google_analytics_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated, the Google Analytics key' }),
  ),
  has_e_invoice_certificate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether an e-invoicing certificate has been uploaded. The certificate itself is never returned',
    }),
  ),
  has_e_invoice_certificate_passphrase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a passphrase for the e-invoicing certificate is stored. The passphrase itself is never returned',
    }),
  ),
  hide_empty_columns_on_pdf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated, always false. The setting is settings.hide_empty_columns_on_pdf',
    }),
  ),
  quickbooks: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'The QuickBooks Online connection and sync settings without the access and refresh tokens, null when QuickBooks is not connected',
    }),
  ),
  smtp_password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Masked as ******** when an SMTP password is set, otherwise an empty string',
    }),
  ),
  smtp_username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Masked as ******** when an SMTP username is set, otherwise an empty string',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the company was last changed, as a Unix timestamp in seconds',
    }),
  ),
  use_credits_payment: Schema.optionalKey(
    Schema.String.annotate({
      description: "Deprecated, always 'always'. The setting is settings.use_credits_payment",
    }),
  ),
  activities: Schema.optionalKey(
    Schema.Array(ActivitySchema).annotate({
      description: 'The activities of the company, returned with include=activities',
    }),
  ),
  bank_integrations: Schema.optionalKey(
    Schema.Array(BankIntegrationSchema).annotate({
      description: 'The bank integrations of the company, returned with include=bank_integrations',
    }),
  ),
  bank_transaction_rules: Schema.optionalKey(
    Schema.Array(BankTransactionRuleSchema).annotate({
      description:
        'The bank transaction rules of the company, returned with include=bank_transaction_rules',
    }),
  ),
  bank_transactions: Schema.optionalKey(
    Schema.Array(BankTransactionSchema).annotate({
      description: 'The bank transactions of the company, returned with include=bank_transactions',
    }),
  ),
  clients: Schema.optionalKey(
    Schema.Array(ClientSchema).annotate({
      description: 'The clients of the company, returned with include=clients',
    }),
  ),
  company_gateways: Schema.optionalKey(
    Schema.Array(CompanyGatewaySchema).annotate({
      description: 'The payment gateways of the company, returned with include=company_gateways',
    }),
  ),
  credits: Schema.optionalKey(
    Schema.Array(CreditSchema).annotate({
      description: 'The credits of the company, returned with include=credits',
    }),
  ),
  designs: Schema.optionalKey(
    Schema.Array(DesignSchema).annotate({
      description: 'The designs of the company, returned with include=designs',
    }),
  ),
  expense_categories: Schema.optionalKey(
    Schema.Array(ExpenseCategorySchema).annotate({
      description:
        'The expense categories of the company, returned with include=expense_categories',
    }),
  ),
  expenses: Schema.optionalKey(
    Schema.Array(ExpenseSchema).annotate({
      description: 'The expenses of the company, returned with include=expenses',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(GroupSettingSchema).annotate({
      description: 'The group settings of the company, returned with include=groups',
    }),
  ),
  invoices: Schema.optionalKey(
    Schema.Array(InvoiceSchema).annotate({
      description: 'The invoices of the company, returned with include=invoices',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'The locations of the company, returned with include=locations',
    }),
  ),
  payment_terms: Schema.optionalKey(
    Schema.Array(PaymentTermSchema).annotate({
      description: 'The payment terms of the company, returned with include=payment_terms',
    }),
  ),
  payments: Schema.optionalKey(
    Schema.Array(PaymentSchema).annotate({
      description: 'The payments of the company, returned with include=payments',
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(ProductSchema).annotate({
      description: 'The products of the company, returned with include=products',
    }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(ProjectSchema).annotate({
      description: 'The projects of the company, returned with include=projects',
    }),
  ),
  purchase_orders: Schema.optionalKey(
    Schema.Array(PurchaseOrderSchema).annotate({
      description: 'The purchase orders of the company, returned with include=purchase_orders',
    }),
  ),
  quotes: Schema.optionalKey(
    Schema.Array(QuoteSchema).annotate({
      description: 'The quotes of the company, returned with include=quotes',
    }),
  ),
  recurring_expenses: Schema.optionalKey(
    Schema.Array(RecurringExpenseSchema).annotate({
      description:
        'The recurring expenses of the company, returned with include=recurring_expenses',
    }),
  ),
  recurring_invoices: Schema.optionalKey(
    Schema.Array(RecurringInvoiceSchema).annotate({
      description:
        'The recurring invoices of the company, returned with include=recurring_invoices',
    }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Array(SubscriptionSchema).annotate({
      description: 'The subscriptions of the company, returned with include=subscriptions',
    }),
  ),
  system_logs: Schema.optionalKey(
    Schema.Array(SystemLogSchema).annotate({
      description: 'The system logs of the company, returned with include=system_logs',
    }),
  ),
  task_schedulers: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The task schedulers of the company, returned with include=task_schedulers',
    }),
  ),
  task_statuses: Schema.optionalKey(
    Schema.Array(TaskStatusSchema).annotate({
      description: 'The task statuses of the company, returned with include=task_statuses',
    }),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(TaskSchema).annotate({
      description: 'The tasks of the company, returned with include=tasks',
    }),
  ),
  tax_rates: Schema.optionalKey(
    Schema.Array(TaxRateSchema).annotate({
      description: 'The tax rates of the company, returned with include=tax_rates',
    }),
  ),
  tokens_hashed: Schema.optionalKey(
    Schema.Array(CompanyTokenSchema).annotate({
      description:
        'The API tokens of the company with the token masked, returned with include=tokens_hashed',
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The users of the company, returned with include=users',
    }),
  ),
  vendors: Schema.optionalKey(
    Schema.Array(VendorSchema).annotate({
      description: 'The vendors of the company, returned with include=vendors',
    }),
  ),
  webhooks: Schema.optionalKey(
    Schema.Array(WebhookSchema).annotate({
      description: 'The webhooks of the company, returned with include=webhooks',
    }),
  ),
})

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const CompanyLedgerSchema = Schema.Struct({
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The notes which reference this entry of the ledger',
      jsonSchemaExamples: ['Credit note for invoice #3212'],
    }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The client balance', jsonSchemaExamples: [10] }),
  ),
  adjustment: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount the client balance is adjusted by',
      jsonSchemaExamples: [10],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  activity_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The unhashed numeric id of the activity that created the entry',
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Always 0: ledger entries cannot be archived',
    }),
  ),
  credit_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit hashed id, present when the entry belongs to a credit',
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice hashed id, present when the entry belongs to an invoice',
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id, present when the entry belongs to a client',
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment hashed id, present when the entry belongs to a payment',
    }),
  ),
})

export type CompanyLedger = Schema.Schema.Type<typeof CompanyLedgerSchema>

export const CompanyRequestSchema = (() => {
  const M0 = CompanySchema
  const M1 = Schema.Struct({
    e_invoice_certificate_passphrase: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The e-invoice certificate passphrase for the company',
        jsonSchemaExamples: ['secret'],
      }),
    ),
    e_invoicing_token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Authentication token for e-invoicing services',
        jsonSchemaExamples: ['eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9'],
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
})().annotate({
  description:
    'The company fields a request can send: the Company fields, plus inputs the API accepts but does not return',
})

export type CompanyRequest = Schema.Schema.Type<typeof CompanyRequestSchema>

export const PurchaseOrderRequestSchema = Schema.Struct({
  vendor_id: Schema.String.annotate({
    description: 'The hashed ID of the vendor',
    jsonSchemaExamples: ['D2J234DFA'],
  }),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Purchase order date', jsonSchemaExamples: ['2024-01-01'] }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Due date for the purchase order',
      jsonSchemaExamples: ['2024-01-31'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Private notes for the purchase order',
      jsonSchemaExamples: ['Internal notes about this purchase order'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public notes for the purchase order',
      jsonSchemaExamples: ['Please deliver to our warehouse'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 1',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 2',
      jsonSchemaExamples: ['Custom value 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 3',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 4',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        quantity: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        cost: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [25] })),
        product_key: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PROD_001'] }),
        ),
        notes: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Office supplies'] }),
        ),
        discount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
        is_amount_discount: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        ),
        tax_name1: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Sales Tax'] }),
        ),
        tax_rate1: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [8.5] })),
        tax_name2: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        tax_rate2: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
        tax_name3: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        tax_rate3: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
        sort_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
        custom_value1: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Department: IT'] }),
        ),
        custom_value2: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Priority: High'] }),
        ),
        custom_value3: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Approved by Manager'] }),
        ),
        custom_value4: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Budget Code: IT-2024'] }),
        ),
        type_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        tax_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      }),
    ).annotate({ description: 'Array of line items for the purchase order' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type PurchaseOrderRequest = Schema.Schema.Type<typeof PurchaseOrderRequestSchema>

export const BulkActionSchema = Schema.Array(
  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
)

export type BulkAction = Schema.Schema.Type<typeof BulkActionSchema>

export const TaxRateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Unique among active tax rates in the authenticated company.',
  }),
  rate: Schema.Number,
})

export type TaxRateRequest = Schema.Schema.Type<typeof TaxRateRequestSchema>

export const AccountSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account hashed id',
      jsonSchemaExamples: ['AS3df3A'],
      readOnly: true,
    }),
  ),
  account_sms_verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the account phone number has been verified by SMS',
      jsonSchemaExamples: [true],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Always 0: accounts cannot be archived',
    }),
  ),
  can_trial: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the account can still start a free trial: it is less than 14 days old and has never had a plan or trial',
    }),
  ),
  current_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of Invoice Ninja this server runs' }),
  ),
  debug_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether debug mode is enabled on this server' }),
  ),
  default_company_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the company the account opens by default',
    }),
  ),
  default_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base URL of this Invoice Ninja installation (APP_URL)',
    }),
  ),
  disable_auto_update: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether automatic self-updates are disabled on this server',
    }),
  ),
  docuninja_num_users: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of DocuNinja users included in the plan',
    }),
  ),
  e_invoice_quota: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of e-invoices the account can still send through the e-invoicing network',
    }),
  ),
  email_quota: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of emails the account may send per day, 0 when the account is flagged',
    }),
  ),
  emails_sent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of emails the account has sent today',
    }),
  ),
  has_iap_plan: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the account pays for its plan through an in-app purchase (App Store or Google Play)',
    }),
  ),
  hosted_client_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of clients allowed on the hosted plan',
    }),
  ),
  hosted_company_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of companies allowed on the hosted plan',
    }),
  ),
  is_docker: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this server runs the official Docker image (IS_DOCKER is set)',
    }),
  ),
  is_hosted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this is the hosted platform rather than a self-hosted installation',
    }),
  ),
  is_migrated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the account was migrated from Invoice Ninja v4. Migrated accounts get no trial days',
    }),
  ),
  is_premium: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Hosted only: whether the account is on a paid plan, not in a trial and more than a month old. Always false on self-hosted installations',
    }),
  ),
  is_scheduler_running: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the cron scheduler has run on this server. Always true on the hosted platform',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A random 32 character key generated when the account is created',
    }),
  ),
  latest_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The latest released version of Invoice Ninja' }),
  ),
  nordigen_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the server is configured for Nordigen (GoCardless) bank integrations',
    }),
  ),
  num_users: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of users included in the plan',
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the payment for the current plan, an empty string when there is none',
    }),
  ),
  plan: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The active plan, for example pro or enterprise, an empty string when there is no plan or it has expired',
    }),
  ),
  plan_expires: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the plan expires (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  plan_paid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the current plan term was paid (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  plan_price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The price of the hosted plan per plan_term (month or year); 0 when there is no paid plan',
    }),
  ),
  plan_started: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the plan started (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  plan_term: Schema.optionalKey(
    Schema.String.annotate({ description: 'The billing term of the plan, month or year' }),
  ),
  referral_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The referral code the account signed up with (the rc parameter), an empty string when none',
    }),
  ),
  report_errors: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether errors are reported to Invoice Ninja' }),
  ),
  set_react_as_default_ap: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the React app is the default web app' }),
  ),
  tax_api_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the server is configured for the Zip-Tax sales tax API',
    }),
  ),
  trial_days_left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of days left in the trial, always 0 on the hosted platform',
    }),
  ),
  trial_plan: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The plan being trialled, for example pro or enterprise, an empty string when there is no trial',
    }),
  ),
  trial_started: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the trial started (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the account was last changed, as a Unix timestamp in seconds',
    }),
  ),
  upload_extensions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A comma separated list of the file extensions that can be uploaded as documents',
    }),
  ),
  user_agent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user agent of the browser the account was created with',
    }),
  ),
  utm_content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The utm_content campaign parameter recorded at sign up',
    }),
  ),
  utm_medium: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The utm_medium campaign parameter recorded at sign up',
    }),
  ),
  utm_source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The utm_source campaign parameter recorded at sign up',
    }),
  ),
  utm_term: Schema.optionalKey(
    Schema.String.annotate({ description: 'The utm_term campaign parameter recorded at sign up' }),
  ),
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const ClientContactRequestSchema = Schema.Struct({
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the contact',
      jsonSchemaExamples: ['Sarah'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the contact',
      jsonSchemaExamples: ['Johnson'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the contact',
      jsonSchemaExamples: ['+1-555-123-4567'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A Custom field value',
      jsonSchemaExamples: ['Preferred Customer'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A Custom field value',
      jsonSchemaExamples: ['West Region'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A Custom field value',
      jsonSchemaExamples: ['Referral: Jane Smith'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A Custom field value',
      jsonSchemaExamples: ['Account #12345'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the contact',
      jsonSchemaExamples: ['sarah.johnson@example.com'],
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed password of the contact',
      jsonSchemaExamples: ['$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'],
    }),
  ),
  send_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag that determines if this contact should receive emails',
      jsonSchemaExamples: [true],
    }),
  ),
  cc_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
      jsonSchemaExamples: [false],
    }),
  ),
  can_sign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true this contact is permitted to electronically sign invitations.',
      jsonSchemaExamples: [false],
    }),
  ),
})

export type ClientContactRequest = Schema.Schema.Type<typeof ClientContactRequestSchema>

export const ClientRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the client',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  contacts: Schema.optionalKey(
    Schema.Array(ClientContactRequestSchema).annotate({
      description: 'A list of contacts associated with the client',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the client company or organization',
      jsonSchemaExamples: ['Bob & Co Housekeeping'],
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The website URL of the client company or organization',
      jsonSchemaExamples: ['https://www.boandco-housekeeping.com'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes that are only visible to the user who created the client',
      jsonSchemaExamples: ['Client prefers email communication over phone calls'],
    }),
  ),
  industry_id: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The unique identifier of the industry the client operates in',
      jsonSchemaExamples: [5],
    }),
  ),
  size_id: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The unique identifier for the size category of the client company or organization',
      jsonSchemaExamples: [2],
    }),
  ),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: "First line of the client's address",
      jsonSchemaExamples: ['123 Main St'],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.String.annotate({
      description: "Second line of the client's address, if needed",
      jsonSchemaExamples: ['Apt 4B'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The city the client is located in',
      jsonSchemaExamples: ['Beverly Hills'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The state, province, or locality the client is located in',
      jsonSchemaExamples: ['California'],
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The postal code or ZIP code of the client',
      jsonSchemaExamples: ['90210'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client's phone number",
      jsonSchemaExamples: ['555-3434-3434'],
    }),
  ),
  country_id: Schema.optionalKey(
    CountryTypeSchema.annotate({
      description:
        "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
      jsonSchemaExamples: [1],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field for storing additional information',
      jsonSchemaExamples: ['Preferred contact: Email'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field for storing additional information',
      jsonSchemaExamples: ['Account manager: John Doe'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field for storing additional information',
      jsonSchemaExamples: ['VIP client: Yes'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field for storing additional information',
      jsonSchemaExamples: ['Annual contract value: $50,000'],
    }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client's VAT (Value Added Tax) number, if applicable",
      jsonSchemaExamples: ['VAT123456'],
    }),
  ),
  id_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identification number for the client, such as a tax ID or business registration number',
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A system-assigned unique number for the client, typically used for invoicing purposes',
      jsonSchemaExamples: ['CL-0001'],
    }),
  ),
  shipping_address1: Schema.optionalKey(
    Schema.String.annotate({
      description: "First line of the client's shipping address",
      jsonSchemaExamples: ['5 Wallaby Way'],
    }),
  ),
  shipping_address2: Schema.optionalKey(
    Schema.String.annotate({
      description: "Second line of the client's shipping address, if needed",
      jsonSchemaExamples: ['Suite 5'],
    }),
  ),
  shipping_city: Schema.optionalKey(
    Schema.String.annotate({
      description: "The city of the client's shipping address",
      jsonSchemaExamples: ['Perth'],
    }),
  ),
  shipping_state: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state, province, or locality of the client's shipping address",
      jsonSchemaExamples: ['Western Australia'],
    }),
  ),
  shipping_postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code or ZIP code of the client's shipping address",
      jsonSchemaExamples: ['6110'],
    }),
  ),
  shipping_country_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
      jsonSchemaExamples: [4],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean value indicating whether the client has been deleted or not',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  group_settings_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group settings assigned to the client',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  routing_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The routing address id for e-invoicing for this client',
      jsonSchemaExamples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
    }),
  ),
  is_tax_exempt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag which defines if the client is exempt from taxes',
      jsonSchemaExamples: [false],
    }),
  ),
  has_valid_vat_number: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag which defines if the client has a valid VAT number',
      jsonSchemaExamples: [false],
    }),
  ),
  classification: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The classification of the client',
      jsonSchemaExamples: ['individual'],
    }),
  ),
  settings: Schema.optionalKey(ClientSettingsSchema),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type ClientRequest = Schema.Schema.Type<typeof ClientRequestSchema>

export const ChartDateRequestSchema = Schema.Struct({
  date_range: Schema.optionalKey(
    Schema.Literals([
      'last7_days',
      'last30_days',
      'last365_days',
      'this_month',
      'last_month',
      'this_quarter',
      'last_quarter',
      'this_year',
      'last_year',
      'all_time',
      'custom',
    ]),
  ),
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
  include_drafts: Schema.optionalKey(Schema.Boolean),
})

export type ChartDateRequest = Schema.Schema.Type<typeof ChartDateRequestSchema>

export const GenericBulkActionSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The action to perform ie. archive / restore / delete',
      jsonSchemaExamples: ['archive'],
    }),
  ),
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'string array of client hashed ids',
        jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
      }),
    ),
  ),
})

export type GenericBulkAction = Schema.Schema.Type<typeof GenericBulkActionSchema>

export const CreditInvitationRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity invitation hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  client_contact_id: Schema.String.annotate({
    description: 'The client contact hashed id',
    jsonSchemaExamples: ['Opnel5aKBz'],
  }),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation key',
      jsonSchemaExamples: ['Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invitation link',
      jsonSchemaExamples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    }),
  ),
  sent_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The invitation sent date', readOnly: true }),
  ),
  viewed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The invitation viewed date', readOnly: true }),
  ),
  opened_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The invitation opened date', readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
      readOnly: true,
    }),
  ),
  email_error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email error',
      jsonSchemaExamples: ['The email error'],
      readOnly: true,
    }),
  ),
  email_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email status', readOnly: true }),
  ),
})

export type CreditInvitationRequest = Schema.Schema.Type<typeof CreditInvitationRequestSchema>

export const TagSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The hashed tag id',
    jsonSchemaExamples: ['Opnel5aKBz'],
    readOnly: true,
  }),
  entity_type: Schema.Literals([
    'App\Models\Company',
    'App\Models\BankTransaction',
    'App\Models\Client',
    'App\Models\Credit',
    'App\Models\Expense',
    'App\Models\Invoice',
    'App\Models\Payment',
    'App\Models\Product',
    'App\Models\Project',
    'App\Models\PurchaseOrder',
    'App\Models\Quote',
    'App\Models\RecurringExpense',
    'App\Models\RecurringInvoice',
    'App\Models\Task',
    'App\Models\Vendor',
  ]).annotate({
    description: 'The fully qualified class name this tag may be assigned to',
    jsonSchemaExamples: ['App\\Models\\Task'],
  }),
  name: Schema.String.check(
    Schema.isPattern(/^[^,]+$/),
    Schema.makeFilter((input) => [...input].length <= 191, {
      expected: 'a string of at most 191 characters',
    }),
  ).annotate({
    description:
      'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
    jsonSchemaExamples: ['Urgent'],
  }),
  color: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^#(?:[0-9a-fA-F]{3}){1,2}$/)),
  ).annotate({
    description: 'The tag color as a 3 or 6 digit hex value, or null when unset',
    jsonSchemaExamples: ['#FF0000'],
  }),
  is_deleted: Schema.Boolean.annotate({
    description: 'A boolean flag determining if the tag has been deleted',
    jsonSchemaExamples: [false],
    readOnly: true,
  }),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1710410400],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1710410400],
      readOnly: true,
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [0],
      readOnly: true,
    }),
  ),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagRequestSchema = Schema.Struct({
  entity_type: Schema.Literals([
    'App\Models\Company',
    'App\Models\BankTransaction',
    'App\Models\Client',
    'App\Models\Credit',
    'App\Models\Expense',
    'App\Models\Invoice',
    'App\Models\Payment',
    'App\Models\Product',
    'App\Models\Project',
    'App\Models\PurchaseOrder',
    'App\Models\Quote',
    'App\Models\RecurringExpense',
    'App\Models\RecurringInvoice',
    'App\Models\Task',
    'App\Models\Vendor',
  ]).annotate({
    description: 'Required on create. Immutable after creation.',
    jsonSchemaExamples: ['App\\Models\\Task'],
  }),
  name: Schema.String.check(
    Schema.isPattern(/^[^,]+$/),
    Schema.makeFilter((input) => [...input].length <= 191, {
      expected: 'a string of at most 191 characters',
    }),
  ).annotate({
    description:
      'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
    jsonSchemaExamples: ['Urgent'],
  }),
  color: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^#(?:[0-9a-fA-F]{3}){1,2}$/))).annotate({
      description: 'The tag color as a 3 or 6 digit hex value, or null to clear it.',
      jsonSchemaExamples: ['#FF0000'],
    }),
  ),
})

export type TagRequest = Schema.Schema.Type<typeof TagRequestSchema>

export const TagBulkActionSchema = Schema.Struct({
  ids: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
    description: 'Array of hashed tag IDs to action',
  }),
  action: Schema.optionalKey(
    Schema.Literals(['archive', 'restore', 'delete']).annotate({
      description: 'Bulk action to perform. May be supplied in the query string or request body.',
      jsonSchemaExamples: ['archive'],
    }),
  ),
})

export type TagBulkAction = Schema.Schema.Type<typeof TagBulkActionSchema>

export const ProjectBurnupRequestSchema = Schema.Struct({
  date_range: Schema.optionalKey(Schema.Unknown),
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
  include_drafts: Schema.optionalKey(Schema.Boolean),
  bucket_type: Schema.Literals(['daily', 'weekly', 'monthly']).pipe(
    Schema.withDecodingDefault(Effect.succeed('daily')),
  ),
})

export type ProjectBurnupRequest = Schema.Schema.Type<typeof ProjectBurnupRequestSchema>

export const RecurringInvoiceRequestSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description: 'The hashed ID of the client',
    jsonSchemaExamples: ['D2J234DFA'],
  }),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Recurring invoice date', jsonSchemaExamples: ['2024-01-01'] }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Due date for the recurring invoice',
      jsonSchemaExamples: ['2024-01-31'],
    }),
  ),
  frequency_id: Schema.String.annotate({
    description: 'Frequency ID for recurring invoice',
    jsonSchemaExamples: ['1'],
  }),
  remaining_cycles: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of remaining cycles',
      jsonSchemaExamples: ['5'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Private notes for the recurring invoice',
      jsonSchemaExamples: ['Internal notes about this recurring invoice'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public notes for the recurring invoice',
      jsonSchemaExamples: ['Thank you for your business!'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 1',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 2',
      jsonSchemaExamples: ['Custom value 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 3',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 4',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type RecurringInvoiceRequest = Schema.Schema.Type<typeof RecurringInvoiceRequestSchema>

export const PaymentRequestSchema = Schema.Struct({
  category_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the payment category',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  idempotency_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique key to ensure idempotent payment processing',
      jsonSchemaExamples: ['key_1234567890abcdef'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_contact_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client contact hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  type_id: Schema.optionalKey(PaymentTypeSchema),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The Payment date', jsonSchemaExamples: ['2024-01-01'] }),
  ),
  transaction_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The transaction reference as defined by the payment gateway',
      jsonSchemaExamples: ['xcsSxcs124asd'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private notes of the payment',
      jsonSchemaExamples: ['The payment was refunded due to error'],
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of this payment', jsonSchemaExamples: [10] }),
  ),
  invoices: Schema.optionalKey(
    Schema.Array(InvoicePaymentableSchema).annotate({ description: '' }),
  ),
  credits: Schema.optionalKey(Schema.Array(CreditPaymentableSchema).annotate({ description: '' })),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment number - is a unique alpha numeric number per payment per company',
      jsonSchemaExamples: ['PAY_101'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type PaymentRequest = Schema.Schema.Type<typeof PaymentRequestSchema>

export const RecurringQuoteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the recurring quote',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The client hashed id',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  status_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The quote status variable', jsonSchemaExamples: ['4'] }),
  ),
  frequency_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recurring quote frequency',
      jsonSchemaExamples: ['4'],
    }),
  ),
  remaining_cycles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of quotes left to be generated',
      jsonSchemaExamples: [4],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The recurringquote number - is a unique alpha numeric number per quote per company',
      jsonSchemaExamples: ['INV_101'],
    }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase order associated with this recurring quote',
      jsonSchemaExamples: ['PO-1234'],
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The quote terms',
      jsonSchemaExamples: ['These are quote terms'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public notes of the quote',
      jsonSchemaExamples: ['These are some public notes'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private notes of the quote',
      jsonSchemaExamples: ['These are some private notes'],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({ description: 'The quote footer notes', jsonSchemaExamples: [''] }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['2022-10-01'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Something custom'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom field value', jsonSchemaExamples: [''] }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom field value', jsonSchemaExamples: [''] }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
  ),
  total_taxes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The total taxes for the quote', jsonSchemaExamples: [10] }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the quote',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The quote amount', jsonSchemaExamples: [10] }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The quote balance', jsonSchemaExamples: [10] }),
  ),
  paid_to_date: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The amount paid on the quote to date', jsonSchemaExamples: [10] }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The quote discount, can be an amount or a percentage',
      jsonSchemaExamples: [10],
    }),
  ),
  partial: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [10] }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag determining if the discount is an amount or a percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if the quote has been deleted',
      jsonSchemaExamples: [true],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      jsonSchemaExamples: [true],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of the recurring quote, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  last_sent_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the last quote was generated and sent, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  next_send_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  partial_due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date for the deposit/partial amount, an empty string when not set',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp',
      jsonSchemaExamples: [1434342123],
    }),
  ),
  custom_surcharge1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [10] }),
  ),
  custom_surcharge_tax1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax4: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  auto_bill: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
    }),
  ),
  auto_bill_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True when auto_bill is always or optout' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the recurring quote was created, as a Unix timestamp in seconds',
    }),
  ),
  design_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed id of the design used to render the quotes this recurring quote generates',
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(DocumentSchema).annotate({
      description: 'The documents attached to the recurring quote',
    }),
  ),
  due_date_days: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the record, always "recurringQuote"' }),
  ),
  exchange_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The exchange rate between the client currency and the company currency',
    }),
  ),
  has_expenses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
    }),
  ),
  has_tasks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
    }),
  ),
  invitations: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The invitations of the recurring quote',
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the project the recurring quote belongs to; empty if none',
    }),
  ),
  recurring_dates: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The upcoming dates quotes are generated on',
    }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the subscription that created the recurring quote',
    }),
  ),
  vendor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the vendor linked to the recurring quote; empty if none',
    }),
  ),
})

export type RecurringQuote = Schema.Schema.Type<typeof RecurringQuoteSchema>

export const ProjectRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Project name',
    jsonSchemaExamples: ['Website Redesign Project'],
  }),
  client_id: Schema.String.annotate({
    description: 'The hashed ID of the client',
    jsonSchemaExamples: ['D2J234DFA'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Project description',
      jsonSchemaExamples: ['Complete redesign of company website'],
    }),
  ),
  budgeted_hours: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Budgeted hours for the project',
      jsonSchemaExamples: [120.5],
    }),
  ),
  task_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Hourly rate for tasks in this project',
      jsonSchemaExamples: [75],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Due date for the project', jsonSchemaExamples: ['2024-03-31'] }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 1',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 2',
      jsonSchemaExamples: ['Custom value 2'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 3',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom field value 4',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the project is deleted',
      jsonSchemaExamples: [false],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when project was archived',
      jsonSchemaExamples: [1640995200],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Project color for UI display',
      jsonSchemaExamples: ['#FF5733'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type ProjectRequest = Schema.Schema.Type<typeof ProjectRequestSchema>

export const ProductBulkActionSchema = Schema.Struct({
  action: Schema.String.annotate({
    description: 'The action to perform ie. archive / restore / delete / set_tax_id',
    jsonSchemaExamples: ['archive'],
  }),
  ids: Schema.Array(
    Schema.String.annotate({
      description: 'string array of client hashed ids',
      jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
    }),
  ),
  tax_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      jsonSchemaExamples: ['1'],
    }),
  ),
})

export type ProductBulkAction = Schema.Schema.Type<typeof ProductBulkActionSchema>

export const FillableInvoiceSchema = Schema.Struct({
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The assigned user's hashed ID",
      jsonSchemaExamples: ['a1b2c3d4'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client's hashed ID",
      jsonSchemaExamples: ['x1y2z3a4'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique alphanumeric invoice number for each invoice per company',
      jsonSchemaExamples: ['INV_101'],
    }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase order number associated with the invoice',
      jsonSchemaExamples: ['PO12345'],
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The terms and conditions for the invoice',
      jsonSchemaExamples: ['Net 30'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public notes visible to the client on the invoice',
      jsonSchemaExamples: ['Thank you for your business.'],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Private notes for internal use only',
      jsonSchemaExamples: ['Client is a slow payer.'],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The footer text displayed on the invoice',
      jsonSchemaExamples: ['Authorized Signature'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First custom value for additional information',
      jsonSchemaExamples: ['Project ABC'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Second custom value for additional information',
      jsonSchemaExamples: ['Department XYZ'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Third custom value for additional information',
      jsonSchemaExamples: ['Location 123'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fourth custom value for additional information',
      jsonSchemaExamples: ['Currency USD'],
    }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the first tax applied to the invoice',
      jsonSchemaExamples: ['VAT'],
    }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the second tax applied to the invoice',
      jsonSchemaExamples: ['GST'],
    }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rate of the first tax applied to the invoice',
      jsonSchemaExamples: [10],
    }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rate of the second tax applied to the invoice',
      jsonSchemaExamples: [5],
    }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the third tax applied to the invoice',
      jsonSchemaExamples: ['PST'],
    }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rate of the third tax applied to the invoice',
      jsonSchemaExamples: [8],
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The discount applied to the invoice',
      jsonSchemaExamples: [10],
    }),
  ),
  partial: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The partial amount applied to the invoice',
      jsonSchemaExamples: [20],
    }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the discount applied is a fixed amount or a percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the tax rates applied to the invoice are inclusive or exclusive',
      jsonSchemaExamples: [true],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the invoice was issued',
      jsonSchemaExamples: ['1994-07-30'],
    }),
  ),
  partial_due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date for the partial payment',
      jsonSchemaExamples: ['1994-08-15'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The due date for the invoice',
      jsonSchemaExamples: ['1994-08-30'],
    }),
  ),
  custom_surcharge1: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'First custom surcharge applied to the invoice',
      jsonSchemaExamples: [10],
    }),
  ),
  custom_surcharge2: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Second custom surcharge applied to the invoice',
      jsonSchemaExamples: [15],
    }),
  ),
  custom_surcharge3: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Third custom surcharge applied to the invoice',
      jsonSchemaExamples: [5],
    }),
  ),
  custom_surcharge4: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Fourth custom surcharge applied to the invoice',
      jsonSchemaExamples: [20],
    }),
  ),
})

export type FillableInvoice = Schema.Schema.Type<typeof FillableInvoiceSchema>

export const CreditRequestSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user hashed id',
      jsonSchemaExamples: ['AxP7K9nY5z'],
    }),
  ),
  assigned_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The assigned user hashed id',
      jsonSchemaExamples: ['Bw2M8vR4qL'],
    }),
  ),
  client_id: Schema.String.annotate({
    description: 'The client hashed id',
    jsonSchemaExamples: ['Ht5N9cX3jK'],
  }),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit number - is a unique alpha numeric number per credit per company',
      jsonSchemaExamples: ['INV-2024-0001'],
    }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The purchase order associated with this credit',
      jsonSchemaExamples: ['PO-2024-0123'],
    }),
  ),
  terms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit terms',
      jsonSchemaExamples: ['Net 30 - Payment is due within 30 days of credit date'],
    }),
  ),
  public_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public notes of the credit',
      jsonSchemaExamples: [
        'Thank you for your business. Please include credit number with payment.',
      ],
    }),
  ),
  private_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The private notes of the credit',
      jsonSchemaExamples: ['Client requested expedited delivery - premium rates apply'],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit footer notes',
      jsonSchemaExamples: ['Payment accepted via bank transfer or credit card'],
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Department: Sales'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Region: North America'],
    }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Contract: C-2024-156'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom field value',
      jsonSchemaExamples: ['Priority: High'],
    }),
  ),
  tax_name1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['VAT'] }),
  ),
  tax_name2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
  ),
  tax_rate1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [20] }),
  ),
  tax_rate2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [5] }),
  ),
  tax_name3: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['State Tax'] }),
  ),
  tax_rate3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The tax rate', jsonSchemaExamples: [8.5] }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'An array of objects which define the line items of the credit',
    }),
  ),
  invitations: Schema.optionalKey(
    Schema.Array(CreditInvitationRequestSchema).annotate({
      description: 'An array of objects which define the invitations of the credit',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The credit discount, can be an amount or a percentage',
      jsonSchemaExamples: [15],
    }),
  ),
  partial: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [250] }),
  ),
  is_amount_discount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag determining if the discount is an amount or a percentage',
      jsonSchemaExamples: [true],
    }),
  ),
  uses_inclusive_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      jsonSchemaExamples: [true],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The credit Date', jsonSchemaExamples: ['2024-03-15'] }),
  ),
  partial_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The due date for the deposit/partial amount',
      jsonSchemaExamples: ['2024-03-29'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The due date of the credit', jsonSchemaExamples: ['2024-04-14'] }),
  ),
  custom_surcharge1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [25] }),
  ),
  custom_surcharge2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [35] }),
  ),
  custom_surcharge3: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [45] }),
  ),
  custom_surcharge4: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [55] }),
  ),
  custom_surcharge_tax1: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax2: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax3: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  custom_surcharge_tax4: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggles charging taxes on custom surcharge amounts',
      jsonSchemaExamples: [true],
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project associated with this credit',
      jsonSchemaExamples: ['Opnel5aKBz'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export type CreditRequest = Schema.Schema.Type<typeof CreditRequestSchema>

export const UserRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hashed id of the user',
      jsonSchemaExamples: ['Opnel5aKBz'],
      readOnly: true,
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the user',
      jsonSchemaExamples: ['Brad'],
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the user',
      jsonSchemaExamples: ['Pitt'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The users email address',
      jsonSchemaExamples: ['brad@pitt.com'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The users phone number',
      jsonSchemaExamples: ['555-1233-23232'],
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The users sign off signature',
      jsonSchemaExamples: ['Have a nice day!'],
    }),
  ),
  oauth_provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The oauth entity id',
      jsonSchemaExamples: ['google'],
      readOnly: true,
    }),
  ),
  language_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language id of the user',
      jsonSchemaExamples: ['1'],
    }),
  ),
  verified_phone_number: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag if the user has their phone verified. Required to settings up 2FA',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  has_password: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the user has a password',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  last_confirmed_email_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last confirmed email address of the user',
      jsonSchemaExamples: ['bob@gmail.com'],
      readOnly: true,
    }),
  ),
  custom_value1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom value',
      jsonSchemaExamples: ['Custom value 1'],
    }),
  ),
  custom_value2: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom value', jsonSchemaExamples: ['$1000'] }),
  ),
  custom_value3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom value',
      jsonSchemaExamples: ['Custom value 3'],
    }),
  ),
  custom_value4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom value',
      jsonSchemaExamples: ['Custom value 4'],
    }),
  ),
  is_deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag determining if the user has been deleted',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  google_2fa_secret: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user has two factor authentication enabled',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  passkey_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag if passkey auth is enabled for this user',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  passkey_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of registered passkeys for this user',
      jsonSchemaExamples: [2],
      readOnly: true,
    }),
  ),
  oauth_user_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Masked as *** when an OAuth token is stored, otherwise an empty string',
      jsonSchemaExamples: ['***'],
    }),
  ),
  user_logged_in_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether to send login notifications',
      jsonSchemaExamples: [true],
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  company_user: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The company user of the user in the current company, returned with include=company_user',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the user was created, as a Unix timestamp in seconds',
    }),
  ),
  email_verified_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
    }),
  ),
  last_login: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
    }),
  ),
  referral_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code that new accounts sign up with to be counted as referred by this user',
    }),
  ),
  referral_meta: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The number of accounts the user referred, by plan: free, pro and enterprise',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The user's settings, currently calendar_connection with the status and email of the connected calendar",
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the user was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export type UserRef = Schema.Schema.Type<typeof UserRefSchema>

export const UserRequestSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    avatar: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The users avatar',
        jsonSchemaExamples: ['https://url.to.your/avatar.png'],
      }),
    ),
    accepted_terms_version: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The version of the invoice ninja terms that has been accepted by the user',
        jsonSchemaExamples: ['1.0.1'],
      }),
    ),
    oauth_user_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The provider id of the oauth entity',
        jsonSchemaExamples: ['jkhasdf789as6f675sdf768sdfs'],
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
})().annotate({
  description:
    'The user fields a request can send: the User fields, plus inputs the API accepts but does not return',
})

export type UserRequest = Schema.Schema.Type<typeof UserRequestSchema>

export const CompanyUserSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user permissions for this company in a comma separated list',
      jsonSchemaExamples: ['create_invoice,create_client,view_client'],
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Settings that are used for the flutter applications to store user preferences / metadata',
      readOnly: true,
    }),
  ),
  react_settings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Dedicated settings object for the react web application',
      readOnly: true,
    }),
  ),
  flutter_settings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
      readOnly: true,
    }),
  ),
  is_owner: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the user owns this company',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  is_admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the user is the admin of this company',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the users access to this company has been locked',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The last time the record was modified, format Unix Timestamp',
      jsonSchemaExamples: [1231232312321],
    }),
  ),
  account: Schema.optionalKey(AccountSchema),
  company: Schema.optionalKey(CompanySchema),
  user: Schema.optionalKey(UserRefSchema),
  token: Schema.optionalKey(CompanyTokenSchema),
  archived_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When the company user was created, as a Unix timestamp in seconds',
    }),
  ),
  ninja_portal_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the Invoice Ninja account portal' }),
  ),
  notifications: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The notification preferences of the user in this company',
    }),
  ),
  permissions_updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
    }),
  ),
})

export type CompanyUser = Schema.Schema.Type<typeof CompanyUserSchema>

export const ExpenseRequestSchema = (() => {
  const M0 = ExpenseSchema
  const M1 = Schema.Struct({
    purchase_order_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the associated purchase order',
        jsonSchemaExamples: ['Opnel5aKBz'],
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
})().annotate({
  description:
    'The expense fields a request can send: the Expense fields, plus inputs the API accepts but does not return',
})

export type ExpenseRequest = Schema.Schema.Type<typeof ExpenseRequestSchema>

export const InvoicePaymentScheduleRequestSchema = Schema.Struct({
  next_run: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  frequency_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
    }),
  ),
  remaining_cycles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Required with frequency_id.' }),
  ),
  parameters: Schema.Struct({
    auto_bill: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    schedule: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          amount: Schema.Number,
          is_amount: Schema.Boolean,
        }),
      ),
    ),
  }),
  schedule: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        amount: Schema.Number,
        is_amount: Schema.Boolean,
      }),
    ).annotate({
      description:
        'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
    }),
  ),
}).annotate({
  description:
    'Supply frequency_id with remaining_cycles, or explicit schedule entries. The server supplies parameters.invoice_id from the route and normalizes the schedule.',
})

export type InvoicePaymentScheduleRequest = Schema.Schema.Type<
  typeof InvoicePaymentScheduleRequestSchema
>

export const TaskSortRequestSchema = Schema.Struct({
  status_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Hashed task status ids in their new order; each status gets its position as status_order',
      jsonSchemaExamples: [['Wpmbk5ezJn', 'Opnel5aKBz']],
    }),
  ),
  task_ids: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description:
      'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
    jsonSchemaExamples: [{ Wpmbk5ezJn: ['D2J234DFA', 'E3K345EFB'], Opnel5aKBz: ['F4L456FGC'] }],
  }),
})

export type TaskSortRequest = Schema.Schema.Type<typeof TaskSortRequestSchema>

export const RecurringExpenseRequestSchema = (() => {
  const M0 = RecurringExpenseSchema
  const M1 = Schema.Struct({
    next_send_date_client: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description: 'The next scheduled send date for the client',
        jsonSchemaExamples: ['2024-12-31'],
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
})().annotate({
  description:
    'The recurring expense fields a request can send: the RecurringExpense fields, plus inputs the API accepts but does not return',
})

export type RecurringExpenseRequest = Schema.Schema.Type<typeof RecurringExpenseRequestSchema>

export const DocumentUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  is_public: Schema.optionalKey(Schema.Boolean),
})

export type DocumentUpdateRequest = Schema.Schema.Type<typeof DocumentUpdateRequestSchema>

export const EntityEmailHistoryRequestSchema = Schema.Struct({
  entity: Schema.Literals(['invoice', 'quote', 'credit', 'recurring_invoice', 'purchase_order']),
  entity_id: Schema.String.annotate({
    description: 'Entity hashed ID belonging to the authenticated company.',
  }),
})

export type EntityEmailHistoryRequest = Schema.Schema.Type<typeof EntityEmailHistoryRequestSchema>

export const XAPISECRETParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['password'] })
export const XRequestedWithParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['XMLHttpRequest'],
})
export const XAPITOKENParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] })
export const XAPIPASSWORDParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['supersecretpassword'],
})
export const BankIntegrationIncludeParamsSchema = Schema.String
export const ClientIncludeParamsSchema = Schema.String
export const ActivityIncludeParamsSchema = Schema.String
export const LoginIncludeParamsSchema = Schema.String
export const PerPageMetaParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ jsonSchemaExamples: [20] })
export const PageMetaParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ jsonSchemaExamples: [1] })
export const IncludeParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })
export const IncludeStaticParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['include_static=true'],
})
export const ClearCacheParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['clear_cache=true'],
})
export const IndexParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['user'] })
export const ApiVersionParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .annotate({ jsonSchemaExamples: [1] })
export const SortClientsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['name|desc', 'balance|asc']] })
export const SortInvoicesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['number|asc', 'balance|desc']] })
export const SortQuotesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['number|asc', 'id|desc']] })
export const SortPaymentsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['date|desc', 'amount|asc']] })
export const SortProductsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['product_key|asc', 'id|desc']] })
export const SortRecurringInvoicesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['number|asc', 'next_send_date|desc']] })
export const SortLocationsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['name|desc']] })
export const SortProjectsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['name|asc', 'due_date|desc']] })
export const SortCreditsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['number|asc', 'balance|desc']] })
export const SortVendorsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['name|asc', 'id|desc']] })
export const SortTasksParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['due_date|asc', 'id|desc']] })
export const SortPurchaseOrdersParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['number|asc', 'date|desc']] })
export const SortBankIntegrationsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['id|desc']] })
export const SortBankTransactionsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['date|desc', 'amount|asc']] })
export const SortBankTransactionRulesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['id|desc']] })
export const SortCompanyGatewaysParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['label|asc']] })
export const SortDesignsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['name|asc']] })
export const SortDocumentsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['created_at|desc']] })
export const SortExpenseCategoriesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['name|asc']] })
export const SortExpensesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['date|desc', 'amount|asc']] })
export const SortGroupSettingsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['id|desc']] })
export const SortPaymentTermsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['number_of_days|asc']] })
export const SortRecurringExpensesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['next_send_date|asc']] })
export const SortRecurringQuotesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['number|asc']] })
export const SortSubscriptionsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['created_at|desc']] })
export const SortSystemLogsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['created_at|desc']] })
export const SortTaskStatusesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['sort_order|asc']] })
export const SortTaxRatesParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['name|asc']] })
export const SortTokensParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['name|asc']] })
export const SortUsersParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['first_name|asc', 'email|asc']] })
export const SortWebhooksParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['created_at|desc']] })
export const StatusParamsSchema = Schema.String
export const ClientIdParamsSchema = Schema.String
export const CreatedAtParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const UpdatedAtParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const IsDeletedParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const VendorIdParamsSchema = Schema.String
export const FilterDeletedClientsParamsSchema = Schema.String

export const XMINIMUMCLIENTVERSIONHeaderSchema = Schema.String
export const XRateLimitRemainingHeaderSchema = Schema.Number.check(Schema.isInt())
export const XRateLimitLimitHeaderSchema = Schema.Number.check(Schema.isInt())

export const _400Response = {
  description: 'Invalid user input',
  content: { 'application/json': { schema: InvalidInputErrorSchema } },
}
export const _401Response = {
  description: 'Authentication error',
  content: { 'application/json': { schema: AuthenticationErrorSchema } },
}
export const _403Response = {
  description: 'Authorization error',
  content: { 'application/json': { schema: AuthorizationErrorSchema } },
}
export const _422Response = {
  description: 'Validation error',
  content: { 'application/json': { schema: ValidationErrorSchema } },
}
export const _429Response = {
  description: 'Rate Limit Exceeded',
  content: { 'application/json': { schema: RateLimiterErrorSchema } },
}
export const DefaultResponse = {
  description: 'Unexpected Error',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const postApiV1LoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String),
      include_static: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['include_static=true'] }),
      ),
      clear_cache: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['clear_cache=true'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-secret': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
      ),
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: 'The users email address.',
        jsonSchemaExamples: ['demo@invoiceninja.com'],
      }),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The user password. Optional when performing passkey passwordless login.',
          jsonSchemaExamples: ['Password0'],
        }),
      ),
      one_time_password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The one time password if 2FA is enabled',
          jsonSchemaExamples: ['123456'],
        }),
      ),
      passkey_challenge_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Challenge token returned by passkey login options or second-factor challenge.',
          jsonSchemaExamples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'],
        }),
      ),
      passkey_authentication: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'WebAuthn assertion payload.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CompanyUserSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const getApiV1ActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ActivitySchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const getApiV1ActivitiesDownloadEntityActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ activity_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1ActivitiesEntityHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            user: Schema.optionalKey(Schema.Unknown),
            invoice: Schema.optionalKey(Schema.Unknown),
            client: Schema.optionalKey(Schema.Unknown),
            activity_type_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            id: Schema.optionalKey(Schema.String),
            hashed_id: Schema.optionalKey(Schema.String),
            notes: Schema.optionalKey(Schema.String),
            created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            ip: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const postApiV1ActivitiesNotesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ActivitySchema) })),
})

export const postApiV1PasskeysLoginOptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({ jsonSchemaExamples: ['demo@invoiceninja.com'] }),
    }),
  ),
})

export const getApiV1SettingsPasskeysHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
  ),
})

export const postApiV1SettingsPasskeysHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      challenge_token: Schema.String,
      credential: Schema.Unknown,
      name: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiV1SettingsPasskeysOptionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
  ),
})

export const deleteApiV1SettingsPasskeysPasskeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ passkey: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }) }),
  ),
})

export const postApiV1RefreshHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated_at: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      include_static: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['include_static=true'] }),
      ),
      clear_cache: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['clear_cache=true'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      updated_at: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Return only data changed since this Unix timestamp; 0 or absent returns everything',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CompanyUserSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1YodleeRefreshHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreditSchema),
})

export const getApiV1BankIntegrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      rows: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['id|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(BankIntegrationSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1BankIntegrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankIntegrationSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
  ),
})

export const getApiV1BankIntegrationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
  ),
})

export const putApiV1BankIntegrationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankIntegrationSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
  ),
})

export const deleteApiV1BankIntegrationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
  ),
})

export const getApiV1BankIntegrationsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
  ),
})

export const getApiV1BankIntegrationsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) }),
  ),
})

export const postApiV1BankIntegrationsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(BankIntegrationSchema)) }),
  ),
})

export const postApiV1BankIntegrationsRefreshAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BankIntegrationSchema),
})

export const postApiV1BankIntegrationsRemoveAccountAccIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ acc_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BankIntegrationSchema),
})

export const postApiV1BankIntegrationsGetTransactionsAccIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ acc_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BankIntegrationSchema),
})

export const getApiV1BankTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      rows: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['date|desc', 'amount|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(BankTransactionSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1BankTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransactionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
  ),
})

export const getApiV1BankTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
  ),
})

export const putApiV1BankTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransactionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
  ),
})

export const deleteApiV1BankTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
  ),
})

export const getApiV1BankTransactionsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
  ),
})

export const getApiV1BankTransactionsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) }),
  ),
})

export const postApiV1BankTransactionsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(BankTransactionSchema)) }),
  ),
})

export const postApiV1BankTransactionsMatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      transactions: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The hashed id of the bank transaction' }),
          invoice_ids: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Comma separated hashed invoice ids to pay with a credit transaction',
            }),
          ),
          payment_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The hashed id of an existing payment to link',
            }),
          ),
          expense_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Comma separated hashed ids of existing expenses to link to a debit transaction',
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The hashed vendor id for the expense created from a debit transaction',
            }),
          ),
          ninja_category_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The hashed expense category id for the created expense',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The hashed client id for the created expense',
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The hashed project id for the created expense',
            }),
          ),
          should_be_invoiced: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the created expense should be invoiced',
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(BankTransactionSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const getApiV1BankTransactionRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      rows: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['id|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(BankTransactionRuleSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1BankTransactionRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransactionRuleSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
  ),
})

export const getApiV1BankTransactionRulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
  ),
})

export const putApiV1BankTransactionRulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransactionRuleSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
  ),
})

export const deleteApiV1BankTransactionRulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
  ),
})

export const getApiV1BankTransactionRulesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
  ),
})

export const getApiV1BankTransactionRulesCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
  ),
})

export const postApiV1BankTransactionRulesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(BankTransactionRuleSchema)) }),
  ),
})

export const postApiV1ChartsTotalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      rows: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_range: Schema.optionalKey(
        Schema.Literals([
          'last7_days',
          'last30_days',
          'last365_days',
          'this_month',
          'last_month',
          'this_quarter',
          'last_quarter',
          'this_year',
          'last_year',
          'all_time',
          'custom',
        ]).annotate({
          description:
            'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
        }),
      ),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2026-01-01'] }),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2026-12-31'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        currencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        start_date: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['currencies', 'start_date', 'end_date'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
        ),
      ),
    ),
  ),
})

export const postApiV1ChartsTotalsV2Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        currencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        start_date: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['currencies', 'start_date', 'end_date'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
        ),
      ),
    ),
  ),
})

export const postApiV1ChartsChartSummaryV2Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        start_date: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['start_date', 'end_date'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
        ),
      ),
    ),
  ),
})

export const postApiV1ChartsCalculatedFieldsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Number),
})

export const getApiV1ClientGatewayTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ClientGatewayTokenSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1ClientGatewayTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClientGatewayTokenRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
  ),
})

export const getApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
  ),
})

export const putApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClientGatewayTokenRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
  ),
})

export const deleteApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
  ),
})

export const getApiV1ClientGatewayTokensIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
  ),
})

export const getApiV1ClientGatewayTokensCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
  ),
})

export const getApiV1CompaniesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CompanySchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1CompaniesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CompanyUserSchema)) }),
  ),
})

export const getApiV1CompaniesCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })),
})

export const getApiV1CompaniesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })),
})

export const putApiV1CompaniesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompanyRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })),
})

export const deleteApiV1CompaniesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })),
})

export const getApiV1CompaniesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })),
})

export const postApiV1CompaniesIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })),
})

export const postApiV1CompaniesCompanyDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })),
})

export const postApiV1CompaniesCurrentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })),
})

export const getApiV1CompanyGatewaysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['label|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CompanyGatewaySchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1CompanyGatewaysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompanyGatewaySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
  ),
})

export const getApiV1CompanyGatewaysCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
  ),
})

export const getApiV1CompanyGatewaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
  ),
})

export const putApiV1CompanyGatewaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompanyGatewaySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
  ),
})

export const deleteApiV1CompanyGatewaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
  ),
})

export const getApiV1CompanyGatewaysIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
  ),
})

export const postApiV1CompanyGatewaysBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CompanyGatewaySchema)) }),
  ),
})

export const getApiV1CompanyLedgerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CompanyLedgerSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1ConnectedAccountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      include_static: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['include_static=true'] }),
      ),
      clear_cache: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['clear_cache=true'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getApiV1DesignsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['name|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DesignSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1DesignsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DesignSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })),
})

export const getApiV1DesignsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })),
})

export const putApiV1DesignsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DesignSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })),
})

export const deleteApiV1DesignsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })),
})

export const getApiV1DesignsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })),
})

export const getApiV1DesignsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })),
})

export const postApiV1DesignsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(DesignSchema)) }),
  ),
})

export const getApiV1DocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DocumentSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1EmailsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      subject: Schema.optionalKey(Schema.String.annotate({ description: 'The email subject' })),
      body: Schema.optionalKey(Schema.String.annotate({ description: 'The email body' })),
      entity: Schema.String.annotate({ description: 'The entity name' }),
      entity_id: Schema.String.annotate({ description: 'The entity_id' }),
      cc_email: Schema.optionalKey(
        Schema.String.annotate({
          description: "The email address of a user to be CC'd on the email",
        }),
      ),
      template: Schema.Literals([
        'email_template_invoice',
        'email_template_quote',
        'email_template_credit',
        'email_template_payment',
        'email_template_payment_partial',
        'email_template_statement',
        'email_template_reminder1',
        'email_template_reminder2',
        'email_template_reminder3',
        'email_template_reminder_endless',
        'email_template_custom1',
        'email_template_custom2',
        'email_template_custom3',
        'email_template_purchase_order',
        'email_quote_template_reminder1',
      ]).annotate({
        description: 'The template required',
        jsonSchemaExamples: ['email_template_invoice'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const getApiV1ExpenseCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['name|asc']] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ExpenseCategorySchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1ExpenseCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExpenseCategorySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
  ),
})

export const getApiV1ExpenseCategoriesCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
  ),
})

export const getApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
  ),
})

export const putApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExpenseCategorySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
  ),
})

export const deleteApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
  ),
})

export const getApiV1ExpenseCategoriesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) }),
  ),
})

export const postApiV1ExpenseCategoriesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ExpenseCategorySchema)) }),
  ),
})

export const getApiV1ExpensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['date|desc', 'amount|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ExpenseSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1ExpensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExpenseRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })),
})

export const getApiV1ExpensesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })),
})

export const putApiV1ExpensesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExpenseRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })),
})

export const deleteApiV1ExpensesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })),
})

export const getApiV1ExpensesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })),
})

export const getApiV1ExpensesCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })),
})

export const postApiV1ExpensesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ExpenseSchema)) }),
  ),
})

export const postApiV1ExpensesIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })),
})

export const postApiV1ExportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1GroupSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['id|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(GroupSettingSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1GroupSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupSettingSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
  ),
})

export const getApiV1GroupSettingsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
  ),
})

export const getApiV1GroupSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
  ),
})

export const putApiV1GroupSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupSettingSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
  ),
})

export const deleteApiV1GroupSettingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
  ),
})

export const getApiV1GroupSettingsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
  ),
})

export const postApiV1GroupSettingsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(GroupSettingSchema)) }),
  ),
})

export const postApiV1GroupSettingsIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) }),
  ),
})

export const postApiV1PreimportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      import_type: Schema.String.annotate({
        description: 'The type of import being performed',
        jsonSchemaExamples: ['invoice'],
      }),
      'files[invoice]': Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'CSV file for invoices' }),
      ),
      'files[client]': Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'CSV file for clients' }),
      ),
      'files[product]': Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'CSV file for products' }),
      ),
      'files[payment]': Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'CSV file for payments' }),
      ),
      'files[vendor]': Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'CSV file for vendors' }),
      ),
      'files[expense]': Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'CSV file for expenses' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      hash: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique reference to the uploaded file(s), required for the subsequent import call.',
          jsonSchemaExamples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
        }),
      ),
      mappings: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            available: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'System fields available for mapping.',
                jsonSchemaExamples: [
                  ['invoice.number', 'invoice.amount', 'client.name', 'item.quantity', 'item.cost'],
                ],
              }),
            ),
            headers: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.String)).annotate({
                description:
                  'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
                jsonSchemaExamples: [
                  [
                    ['Client Name', 'Invoice Number', 'Amount'],
                    ['Acme Corp', 'INV-001', '1500.00'],
                  ],
                ],
              }),
            ),
            hints: Schema.optionalKey(
              Schema.Array(Schema.NullOr(Schema.Number.check(Schema.isInt()))).annotate({
                description:
                  'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
                jsonSchemaExamples: [[4, 0, 2]],
              }),
            ),
          }),
        ).annotate({
          description:
            'An object keyed by entity type containing field mapping data for each uploaded CSV.',
        }),
      ),
    }),
  ),
})

export const postApiV1ImportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      hash: Schema.String.annotate({
        description: 'The unique file reference returned by the preimport endpoint.',
        jsonSchemaExamples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
      }),
      import_type: Schema.String.annotate({
        description: 'The source format of the import.',
        jsonSchemaExamples: ['csv'],
      }),
      skip_header: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description:
          'When true, the first row of the CSV is treated as a header row and skipped during import.',
        jsonSchemaExamples: [true],
      }),
      column_map: Schema.Record(
        Schema.String,
        Schema.Struct({
          mapping: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
              jsonSchemaExamples: [
                {
                  '0': 'client.name',
                  '1': 'client.email',
                  '2': '',
                  '3': 'invoice.number',
                  '4': 'invoice.amount',
                },
              ],
            }),
          ),
        }),
      ).annotate({
        description:
          'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            "Your import has started, we'll send you an email once it completes.",
          ],
        }),
      ),
    }),
  ),
})

export const postApiV1ImportJsonHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1ConfirmPurchaseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1ProcessWebhookHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1ClaimLicenseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ license_key: Schema.String, product_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1LogoutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1CompaniesPurgeCompanyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1CompaniesPurgeSaveSettingsCompanyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1OneTimeTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      context: Schema.String.annotate({
        description: 'What the token is for, stored with it and returned when it is redeemed',
      }),
      platform: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['flutter_native', 'flutter_web', 'react'])).annotate({
          description: 'The client app requesting the token',
        }),
      ),
      institution_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Bank institution id, for bank integration tokens' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.optionalKey(Schema.String) })),
})

export const getApiV1PaymentTermsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['number_of_days|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(PaymentTermSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1PaymentTermsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentTermSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
  ),
})

export const getApiV1PaymentTermsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
  ),
})

export const getApiV1PaymentTermsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
  ),
})

export const putApiV1PaymentTermsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentTermSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
  ),
})

export const deleteApiV1PaymentTermsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
  ),
})

export const getApiV1PaymentTermsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) }),
  ),
})

export const postApiV1PaymentTermsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(PaymentTermSchema)) }),
  ),
})

export const getApiV1PingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_name: Schema.optionalKey(Schema.String),
      user_name: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1HealthCheckHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      system_health: Schema.optionalKey(Schema.Boolean),
      extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      php_version: Schema.optionalKey(
        Schema.Struct({
          minimum_php_version: Schema.optionalKey(Schema.String),
          current_php_version: Schema.optionalKey(Schema.String),
          current_php_cli_version: Schema.optionalKey(Schema.String),
          is_okay: Schema.optionalKey(Schema.Boolean),
          memory_limit: Schema.optionalKey(Schema.String),
        }),
      ),
      env_writable: Schema.optionalKey(Schema.Boolean),
      simple_db_check: Schema.optionalKey(Schema.Boolean),
      cache_enabled: Schema.optionalKey(Schema.Boolean),
      phantom_enabled: Schema.optionalKey(Schema.Boolean),
      exec: Schema.optionalKey(Schema.Boolean),
      open_basedir: Schema.optionalKey(Schema.Boolean),
      mail_mailer: Schema.optionalKey(Schema.String),
      flutter_renderer: Schema.optionalKey(Schema.String),
      pdf_engine: Schema.optionalKey(Schema.String),
      queue: Schema.optionalKey(Schema.String),
      queue_data: Schema.optionalKey(
        Schema.Struct({
          failed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          last_error: Schema.optionalKey(Schema.String),
        }),
      ),
      jobs_pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      trailing_slash: Schema.optionalKey(Schema.Boolean),
      file_permissions: Schema.optionalKey(Schema.String),
      exchange_rate_api_not_configured: Schema.optionalKey(Schema.Boolean),
      api_version: Schema.optionalKey(Schema.String),
      is_docker: Schema.optionalKey(Schema.Boolean),
      pending_migrations: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1LastErrorHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ last_error: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1PostmarkWebhookHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreditSchema),
})

export const postApiV1PreviewHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity: Schema.optionalKey(
        Schema.Literals(['invoice', 'quote', 'credit', 'recurring_invoice']).annotate({
          description: 'The entity type to render',
        }),
      ),
      entity_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The hashed id of the entity to render; -1 or absent renders a blank entity',
        }),
      ),
      design: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        }),
      ),
    }),
  ),
})

export const postApiV1PreviewPurchaseOrderHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity: Schema.optionalKey(
        Schema.Literal('purchase_order').annotate({ description: 'The entity type to render' }),
      ),
      entity_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
        }),
      ),
      design: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        }),
      ),
    }),
  ),
})

export const getApiV1RecurringExpensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['next_send_date|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(RecurringExpenseSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1RecurringExpensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RecurringExpenseRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
  ),
})

export const getApiV1RecurringExpensesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
  ),
})

export const putApiV1RecurringExpensesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RecurringExpenseRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
  ),
})

export const deleteApiV1RecurringExpensesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
  ),
})

export const getApiV1RecurringExpensesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
  ),
})

export const getApiV1RecurringExpensesCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
  ),
})

export const postApiV1RecurringExpensesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(RecurringExpenseSchema)) }),
  ),
})

export const postApiV1RecurringExpensesIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
  ),
})

export const getApiV1RecurringQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['number|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(RecurringQuoteSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1RecurringQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RecurringQuoteSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
  ),
})

export const getApiV1RecurringQuotesCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
  ),
})

export const getApiV1RecurringQuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
  ),
})

export const putApiV1RecurringQuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RecurringQuoteSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
  ),
})

export const deleteApiV1RecurringQuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
  ),
})

export const getApiV1RecurringQuotesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
  ),
})

export const postApiV1RecurringQuotesIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) }),
  ),
})

export const postApiV1RecurringQuotesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(RecurringQuoteSchema)) }),
  ),
})

export const postApiV1ReportsContactsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsCreditsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsExpensesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsInvoiceItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsProductSalesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsProfitlossHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsQuoteItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsRecurringInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsActivitiesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsClientContactsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsArDetailReportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsArSummaryReportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsClientBalanceReportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsClientSalesReportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsTaxSummaryReportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsTaxPeriodReportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsUserSalesReportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsProjectsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericReportSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsPreviewHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiV1ExportsPreviewHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiV1SelfUpdateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-api-password': Schema.String.annotate({ jsonSchemaExamples: ['supersecretpassword'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1SelfUpdateCheckVersionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const getApiV1StaticsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      industries: Schema.optionalKey(Schema.Array(TagAssignmentSchema)),
      countries: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            capital: Schema.optionalKey(Schema.NullOr(Schema.String)),
            citizenship: Schema.optionalKey(Schema.String),
            country_code: Schema.optionalKey(Schema.String),
            currency: Schema.optionalKey(Schema.NullOr(Schema.String)),
            currency_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
            currency_sub_unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
            full_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            iso_3166_2: Schema.optionalKey(Schema.String),
            iso_3166_3: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            region_code: Schema.optionalKey(Schema.String),
            sub_region_code: Schema.optionalKey(Schema.String),
            eea: Schema.optionalKey(Schema.Boolean),
            swap_postal_code: Schema.optionalKey(Schema.Boolean),
            swap_currency_symbol: Schema.optionalKey(Schema.Boolean),
            thousand_separator: Schema.optionalKey(Schema.String),
            decimal_separator: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      payment_types: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            gateway_type_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          }),
        ),
      ),
      languages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            locale: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      currencies: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            symbol: Schema.optionalKey(Schema.String),
            precision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            thousand_separator: Schema.optionalKey(Schema.String),
            decimal_separator: Schema.optionalKey(Schema.String),
            code: Schema.optionalKey(Schema.String),
            swap_currency_symbol: Schema.optionalKey(Schema.Boolean),
            exchange_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      sizes: Schema.optionalKey(Schema.Array(TagAssignmentSchema)),
      datetime_formats: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            format: Schema.optionalKey(Schema.String),
            format_moment: Schema.optionalKey(Schema.String),
            format_dart: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      gateways: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            provider: Schema.optionalKey(Schema.String),
            visible: Schema.optionalKey(Schema.Boolean),
            sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            site_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            is_offsite: Schema.optionalKey(Schema.Boolean),
            is_secure: Schema.optionalKey(Schema.Boolean),
            fields: Schema.optionalKey(Schema.String),
            default_gateway_type_id: Schema.optionalKey(Schema.String),
            created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            options: Schema.optionalKey(Schema.Unknown),
          }),
        ),
      ),
      timezones: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            location: Schema.optionalKey(Schema.String),
            utc_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      date_formats: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            format: Schema.optionalKey(Schema.String),
            format_moment: Schema.optionalKey(Schema.String),
            format_dart: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      templates: Schema.optionalKey(
        Schema.Struct({
          invoice: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          quote: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          payment: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          payment_failed: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          quote_reminder1: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          reminder1: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          reminder2: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          reminder3: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          reminder_endless: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          statement: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          purchase_order: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
          partial_payment: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.optionalKey(Schema.String),
              body: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      bulk_updates: Schema.optionalKey(
        Schema.Struct({
          client: Schema.optionalKey(Schema.Array(Schema.String)),
          expense: Schema.optionalKey(Schema.Array(Schema.String)),
          recurring_invoice: Schema.optionalKey(Schema.Array(Schema.String)),
          task: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
      license_key: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Literal(false)]).annotate({
          description: 'Self-hosted only: the configured license key, or false when none is set',
        }),
      ),
    }),
  ),
})

export const getApiV1SubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(SubscriptionSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1SubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
  ),
})

export const getApiV1SubscriptionsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
  ),
})

export const getApiV1SubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
  ),
})

export const putApiV1SubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
  ),
})

export const deleteApiV1SubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
  ),
})

export const getApiV1SubscriptionsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) }),
  ),
})

export const postApiV1SubscriptionsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(SubscriptionSchema)) }),
  ),
})

export const getApiV1SchedulerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1SupportMessagesSendHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String.annotate({ description: 'The support message' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.String.annotate({ description: 'Server response', jsonSchemaExamples: ['success'] }),
    ),
  ),
})

export const getApiV1SystemLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(SystemLogSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const getApiV1SystemLogsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SystemLogSchema),
})

export const getApiV1TaskSchedulersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskSchedulerSchema)) }),
  ),
})

export const postApiV1TaskSchedulersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-secret': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
      ),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskSchedulerSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
  ),
})

export const getApiV1TaskSchedulersCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
  ),
})

export const getApiV1TaskSchedulersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
  ),
})

export const putApiV1TaskSchedulersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-secret': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['password'] }),
      ),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskSchedulerSchemaSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
  ),
})

export const deleteApiV1TaskSchedulersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
  ),
})

export const getApiV1TaskSchedulersIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) }),
  ),
})

export const postApiV1TaskSchedulersBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskSchedulerSchema)) }),
  ),
})

export const getApiV1TaskStatusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['sort_order|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(TaskStatusSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1TaskStatusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskStatusSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
  ),
})

export const getApiV1TaskStatusesCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
  ),
})

export const getApiV1TaskStatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
  ),
})

export const putApiV1TaskStatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskStatusSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
  ),
})

export const deleteApiV1TaskStatusesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
  ),
})

export const getApiV1TaskStatusesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) }),
  ),
})

export const postApiV1TaskStatusesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskStatusSchema)) }),
  ),
})

export const getApiV1TaxRatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['name|asc']] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(TaxRateSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1TaxRatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaxRateRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })),
})

export const getApiV1TaxRatesCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })),
})

export const getApiV1TaxRatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })),
})

export const putApiV1TaxRatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaxRateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })),
})

export const deleteApiV1TaxRatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })),
})

export const getApiV1TaxRatesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })),
})

export const postApiV1TaxRatesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaxRateSchema)) }),
  ),
})

export const postApiV1TemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      subject: Schema.optionalKey(
        Schema.String.annotate({ description: 'The email template subject' }),
      ),
      body: Schema.optionalKey(Schema.String.annotate({ description: 'The email template body' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      subject: Schema.optionalKey(Schema.String),
      body: Schema.optionalKey(Schema.String),
      wrapper: Schema.optionalKey(Schema.String),
      raw_body: Schema.optionalKey(Schema.String),
      raw_subject: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiV1TemplatesPreviewHashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiV1SearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      clients: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      client_contacts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      invoices: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      projects: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      settings: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            heading: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
            keywords: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getApiV1TokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['name|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CompanyTokenSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1TokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompanyTokenSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
  ),
})

export const getApiV1TokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
  ),
})

export const putApiV1TokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompanyTokenSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
  ),
})

export const deleteApiV1TokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
  ),
})

export const getApiV1TokensIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
  ),
})

export const getApiV1TokensCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) }),
  ),
})

export const postApiV1TokensBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CompanyTokenSchema)) }),
  ),
})

export const getApiV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['first_name|asc', 'email|asc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(UserSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
})

export const getApiV1UsersCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
})

export const getApiV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
})

export const putApiV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
})

export const postApiV1UsersBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(UserSchema)) }),
  ),
})

export const deleteApiV1UsersUserDetachFromCompanyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1UsersUserInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1UserUserReconfirmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiV1WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(WebhookSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })),
})

export const getApiV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })),
})

export const putApiV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebhookSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })),
})

export const deleteApiV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })),
})

export const getApiV1WebhooksIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })),
})

export const getApiV1WebhooksCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })),
})

export const postApiV1WebhooksBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(WebhookSchema)) }),
  ),
})

export const postApiV1ReportsVendorsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_range: Schema.optionalKey(Schema.String),
      report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      send_email: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsPurchaseOrdersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_range: Schema.optionalKey(Schema.String),
      report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      send_email: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsPurchaseOrderItemsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_range: Schema.optionalKey(Schema.String),
      report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      send_email: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsRecurringInvoiceItemsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_range: Schema.optionalKey(Schema.String),
      report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      send_email: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsLocationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_range: Schema.optionalKey(Schema.String),
      report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      send_email: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ReportsClientLocationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_range: Schema.optionalKey(Schema.String),
      report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      send_email: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiV1SubscriptionsStepsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'App\\Livewire\\BillingPortal\\Authentication\\Login': Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin': Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      'App\\Livewire\\BillingPortal\\Authentication\\Register': Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      'App\\Livewire\\BillingPortal\\Cart\\Cart': Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
    }),
  ),
})

export const postApiV1RefreshReactHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CompanyUserSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1LoginPrecheckHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      methods: Schema.optionalKey(Schema.Array(Schema.String)),
      secret_required: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1CompanyGatewaysCompanyGatewayCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_gateway: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) }),
  ),
})

export const postApiV1WebhooksWebhookRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhook: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity: Schema.optionalKey(Schema.String),
      entity_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })),
})

export const postApiV1FiltersEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postApiV1LivePreviewHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity: Schema.optionalKey(Schema.String),
      entity_id: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      line_items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            product_key: Schema.optionalKey(Schema.String),
            notes: Schema.optionalKey(Schema.String),
            cost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
    }),
  ),
})

export const getApiV1CompaniesCompanyLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const getApiV1DocumentsDocumentDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const putApiV1CompanyUsersUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_user: Schema.optionalKey(
        Schema.Struct({
          notifications: Schema.optionalKey(
            Schema.Struct({ email: Schema.optionalKey(Schema.Array(Schema.String)) }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(CompanyUserRefSchema) }),
  ),
})

export const putApiV1CompanyUsersUserFlutterSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      flutter_settings: Schema.Unknown.annotate({
        jsonSchemaExamples: [
          {
            'dashboard.panels': ['overview|1', 'activity|0'],
            'saved_views.4f1c2e9a-5b7d-4c3e-9a1f-2d8e6b0c7a51': {
              name: 'Overdue',
              entity_type: 'invoice',
            },
            welcome: null,
          },
        ],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
})

export const getApiV1CreditsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['number|asc', 'balance|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CreditSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1CreditsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreditRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })),
})

export const getApiV1CreditsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })),
})

export const putApiV1CreditsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreditRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })),
})

export const deleteApiV1CreditsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })),
})

export const getApiV1CreditsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })),
})

export const getApiV1CreditsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })),
})

export const postApiV1CreditsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(CreditSchema)) }),
  ),
})

export const getApiV1CreditInvitationKeyDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1CreditsIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })),
})

export const getApiV1CreditsCreditActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      credit: Schema.String,
      action: Schema.Literals([
        'mark_paid',
        'clone_to_credit',
        'mark_sent',
        'archive',
        'restore',
        'delete',
        'email',
        'send_email',
        'download',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })),
})

export const getApiV1DocumentsDocumentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DocumentSchema) })),
})

export const putApiV1DocumentsDocumentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DocumentUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DocumentSchema) })),
})

export const deleteApiV1DocumentsDocumentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiV1DocumentsDocumentEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DocumentSchema) })),
})

export const postApiV1DocumentsBulkHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DocumentBulkRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ data: Schema.Array(DocumentSchema), meta: Schema.optionalKey(MetaSchema) }),
      Schema.Struct({ message: Schema.String }),
    ]),
  ),
})

export const getApiV1TagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      entity_type: Schema.Literals(['task', 'project']),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(TagSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1TagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TagRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
})

export const getApiV1TagsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
})

export const getApiV1TagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
})

export const putApiV1TagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 191, {
            expected: 'a string of at most 191 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['High priority'] }),
      ),
      color: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isPattern(/^#(?:[0-9a-fA-F]{3}){1,2}$/))).annotate(
          { jsonSchemaExamples: ['#FF5500'] },
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
})

export const deleteApiV1TagsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
})

export const getApiV1TagsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })),
})

export const postApiV1TagsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ action: Schema.Literals(['archive', 'restore', 'delete']) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TagBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TagSchema)) }),
  ),
})

export const getApiV1LocationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['name|desc']] }),
      ),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(LocationSchema)) }),
  ),
})

export const postApiV1LocationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(LocationRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })),
})

export const getApiV1LocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })),
})

export const putApiV1LocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(LocationRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })),
})

export const deleteApiV1LocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })),
})

export const getApiV1LocationsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })),
})

export const getApiV1LocationsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })),
})

export const postApiV1LocationsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(LocationSchema)) }),
  ),
})

export const getApiV1RecurringInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['number|asc', 'next_send_date|desc']] }),
      ),
      client_id: Schema.optionalKey(Schema.String),
      created_at: Schema.optionalKey(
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
      updated_at: Schema.optionalKey(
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
      is_deleted: Schema.optionalKey(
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
      filter_deleted_clients: Schema.optionalKey(Schema.String),
      vendor_id: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      client_status: Schema.optionalKey(Schema.String),
      number: Schema.optionalKey(Schema.String),
      product_key: Schema.optionalKey(Schema.String),
      next_send_between: Schema.optionalKey(Schema.String),
      frequency_id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(RecurringInvoiceSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1RecurringInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RecurringInvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
  ),
})

export const getApiV1RecurringInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
  ),
})

export const putApiV1RecurringInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RecurringInvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
  ),
})

export const deleteApiV1RecurringInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
  ),
})

export const getApiV1RecurringInvoicesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
  ),
})

export const getApiV1RecurringInvoicesCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
  ),
})

export const postApiV1RecurringInvoicesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
        }),
      ),
      ids: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description:
              "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [{ action: 'start', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(RecurringInvoiceSchema)) }),
  ),
})

export const postApiV1RecurringInvoicesIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
  ),
})

export const getApiV1TasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['due_date|asc', 'id|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(TaskSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1TasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
})

export const getApiV1TasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
})

export const putApiV1TasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
})

export const deleteApiV1TasksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
})

export const getApiV1TasksIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
})

export const getApiV1TasksCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
})

export const postApiV1TasksBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskSchema)) }),
  ),
})

export const postApiV1TasksIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })),
})

export const postApiV1TasksSortHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaskSortRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1DesignsSetDefaultHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DesignDefaultRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiV1QuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['number|asc', 'id|desc']] }),
      ),
      status: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      created_at: Schema.optionalKey(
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
      updated_at: Schema.optionalKey(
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
      is_deleted: Schema.optionalKey(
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
      filter_deleted_clients: Schema.optionalKey(Schema.String),
      vendor_id: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      client_status: Schema.optionalKey(Schema.String),
      number: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(QuoteSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1QuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuoteRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
})

export const getApiV1QuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
})

export const putApiV1QuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuoteRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
})

export const deleteApiV1QuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
})

export const getApiV1QuotesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
})

export const getApiV1QuotesCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
})

export const postApiV1QuotesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
        }),
      ),
      ids: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description:
              "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [{ action: 'convert', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(QuoteSchema)) }),
  ),
})

export const getApiV1QuotesIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, action: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
})

export const getApiV1QuoteInvitationKeyDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1QuotesIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })),
})

export const getApiV1InvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['number|asc', 'balance|desc']] }),
      ),
      status: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      created_at: Schema.optionalKey(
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
      updated_at: Schema.optionalKey(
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
      is_deleted: Schema.optionalKey(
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
      filter_deleted_clients: Schema.optionalKey(Schema.String),
      vendor_id: Schema.optionalKey(Schema.String),
      client_status: Schema.optionalKey(Schema.String),
      number: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      without_deleted_clients: Schema.optionalKey(Schema.String),
      overdue: Schema.optionalKey(Schema.String),
      payable: Schema.optionalKey(Schema.String),
      private_notes: Schema.optionalKey(Schema.String),
      date: Schema.optionalKey(Schema.String),
      date_range: Schema.optionalKey(Schema.String),
      status_id: Schema.optionalKey(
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
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(InvoiceSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1InvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const getApiV1InvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const putApiV1InvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const deleteApiV1InvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const getApiV1InvoicesIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const getApiV1InvoicesCreateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const postApiV1InvoicesBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
        }),
      ),
      action: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
        }),
      ),
      ids: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description:
              "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { action: 'bulk_download', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(InvoiceSchema)) }),
  ),
})

export const getApiV1InvoicesIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, action: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const getApiV1InvoiceInvitationKeyDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const getApiV1InvoicesIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const getApiV1InvoicesIdDeliveryNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1InvoicesIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const postApiV1InvoicesInvoicePaymentScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invoice: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoicePaymentScheduleRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const deleteApiV1InvoicesInvoicePaymentScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invoice: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })),
})

export const postApiV1InvoicesUpdateRemindersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiV1ProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['name|asc', 'due_date|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ProjectSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1ProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })),
})

export const getApiV1ProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })),
})

export const putApiV1ProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })),
})

export const deleteApiV1ProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })),
})

export const getApiV1ProjectsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })),
})

export const getApiV1ProjectsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })),
})

export const postApiV1ProjectsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectSchema)) }),
  ),
})

export const postApiV1ProjectsIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })),
})

export const getApiV1VendorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['name|asc', 'id|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(VendorSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1VendorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(VendorRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })),
})

export const getApiV1VendorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })),
})

export const putApiV1VendorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(VendorRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })),
})

export const deleteApiV1VendorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })),
})

export const getApiV1VendorsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })),
})

export const getApiV1VendorsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })),
})

export const postApiV1VendorsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(VendorSchema)) }),
  ),
})

export const postApiV1VendorsIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })),
})

export const getApiV1PaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['date|desc', 'amount|asc']] }),
      ),
      status: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      created_at: Schema.optionalKey(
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
      updated_at: Schema.optionalKey(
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
      is_deleted: Schema.optionalKey(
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
      filter_deleted_clients: Schema.optionalKey(Schema.String),
      vendor_id: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      number: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(PaymentSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1PaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      email_receipt: Schema.optionalKey(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })),
})

export const getApiV1PaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })),
})

export const putApiV1PaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })),
})

export const deleteApiV1PaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })),
})

export const getApiV1PaymentsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })),
})

export const getApiV1PaymentsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })),
})

export const postApiV1PaymentsRefundHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })),
})

export const postApiV1PaymentsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(PaymentSchema)) }),
  ),
})

export const postApiV1PaymentsIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })),
})

export const postApiV1EmailsClientHistoryClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postApiV1EmailsEntityHistoryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntityEmailHistoryRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getApiV1ClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['name|desc', 'balance|asc']] }),
      ),
      status: Schema.optionalKey(Schema.String),
      created_at: Schema.optionalKey(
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
      updated_at: Schema.optionalKey(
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
      is_deleted: Schema.optionalKey(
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
      filter_deleted_clients: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      balance: Schema.optionalKey(Schema.String),
      between_balance: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      id_number: Schema.optionalKey(Schema.String),
      number: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ClientSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1ClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClientRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })),
})

export const getApiV1ClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })),
})

export const putApiV1ClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClientRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })),
})

export const deleteApiV1ClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })),
})

export const getApiV1ClientsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })),
})

export const getApiV1ClientsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })),
})

export const postApiV1ClientsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ClientSchema)) }),
  ),
})

export const postApiV1ClientsIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['POST'] })),
      'documents[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.instanceOf(File).annotate({ description: 'The file contents' })),
          ),
        ).annotate({
          description:
            "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
          jsonSchemaExamples: [['@/path/to/document.pdf']],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })),
})

export const postApiV1ClientsIdPurgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
      'x-api-password': Schema.String.annotate({ jsonSchemaExamples: ['supersecretpassword'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1ClientsIdMergeableClientHashedIdMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, mergeable_client_hashed_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
      'x-api-password': Schema.String.annotate({ jsonSchemaExamples: ['supersecretpassword'] }),
    }),
  ),
})

export const postApiV1ClientStatementHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
      send_email: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The start date of the statement period - format Y-m-d',
        }),
      ),
      end_date: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The start date of the statement period - format Y-m-d',
        }),
      ),
      client_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The hashed ID of the client' }),
      ),
      show_payments_table: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Flag which determines if the payments table is shown',
        }),
      ),
      show_credits_table: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Flag which determines if the credits table is shown',
        }),
      ),
      show_aging_table: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Flag which determines if the aging table is shown',
        }),
      ),
    }),
  ),
})

export const postApiV1ReactivateEmailBounceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bounce_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1ClientsClientUpdateTaxDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1ClientsClientDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(DocumentSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1ClientsClientShowSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_settings: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      client_settings: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
    }),
  ),
})

export const getApiV1ClientsClientVatStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
})

export const getApiV1PurchaseOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['number|asc', 'date|desc']] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1PurchaseOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PurchaseOrderRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
  ),
})

export const getApiV1PurchaseOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
  ),
})

export const putApiV1PurchaseOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PurchaseOrderRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
  ),
})

export const deleteApiV1PurchaseOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
  ),
})

export const getApiV1PurchaseOrdersIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
  ),
})

export const getApiV1PurchaseOrdersCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
  ),
})

export const postApiV1PurchaseOrdersBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenericBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)) }),
  ),
})

export const getApiV1PurchaseOrdersIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, action: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
  ),
})

export const postApiV1PurchaseOrdersIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PUT'] })),
      documents: Schema.optionalKey(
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
              Schema.instanceOf(File).annotate({
                description: 'Array of binary documents for upload',
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) }),
  ),
})

export const getApiV1PurchaseOrderInvitationKeyDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invitation_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})

export const postApiV1ChartsChartSummaryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChartDateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        start_date: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['start_date', 'end_date'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
        ),
      ),
    ),
  ),
})

export const postApiV1ChartsEntityTotalsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity: Schema.Literals([
        'clients',
        'invoices',
        'quotes',
        'credits',
        'payments',
        'recurring_invoices',
        'purchase_orders',
        'expenses',
        'recurring_expenses',
      ]).annotate({
        description:
          'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123.45'] })),
            count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postApiV1ChartsAnalyticsSummaryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChartDateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        start_date: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['start_date', 'end_date'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
        ),
      ),
    ),
  ),
})

export const postApiV1ChartsAnalyticsTotalsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChartDateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        currencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        start_date: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['currencies', 'start_date', 'end_date'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
        ),
      ),
    ),
  ),
})

export const postApiV1ChartsCashflowForecastHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChartForecastRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
      bucket_type: Schema.optionalKey(Schema.String),
      buckets: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            period: Schema.optionalKey(Schema.String),
            period_start: Schema.optionalKey(Schema.String),
            period_end: Schema.optionalKey(Schema.String),
            inflows: Schema.optionalKey(Schema.Unknown),
            outflows: Schema.optionalKey(Schema.Unknown),
            net: Schema.optionalKey(Schema.Number),
            weighted_net: Schema.optionalKey(Schema.Number),
            confidence: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      totals: Schema.optionalKey(
        Schema.Struct({
          total_inflows: Schema.optionalKey(Schema.Number),
          weighted_inflows: Schema.optionalKey(Schema.Number),
          total_outflows: Schema.optionalKey(Schema.Number),
          net: Schema.optionalKey(Schema.Number),
          weighted_net: Schema.optionalKey(Schema.Number),
        }),
      ),
    }),
  ),
})

export const postApiV1ChartsClientPaymentAnalyticsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChartDateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_summary: Schema.optionalKey(
        Schema.Struct({
          avg_payment_days: Schema.optionalKey(Schema.Number),
          stddev_payment_days: Schema.optionalKey(Schema.Number),
          total_invoices: Schema.optionalKey(Schema.Number),
          late_payment_ratio: Schema.optionalKey(Schema.Number),
        }),
      ),
      thresholds: Schema.optionalKey(
        Schema.Struct({
          avg_days: Schema.optionalKey(
            Schema.Struct({
              green: Schema.optionalKey(Schema.Number),
              yellow: Schema.optionalKey(Schema.Number),
            }),
          ),
          stddev: Schema.optionalKey(
            Schema.Struct({
              green: Schema.optionalKey(Schema.Number),
              yellow: Schema.optionalKey(Schema.Number),
            }),
          ),
          late_rate: Schema.optionalKey(
            Schema.Struct({
              green: Schema.optionalKey(Schema.Number),
              yellow: Schema.optionalKey(Schema.Number),
            }),
          ),
          data_points: Schema.optionalKey(
            Schema.Struct({
              green: Schema.optionalKey(Schema.Number),
              yellow: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
      clients: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
    }),
  ),
})

export const postApiV1ChartsProjectAnalyticsProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChartDateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      budget_summary: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            client_id: Schema.optionalKey(Schema.String),
            budgeted_hours: Schema.optionalKey(Schema.Number),
            current_hours: Schema.optionalKey(Schema.Number),
            task_rate: Schema.optionalKey(Schema.Number),
            due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            total_tasks: Schema.optionalKey(Schema.Number),
            invoiced_tasks: Schema.optionalKey(Schema.Number),
            uninvoiced_tasks: Schema.optionalKey(Schema.Number),
            running_tasks: Schema.optionalKey(Schema.Number),
            utilization: Schema.optionalKey(Schema.Number),
            hours_remaining: Schema.optionalKey(Schema.Number),
            budgeted_amount: Schema.optionalKey(Schema.Number),
            actual_amount: Schema.optionalKey(Schema.Number),
            remaining_budget: Schema.optionalKey(Schema.Number),
            budget_utilization: Schema.optionalKey(Schema.Number),
            currency_id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      budget_vs_actual: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            budgeted_amount: Schema.optionalKey(Schema.Number),
            actual_amount: Schema.optionalKey(Schema.Number),
            labor_value: Schema.optionalKey(Schema.Number),
            expense_amount: Schema.optionalKey(Schema.Number),
            remaining_budget: Schema.optionalKey(Schema.Number),
            budget_utilization: Schema.optionalKey(Schema.Number),
            currency_id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      estimated_vs_logged_hours: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            estimated_hours: Schema.optionalKey(Schema.Number),
            logged_hours: Schema.optionalKey(Schema.Number),
            billable_hours: Schema.optionalKey(Schema.Number),
            remaining_hours: Schema.optionalKey(Schema.Number),
            task_estimated_hours: Schema.optionalKey(Schema.Number),
            remaining_estimated_hours: Schema.optionalKey(Schema.Number),
            unestimated_active_task_count: Schema.optionalKey(Schema.Number),
            active_tasks_over_estimate_count: Schema.optionalKey(Schema.Number),
            utilization: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      invoice_progress: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            completion_percentage: Schema.optionalKey(Schema.Number),
            work_value: Schema.optionalKey(Schema.Number),
            invoiced_amount: Schema.optionalKey(Schema.Number),
            paid_amount: Schema.optionalKey(Schema.Number),
            outstanding_amount: Schema.optionalKey(Schema.Number),
            unbilled_amount: Schema.optionalKey(Schema.Number),
            invoice_progress: Schema.optionalKey(Schema.Number),
            paid_progress: Schema.optionalKey(Schema.Number),
            currency_id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      forecast_completion: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            average_daily_velocity: Schema.optionalKey(Schema.Number),
            remaining_hours: Schema.optionalKey(Schema.Number),
            forecast_finish_date: Schema.optionalKey(Schema.String),
            due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            schedule_variance_days: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
          }),
        ),
      ),
      project_health: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            health_score: Schema.optionalKey(Schema.Number),
            health_status: Schema.optionalKey(Schema.String),
            indicators: Schema.optionalKey(Schema.Unknown),
          }),
        ),
      ),
      team_contribution: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            team_contribution: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ),
      ),
      time_distribution: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            time_distribution: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ),
      ),
      unbilled_hours: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            unbilled_hours: Schema.optionalKey(Schema.Number),
            unbilled_amount: Schema.optionalKey(Schema.Number),
            uninvoiced_tasks: Schema.optionalKey(Schema.Number),
            currency_id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      velocity_trend: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            velocity_trend: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ),
      ),
      timeline_variance: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            forecast_finish_date: Schema.optionalKey(Schema.String),
            completion_percentage: Schema.optionalKey(Schema.Number),
            ideal_progress_percentage: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            schedule_variance_days: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
          }),
        ),
      ),
      expense_breakdown: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            expense_breakdown: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ),
      ),
      cumulative_spend: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            cumulative_spend: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ),
      ),
      profitability: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            project_id: Schema.optionalKey(Schema.String),
            project_name: Schema.optionalKey(Schema.String),
            client_id: Schema.optionalKey(Schema.String),
            invoiced_amount: Schema.optionalKey(Schema.Number),
            expense_amount: Schema.optionalKey(Schema.Number),
            net_margin: Schema.optionalKey(Schema.Number),
            margin_ratio: Schema.optionalKey(Schema.Number),
            currency_id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      metadata: Schema.optionalKey(
        Schema.Struct({
          project_count: Schema.optionalKey(Schema.Number),
          include_drafts: Schema.optionalKey(Schema.Boolean),
          generated_at: Schema.optionalKey(Schema.String),
          can_view_financials: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
})

export const postApiV1ChartsProjectBurnupProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectBurnupRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
      bucket_type: Schema.optionalKey(Schema.String),
      project: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(Schema.String),
          due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
          budgeted_hours: Schema.optionalKey(Schema.Number),
          task_estimated_hours: Schema.optionalKey(Schema.Number),
          task_rate: Schema.optionalKey(Schema.Number),
          budgeted_amount: Schema.optionalKey(Schema.Number),
          currency_id: Schema.optionalKey(Schema.String),
        }),
      ),
      markers: Schema.optionalKey(
        Schema.Struct({
          due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
          budgeted_hours: Schema.optionalKey(Schema.Number),
          task_estimated_hours: Schema.optionalKey(Schema.Number),
          budgeted_amount: Schema.optionalKey(Schema.Number),
        }),
      ),
      series: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            period: Schema.optionalKey(Schema.String),
            date: Schema.optionalKey(Schema.String),
            period_start: Schema.optionalKey(Schema.String),
            period_end: Schema.optionalKey(Schema.String),
            logged_hours: Schema.optionalKey(Schema.Number),
            billable_hours: Schema.optionalKey(Schema.Number),
            task_value: Schema.optionalKey(Schema.Number),
            invoiced_amount: Schema.optionalKey(Schema.Number),
            paid_to_date: Schema.optionalKey(Schema.Number),
            outstanding_amount: Schema.optionalKey(Schema.Number),
            expense_amount: Schema.optionalKey(Schema.Number),
            net_invoiced_amount: Schema.optionalKey(Schema.Number),
            net_paid_amount: Schema.optionalKey(Schema.Number),
            task_log_count: Schema.optionalKey(Schema.Number),
            invoice_count: Schema.optionalKey(Schema.Number),
            expense_count: Schema.optionalKey(Schema.Number),
            cumulative_logged_hours: Schema.optionalKey(Schema.Number),
            cumulative_billable_hours: Schema.optionalKey(Schema.Number),
            cumulative_task_value: Schema.optionalKey(Schema.Number),
            cumulative_invoiced_amount: Schema.optionalKey(Schema.Number),
            cumulative_paid_to_date: Schema.optionalKey(Schema.Number),
            cumulative_outstanding_amount: Schema.optionalKey(Schema.Number),
            cumulative_expense_amount: Schema.optionalKey(Schema.Number),
            cumulative_net_invoiced_amount: Schema.optionalKey(Schema.Number),
            cumulative_net_paid_amount: Schema.optionalKey(Schema.Number),
            budgeted_hours: Schema.optionalKey(Schema.Number),
            task_estimated_hours: Schema.optionalKey(Schema.Number),
            budgeted_amount: Schema.optionalKey(Schema.Number),
            ideal_hours: Schema.optionalKey(Schema.Number),
            ideal_amount: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      totals: Schema.optionalKey(
        Schema.Struct({
          logged_hours: Schema.optionalKey(Schema.Number),
          billable_hours: Schema.optionalKey(Schema.Number),
          task_value: Schema.optionalKey(Schema.Number),
          invoiced_amount: Schema.optionalKey(Schema.Number),
          paid_to_date: Schema.optionalKey(Schema.Number),
          outstanding_amount: Schema.optionalKey(Schema.Number),
          expense_amount: Schema.optionalKey(Schema.Number),
          net_invoiced_amount: Schema.optionalKey(Schema.Number),
          net_paid_amount: Schema.optionalKey(Schema.Number),
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Struct({
          can_view_financials: Schema.optionalKey(Schema.Boolean),
          unestimated_task_count: Schema.optionalKey(Schema.Number),
        }),
      ),
    }),
  ),
})

export const getApiV1ProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      per_page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [20] }),
      ),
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
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['product_key|asc', 'id|desc']] }),
      ),
      status: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      created_at: Schema.optionalKey(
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
      updated_at: Schema.optionalKey(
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
      is_deleted: Schema.optionalKey(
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
      filter_deleted_clients: Schema.optionalKey(Schema.String),
      vendor_id: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      product_key: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(ProductSchema)),
      meta: Schema.optionalKey(MetaSchema),
    }),
  ),
})

export const postApiV1ProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })),
})

export const getApiV1ProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })),
})

export const putApiV1ProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })),
})

export const deleteApiV1ProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })),
})

export const getApiV1ProductsIdEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })),
})

export const getApiV1ProductsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_load'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })),
})

export const postApiV1ProductsBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProductBulkActionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProductSchema)) }),
  ),
})

export const postApiV1ProductsIdUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-api-token': Schema.String.annotate({ jsonSchemaExamples: ['TOKEN'] }),
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _method: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['POST'] })),
      documents: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })),
})

export const getWebcronHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
    }),
  ),
})
