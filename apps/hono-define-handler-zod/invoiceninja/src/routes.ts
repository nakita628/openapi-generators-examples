import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CreditPaymentableSchema = z.object({
  credit_id: z
    .string()
    .meta({ description: 'The credit hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  amount: z
    .string()
    .meta({ description: 'The credit amount', examples: ['2'] })
    .exactOptional(),
})

export type CreditPaymentable = z.infer<typeof CreditPaymentableSchema>

export const GenericReportSchemaSchema = z.object({
  date_range: z
    .string()
    .meta({
      description: 'The string representation of the date range of data to be returned',
      examples: ['last7'],
    })
    .exactOptional(),
  date_key: z
    .string()
    .meta({ description: 'The date column to search between.', examples: ['created_at'] })
    .exactOptional(),
  start_date: z
    .string()
    .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
    .exactOptional(),
  end_date: z
    .string()
    .meta({ description: 'The end date to search between', examples: ['2'] })
    .exactOptional(),
  report_keys: z
    .array(
      z.string().meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
    )
    .exactOptional(),
})

export type GenericReportSchema = z.infer<typeof GenericReportSchemaSchema>

export const DocumentSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The document hashed id', examples: ['AS3df3A'], readOnly: true })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: [''] })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: [''] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({ description: 'The project associated with this document', examples: [''] })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({ description: 'The vendor associated with this documents', examples: [''] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The document name', examples: ['Beauty'] })
    .exactOptional(),
  url: z
    .string()
    .meta({ description: 'The document url', examples: ['Beauty'] })
    .exactOptional(),
  preview: z
    .string()
    .meta({ description: 'The document preview url', examples: ['Beauty'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The document type', examples: ['Beauty'] })
    .exactOptional(),
  disk: z
    .string()
    .meta({ description: 'The document disk', examples: ['Beauty'] })
    .exactOptional(),
  hash: z
    .string()
    .meta({ description: 'The document hashed', examples: ['Beauty'] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Flag to determine if the document is deleted', examples: [true] })
    .exactOptional(),
  is_default: z
    .boolean()
    .meta({ description: 'Flag to determine if the document is a default doc', examples: [true] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the document was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  height: z
    .int()
    .meta({ description: 'The image height in pixels, 0 for other files' })
    .exactOptional(),
  is_public: z
    .boolean()
    .meta({
      description:
        'Whether the document is shared with the client in the client portal and on the PDF. Defaults to the documents_public_by_default setting',
    })
    .exactOptional(),
  link: z.string().meta({ description: 'The URL to download the document' }).exactOptional(),
  size: z.int().meta({ description: 'The file size in bytes' }).exactOptional(),
  width: z
    .int()
    .meta({ description: 'The image width in pixels, 0 for other files' })
    .exactOptional(),
  documentable_id: z
    .string()
    .meta({
      description: 'The hashed id of the record the document is attached to',
      examples: ['AS3df3A'],
    })
    .exactOptional(),
  documentable_type: z
    .string()
    .meta({
      description: 'The type of the record the document is attached to, in snake case',
      examples: ['invoice'],
    })
    .exactOptional(),
})

export type Document = z.infer<typeof DocumentSchema>

export const GroupSettingSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The group setting hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the group', examples: ['A groupies group'] })
    .exactOptional(),
  settings: z
    .object({})
    .meta({ description: 'The settings object', examples: [{}] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the group setting was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the group setting' })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the group setting has been deleted' })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'When the group setting was last changed, as a Unix timestamp in seconds',
    })
    .exactOptional(),
})

export type GroupSetting = z.infer<typeof GroupSettingSchema>

export const InvoicePaymentableSchema = z.object({
  invoice_id: z
    .string()
    .meta({ description: '______', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  amount: z
    .string()
    .meta({ description: '______', examples: ['2'] })
    .exactOptional(),
})

export type InvoicePaymentable = z.infer<typeof InvoicePaymentableSchema>

export const TaskSchedulerSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The scheduled task hashed id', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'The name the user gave the scheduled task',
      examples: ['Monthly statements'],
    })
    .exactOptional(),
  frequency_id: z
    .string()
    .meta({
      description:
        'How often the task runs, as a frequency id string: 1 daily, 2 weekly, 3 every two weeks, 4 every four weeks, 5 monthly, 6 every two months, 7 every three months, 8 every four months, 9 every six months, 10 yearly, 11 every two years, 12 every three years',
      examples: ['5'],
    })
    .exactOptional(),
  next_run: z
    .string()
    .meta({
      description: 'The next date the task runs (YYYY-MM-DD), in the company time zone',
      examples: ['2030-01-01'],
    })
    .exactOptional(),
  template: z
    .string()
    .meta({
      description:
        'What the task does: email_statement, email_record, email_report, invoice_outstanding_tasks or payment_schedule',
      examples: ['client_statement'],
    })
    .exactOptional(),
  is_paused: z
    .boolean()
    .meta({
      description: 'Whether the task is paused and skipped until it is resumed',
      examples: [false],
    })
    .exactOptional(),
  parameters: z
    .any()
    .meta({
      description:
        'The options for the template, for example clients, date_range and entity for email_statement, or report_name for email_report',
    })
    .exactOptional(),
  remaining_cycles: z
    .int()
    .meta({ description: 'The number of runs left, -1 for endless', examples: [-1] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Whether the scheduled task has been deleted',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'When the scheduled task was last changed, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the scheduled task was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the scheduled task was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
})

export type TaskScheduler = z.infer<typeof TaskSchedulerSchema>

export const TaskSchedulerSchemaSchema = z.object({
  paused: z
    .boolean()
    .meta({ description: 'The scheduler paused state', examples: [false] })
    .exactOptional(),
  repeat_every: z
    .string()
    .meta({ description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)', examples: ['DAY'] })
    .exactOptional(),
  start_from: z
    .int()
    .meta({
      description: 'Timestamp when we should start the scheduler, default is today',
      examples: [1652898504],
    })
    .exactOptional(),
  job: z
    .string()
    .meta({
      description: 'Job, we can find list of available jobs in Scheduler model',
      examples: ['create_credit_report'],
    })
    .exactOptional(),
  date_range: z
    .string()
    .meta({
      description: 'The string representation of the date range of data to be returned',
      examples: ['last7'],
    })
    .exactOptional(),
  date_key: z
    .string()
    .meta({ description: 'The date column to search between.', examples: ['created_at'] })
    .exactOptional(),
  start_date: z
    .string()
    .meta({ description: 'The start date to search between', examples: ['2022-10-31'] })
    .exactOptional(),
  end_date: z
    .string()
    .meta({ description: 'The end date to search between', examples: ['2022-10-31'] })
    .exactOptional(),
  report_keys: z
    .array(
      z.string().meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
    )
    .exactOptional(),
})

export type TaskSchedulerSchema = z.infer<typeof TaskSchedulerSchemaSchema>

export const UpdateTaskSchedulerSchemaSchema = z.object({
  paused: z
    .boolean()
    .meta({ description: 'The scheduler paused state', examples: [false] })
    .exactOptional(),
  repeat_every: z
    .string()
    .meta({ description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)', examples: ['DAY'] })
    .exactOptional(),
  start_from: z
    .int()
    .meta({
      description: 'Timestamp when we should start the scheduler, default is today',
      examples: [1652898504],
    })
    .exactOptional(),
  job: z
    .string()
    .meta({
      description: 'Job, we can find list of available jobs in Scheduler model',
      examples: ['create_credit_report'],
    })
    .exactOptional(),
  date_range: z
    .string()
    .meta({
      description: 'The string representation of the date range of data to be returned',
      examples: ['last7'],
    })
    .exactOptional(),
  date_key: z
    .string()
    .meta({ description: 'The date column to search between.', examples: ['created_at'] })
    .exactOptional(),
  start_date: z
    .string()
    .meta({ description: 'The start date to search between', examples: ['2022-10-31'] })
    .exactOptional(),
  end_date: z
    .string()
    .meta({ description: 'The end date to search between', examples: ['2022-10-31'] })
    .exactOptional(),
})

export type UpdateTaskSchedulerSchema = z.infer<typeof UpdateTaskSchedulerSchemaSchema>

export const UpdateJobForASchedulerSchemaSchema = z.object({
  job: z
    .string()
    .meta({
      description: 'Set action name, action names can be found in Scheduler Model',
      examples: ['create_client_report'],
    })
    .exactOptional(),
})

export type UpdateJobForASchedulerSchema = z.infer<typeof UpdateJobForASchedulerSchemaSchema>

export const TaskStatusSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The task status hashed id', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The task status name', examples: ['Backlog'] })
    .exactOptional(),
  color: z
    .string()
    .meta({ description: 'The task status color - hex value', examples: ['#000000'] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'A boolean flag determining if the task status has been deleted',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  status_order: z
    .int()
    .nullable()
    .meta({
      description: 'The sort order of the status, null when the statuses have not been sorted',
      examples: [1],
    })
    .exactOptional(),
})

export type TaskStatus = z.infer<typeof TaskStatusSchema>

export const TaxRateSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Thie hashed id of the tax', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  rate: z
    .number()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Boolean flag determining if the tax has been deleted', examples: [true] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the tax rate was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'When the tax rate was last changed, as a Unix timestamp in seconds' })
    .exactOptional(),
})

export type TaxRate = z.infer<typeof TaxRateSchema>

export const TemplateSchema = z.object({
  html: z
    .string()
    .meta({ description: 'The template HTML', examples: ['<HTML></HTML>'] })
    .exactOptional(),
})

export type Template = z.infer<typeof TemplateSchema>

export const AuthenticationErrorSchema = z.object({
  message: z
    .string()
    .meta({
      description: 'These credentials do not match our records / Invalid Token',
      examples: ['These credentials do not match our records / Invalid Token'],
    })
    .exactOptional(),
})

export type AuthenticationError = z.infer<typeof AuthenticationErrorSchema>

export const ValidationErrorSchema = z.object({
  message: z
    .string()
    .meta({ description: 'The error message', examples: ['The given data was invalid.'] })
    .exactOptional(),
  errors: z.object({ value: z.array(z.string()).exactOptional() }).exactOptional(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const AuthorizationErrorSchema = z.object({
  message: z
    .string()
    .meta({
      description: 'Insufficient permissions for this resource.',
      examples: ['Insufficient permissions for this resource.'],
    })
    .exactOptional(),
  errors: z.object({ value: z.array(z.string()).exactOptional() }).exactOptional(),
})

export type AuthorizationError = z.infer<typeof AuthorizationErrorSchema>

export const RateLimiterErrorSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Rate limit exceeded.', examples: ['Rate limit exceeded.'] })
    .exactOptional(),
  errors: z.object({ value: z.array(z.string()).exactOptional() }).exactOptional(),
})

export type RateLimiterError = z.infer<typeof RateLimiterErrorSchema>

export const InvalidInputErrorSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Invalid input', examples: ['Invalid input'] })
    .exactOptional(),
  errors: z.object({ value: z.array(z.string()).exactOptional() }).exactOptional(),
})

export type InvalidInputError = z.infer<typeof InvalidInputErrorSchema>

export const WebhookSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The subscription hashed id', examples: ['AS3df3A'] })
    .exactOptional(),
  event_id: z
    .string()
    .meta({ description: 'The subscription event id', examples: ['AS3df3A'] })
    .exactOptional(),
  target_url: z
    .string()
    .meta({ description: 'The api endpoint', examples: ['AS3df3A'] })
    .exactOptional(),
  format: z
    .string()
    .meta({ description: 'JSON or UBL', examples: ['JSON'] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  company_id: z
    .string()
    .meta({ description: 'The hashed id of the company the webhook belongs to' })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the webhook was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  headers: z
    .union([z.record(z.string(), z.string()), z.array(z.any()).max(0)])
    .meta({
      description:
        'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
      examples: [{ 'X-Custom-Header': 'value' }],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the webhook has been deleted' })
    .exactOptional(),
  rest_method: z
    .string()
    .meta({ description: 'The HTTP method used to call the target URL, post or put' })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'When the webhook was last changed, as a Unix timestamp in seconds' })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The hashed id of the user who created the webhook' })
    .exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const PaymentTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The payment type used to complete this payment', examples: ['1'] })

export type PaymentType = z.infer<typeof PaymentTypeSchema>

export const CurrencyTypeSchema = z.xor([
  z
    .int()
    .meta({
      description:
        'Available currency types:\n- 1: US Dollar\n- 2: British Pound\n- 3: Euro\n- 4: South African Rand\n- 5: Danish Krone\n- 6: Israeli Shekel\n- 7: Swedish Krona\n- 8: Kenyan Shilling\n- 9: Canadian Dollar\n- 10: Philippine Peso\n- 11: Indian Rupee\n- 12: Australian Dollar\n- 13: Singapore Dollar\n- 14: Norske Kroner\n- 15: New Zealand Dollar\n- 16: Vietnamese Dong\n- 17: Swiss Franc\n- 18: Guatemalan Quetzal\n- 19: Malaysian Ringgit\n- 20: Brazilian Real\n- 21: Thai Baht\n- 22: Nigerian Naira\n- 23: Argentine Peso\n- 24: Bangladeshi Taka\n- 25: United Arab Emirates Dirham\n- 26: Hong Kong Dollar\n- 27: Indonesian Rupiah\n- 28: Mexican Peso\n- 29: Egyptian Pound\n- 30: Colombian Peso\n- 31: West African Franc\n- 32: Chinese Renminbi\n- 33: Rwandan Franc\n- 34: Tanzanian Shilling\n- 35: Netherlands Antillean Guilder\n- 36: Trinidad and Tobago Dollar\n- 37: East Caribbean Dollar\n- 38: Ghanaian Cedi\n- 39: Bulgarian Lev\n- 40: Aruban Florin\n- 41: Turkish Lira\n- 42: Romanian New Leu\n- 43: Croatian Kuna\n- 44: Saudi Riyal\n- 45: Japanese Yen\n- 46: Maldivian Rufiyaa\n- 47: Costa Rican Colón\n- 48: Pakistani Rupee\n- 49: Polish Zloty\n- 50: Sri Lankan Rupee\n- 51: Czech Koruna\n- 52: Uruguayan Peso\n- 53: Namibian Dollar\n- 54: Tunisian Dinar\n- 55: Russian Ruble\n- 56: Mozambican Metical\n- 57: Omani Rial\n- 58: Ukrainian Hryvnia\n- 59: Macanese Pataca\n- 60: Taiwan New Dollar\n- 61: Dominican Peso\n- 62: Chilean Peso\n- 63: Icelandic Króna\n- 64: Papua New Guinean Kina\n- 65: Jordanian Dinar\n- 66: Myanmar Kyat\n- 67: Peruvian Sol\n- 68: Botswana Pula\n- 69: Hungarian Forint\n- 70: Ugandan Shilling\n- 71: Barbadian Dollar\n- 72: Brunei Dollar\n- 73: Georgian Lari\n- 74: Qatari Riyal\n- 75: Honduran Lempira\n- 76: Surinamese Dollar\n- 77: Bahraini Dinar\n- 78: Venezuelan Bolivars\n- 79: South Korean Won\n- 80: Moroccan Dirham\n- 81: Jamaican Dollar\n- 82: Angolan Kwanza\n- 83: Haitian Gourde\n- 84: Zambian Kwacha\n- 85: Nepalese Rupee\n- 86: CFP Franc\n- 87: Mauritian Rupee\n- 88: Cape Verdean Escudo\n- 89: Kuwaiti Dinar\n- 90: Algerian Dinar\n- 91: Macedonian Denar\n- 92: Fijian Dollar\n- 93: Bolivian Boliviano\n- 94: Albanian Lek\n- 95: Serbian Dinar\n- 96: Lebanese Pound\n- 97: Armenian Dram\n- 98: Azerbaijan Manat\n- 99: Bosnia and Herzegovina Convertible Mark\n- 100: Belarusian Ruble\n- 101: Gibraltar Pound\n- 102: Moldovan Leu\n- 103: Kazakhstani Tenge\n- 104: Ethiopian Birr\n- 105: Gambia Dalasi\n- 106: Paraguayan Guarani\n- 107: Malawi Kwacha\n- 108: Zimbabwean Dollar\n- 109: Cambodian Riel\n- 110: Vanuatu Vatu\n- 111: Cuban Peso\n- 112: Cayman Island Dollar\n- 113: Swazi lilangeni\n- 114: BZ Dollar\n- 115: Libyan Dinar\n- 116: Silver Troy Ounce\n- 117: Gold Troy Ounce\n- 118: Nicaraguan Córdoba\n- 119: Malagasy ariary\n- 120: Tongan Pa anga\n- 121: Lao kip\n- 122: Bhutan Ngultrum\n- 123: Mauritanian Ouguiya\n- 124: Bermudian Dollar\n- 125: Central African CFA Franc\n- 126: Congolese Franc\n- 127: Djiboutian Franc\n- 128: Eritrean Nakfa\n- 129: Falkland Islands Pound\n- 130: Guinean Franc\n- 131: Iraqi Dinar\n- 132: Lesotho Loti\n- 133: Mongolian Tugrik\n- 134: Seychellois Rupee\n- 135: Solomon Islands Dollar\n- 136: Somali Shilling\n- 137: South Sudanese Pound\n- 138: Sudanese Pound\n- 139: Tajikistani Somoni\n- 140: Turkmenistani Manat\n- 141: Uzbekistani Som\n- 142: Samoan Tala\n',
    }),
])

export type CurrencyType = z.infer<typeof CurrencyTypeSchema>

export const LanguageTypeSchema = z.xor([
  z
    .int()
    .meta({
      description:
        'Available language types:\n- 1: English - United States\n- 2: Italian\n- 3: German\n- 4: French\n- 5: Portuguese - Brazilian\n- 6: Dutch\n- 7: Spanish\n- 8: Norwegian\n- 9: Danish\n- 10: Japanese\n- 11: Swedish\n- 12: Spanish - Spain\n- 13: French - Canada\n- 14: Lithuanian\n- 15: Polish\n- 16: Czech\n- 17: Croatian\n- 18: Albanian\n- 19: Greek\n- 20: English - United Kingdom\n- 21: Portuguese - Portugal\n- 22: Slovenian\n- 23: Finnish\n- 24: Romanian\n- 25: Turkish - Turkey\n- 26: Thai\n- 27: Macedonian\n- 28: Chinese - Taiwan\n- 29: Russian (Russia)\n- 30: Arabic\n- 31: Persian\n- 32: Latvian\n- 33: Serbian\n- 34: Slovak\n- 35: Estonian\n- 36: Bulgarian\n- 37: Hebrew\n- 38: Khmer\n- 39: Hungarian\n- 40: French - Swiss\n- 41: Lao\n- 42: Vietnamese\n',
    }),
])

export type LanguageType = z.infer<typeof LanguageTypeSchema>

export const TimezoneTypeSchema = z.xor([
  z
    .int()
    .meta({
      description:
        'Available timezone types:\n- 1: Pacific/Midway\n- 2: Pacific/Pago_Pago\n- 3: Pacific/Honolulu\n- 4: America/Anchorage\n- 5: America/Los_Angeles\n- 6: America/Tijuana\n- 7: America/Phoenix\n- 8: America/Denver\n- 9: America/Chihuahua\n- 10: America/Mazatlan\n- 11: America/Mexico_City\n- 12: America/Monterrey\n- 13: America/Regina\n- 14: America/Chicago\n- 15: America/New_York\n- 16: America/Indiana/Indianapolis\n- 17: America/Bogota\n- 18: America/Lima\n- 19: America/Caracas\n- 20: America/Halifax\n- 21: America/La_Paz\n- 22: America/Santiago\n- 23: America/St_Johns\n- 24: America/Argentina/Buenos_Aires\n- 25: America/Godthab\n- 26: America/Sao_Paulo\n- 27: Atlantic/Stanley\n- 28: Atlantic/Azores\n- 29: Atlantic/Cape_Verde\n- 30: Africa/Casablanca\n- 31: Europe/Dublin\n- 32: Europe/Lisbon\n- 33: Europe/London\n- 34: Africa/Monrovia\n- 35: Europe/Amsterdam\n- 36: Europe/Belgrade\n- 37: Europe/Berlin\n- 38: Europe/Bratislava\n- 39: Europe/Brussels\n- 40: Europe/Budapest\n- 41: Europe/Copenhagen\n- 42: Europe/Ljubljana\n- 43: Europe/Madrid\n- 44: Europe/Paris\n- 45: Europe/Prague\n- 46: Europe/Rome\n- 47: Europe/Sarajevo\n- 48: Europe/Skopje\n- 49: Europe/Stockholm\n- 50: Europe/Vienna\n- 51: Europe/Warsaw\n- 52: Europe/Zagreb\n- 53: Europe/Athens\n- 54: Europe/Bucharest\n- 55: Africa/Cairo\n- 56: Africa/Harare\n- 57: Europe/Helsinki\n- 58: Asia/Jerusalem\n- 59: Europe/Kyiv\n- 60: Europe/Minsk\n- 61: Europe/Riga\n- 62: Europe/Sofia\n- 63: Europe/Tallinn\n- 64: Europe/Vilnius\n- 65: Europe/Istanbul\n- 66: Asia/Baghdad\n- 67: Asia/Kuwait\n- 68: Africa/Nairobi\n- 69: Asia/Riyadh\n- 70: Asia/Tehran\n- 71: Europe/Moscow\n- 72: Asia/Baku\n- 73: Europe/Volgograd\n- 74: Asia/Muscat\n- 75: Asia/Tbilisi\n- 76: Asia/Yerevan\n- 77: Asia/Kabul\n- 78: Asia/Karachi\n- 79: Asia/Tashkent\n- 80: Asia/Kolkata\n- 81: Asia/Kathmandu\n- 82: Asia/Yekaterinburg\n- 83: Asia/Almaty\n- 84: Asia/Dhaka\n- 85: Asia/Novosibirsk\n- 86: Asia/Bangkok\n- 87: Asia/Ho_Chi_Minh\n- 88: Asia/Jakarta\n- 89: Asia/Krasnoyarsk\n- 90: Asia/Chongqing\n- 91: Asia/Hong_Kong\n- 92: Asia/Kuala_Lumpur\n- 93: Australia/Perth\n- 94: Asia/Singapore\n- 95: Asia/Taipei\n- 96: Asia/Ulaanbaatar\n- 97: Asia/Urumqi\n- 98: Asia/Irkutsk\n- 99: Asia/Seoul\n- 100: Asia/Tokyo\n- 101: Australia/Adelaide\n- 102: Australia/Darwin\n- 103: Asia/Yakutsk\n- 104: Australia/Brisbane\n- 110: Australia/Sydney\n- 106: Pacific/Guam\n- 107: Australia/Hobart\n- 108: Australia/Melbourne\n- 109: Pacific/Port_Moresby\n- 111: Asia/Vladivostok\n- 112: Asia/Magadan\n- 113: Pacific/Auckland\n- 114: Pacific/Fiji\n- 115: Asia/Dubai\n',
    }),
])

export type TimezoneType = z.infer<typeof TimezoneTypeSchema>

export const CountryTypeSchema = z.xor([
  z
    .int()
    .meta({
      description:
        "Available country types:\n- 4: Afghanistan (AF/AFG)\n- 8: Albania (AL/ALB)\n- 10: Antarctica (AQ/ATA)\n- 12: Algeria (DZ/DZA)\n- 16: American Samoa (AS/ASM)\n- 20: Andorra (AD/AND)\n- 24: Angola (AO/AGO)\n- 28: Antigua and Barbuda (AG/ATG)\n- 31: Azerbaijan (AZ/AZE)\n- 32: Argentina (AR/ARG)\n- 36: Australia (AU/AUS)\n- 40: Austria (AT/AUT)\n- 44: Bahamas (BS/BHS)\n- 48: Bahrain (BH/BHR)\n- 50: Bangladesh (BD/BGD)\n- 51: Armenia (AM/ARM)\n- 52: Barbados (BB/BRB)\n- 56: Belgium (BE/BEL)\n- 60: Bermuda (BM/BMU)\n- 64: Bhutan (BT/BTN)\n- 68: Bolivia, Plurinational State of (BO/BOL)\n- 70: Bosnia and Herzegovina (BA/BIH)\n- 72: Botswana (BW/BWA)\n- 74: Bouvet Island (BV/BVT)\n- 76: Brazil (BR/BRA)\n- 84: Belize (BZ/BLZ)\n- 86: British Indian Ocean Territory (IO/IOT)\n- 90: Solomon Islands (SB/SLB)\n- 92: Virgin Islands, British (VG/VGB)\n- 96: Brunei Darussalam (BN/BRN)\n- 100: Bulgaria (BG/BGR)\n- 104: Myanmar (MM/MMR)\n- 108: Burundi (BI/BDI)\n- 112: Belarus (BY/BLR)\n- 116: Cambodia (KH/KHM)\n- 120: Cameroon (CM/CMR)\n- 124: Canada (CA/CAN)\n- 132: Cape Verde (CV/CPV)\n- 136: Cayman Islands (KY/CYM)\n- 140: Central African Republic (CF/CAF)\n- 144: Sri Lanka (LK/LKA)\n- 148: Chad (TD/TCD)\n- 152: Chile (CL/CHL)\n- 156: China (CN/CHN)\n- 158: Taiwan (TW/TWN)\n- 162: Christmas Island (CX/CXR)\n- 166: Cocos (Keeling) Islands (CC/CCK)\n- 170: Colombia (CO/COL)\n- 174: Comoros (KM/COM)\n- 175: Mayotte (YT/MYT)\n- 178: Congo (CG/COG)\n- 180: Congo, the Democratic Republic of the (CD/COD)\n- 184: Cook Islands (CK/COK)\n- 188: Costa Rica (CR/CRI)\n- 191: Croatia (HR/HRV)\n- 192: Cuba (CU/CUB)\n- 196: Cyprus (CY/CYP)\n- 203: Czech Republic (CZ/CZE)\n- 204: Benin (BJ/BEN)\n- 208: Denmark (DK/DNK)\n- 212: Dominica (DM/DMA)\n- 214: Dominican Republic (DO/DOM)\n- 218: Ecuador (EC/ECU)\n- 222: El Salvador (SV/SLV)\n- 226: Equatorial Guinea (GQ/GNQ)\n- 231: Ethiopia (ET/ETH)\n- 232: Eritrea (ER/ERI)\n- 233: Estonia (EE/EST)\n- 234: Faroe Islands (FO/FRO)\n- 238: Falkland Islands (Malvinas) (FK/FLK)\n- 239: South Georgia and the South Sandwich Islands (GS/SGS)\n- 242: Fiji (FJ/FJI)\n- 246: Finland (FI/FIN)\n- 248: Åland Islands (AX/ALA)\n- 250: France (FR/FRA)\n- 254: French Guiana (GF/GUF)\n- 258: French Polynesia (PF/PYF)\n- 260: French Southern Territories (TF/ATF)\n- 262: Djibouti (DJ/DJI)\n- 266: Gabon (GA/GAB)\n- 268: Georgia (GE/GEO)\n- 270: Gambia (GM/GMB)\n- 275: Palestine (PS/PSE)\n- 276: Germany (DE/DEU)\n- 288: Ghana (GH/GHA)\n- 292: Gibraltar (GI/GIB)\n- 296: Kiribati (KI/KIR)\n- 300: Greece (GR/GRC)\n- 304: Greenland (GL/GRL)\n- 308: Grenada (GD/GRD)\n- 312: Guadeloupe (GP/GLP)\n- 316: Guam (GU/GUM)\n- 320: Guatemala (GT/GTM)\n- 324: Guinea (GN/GIN)\n- 328: Guyana (GY/GUY)\n- 332: Haiti (HT/HTI)\n- 334: Heard Island and McDonald Islands (HM/HMD)\n- 336: Holy See (Vatican City State) (VA/VAT)\n- 340: Honduras (HN/HND)\n- 344: Hong Kong (HK/HKG)\n- 348: Hungary (HU/HUN)\n- 352: Iceland (IS/ISL)\n- 356: India (IN/IND)\n- 360: Indonesia (ID/IDN)\n- 364: Iran, Islamic Republic of (IR/IRN)\n- 368: Iraq (IQ/IRQ)\n- 372: Ireland (IE/IRL)\n- 376: Israel (IL/ISR)\n- 380: Italy (IT/ITA)\n- 384: Côte d'Ivoire (CI/CIV)\n- 388: Jamaica (JM/JAM)\n- 392: Japan (JP/JPN)\n- 398: Kazakhstan (KZ/KAZ)\n- 400: Jordan (JO/JOR)\n- 404: Kenya (KE/KEN)\n- 408: Korea, Democratic People's Republic of (KP/PRK)\n- 410: Korea, Republic of (KR/KOR)\n- 414: Kuwait (KW/KWT)\n- 417: Kyrgyzstan (KG/KGZ)\n- 418: Lao People's Democratic Republic (LA/LAO)\n- 422: Lebanon (LB/LBN)\n- 426: Lesotho (LS/LSO)\n- 428: Latvia (LV/LVA)\n- 430: Liberia (LR/LBR)\n- 434: Libya (LY/LBY)\n- 438: Liechtenstein (LI/LIE)\n- 440: Lithuania (LT/LTU)\n- 442: Luxembourg (LU/LUX)\n- 446: Macao (MO/MAC)\n- 450: Madagascar (MG/MDG)\n- 454: Malawi (MW/MWI)\n- 458: Malaysia (MY/MYS)\n- 462: Maldives (MV/MDV)\n- 466: Mali (ML/MLI)\n- 470: Malta (MT/MLT)\n- 474: Martinique (MQ/MTQ)\n- 478: Mauritania (MR/MRT)\n- 480: Mauritius (MU/MUS)\n- 484: Mexico (MX/MEX)\n- 492: Monaco (MC/MCO)\n- 496: Mongolia (MN/MNG)\n- 498: Moldova, Republic of (MD/MDA)\n- 499: Montenegro (ME/MNE)\n- 500: Montserrat (MS/MSR)\n- 504: Morocco (MA/MAR)\n- 508: Mozambique (MZ/MOZ)\n- 512: Oman (OM/OMN)\n- 516: Namibia (NA/NAM)\n- 520: Nauru (NR/NRU)\n- 524: Nepal (NP/NPL)\n- 528: Netherlands (NL/NLD)\n- 531: Curaçao (CW/CUW)\n- 533: Aruba (AW/ABW)\n- 534: Sint Maarten (Dutch part) (SX/SXM)\n- 535: Bonaire, Sint Eustatius and Saba (BQ/BES)\n- 540: New Caledonia (NC/NCL)\n- 548: Vanuatu (VU/VUT)\n- 554: New Zealand (NZ/NZL)\n- 558: Nicaragua (NI/NIC)\n- 562: Niger (NE/NER)\n- 566: Nigeria (NG/NGA)\n- 570: Niue (NU/NIU)\n- 574: Norfolk Island (NF/NFK)\n- 578: Norway (NO/NOR)\n- 580: Northern Mariana Islands (MP/MNP)\n- 581: United States Minor Outlying Islands (UM/UMI)\n- 583: Micronesia, Federated States of (FM/FSM)\n- 584: Marshall Islands (MH/MHL)\n- 585: Palau (PW/PLW)\n- 586: Pakistan (PK/PAK)\n- 591: Panama (PA/PAN)\n- 598: Papua New Guinea (PG/PNG)\n- 600: Paraguay (PY/PRY)\n- 604: Peru (PE/PER)\n- 608: Philippines (PH/PHL)\n- 612: Pitcairn (PN/PCN)\n- 616: Poland (PL/POL)\n- 620: Portugal (PT/PRT)\n- 624: Guinea-Bissau (GW/GNB)\n- 626: Timor-Leste (TL/TLS)\n- 630: Puerto Rico (PR/PRI)\n- 634: Qatar (QA/QAT)\n- 638: Réunion (RE/REU)\n- 642: Romania (RO/ROU)\n- 643: Russian Federation (RU/RUS)\n- 646: Rwanda (RW/RWA)\n- 652: Saint Barthélemy (BL/BLM)\n- 654: Saint Helena, Ascension and Tristan da Cunha (SH/SHN)\n- 659: Saint Kitts and Nevis (KN/KNA)\n- 660: Anguilla (AI/AIA)\n- 662: Saint Lucia (LC/LCA)\n- 663: Saint Martin (French part) (MF/MAF)\n- 666: Saint Pierre and Miquelon (PM/SPM)\n- 670: Saint Vincent and the Grenadines (VC/VCT)\n- 674: San Marino (SM/SMR)\n- 678: Sao Tome and Principe (ST/STP)\n- 682: Saudi Arabia (SA/SAU)\n- 686: Senegal (SN/SEN)\n- 688: Serbia (RS/SRB)\n- 690: Seychelles (SC/SYC)\n- 694: Sierra Leone (SL/SLE)\n- 702: Singapore (SG/SGP)\n- 703: Slovakia (SK/SVK)\n- 704: Viet Nam (VN/VNM)\n- 705: Slovenia (SI/SVN)\n- 706: Somalia (SO/SOM)\n- 710: South Africa (ZA/ZAF)\n- 716: Zimbabwe (ZW/ZWE)\n- 724: Spain (ES/ESP)\n- 728: South Sudan (SS/SSD)\n- 729: Sudan (SD/SDN)\n- 732: Western Sahara (EH/ESH)\n- 740: Suriname (SR/SUR)\n- 744: Svalbard and Jan Mayen (SJ/SJM)\n- 748: Swaziland (SZ/SWZ)\n- 752: Sweden (SE/SWE)\n- 756: Switzerland (CH/CHE)\n- 760: Syrian Arab Republic (SY/SYR)\n- 762: Tajikistan (TJ/TJK)\n- 764: Thailand (TH/THA)\n- 768: Togo (TG/TGO)\n- 772: Tokelau (TK/TKL)\n- 776: Tonga (TO/TON)\n- 780: Trinidad and Tobago (TT/TTO)\n- 784: United Arab Emirates (AE/ARE)\n- 788: Tunisia (TN/TUN)\n- 792: Turkey (TR/TUR)\n- 795: Turkmenistan (TM/TKM)\n- 796: Turks and Caicos Islands (TC/TCA)\n- 798: Tuvalu (TV/TUV)\n- 800: Uganda (UG/UGA)\n- 804: Ukraine (UA/UKR)\n- 807: Macedonia, the former Yugoslav Republic of (MK/MKD)\n- 818: Egypt (EG/EGY)\n- 826: United Kingdom (GB/GBR)\n- 831: Guernsey (GG/GGY)\n- 832: Jersey (JE/JEY)\n- 833: Isle of Man (IM/IMN)\n- 834: Tanzania, United Republic of (TZ/TZA)\n- 840: United States (US/USA)\n- 850: Virgin Islands, U.S. (VI/VIR)\n- 854: Burkina Faso (BF/BFA)\n- 858: Uruguay (UY/URY)\n- 860: Uzbekistan (UZ/UZB)\n- 862: Venezuela, Bolivarian Republic of (VE/VEN)\n- 876: Wallis and Futuna (WF/WLF)\n- 882: Samoa (WS/WSM)\n- 887: Yemen (YE/YEM)\n- 894: Zambia (ZM/ZMB)\n",
    }),
])

export type CountryType = z.infer<typeof CountryTypeSchema>

export const PaginationSchema = z.object({
  total: z
    .int()
    .meta({ description: 'The total number of items', examples: [1], readOnly: true })
    .exactOptional(),
  count: z
    .int()
    .meta({ description: 'The number of items per page', examples: [1], readOnly: true })
    .exactOptional(),
  per_page: z
    .int()
    .meta({ description: 'The number of items per page', examples: [1], readOnly: true })
    .exactOptional(),
  current_page: z
    .int()
    .meta({ description: 'The current page number', examples: [1], readOnly: true })
    .exactOptional(),
  total_pages: z
    .int()
    .meta({ description: 'The total number of pages', examples: [1], readOnly: true })
    .exactOptional(),
  links: z.object({}).meta({ description: 'The pagination links', readOnly: true }).exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const MetaSchema = z.object({ pagination: PaginationSchema.exactOptional() })

export type Meta = z.infer<typeof MetaSchema>

export const TaskRequestSchema = z.object({
  description: z
    .string()
    .meta({ description: 'Task description', examples: ['Complete project documentation'] }),
  client_id: z
    .string()
    .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({ description: 'The hashed ID of the project', examples: ['P2J234DFA'] })
    .exactOptional(),
  time_log: z
    .string()
    .meta({ description: 'Time logged for the task', examples: ['2.5'] })
    .exactOptional(),
  status_id: z
    .int()
    .meta({ description: 'Status ID of the task', examples: [1] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the task is deleted', examples: [false] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp when task was archived', examples: [1640995200] })
    .exactOptional(),
  due_date: z.iso
    .date()
    .meta({ description: 'Due date for the task', examples: ['2024-01-31'] })
    .exactOptional(),
  estimated_duration: z
    .int()
    .meta({ description: 'Estimated duration for the task in seconds', examples: [7200] })
    .exactOptional(),
  priority: z
    .int()
    .meta({ description: 'Priority level of the task', examples: [1] })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type TaskRequest = z.infer<typeof TaskRequestSchema>

export const LocationRequestSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The location name', examples: ['Warehouse A'] })
    .exactOptional(),
  address1: z
    .string()
    .meta({ description: 'The first line of the address', examples: ['123 Business Street'] })
    .exactOptional(),
  address2: z
    .string()
    .meta({ description: 'The second line of the address', examples: ['Suite 100'] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'The city name', examples: ['San Francisco'] })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'The state or region', examples: ['CA'] })
    .exactOptional(),
  postal_code: z
    .string()
    .meta({ description: 'The postal or zip code', examples: ['94107'] })
    .exactOptional(),
  country_id: z
    .string()
    .meta({ description: 'The ID of the associated country', examples: ['840'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .nullable()
    .meta({ description: 'Custom field value 1' })
    .exactOptional(),
  custom_value2: z
    .string()
    .nullable()
    .meta({ description: 'Custom field value 2' })
    .exactOptional(),
  custom_value3: z
    .string()
    .nullable()
    .meta({ description: 'Custom field value 3' })
    .exactOptional(),
  custom_value4: z
    .string()
    .nullable()
    .meta({ description: 'Custom field value 4' })
    .exactOptional(),
  is_shipping_location: z
    .boolean()
    .meta({ description: 'Indicates if this is a shipping location', examples: [true] })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({ description: 'The vendor hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
})

export type LocationRequest = z.infer<typeof LocationRequestSchema>

export const InvoiceItemSchema = z.object({
  quantity: z
    .number()
    .meta({ description: 'The quantity of the product offered for this line item', examples: [1] })
    .exactOptional(),
  cost: z
    .float32()
    .meta({ description: 'The cost of the product offered for this line item', examples: [10] })
    .exactOptional(),
  product_key: z
    .string()
    .meta({
      description:
        'The product key of the product offered for this line item (Referred to as Product in the product tab)',
      examples: ['Product key'],
    })
    .exactOptional(),
  tags: z
    .string()
    .meta({
      description: 'A comma-separated snapshot of the product tag names for this line item',
      examples: ['Retail,Priority Customer'],
    })
    .exactOptional(),
  product_cost: z
    .float32()
    .meta({
      description:
        'The cost of the product offered for this line item (Referred to as Cost in the product tab)',
      examples: [10],
    })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description: 'The notes/description for the product offered for this line item',
      examples: ['Item notes'],
    })
    .exactOptional(),
  discount: z
    .float32()
    .meta({
      description: 'The discount applied to the product offered for this line item',
      examples: [5],
    })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description:
        'Indicates whether the discount applied to the product offered for this line item is a fixed amount or a percentage',
      examples: [false],
    })
    .exactOptional(),
  is_optional: z
    .boolean()
    .meta({
      description:
        'Indicates whether this line item is an optional quote item that the client may select or decline',
      examples: [false],
    })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({
      description: 'The name of the first tax applied to the product offered for this line item',
      examples: ['GST'],
    })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({
      description: 'The rate of the first tax applied to the product offered for this line item',
      examples: [10],
    })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({
      description: 'The name of the second tax applied to the product offered for this line item',
      examples: ['VAT'],
    })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({
      description: 'The rate of the second tax applied to the product offered for this line item',
      examples: [5],
    })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({
      description: 'The name of the third tax applied to the product offered for this line item',
      examples: ['CA Sales Tax'],
    })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({
      description: 'The rate of the third tax applied to the product offered for this line item',
      examples: [3],
    })
    .exactOptional(),
  sort_id: z
    .string()
    .meta({ description: 'Deprecated', examples: ['0'], deprecated: true })
    .exactOptional(),
  line_total: z
    .float32()
    .meta({
      description: 'The total amount of the product offered for this line item',
      examples: [10],
      readOnly: true,
    })
    .exactOptional(),
  gross_line_total: z
    .float32()
    .meta({
      description: 'The total amount of the product offered for this line item before discounts',
      examples: [15],
      readOnly: true,
    })
    .exactOptional(),
  tax_amount: z
    .float32()
    .meta({
      description: 'The total amount of tax applied to the product offered for this line item',
      examples: [1],
      readOnly: true,
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({
      description: 'The first custom value of the product offered for this line item',
      examples: ['Custom value 1'],
    })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({
      description: 'The second custom value of the product offered for this line item',
      examples: ['Custom value 2'],
    })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({
      description: 'The third custom value of the product offered for this line item',
      examples: ['Custom value 3'],
    })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({
      description: 'The fourth custom value of the product offered for this line item',
      examples: ['Custom value 4'],
    })
    .exactOptional(),
  type_id: z
    .string()
    .default('1')
    .meta({
      description:
        '1 = product, 2 = service, 3 unpaid gateway fee, 4 paid gateway fee, 5 late fee, 6 expense',
      examples: ['1'],
    })
    .exactOptional(),
  tax_id: z
    .string()
    .default('1')
    .meta({
      description:
        'The tax ID of the product: 1 product, 2 service, 3 digital, 4 shipping, 5 exempt, 5 reduced tax, 7 override, 8 zero rate, 9 reverse tax',
      examples: ['1'],
    })
    .exactOptional(),
  net_cost: z
    .float32()
    .meta({
      description: 'The cost of the line item net of inclusive taxes',
      examples: [10],
      readOnly: true,
    })
    .exactOptional(),
  date: z
    .string()
    .meta({
      description: 'The date of the line item, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  task_id: z
    .string()
    .meta({
      description:
        'The hashed id of the task this line item was created from, an empty string when there is none',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  expense_id: z
    .string()
    .meta({
      description:
        'The hashed id of the expense this line item was created from, an empty string when there is none',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  unit_code: z
    .string()
    .default('C62')
    .meta({
      description: 'The UN/ECE Recommendation 20 unit code used in e-invoices',
      examples: ['C62'],
    })
    .exactOptional(),
  income_account_id: z
    .string()
    .meta({
      description:
        'The id of the income account this line item is booked to in a connected accounting system such as QuickBooks, an empty string when not set',
      examples: [''],
    })
    .exactOptional(),
})

export type InvoiceItem = z.infer<typeof InvoiceItemSchema>

export const QuoteRequestSchema = z.object({
  client_id: z
    .string()
    .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
  date: z.iso
    .date()
    .meta({ description: 'Quote date', examples: ['2024-01-01'] })
    .exactOptional(),
  due_date: z.iso
    .date()
    .meta({ description: 'Due date for the quote', examples: ['2024-01-31'] })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'Private notes for the quote',
      examples: ['Internal notes about this quote'],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({ description: 'Public notes for the quote', examples: ['Thank you for your business!'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the quote' })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type QuoteRequest = z.infer<typeof QuoteRequestSchema>

export const ErrorSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Something terrible went wrong', examples: ['Unexpected error'] })
    .exactOptional(),
  code: z
    .int()
    .meta({ description: 'The HTTP error code, ie 5xx 4xx', examples: [500] })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ClientGatewayTokenSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The hashed id of the client gateway token',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  token: z
    .string()
    .meta({ description: 'The payment token', examples: ['2'] })
    .exactOptional(),
  company_gateway_id: z
    .string()
    .meta({ description: 'The hashed id of the company gateway', examples: ['2'] })
    .exactOptional(),
  is_default: z
    .boolean()
    .meta({
      description: 'Flag determining if the token is the default payment method',
      examples: [true],
    })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the client gateway token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the client gateway token was created, as a Unix timestamp in seconds',
    })
    .exactOptional(),
  gateway_customer_reference: z
    .string()
    .meta({
      description:
        'The id of the customer at the payment gateway, for example a Stripe customer id (cus_...)',
    })
    .exactOptional(),
  gateway_type_id: z
    .string()
    .meta({ description: 'The gateway type id, for example 1 for credit card' })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the client gateway token has been deleted' })
    .exactOptional(),
  meta: z
    .any()
    .meta({
      description:
        'Details of the payment method, such as the card brand, last 4 digits and expiry',
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'When the client gateway token was last changed, as a Unix timestamp in seconds',
    })
    .exactOptional(),
})

export type ClientGatewayToken = z.infer<typeof ClientGatewayTokenSchema>

export const ClientGatewayTokenRequestSchema = z
  .intersection(
    ClientGatewayTokenSchema,
    z.object({
      client_id: z
        .string()
        .meta({ description: 'The hashed_id of the client', examples: ['2'] })
        .exactOptional(),
      routing_number: z
        .string()
        .meta({ description: 'THe bank account routing number', examples: ['2'] })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The client gateway token fields a request can send: the ClientGatewayToken fields, plus inputs the API accepts but does not return',
  })

export type ClientGatewayTokenRequest = z.infer<typeof ClientGatewayTokenRequestSchema>

export const ExpenseCategorySchema = z.object({
  id: z
    .string()
    .meta({ description: 'The expense hashed id', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The expense category name', examples: ['Accounting'] })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['XS987sD'] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Flag determining whether the expense category has been deleted',
      examples: [true],
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'The updated at timestamp', examples: [2] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'The created at timestamp', examples: [2] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  color: z
    .string()
    .meta({ description: 'The colour of the category as a hex code' })
    .exactOptional(),
})

export type ExpenseCategory = z.infer<typeof ExpenseCategorySchema>

export const ClientContactSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The hashed if of the contact', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  first_name: z
    .string()
    .meta({ description: 'The first name of the contact', examples: ['John'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ description: 'The last name of the contact', examples: ['Doe'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'The phone number of the contact', examples: ['555-152-4524'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A Custom field value', examples: [''] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A Custom field value', examples: [''] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A Custom field value', examples: [''] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A Custom field value', examples: [''] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'The email of the contact', examples: [''] })
    .exactOptional(),
  password: z
    .string()
    .meta({ description: 'The hashed password of the contact', examples: ['*****'] })
    .exactOptional(),
  contact_key: z
    .string()
    .meta({
      description: 'A unique identifier for the contact',
      examples: ['JD0X52bkfZlJRiroCJ0tcSiAjsJTntZ5uqKdiZ0a'],
      readOnly: true,
    })
    .exactOptional(),
  is_primary: z
    .boolean()
    .meta({
      description: 'Defines is this contact is the primary contact for the client',
      examples: [true],
    })
    .exactOptional(),
  is_locked: z
    .boolean()
    .meta({
      description: 'Boolean value defines if the contact has been locked out.',
      examples: [true],
    })
    .exactOptional(),
  send_email: z
    .boolean()
    .meta({
      description: 'Boolean value determines is this contact should receive emails',
      examples: [true],
    })
    .exactOptional(),
  cc_only: z
    .boolean()
    .meta({
      description:
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
      examples: [false],
    })
    .exactOptional(),
  can_sign: z
    .boolean()
    .meta({
      description:
        'When true this contact is permitted to electronically sign invitations (invoices, quotes, credits, purchase orders, recurring invoices).',
      examples: [false],
    })
    .exactOptional(),
  last_login: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  link: z
    .string()
    .meta({ description: 'The client portal login link of the contact' })
    .exactOptional(),
})

export type ClientContact = z.infer<typeof ClientContactSchema>

export const ClientSettingsSchema = z.object({
  currency_id: z.string().meta({ description: 'The default currency id', examples: ['1'] }),
  timezone_id: z
    .string()
    .meta({ description: 'The timezone id', examples: ['15'] })
    .exactOptional(),
  date_format_id: z
    .string()
    .meta({ description: 'The date format id', examples: ['15'] })
    .exactOptional(),
  military_time: z
    .boolean()
    .meta({ description: 'Toggles 12/24 hour time', examples: [true] })
    .exactOptional(),
  language_id: z
    .string()
    .meta({ description: 'The language id', examples: ['1'] })
    .exactOptional(),
  show_currency_code: z
    .boolean()
    .meta({ description: 'Toggles whether the currency symbol or code is shown', examples: [true] })
    .exactOptional(),
  payment_terms: z
    .int()
    .meta({
      description:
        '-1 sets no payment term, 0 sets payment due immediately, positive integers indicates payment terms in days',
      examples: [1],
    })
    .exactOptional(),
  company_gateway_ids: z
    .string()
    .meta({ description: 'A commad separate list of available gateways', examples: ['1,2,3,4'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A Custom Label', examples: ['Custom Label'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A Custom Label', examples: ['Custom Label'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A Custom Label', examples: ['Custom Label'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A Custom Label', examples: ['Custom Label'] })
    .exactOptional(),
  default_task_rate: z
    .float32()
    .meta({ description: 'The default task rate', examples: [10] })
    .exactOptional(),
  send_reminders: z
    .boolean()
    .meta({ description: 'Toggles whether reminders are sent', examples: [true] })
    .exactOptional(),
  enable_client_portal_tasks: z
    .boolean()
    .meta({ description: 'Show/hide the tasks panel in the client portal', examples: [true] })
    .exactOptional(),
  email_style: z
    .string()
    .meta({ description: 'options include plain,light,dark,custom', examples: ['light'] })
    .exactOptional(),
  reply_to_email: z
    .string()
    .meta({ description: 'The reply to email address', examples: ['email@gmail.com'] })
    .exactOptional(),
  bcc_email: z
    .string()
    .meta({
      description: 'A comma separate list of BCC emails',
      examples: ['email@gmail.com, contact@gmail.com'],
    })
    .exactOptional(),
  pdf_email_attachment: z
    .boolean()
    .meta({ description: 'Toggles whether to attach PDF as attachment', examples: [true] })
    .exactOptional(),
  ubl_email_attachment: z
    .boolean()
    .meta({ description: 'Toggles whether to attach UBL as attachment', examples: [true] })
    .exactOptional(),
  email_style_custom: z
    .string()
    .meta({ description: 'The custom template', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  counter_number_applied: z
    .string()
    .meta({
      description:
        'enum when the invoice number counter is set, ie when_saved, when_sent, when_paid',
      examples: ['when_sent'],
    })
    .exactOptional(),
  quote_number_applied: z
    .string()
    .meta({
      description: 'enum when the quote number counter is set, ie when_saved, when_sent',
      examples: ['when_sent'],
    })
    .exactOptional(),
  custom_message_dashboard: z
    .string()
    .meta({
      description: 'A custom message which is displayed on the dashboard',
      examples: ['Please pay invoices immediately'],
    })
    .exactOptional(),
  custom_message_unpaid_invoice: z
    .string()
    .meta({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
      examples: ['Please pay invoices immediately'],
    })
    .exactOptional(),
  custom_message_paid_invoice: z
    .string()
    .meta({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
      examples: ['Thanks for paying this invoice!'],
    })
    .exactOptional(),
  custom_message_unapproved_quote: z
    .string()
    .meta({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
      examples: ['Please approve quote'],
    })
    .exactOptional(),
  lock_invoices: z
    .boolean()
    .meta({
      description: 'Toggles whether invoices are locked once sent and cannot be modified further',
      examples: [true],
    })
    .exactOptional(),
  auto_archive_invoice: z
    .boolean()
    .meta({
      description: 'Toggles whether a invoice is archived immediately following payment',
      examples: [true],
    })
    .exactOptional(),
  auto_archive_quote: z
    .boolean()
    .meta({
      description: 'Toggles whether a quote is archived after being converted to a invoice',
      examples: [true],
    })
    .exactOptional(),
  auto_convert_quote: z
    .boolean()
    .meta({
      description: 'Toggles whether a quote is converted to a invoice when approved',
      examples: [true],
    })
    .exactOptional(),
  inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Boolean flag determining whether inclusive or exclusive taxes are used',
      examples: [true],
    })
    .exactOptional(),
  task_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the task number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  task_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for tasks', examples: [1] })
    .exactOptional(),
  reminder_send_time: z
    .int()
    .meta({
      description: 'Time from UTC +0 when the email will be sent to the client',
      examples: [32400],
    })
    .exactOptional(),
  expense_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the expense number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  expense_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for expenses', examples: [1] })
    .exactOptional(),
  vendor_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the vendor number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  vendor_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for vendors', examples: [1] })
    .exactOptional(),
  ticket_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the ticket number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  ticket_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for tickets', examples: [1] })
    .exactOptional(),
  payment_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the payment number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  payment_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for payments', examples: [1] })
    .exactOptional(),
  invoice_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the invoice number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  invoice_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for invoices', examples: [1] })
    .exactOptional(),
  quote_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the quote number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  quote_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for quotes', examples: [1] })
    .exactOptional(),
  client_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the client number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  client_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for clients', examples: [1] })
    .exactOptional(),
  credit_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the credit number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  credit_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for credits', examples: [1] })
    .exactOptional(),
  reset_counter_frequency_id: z
    .int()
    .meta({
      description: 'CONSTANT which is used to apply the frequency which the counters are reset',
      examples: [1],
    })
    .exactOptional(),
  reset_counter_date: z
    .string()
    .meta({
      description: 'The explicit date which is used to reset counters',
      examples: ['2019-01-01'],
    })
    .exactOptional(),
  counter_padding: z
    .int()
    .meta({ description: 'Pads the counter with leading zeros', examples: [1] })
    .exactOptional(),
  shared_invoice_quote_counter: z
    .boolean()
    .meta({
      description: 'Flags whether to share the counter for invoices and quotes',
      examples: [true],
    })
    .exactOptional(),
  invoice_terms: z
    .string()
    .meta({ description: 'The default invoice terms', examples: ['Invoice Terms are...'] })
    .exactOptional(),
  quote_terms: z
    .string()
    .meta({ description: 'The default quote terms', examples: ['Quote Terms are...'] })
    .exactOptional(),
  invoice_taxes: z
    .number()
    .meta({ description: 'Taxes can be applied to the invoice', examples: [1] })
    .exactOptional(),
  invoice_design_id: z
    .string()
    .meta({ description: 'The default design id (invoice, quote etc)', examples: ['1'] })
    .exactOptional(),
  quote_design_id: z
    .string()
    .meta({ description: 'The default design id (invoice, quote etc)', examples: ['1'] })
    .exactOptional(),
  invoice_footer: z
    .string()
    .meta({ description: 'The default invoice footer', examples: ['1'] })
    .exactOptional(),
  invoice_labels: z
    .string()
    .meta({ description: 'JSON string of invoice labels', examples: ['1'] })
    .exactOptional(),
  tax_rate1: z
    .number()
    .meta({ description: 'The tax rate (float)', examples: [10] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  tax_rate2: z
    .number()
    .meta({ description: 'The tax rate (float)', examples: [10] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  tax_rate3: z
    .number()
    .meta({ description: 'The tax rate (float)', examples: [10] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  payment_type_id: z
    .string()
    .meta({ description: 'The default payment type id', examples: ['1'] })
    .exactOptional(),
  email_sending_method: z
    .string()
    .meta({
      description: 'The email driver to use to send email, options include default, gmail',
      examples: ['default'],
    })
    .exactOptional(),
  gmail_sending_user_id: z
    .string()
    .meta({
      description: 'The hashed_id of the user account to send email from',
      examples: ['F76sd34D'],
    })
    .exactOptional(),
  email_subject_invoice: z
    .string()
    .meta({ description: '', examples: ['Your Invoice Subject'] })
    .exactOptional(),
  email_subject_quote: z
    .string()
    .meta({ description: '', examples: ['Your Quote Subject'] })
    .exactOptional(),
  email_subject_payment: z
    .string()
    .meta({ description: '', examples: ['Your Payment Subject'] })
    .exactOptional(),
  email_template_invoice: z
    .string()
    .meta({ description: 'The full template for invoice emails', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_quote: z
    .string()
    .meta({ description: 'The full template for quote emails', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_payment: z
    .string()
    .meta({ description: 'The full template for payment emails', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_subject_reminder1: z
    .string()
    .meta({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_subject_reminder2: z
    .string()
    .meta({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_subject_reminder3: z
    .string()
    .meta({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_subject_reminder_endless: z
    .string()
    .meta({ description: 'Email subject for endless reminders', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_reminder1: z
    .string()
    .meta({ description: 'The full template for Reminder 1', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_reminder2: z
    .string()
    .meta({ description: 'The full template for Reminder 2', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_reminder3: z
    .string()
    .meta({ description: 'The full template for Reminder 3', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_reminder_endless: z
    .string()
    .meta({ description: 'The full template for enless reminders', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  show_accept_invoice_terms: z
    .boolean()
    .meta({
      description: 'Toggles whether the terms dialogue is shown to the client',
      examples: [true],
    })
    .exactOptional(),
  show_accept_quote_terms: z
    .boolean()
    .meta({
      description: 'Toggles whether the terms dialogue is shown to the client',
      examples: [true],
    })
    .exactOptional(),
  require_invoice_signature: z
    .boolean()
    .meta({ description: 'Toggles whether a invoice signature is required', examples: [true] })
    .exactOptional(),
  require_quote_signature: z
    .boolean()
    .meta({ description: 'Toggles whether a quote signature is required', examples: [true] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The company name', examples: ['Acme Co'] })
    .exactOptional(),
  company_logo: z
    .object({})
    .meta({ description: 'The company logo file', examples: [{}] })
    .exactOptional(),
  website: z
    .string()
    .meta({ description: 'The company website URL', examples: ['https://www.acme.com'] })
    .exactOptional(),
  address1: z
    .string()
    .meta({ description: 'The company address line 1', examples: ['Suite 888'] })
    .exactOptional(),
  address2: z
    .string()
    .meta({ description: 'The company address line 2', examples: ['5 Jimbo Way'] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'The company city', examples: ['Sydney'] })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'The company state', examples: ['Florisa'] })
    .exactOptional(),
  postal_code: z
    .string()
    .meta({ description: 'The company zip/postal code', examples: ['90210'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'The company phone', examples: ['555-213-3948'] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'The company email', examples: ['joe@acme.co'] })
    .exactOptional(),
  country_id: z
    .string()
    .meta({ description: 'The country ID', examples: ['1'] })
    .exactOptional(),
  vat_number: z
    .string()
    .meta({ description: 'The company VAT/TAX ID number', examples: ['32 120 377 720'] })
    .exactOptional(),
  page_size: z
    .string()
    .meta({ description: 'The default page size', examples: ['A4'] })
    .exactOptional(),
  font_size: z
    .number()
    .meta({ description: 'The font size', examples: [9] })
    .exactOptional(),
  primary_font: z
    .string()
    .meta({ description: 'The primary font', examples: ['roboto'] })
    .exactOptional(),
  secondary_font: z
    .string()
    .meta({ description: 'The secondary font', examples: ['roboto'] })
    .exactOptional(),
  hide_paid_to_date: z
    .boolean()
    .meta({ description: 'Flags whether to hide the paid to date field', examples: [false] })
    .exactOptional(),
  embed_documents: z
    .boolean()
    .meta({ description: 'Toggled whether to embed documents in the PDF', examples: [false] })
    .exactOptional(),
  all_pages_header: z
    .boolean()
    .meta({ description: 'The header for the PDF', examples: [false] })
    .exactOptional(),
  all_pages_footer: z
    .boolean()
    .meta({ description: 'The footer for the PDF', examples: [false] })
    .exactOptional(),
  document_email_attachment: z
    .boolean()
    .meta({ description: 'Toggles whether to attach documents in the email', examples: [false] })
    .exactOptional(),
  enable_client_portal_password: z
    .boolean()
    .meta({ description: 'Toggles password protection of the client portal', examples: [false] })
    .exactOptional(),
  enable_email_markup: z
    .boolean()
    .meta({ description: 'Toggles the use of markdown in emails', examples: [false] })
    .exactOptional(),
  enable_client_portal_dashboard: z
    .boolean()
    .meta({
      description: 'Toggles whether the client dashboard is shown in the client portal',
      examples: [false],
    })
    .exactOptional(),
  enable_client_portal: z
    .boolean()
    .meta({
      description:
        'Toggles whether the entire client portal is displayed to the client, or only the context',
      examples: [false],
    })
    .exactOptional(),
  email_template_statement: z
    .string()
    .meta({ description: 'The body of the email for statements', examples: ['template matter'] })
    .exactOptional(),
  email_subject_statement: z
    .string()
    .meta({ description: 'The subject of the email for statements', examples: ['subject matter'] })
    .exactOptional(),
  signature_on_pdf: z
    .boolean()
    .meta({
      description: 'Toggles whether the signature (if available) is displayed on the PDF',
      examples: [false],
    })
    .exactOptional(),
  quote_footer: z
    .string()
    .meta({ description: 'The default quote footer', examples: ['the quote footer'] })
    .exactOptional(),
  email_subject_custom1: z
    .string()
    .meta({ description: 'Custom reminder template subject', examples: ['Custom Subject 1'] })
    .exactOptional(),
  email_subject_custom2: z
    .string()
    .meta({ description: 'Custom reminder template subject', examples: ['Custom Subject 2'] })
    .exactOptional(),
  email_subject_custom3: z
    .string()
    .meta({ description: 'Custom reminder template subject', examples: ['Custom Subject 3'] })
    .exactOptional(),
  email_template_custom1: z
    .string()
    .meta({ description: 'Custom reminder template body', examples: ['<HTML>'] })
    .exactOptional(),
  email_template_custom2: z
    .string()
    .meta({ description: 'Custom reminder template body', examples: ['<HTML>'] })
    .exactOptional(),
  email_template_custom3: z
    .string()
    .meta({ description: 'Custom reminder template body', examples: ['<HTML>'] })
    .exactOptional(),
  enable_reminder1: z
    .boolean()
    .meta({ description: 'Toggles whether this reminder is enabled', examples: [false] })
    .exactOptional(),
  enable_reminder2: z
    .boolean()
    .meta({ description: 'Toggles whether this reminder is enabled', examples: [false] })
    .exactOptional(),
  enable_reminder3: z
    .boolean()
    .meta({ description: 'Toggles whether this reminder is enabled', examples: [false] })
    .exactOptional(),
  num_days_reminder1: z
    .number()
    .meta({ description: 'The Reminder interval', examples: [9] })
    .exactOptional(),
  num_days_reminder2: z
    .number()
    .meta({ description: 'The Reminder interval', examples: [9] })
    .exactOptional(),
  num_days_reminder3: z
    .number()
    .meta({ description: 'The Reminder interval', examples: [9] })
    .exactOptional(),
  schedule_reminder1: z
    .string()
    .meta({
      description: '(enum: after_invoice_date, before_due_date, after_due_date)',
      examples: ['after_invoice_date'],
    })
    .exactOptional(),
  schedule_reminder2: z
    .string()
    .meta({
      description: '(enum: after_invoice_date, before_due_date, after_due_date)',
      examples: ['after_invoice_date'],
    })
    .exactOptional(),
  schedule_reminder3: z
    .string()
    .meta({
      description: '(enum: after_invoice_date, before_due_date, after_due_date)',
      examples: ['after_invoice_date'],
    })
    .exactOptional(),
  late_fee_amount1: z
    .number()
    .meta({ description: 'The late fee amount for reminder 1', examples: [10] })
    .exactOptional(),
  late_fee_amount2: z
    .number()
    .meta({ description: 'The late fee amount for reminder 2', examples: [20] })
    .exactOptional(),
  late_fee_amount3: z
    .number()
    .meta({ description: 'The late fee amount for reminder 2', examples: [100] })
    .exactOptional(),
  endless_reminder_frequency_id: z
    .string()
    .meta({ description: 'The frequency id of the endless reminder', examples: ['1'] })
    .exactOptional(),
  client_online_payment_notification: z
    .boolean()
    .meta({
      description: 'Determines if a client should receive the notification for a online payment',
      examples: [false],
    })
    .exactOptional(),
  client_manual_payment_notification: z
    .boolean()
    .meta({
      description:
        'Determines if a client should receive the notification for a manually entered payment',
      examples: [false],
    })
    .exactOptional(),
  enable_e_invoice: z
    .boolean()
    .meta({ description: 'Determines if e-invoicing is enabled', examples: [false] })
    .exactOptional(),
  default_expense_payment_type_id: z
    .string()
    .meta({ description: 'The default payment type for expenses', examples: ['0'] })
    .exactOptional(),
  e_invoice_type: z
    .string()
    .meta({ description: 'The e-invoice type', examples: ['EN16931'] })
    .exactOptional(),
  mailgun_endpoint: z
    .string()
    .meta({
      description: 'The mailgun endpoint - used to determine whether US or EU endpoints are used',
      examples: ['api.mailgun.net or api.eu.mailgun.net'],
    })
    .exactOptional(),
  client_initiated_payments: z
    .boolean()
    .meta({
      description: 'Determines if clients can initiate payments directly from the client portal',
      examples: [false],
    })
    .exactOptional(),
  client_initiated_payments_minimum: z
    .number()
    .meta({ description: 'The minimum amount a client can pay', examples: [10] })
    .exactOptional(),
  sync_invoice_quote_columns: z
    .boolean()
    .meta({
      description:
        'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
      examples: [false],
    })
    .exactOptional(),
  show_task_item_description: z
    .boolean()
    .meta({
      description: 'Determines if the task item description is shown on the invoice',
      examples: [false],
    })
    .exactOptional(),
  allow_billable_task_items: z
    .boolean()
    .meta({ description: 'Determines if task items can be marked as billable', examples: [false] })
    .exactOptional(),
  accept_client_input_quote_approval: z
    .boolean()
    .meta({
      description:
        'Determines if clients can approve quotes and also pass through a PO Number reference',
      examples: [false],
    })
    .exactOptional(),
  custom_sending_email: z
    .string()
    .meta({
      description:
        'When using Mailgun or Postmark, the FROM email address can be customized using this setting.',
      examples: ['bob@gmail.com'],
    })
    .exactOptional(),
  show_paid_stamp: z
    .boolean()
    .meta({
      description: 'Determines if the PAID stamp is shown on the invoice',
      examples: [false],
    })
    .exactOptional(),
  show_shipping_address: z
    .boolean()
    .meta({
      description: 'Determines if the shipping address is shown on the invoice',
      examples: [false],
    })
    .exactOptional(),
  company_logo_size: z
    .number()
    .meta({
      description: 'The size of the company logo on the PDF - percentage value between 0 and 100',
      examples: [100],
    })
    .exactOptional(),
  show_email_footer: z
    .boolean()
    .meta({ description: 'Determines if the email footer is shown on emails', examples: [false] })
    .exactOptional(),
  email_alignment: z
    .string()
    .meta({
      description: 'The alignment of the email body text, options include left / center / right',
      examples: ['left'],
    })
    .exactOptional(),
  auto_bill_standard_invoices: z
    .boolean()
    .meta({
      description:
        'Determines if standard invoices are automatically billed when they are created or due',
      examples: [false],
    })
    .exactOptional(),
  postmark_secret: z
    .string()
    .meta({ description: 'The Postmark secret API key', examples: ['123456'] })
    .exactOptional(),
  mailgun_secret: z
    .string()
    .meta({ description: 'The Mailgun secret API key', examples: ['123456'] })
    .exactOptional(),
  mailgun_domain: z
    .string()
    .meta({ description: 'The Mailgun domain', examples: ['sandbox123456.mailgun.org'] })
    .exactOptional(),
  send_email_on_mark_paid: z
    .boolean()
    .meta({
      description: 'Determines if an email is sent when an invoice is marked as paid',
      examples: [false],
    })
    .exactOptional(),
  vendor_portal_enable_uploads: z
    .boolean()
    .meta({
      description: 'Determines if vendors can upload files to the portal',
      examples: [false],
    })
    .exactOptional(),
  besr_id: z
    .string()
    .meta({ description: 'The BESR ID', examples: ['123456'] })
    .exactOptional(),
  qr_iban: z
    .string()
    .meta({ description: 'The IBAN for the QR code', examples: ['CH123456'] })
    .exactOptional(),
  email_subject_purchase_order: z
    .string()
    .meta({ description: 'The email subject for purchase orders', examples: ['Purchase Order'] })
    .exactOptional(),
  email_template_purchase_order: z
    .string()
    .meta({
      description: 'The email template for purchase orders',
      examples: ['Please see attached your purchase order.'],
    })
    .exactOptional(),
  require_purchase_order_signature: z
    .boolean()
    .meta({
      description: 'Determines if a signature is required on purchase orders',
      examples: [false],
    })
    .exactOptional(),
  purchase_order_public_notes: z
    .string()
    .meta({
      description: 'The public notes for purchase orders',
      examples: ['Please see attached your purchase order.'],
    })
    .exactOptional(),
  purchase_order_terms: z
    .string()
    .meta({
      description: 'The terms for purchase orders',
      examples: ['Please see attached your purchase order.'],
    })
    .exactOptional(),
  purchase_order_footer: z
    .string()
    .meta({
      description: 'The footer for purchase orders',
      examples: ['Please see attached your purchase order.'],
    })
    .exactOptional(),
  purchase_order_design_id: z
    .string()
    .meta({ description: 'The design id for purchase orders', examples: ['hd677df'] })
    .exactOptional(),
  purchase_order_number_pattern: z
    .string()
    .meta({ description: 'The pattern for purchase order numbers', examples: ['PO-000000'] })
    .exactOptional(),
  purchase_order_number_counter: z
    .number()
    .meta({ description: 'The counter for purchase order numbers', examples: [1] })
    .exactOptional(),
  page_numbering_alignment: z
    .string()
    .meta({
      description: 'The alignment for page numbering: options include left / center / right',
      examples: ['left'],
    })
    .exactOptional(),
  page_numbering: z
    .boolean()
    .meta({
      description: 'Determines if page numbering is enabled on Document PDFs',
      examples: [false],
    })
    .exactOptional(),
  auto_archive_invoice_cancelled: z
    .boolean()
    .meta({
      description: 'Determines if invoices are automatically archived when they are cancelled',
      examples: [false],
    })
    .exactOptional(),
  email_from_name: z
    .string()
    .meta({
      description: 'The FROM name for emails when using Custom emailers',
      examples: ['Bob Smith'],
    })
    .exactOptional(),
  show_all_tasks_client_portal: z
    .boolean()
    .meta({
      description: 'Determines if all tasks are shown on the client portal',
      examples: [false],
    })
    .exactOptional(),
  entity_send_time: z
    .int()
    .meta({
      description:
        'The time that emails are sent. The time is localized to the clients locale, integer values from 1 - 24',
      examples: [9],
    })
    .exactOptional(),
  shared_invoice_credit_counter: z
    .boolean()
    .meta({
      description: 'Determines if the invoice and credit counter are shared',
      examples: [false],
    })
    .exactOptional(),
  reply_to_name: z
    .string()
    .meta({ description: 'The reply to name for emails', examples: ['Bob Smith'] })
    .exactOptional(),
  hide_empty_columns_on_pdf: z
    .boolean()
    .meta({ description: 'Determines if empty columns are hidden on PDFs', examples: [false] })
    .exactOptional(),
  enable_reminder_endless: z
    .boolean()
    .meta({ description: 'Determines if endless reminders are enabled', examples: [false] })
    .exactOptional(),
  use_credits_payment: z
    .boolean()
    .meta({
      description: 'Determines if credits can be used as a payment method',
      examples: [false],
    })
    .exactOptional(),
  recurring_invoice_number_pattern: z
    .string()
    .meta({ description: 'The pattern for recurring invoice numbers', examples: ['R-000000'] })
    .exactOptional(),
  recurring_invoice_number_counter: z
    .number()
    .meta({ description: 'The counter for recurring invoice numbers', examples: [1] })
    .exactOptional(),
  client_portal_under_payment_minimum: z
    .number()
    .meta({ description: 'The minimum payment payment', examples: [10] })
    .exactOptional(),
  auto_bill_date: z
    .string()
    .meta({
      description:
        'Determines when the invoices are auto billed, options are on_send_date (when the invoice is sent) or on_due_date (when the invoice is due))',
      examples: ['on_send_date'],
    })
    .exactOptional(),
  primary_color: z
    .string()
    .meta({
      description: 'The primary color for the client portal / document highlights',
      examples: ['#ffffff'],
    })
    .exactOptional(),
  secondary_color: z
    .string()
    .meta({
      description: 'The secondary color for the client portal / document highlights',
      examples: ['#ffffff'],
    })
    .exactOptional(),
  client_portal_allow_under_payment: z
    .boolean()
    .meta({
      description: 'Determines if clients can pay invoices under the invoice amount due',
      examples: [false],
    })
    .exactOptional(),
  client_portal_allow_over_payment: z
    .boolean()
    .meta({
      description: 'Determines if clients can pay invoices over the invoice amount',
      examples: [false],
    })
    .exactOptional(),
  auto_bill: z
    .string()
    .meta({
      description:
        'Determines how autobilling is applied for recurring invoices. off (no auto billed), always (always auto bill), optin (The user must opt in to auto billing), optout (The user must opt out of auto billing',
      examples: ['off'],
    })
    .exactOptional(),
  client_portal_terms: z
    .string()
    .meta({
      description: 'The terms which are displayed on the client portal',
      examples: ['Please see attached your invoice.'],
    })
    .exactOptional(),
  client_portal_privacy_policy: z
    .string()
    .meta({
      description: 'The privacy policy which is displayed on the client portal',
      examples: ['These are the terms of use for using the client portal.'],
    })
    .exactOptional(),
  client_can_register: z
    .boolean()
    .meta({
      description: 'Determines if clients can register on the client portal',
      examples: [false],
    })
    .exactOptional(),
  portal_design_id: z
    .string()
    .meta({ description: 'The design id for the client portal', examples: ['hd677df'] })
    .exactOptional(),
  late_fee_endless_percent: z
    .number()
    .meta({ description: 'The late fee percentage for endless late fees', examples: [10] })
    .exactOptional(),
  late_fee_endless_amount: z
    .number()
    .meta({ description: 'The late fee amount for endless late fees', examples: [10] })
    .exactOptional(),
  auto_email_invoice: z
    .boolean()
    .meta({
      description: 'Determines if invoices are automatically emailed when they are created',
      examples: [false],
    })
    .exactOptional(),
  email_signature: z
    .string()
    .meta({ description: 'The email signature for emails', examples: ['Bob Smith'] })
    .exactOptional(),
  global_tag_inheritance: z
    .boolean()
    .meta({
      description:
        'When true, newly created records inherit matching global tags from related records',
      examples: [false],
    })
    .exactOptional(),
  documents_public_by_default: z
    .boolean()
    .meta({
      description: 'When true, newly uploaded documents are public by default',
      examples: [true],
    })
    .exactOptional(),
  hidden_payment_types: z
    .string()
    .meta({
      description: 'Comma separated payment type ids hidden from the manual payment type pickers',
      examples: ['3,25'],
    })
    .exactOptional(),
  france_reporting_enabled: z
    .boolean()
    .meta({ description: 'When true, French tax reporting extras are enabled', examples: [false] })
    .exactOptional(),
  france_reporting_schedule: z
    .string()
    .meta({
      description: 'The French reporting schedule. ten_day or monthly',
      examples: ['ten_day'],
    })
    .exactOptional(),
  entity: z
    .string()
    .meta({ description: 'The class of the entity the settings belong to, App\\Models\\Client' })
    .exactOptional(),
  industry_id: z
    .string()
    .meta({
      description:
        "Not used: a client's industry is stored in the client's own industry_id field. Kept in the settings for compatibility and usually empty",
    })
    .exactOptional(),
  size_id: z
    .string()
    .meta({
      description:
        "Not used: a client's size is stored in the client's own size_id field. Kept in the settings for compatibility and usually empty",
    })
    .exactOptional(),
})

export type ClientSettings = z.infer<typeof ClientSettingsSchema>

export const TagAssignmentSchema = z
  .object({
    id: z.string().meta({ description: 'The hashed tag id', examples: ['Opnel5aKBz'] }),
    name: z.string().meta({ description: 'The tag name', examples: ['Urgent'] }),
    color: z
      .string()
      .nullable()
      .meta({
        description: 'The tag color as a hex value, or null when unset',
        examples: ['#FF0000'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A tag assigned to an entity.' })

export type TagAssignment = z.infer<typeof TagAssignmentSchema>

export const ClientSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the client',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  contacts: z.array(ClientContactSchema).exactOptional(),
  user_id: z
    .string()
    .meta({
      description: 'The unique identifier of the user who created the client',
      examples: ['Ua6Rw4pVbS'],
      readOnly: true,
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({
      description: 'The unique identifier of the user who has been assigned the client',
      examples: ['Ua6Rw4pVbS'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'The name of the client company or organization',
      examples: ["Jim's Housekeeping"],
    })
    .exactOptional(),
  website: z
    .string()
    .meta({
      description: 'The website URL of the client company or organization',
      examples: ['https://www.jims-housekeeping.com'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'Notes that are only visible to the user who created the client',
      examples: ['Client prefers email communication over phone calls'],
    })
    .exactOptional(),
  client_hash: z
    .string()
    .meta({
      description: 'A unique hash value for the client',
      examples: ['asdfkjhk342hjhbfdvmnfb1'],
      readOnly: true,
    })
    .exactOptional(),
  industry_id: z
    .string()
    .meta({
      description: 'The unique identifier of the industry the client operates in',
      examples: ['5'],
    })
    .exactOptional(),
  size_id: z
    .string()
    .meta({
      description:
        'The unique identifier for the size category of the client company or organization',
      examples: ['2'],
    })
    .exactOptional(),
  address1: z
    .string()
    .meta({ description: "First line of the client's address", examples: ['123 Main St'] })
    .exactOptional(),
  address2: z
    .string()
    .meta({ description: "Second line of the client's address, if needed", examples: ['Apt 4B'] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'The city the client is located in', examples: ['Beverly Hills'] })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description: 'The state, province, or locality the client is located in',
      examples: ['California'],
    })
    .exactOptional(),
  postal_code: z
    .string()
    .meta({ description: 'The postal code or ZIP code of the client', examples: ['90210'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: "The client's phone number", examples: ['555-3434-3434'] })
    .exactOptional(),
  country_id: z
    .string()
    .meta({
      description:
        "The unique identifier of the client's country, as a string (see CountryType for the values)",
      examples: ['1'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({
      description: 'A custom field for storing additional information',
      examples: ['Preferred contact: Email'],
    })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({
      description: 'A custom field for storing additional information',
      examples: ['Account manager: John Doe'],
    })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({
      description: 'A custom field for storing additional information',
      examples: ['VIP client: Yes'],
    })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({
      description: 'A custom field for storing additional information',
      examples: ['Annual contract value: $50,000'],
    })
    .exactOptional(),
  vat_number: z
    .string()
    .meta({
      description: "The client's VAT (Value Added Tax) number, if applicable",
      examples: ['VAT123456'],
    })
    .exactOptional(),
  id_number: z
    .string()
    .meta({
      description:
        'A unique identification number for the client, such as a tax ID or business registration number',
    })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description:
        'A system-assigned unique number for the client, typically used for invoicing purposes',
      examples: ['CL-0001'],
    })
    .exactOptional(),
  shipping_address1: z
    .string()
    .meta({
      description: "First line of the client's shipping address",
      examples: ['5 Wallaby Way'],
    })
    .exactOptional(),
  shipping_address2: z
    .string()
    .meta({
      description: "Second line of the client's shipping address, if needed",
      examples: ['Suite 5'],
    })
    .exactOptional(),
  shipping_city: z
    .string()
    .meta({ description: "The city of the client's shipping address", examples: ['Perth'] })
    .exactOptional(),
  shipping_state: z
    .string()
    .meta({
      description: "The state, province, or locality of the client's shipping address",
      examples: ['Western Australia'],
    })
    .exactOptional(),
  shipping_postal_code: z
    .string()
    .meta({
      description: "The postal code or ZIP code of the client's shipping address",
      examples: ['6110'],
    })
    .exactOptional(),
  shipping_country_id: z
    .string()
    .meta({
      description: "The unique identifier of the country for the client's shipping address",
      examples: ['4'],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'A boolean value indicating whether the client has been deleted or not',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  balance: z
    .float32()
    .meta({
      description: 'The outstanding balance the client owes',
      examples: [500],
      readOnly: true,
    })
    .exactOptional(),
  paid_to_date: z
    .float32()
    .meta({
      description: 'The total amount the client has paid to date',
      examples: [2000],
      readOnly: true,
    })
    .exactOptional(),
  credit_balance: z
    .float32()
    .meta({
      description: 'The available credit balance for the client to use on future purchases',
      examples: [100],
      readOnly: true,
    })
    .exactOptional(),
  last_login: z
    .int()
    .meta({
      description: "The timestamp of the client's last login",
      examples: [1628686031],
      readOnly: true,
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'The timestamp when the client was created',
      examples: [1617629031],
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'The timestamp when the client was last updated',
      examples: [1628445631],
      readOnly: true,
    })
    .exactOptional(),
  group_settings_id: z
    .string()
    .meta({ description: 'The group settings assigned to the client', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  routing_id: z
    .string()
    .meta({
      description: 'The routing address id for e-invoicing for this client',
      examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
    })
    .exactOptional(),
  is_tax_exempt: z
    .boolean()
    .meta({
      description: 'Flag which defines if the client is exempt from taxes',
      examples: [false],
    })
    .exactOptional(),
  has_valid_vat_number: z
    .boolean()
    .meta({
      description: 'Flag which defines if the client has a valid VAT number',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  payment_balance: z
    .number()
    .meta({
      description:
        'Defines the payment balance the client has on file (pre payments / over payments / unapplied amounts)',
      examples: [100],
      readOnly: true,
    })
    .exactOptional(),
  settings: ClientSettingsSchema.exactOptional(),
  classification: z
    .string()
    .meta({
      description: 'Classification or category label for organizational purposes',
      examples: ['VIP'],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'Notes that are visible to the client',
      examples: ['These are public notes visible to clients'],
    })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the client was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  display_name: z
    .string()
    .meta({
      description: 'The calculated display name of the client',
      examples: ['Acme Inc'],
      readOnly: true,
    })
    .exactOptional(),
  tax_info: z.any().meta({ description: 'Calculated tax data for this entity' }).exactOptional(),
  e_invoice: z.any().meta({ description: 'E-invoice configuration and data' }).exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the client' })
    .exactOptional(),
  gateway_tokens: z
    .array(z.object({}))
    .meta({ description: 'The saved payment methods of the client' })
    .exactOptional(),
  locations: z
    .array(z.object({}))
    .meta({ description: 'The additional addresses of the client' })
    .exactOptional(),
})

export type Client = z.infer<typeof ClientSchema>

export const QuoteSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique hashed identifier for the quote',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description: 'The unique hashed identifier for the user who created the quote',
      examples: [''],
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({
      description: 'The unique hashed identifier for the user assigned to the quote',
      examples: [''],
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description: 'The unique hashed identifier for the client associated with the quote',
      examples: [''],
    })
    .exactOptional(),
  status_id: z
    .string()
    .meta({
      description: 'The status of the quote represented by a unique identifier',
      examples: [''],
    })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The unique alpha-numeric quote number for the quote per company',
      examples: ['QUOTE_101'],
    })
    .exactOptional(),
  po_number: z
    .string()
    .meta({
      description: 'The purchase order number associated with the quote',
      examples: ['PO-1234'],
    })
    .exactOptional(),
  terms: z
    .string()
    .meta({
      description: 'The terms and conditions for the quote',
      examples: ['These are some quote terms. Valid for 14 days.'],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'Publicly visible notes associated with the quote',
      examples: ['These are public notes which the client may see'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'Privately visible notes associated with the quote, not disclosed to the client',
      examples: ['These are private notes, not to be disclosed to the client'],
    })
    .exactOptional(),
  footer: z
    .string()
    .meta({
      description: 'The footer text of the quote',
      examples: ['The text goes in the footer of the quote'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({
      description: 'First custom value field for additional information',
      examples: ['A custom value'],
    })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({
      description: 'Second custom value field for additional information',
      examples: ['A custom value'],
    })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({
      description: 'Third custom value field for additional information',
      examples: ['A custom value'],
    })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({
      description: 'Fourth custom value field for additional information',
      examples: ['A custom value'],
    })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The name of the first tax applied to the quote', examples: ['GST'] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The name of the second tax applied to the quote', examples: ['VAT'] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'The rate of the first tax applied to the quote', examples: [10] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'The rate of the second tax applied to the quote', examples: [10] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The name of the third tax applied to the quote', examples: [''] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'The rate of the third tax applied to the quote', examples: [10] })
    .exactOptional(),
  total_taxes: z
    .float32()
    .meta({ description: 'The total amount of taxes for the quote', examples: [10] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the quote' })
    .exactOptional(),
  amount: z
    .float32()
    .meta({
      description: 'The total amount of the quote before taxes and discounts',
      examples: [10],
    })
    .exactOptional(),
  balance: z
    .float32()
    .meta({
      description: 'The balance due for the quote after accounting for payments',
      examples: [10],
    })
    .exactOptional(),
  paid_to_date: z
    .float32()
    .meta({ description: 'The total amount paid on the quote so far', examples: [10] })
    .exactOptional(),
  discount: z
    .float32()
    .meta({ description: 'The discount amount or percentage applied to the quote', examples: [10] })
    .exactOptional(),
  partial: z
    .float32()
    .meta({ description: 'The partial or deposit amount for the quote', examples: [10] })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description: 'Boolean flag indicating if the discount is a fixed amount or a percentage',
      examples: [true],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Boolean flag indicating if the quote has been deleted',
      examples: [false],
    })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Boolean flag indicating if the taxes used are inclusive or exclusive',
      examples: [true],
    })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({ description: 'The date the quote was created', examples: ['1994-07-30'] })
    .exactOptional(),
  last_sent_date: z
    .string()
    .meta({
      description: 'The last date the quote was sent to the client, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  next_send_date: z
    .string()
    .meta({
      description:
        'The next scheduled date for sending a reminder for the quote, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  partial_due_date: z
    .string()
    .meta({
      description: 'The due date for the partial or deposit amount, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  due_date: z
    .string()
    .meta({
      description: 'The due date for the total amount of the quote, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'The timestamp of the last update to the quote', examples: [1434342123] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'The timestamp of when the quote was archived', examples: [1434342123] })
    .exactOptional(),
  custom_surcharge1: z
    .float32()
    .meta({ description: 'First custom surcharge amount for the quote', examples: [10] })
    .exactOptional(),
  custom_surcharge2: z
    .float32()
    .meta({ description: 'Second custom surcharge amount for the quote', examples: [10] })
    .exactOptional(),
  custom_surcharge3: z
    .float32()
    .meta({ description: 'Third custom surcharge amount for the quote', examples: [10] })
    .exactOptional(),
  custom_surcharge4: z
    .float32()
    .meta({ description: 'Fourth custom surcharge amount for the quote', examples: [10] })
    .exactOptional(),
  custom_surcharge_tax1: z
    .boolean()
    .meta({
      description:
        'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_tax2: z
    .boolean()
    .meta({
      description:
        'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_tax3: z
    .boolean()
    .meta({
      description:
        'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_tax4: z
    .boolean()
    .meta({
      description:
        'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
      examples: [true],
    })
    .exactOptional(),
  location_id: z
    .string()
    .meta({
      description: 'The client location id that this invoice relates to',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  design_id: z
    .string()
    .meta({
      description: 'The unique identifier of the design template used for this quote',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  exchange_rate: z
    .float32()
    .meta({ description: 'The exchange rate used for currency conversion', examples: [1] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({
      description: 'The unique identifier of the project associated with this quote',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  subscription_id: z
    .string()
    .meta({
      description: 'The unique identifier of the subscription associated with this quote',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The unique identifier of the vendor associated with this quote',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  tax_info: z.any().meta({ description: 'Calculated tax data for this entity' }).exactOptional(),
  sync: z
    .any()
    .nullable()
    .meta({ description: 'External accounting sync metadata for this entity' })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The entity type identifier returned by the API' })
    .exactOptional(),
  has_tasks: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  has_expenses: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  e_invoice: z.any().meta({ description: 'E-invoice configuration and data' }).exactOptional(),
  invoice_id: z
    .string()
    .meta({
      description: 'The hashed id of the invoice created from this quote',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the quote was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  reminder1_sent: z
    .string()
    .meta({ description: 'Date the first reminder was sent', examples: ['2024-01-15'] })
    .exactOptional(),
  reminder2_sent: z
    .string()
    .meta({ description: 'Date the second reminder was sent', examples: ['2024-01-22'] })
    .exactOptional(),
  reminder3_sent: z
    .string()
    .meta({ description: 'Date the third reminder was sent', examples: ['2024-01-29'] })
    .exactOptional(),
  reminder_last_sent: z
    .string()
    .meta({ description: 'Date the last reminder was sent', examples: ['2024-01-29'] })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the quote' })
    .exactOptional(),
  invitations: z
    .array(z.object({}))
    .meta({ description: 'The invitations of the quote' })
    .exactOptional(),
})

export type Quote = z.infer<typeof QuoteSchema>

export const ChartForecastRequestSchema = z.object({
  date_range: z.unknown().exactOptional(),
  start_date: z.iso.date().exactOptional(),
  end_date: z.iso.date().exactOptional(),
  include_drafts: z.boolean().exactOptional(),
  bucket_type: z.enum(['daily', 'weekly', 'monthly']).default('monthly').exactOptional(),
})

export type ChartForecastRequest = z.infer<typeof ChartForecastRequestSchema>

export const DesignDefaultRequestSchema = z.object({
  entity: z.enum(['invoice', 'quote', 'credit', 'purchase_order', 'recurring_invoice']),
  design_id: z.string().meta({ description: 'Design hashed ID.' }),
  settings_level: z
    .enum(['company', 'client', 'group_settings'])
    .default('company')
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'Client hashed ID. Required when settings_level is client.' })
    .exactOptional(),
  group_settings_id: z
    .string()
    .meta({
      description: 'Group settings hashed ID. Required when settings_level is group_settings.',
    })
    .exactOptional(),
})

export type DesignDefaultRequest = z.infer<typeof DesignDefaultRequestSchema>

export const InvoiceInvitationRequestSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The entity invitation hashed id',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  client_contact_id: z
    .string()
    .meta({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] }),
  key: z
    .string()
    .meta({
      description: 'The invitation key',
      examples: ['Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    })
    .exactOptional(),
  link: z
    .string()
    .meta({
      description: 'The invitation link',
      examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    })
    .exactOptional(),
  sent_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The invitation sent date', readOnly: true })
    .exactOptional(),
  viewed_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The invitation viewed date', readOnly: true })
    .exactOptional(),
  opened_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The invitation opened date', readOnly: true })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  email_error: z
    .string()
    .meta({ description: 'The email error', examples: ['The email error'], readOnly: true })
    .exactOptional(),
  email_status: z
    .string()
    .meta({ description: 'The email status', readOnly: true })
    .exactOptional(),
})

export type InvoiceInvitationRequest = z.infer<typeof InvoiceInvitationRequestSchema>

export const InvoiceRequestSchema = z.object({
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] })
    .exactOptional(),
  client_id: z.string().meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
  location_id: z
    .string()
    .meta({
      description: 'The location id of the client this request related to',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The invoice number - is a unique alpha numeric number per invoice per company',
      examples: ['INV-2024-0001'],
    })
    .exactOptional(),
  po_number: z
    .string()
    .meta({
      description: 'The purchase order associated with this invoice',
      examples: ['PO-2024-0123'],
    })
    .exactOptional(),
  terms: z
    .string()
    .meta({
      description: 'The invoice terms',
      examples: ['Net 30 - Payment is due within 30 days of invoice date'],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'The public notes of the invoice',
      examples: ['Thank you for your business. Please include invoice number with payment.'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'The private notes of the invoice',
      examples: ['Client requested expedited delivery - premium rates apply'],
    })
    .exactOptional(),
  footer: z
    .string()
    .meta({
      description: 'The invoice footer notes',
      examples: ['Payment accepted via bank transfer or credit card'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Department: Sales'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Region: North America'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Contract: C-2024-156'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Priority: High'] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The tax name', examples: ['VAT'] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'The tax rate', examples: [20] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'The tax rate', examples: [5] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The tax name', examples: ['State Tax'] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'The tax rate', examples: [8.5] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the invoice' })
    .exactOptional(),
  invitations: z
    .array(InvoiceInvitationRequestSchema)
    .meta({ description: 'An array of objects which define the invitations of the invoice' })
    .exactOptional(),
  discount: z
    .float32()
    .meta({ description: 'The invoice discount, can be an amount or a percentage', examples: [15] })
    .exactOptional(),
  partial: z
    .float32()
    .meta({ description: 'The deposit/partial amount', examples: [250] })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description: 'Flag determining if the discount is an amount or a percentage',
      examples: [true],
    })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      examples: [true],
    })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({ description: 'The Invoice Date', examples: ['2024-03-15'] })
    .exactOptional(),
  partial_due_date: z.iso
    .date()
    .meta({ description: 'The due date for the deposit/partial amount', examples: ['2024-03-29'] })
    .exactOptional(),
  due_date: z.iso
    .date()
    .meta({ description: 'The due date of the invoice', examples: ['2024-04-14'] })
    .exactOptional(),
  custom_surcharge1: z
    .float32()
    .meta({ description: 'First Custom Surcharge', examples: [25] })
    .exactOptional(),
  custom_surcharge2: z
    .float32()
    .meta({ description: 'Second Custom Surcharge', examples: [35] })
    .exactOptional(),
  custom_surcharge3: z
    .float32()
    .meta({ description: 'Third Custom Surcharge', examples: [45] })
    .exactOptional(),
  custom_surcharge4: z
    .float32()
    .meta({ description: 'Fourth Custom Surcharge', examples: [55] })
    .exactOptional(),
  custom_surcharge_tax1: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax2: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax3: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax4: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({ description: 'The project associated with this invoice', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type InvoiceRequest = z.infer<typeof InvoiceRequestSchema>

export const ProductRequestSchema = z.object({
  assigned_user_id: z
    .string()
    .meta({
      description: 'The hashed ID of the user assigned to this product.',
      examples: ['pR0j3'],
    })
    .exactOptional(),
  project_id: z
    .string()
    .meta({
      description: 'The hashed ID of the project that this product is associated with.',
      examples: ['pR0j3'],
    })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The hashed ID of the vendor that this product is associated with.',
      examples: ['pR0j3'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'Custom value field 1.', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'Custom value field 2.', examples: ['Custom value 2'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'Custom value field 3.', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom value field 4.', examples: ['Custom value 4'] })
    .exactOptional(),
  product_key: z
    .string()
    .meta({ description: 'The product key.', examples: ['1234'] })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description: 'Notes about the product.',
      examples: ['These are some notes about the product.'],
    })
    .exactOptional(),
  cost: z
    .number()
    .meta({ description: 'The cost of the product.', examples: [10] })
    .exactOptional(),
  price: z
    .number()
    .meta({ description: 'The price of the product.', examples: [20] })
    .exactOptional(),
  quantity: z
    .number()
    .default(1)
    .meta({ description: 'The quantity of the product.', examples: [5] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The default tax name associated with this product', examples: ['Tax 1'] })
    .exactOptional(),
  tax_rate1: z
    .number()
    .meta({ description: 'The default tax rate for this product', examples: [10] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The default tax name associated with this product', examples: ['Tax 2'] })
    .exactOptional(),
  tax_rate2: z
    .number()
    .meta({ description: 'The default tax rate for this product', examples: [5] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The default tax name associated with this product', examples: ['Tax 3'] })
    .exactOptional(),
  tax_rate3: z
    .number()
    .meta({ description: 'The default tax rate for this product', examples: [0] })
    .exactOptional(),
  in_stock_quantity: z
    .int32()
    .default(0)
    .meta({
      description:
        'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
    })
    .exactOptional(),
  stock_notification: z
    .boolean()
    .default(true)
    .meta({ description: 'Indicates whether stock notifications are enabled for this product' })
    .exactOptional(),
  stock_notification_threshold: z
    .int32()
    .default(0)
    .meta({
      description: 'The minimum quantity threshold for which stock notifications will be triggered',
    })
    .exactOptional(),
  max_quantity: z
    .int32()
    .meta({ description: 'The maximum quantity that can be ordered for this product' })
    .exactOptional(),
  product_image: z.string().meta({ description: 'The URL of the product image' }).exactOptional(),
  tax_id: z
    .string()
    .default('1')
    .meta({
      description:
        "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      examples: ['1'],
    })
    .exactOptional(),
  income_account_id: z
    .string()
    .meta({
      description:
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
      examples: ['42'],
    })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type ProductRequest = z.infer<typeof ProductRequestSchema>

export const BankIntegrationSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The bank integration hashed id', examples: ['AS3df3A'], readOnly: true })
    .exactOptional(),
  bank_account_id: z
    .int()
    .meta({ description: 'The bank account id', examples: [1233434] })
    .exactOptional(),
  bank_account_name: z
    .string()
    .meta({ description: 'The name of the account', examples: ['My Checking Acc'] })
    .exactOptional(),
  bank_account_number: z
    .string()
    .meta({ description: 'The account number', examples: ['111 234 2332'] })
    .exactOptional(),
  bank_account_status: z
    .string()
    .meta({ description: 'The status of the bank account', examples: ['ACTIVE'] })
    .exactOptional(),
  bank_account_type: z
    .string()
    .meta({ description: 'The type of account', examples: ['CREDITCARD'] })
    .exactOptional(),
  balance: z
    .number()
    .meta({ description: 'The current bank balance if available', examples: [1000000] })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'iso_3166_3 code', examples: ['USD'] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  auto_sync: z
    .boolean()
    .meta({
      description:
        'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the bank integration was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  disabled_upstream: z
    .boolean()
    .meta({
      description:
        'Whether the bank connection was disabled by the provider and needs to be reconnected',
    })
    .exactOptional(),
  from_date: z
    .string()
    .meta({
      description:
        'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
    })
    .exactOptional(),
  integration_type: z
    .string()
    .meta({ description: 'The integration provider, YODLEE or NORDIGEN' })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the bank integration has been deleted' })
    .exactOptional(),
  nickname: z
    .string()
    .meta({
      description:
        'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
    })
    .exactOptional(),
  nordigen_institution_id: z
    .string()
    .meta({
      description:
        'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
    })
    .exactOptional(),
  provider_id: z
    .int()
    .meta({
      description:
        'The Yodlee provider account id the integration was created from, 0 when not set',
    })
    .exactOptional(),
  provider_name: z
    .string()
    .meta({
      description:
        'The name of the bank as reported by the bank data provider, an empty string when not set',
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'When the bank integration was last changed, as a Unix timestamp in seconds',
    })
    .exactOptional(),
})

export type BankIntegration = z.infer<typeof BankIntegrationSchema>

export const CompanyTokenSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The token name', examples: ['Token Name'] })
    .exactOptional(),
  token: z
    .string()
    .meta({ description: 'The token value', examples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'] })
    .exactOptional(),
  is_system: z
    .boolean()
    .meta({
      description: 'Determines whether the token is created by the system rather than a user',
      examples: [true],
    })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the API token was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  id: z.string().meta({ description: 'The company token hashed id' }).exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the company token has been deleted' })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'When the API token was last changed, as a Unix timestamp in seconds' })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The hashed id of the user the token belongs to' })
    .exactOptional(),
})

export type CompanyToken = z.infer<typeof CompanyTokenSchema>

export const PurchaseOrderSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique hashed identifier for the purchase order',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description: 'The unique hashed identifier for the user who created the purchase order',
      examples: [''],
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({
      description: 'The unique hashed identifier for the user assigned to the purchase order',
      examples: [''],
    })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The unique hashed identifier for the vendor associated with the purchase order',
      examples: [''],
    })
    .exactOptional(),
  status_id: z
    .string()
    .meta({
      description: 'The status of the purchase order represented by a unique identifier',
      examples: [''],
    })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The unique alpha-numeric purchase order number per company',
      examples: ['PO_101'],
    })
    .exactOptional(),
  terms: z
    .string()
    .meta({
      description: 'The terms and conditions for the purchase order',
      examples: ['These are some purchase order terms. Valid for 14 days.'],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'Publicly visible notes associated with the purchase order',
      examples: ['These are public notes which the vendor may see'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description:
        'Privately visible notes associated with the purchase order, not disclosed to the vendor',
      examples: ['These are private notes, not to be disclosed to the vendor'],
    })
    .exactOptional(),
  footer: z
    .string()
    .meta({
      description: 'The footer text of the purchase order',
      examples: ['The text goes in the footer of the purchase order'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({
      description: 'First custom value field for additional information',
      examples: ['A custom value'],
    })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({
      description: 'Second custom value field for additional information',
      examples: ['A custom value'],
    })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({
      description: 'Third custom value field for additional information',
      examples: ['A custom value'],
    })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({
      description: 'Fourth custom value field for additional information',
      examples: ['A custom value'],
    })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({
      description: 'The name of the first tax applied to the purchase order',
      examples: ['GST'],
    })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({
      description: 'The name of the second tax applied to the purchase order',
      examples: ['VAT'],
    })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({
      description: 'The rate of the first tax applied to the purchase order',
      examples: [10],
    })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({
      description: 'The rate of the second tax applied to the purchase order',
      examples: [10],
    })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({
      description: 'The name of the third tax applied to the purchase order',
      examples: [''],
    })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({
      description: 'The rate of the third tax applied to the purchase order',
      examples: [10],
    })
    .exactOptional(),
  total_taxes: z
    .float32()
    .meta({
      description: 'The total amount of taxes applied to the purchase order',
      examples: [10],
    })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the purchase order' })
    .exactOptional(),
  amount: z
    .float32()
    .meta({
      description: 'The total amount of the purchase order before taxes and discounts',
      examples: [10],
    })
    .exactOptional(),
  balance: z
    .float32()
    .meta({
      description: 'The balance due for the purchase order after accounting for payments',
      examples: [10],
    })
    .exactOptional(),
  paid_to_date: z
    .float32()
    .meta({ description: 'The total amount paid on the purchase order so far', examples: [10] })
    .exactOptional(),
  discount: z
    .float32()
    .meta({
      description: 'The discount amount or percentage applied to the purchase order',
      examples: [10],
    })
    .exactOptional(),
  partial: z
    .float32()
    .meta({ description: 'The partial or deposit amount for the purchase order', examples: [10] })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description: 'Boolean flag indicating if the discount is a fixed amount or a percentage',
      examples: [true],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Boolean flag indicating if the purchase order has been deleted',
      examples: [false],
    })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Boolean flag indicating if the taxes used are inclusive or exclusive',
      examples: [true],
    })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({ description: 'The date the purchase order was created', examples: ['1994-07-30'] })
    .exactOptional(),
  last_sent_date: z
    .string()
    .meta({
      description:
        'The last date the purchase order was sent to the vendor, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  next_send_date: z
    .string()
    .meta({
      description:
        'Not used: no reminders are sent for purchase orders, so this is normally an empty string',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  partial_due_date: z
    .string()
    .meta({
      description: 'The due date for the partial or deposit amount, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  due_date: z
    .string()
    .meta({
      description:
        'The due date for the total amount of the purchase order, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  custom_surcharge1: z
    .float32()
    .meta({ description: 'First custom surcharge amount for the purchase order', examples: [10] })
    .exactOptional(),
  custom_surcharge2: z
    .float32()
    .meta({ description: 'Second custom surcharge amount for the purchase order', examples: [10] })
    .exactOptional(),
  custom_surcharge3: z
    .float32()
    .meta({ description: 'Third custom surcharge amount for the purchase order', examples: [10] })
    .exactOptional(),
  custom_surcharge4: z
    .float32()
    .meta({ description: 'Fourth custom surcharge amount for the purchase order', examples: [10] })
    .exactOptional(),
  custom_surcharge_tax1: z
    .boolean()
    .meta({
      description:
        'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_tax2: z
    .boolean()
    .meta({
      description:
        'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_tax3: z
    .boolean()
    .meta({
      description:
        'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_tax4: z
    .boolean()
    .meta({
      description:
        'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
      examples: [true],
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description: 'The unique identifier of the client associated with this purchase order',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  currency_id: z
    .string()
    .meta({ description: 'The unique identifier of the currency', examples: ['1'] })
    .exactOptional(),
  design_id: z
    .string()
    .meta({
      description: 'The unique identifier of the design template used for this purchase order',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  exchange_rate: z
    .float32()
    .meta({ description: 'The exchange rate used for currency conversion', examples: [1] })
    .exactOptional(),
  invoice_id: z
    .string()
    .meta({ description: 'The unique identifier of the related invoice', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  quote_id: z
    .string()
    .meta({ description: 'The unique identifier of the related quote', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  location_id: z
    .string()
    .meta({ description: 'The unique identifier of the location', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  po_number: z
    .string()
    .meta({ description: 'The purchase order number', examples: ['PO-2024-001'] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({
      description: 'The unique identifier of the project associated with this purchase order',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  reminder1_sent: z
    .string()
    .meta({
      description:
        'The date the first reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  reminder2_sent: z
    .string()
    .meta({
      description:
        'The date the second reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  reminder3_sent: z
    .string()
    .meta({
      description:
        'The date the third reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  reminder_last_sent: z
    .string()
    .meta({
      description:
        'The date the most recent reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  tax_info: z.any().meta({ description: 'Calculated tax data for this entity' }).exactOptional(),
  sync: z
    .any()
    .nullable()
    .meta({ description: 'External accounting sync metadata for this entity' })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The entity type identifier returned by the API' })
    .exactOptional(),
  has_tasks: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  has_expenses: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  e_invoice: z.any().meta({ description: 'E-invoice configuration and data' }).exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the purchase order was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  subscription_id: z
    .string()
    .meta({
      description: 'The subscription associated with this purchase order',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  expense_id: z
    .string()
    .meta({ description: 'The expense created from this purchase order', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the purchase order' })
    .exactOptional(),
  invitations: z
    .array(z.object({}))
    .meta({ description: 'The invitations of the purchase order' })
    .exactOptional(),
})

export type PurchaseOrder = z.infer<typeof PurchaseOrderSchema>

export const DocumentBulkRequestSchema = z.object({
  ids: z.array(z.string().meta({ description: 'Document hashed ID.' })).min(1),
  action: z.enum(['archive', 'restore', 'delete', 'download']),
})

export type DocumentBulkRequest = z.infer<typeof DocumentBulkRequestSchema>

export const InvoiceInvitationSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The entity invitation hashed id',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  client_contact_id: z
    .string()
    .meta({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  key: z
    .string()
    .meta({
      description: 'The invitation key',
      examples: ['Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    })
    .exactOptional(),
  link: z
    .string()
    .meta({
      description: 'The invitation link',
      examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    })
    .exactOptional(),
  sent_date: z
    .string()
    .meta({
      description: 'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    })
    .exactOptional(),
  viewed_date: z
    .string()
    .meta({
      description: 'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    })
    .exactOptional(),
  opened_date: z
    .string()
    .meta({
      description: 'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the invitation was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  message_id: z
    .string()
    .meta({
      description:
        'The message id the mail provider returned for the last email sent for this invitation',
      readOnly: true,
    })
    .exactOptional(),
  email_error: z
    .string()
    .meta({ description: 'The email error', examples: ['The email error'], readOnly: true })
    .exactOptional(),
  email_status: z
    .string()
    .meta({ description: 'The email status', readOnly: true })
    .exactOptional(),
  can_sign: z
    .boolean()
    .meta({
      description:
        'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
})

export type InvoiceInvitation = z.infer<typeof InvoiceInvitationSchema>

export const VendorContactSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The hashed id of the vendor contact',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  first_name: z
    .string()
    .meta({ description: 'The first name of the contact', examples: ['Harry'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ description: 'The last name of the contact', examples: ['Windsor'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'The contacts phone number', examples: ['555-123-1234'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom value', examples: ['2022-10-10'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom value', examples: ['$1000'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom value', examples: [''] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom value', examples: [''] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'The contact email address', examples: ['harry@windsor.com'] })
    .exactOptional(),
  password: z
    .string()
    .meta({ description: 'The hashed password of the contact', examples: ['*****'] })
    .exactOptional(),
  is_primary: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the contact is the primary contact for the vendor',
      examples: [true],
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  send_email: z
    .boolean()
    .meta({
      description: 'Flag indicating whether to send emails to this contact',
      examples: [true],
    })
    .exactOptional(),
  cc_only: z
    .boolean()
    .meta({
      description:
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
      examples: [false],
    })
    .exactOptional(),
  can_sign: z
    .boolean()
    .meta({
      description:
        'When true this contact is permitted to electronically sign purchase order invitations.',
      examples: [false],
    })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  last_login: z
    .int()
    .meta({
      description:
        'When the contact last logged in to the vendor portal, as a Unix timestamp in seconds; 0 when never',
    })
    .exactOptional(),
  link: z
    .string()
    .meta({ description: 'The vendor portal login link of the contact' })
    .exactOptional(),
})

export type VendorContact = z.infer<typeof VendorContactSchema>

export const VendorRequestSchema = z.object({
  name: z.string().meta({ description: 'Vendor name', examples: ['ABC Supply Company'] }),
  address1: z
    .string()
    .meta({ description: 'Primary address line', examples: ['123 Main Street'] })
    .exactOptional(),
  address2: z
    .string()
    .meta({ description: 'Secondary address line', examples: ['Suite 100'] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'City', examples: ['New York'] })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'State or province', examples: ['NY'] })
    .exactOptional(),
  postal_code: z
    .string()
    .meta({ description: 'Postal code', examples: ['10001'] })
    .exactOptional(),
  country_id: z
    .string()
    .meta({ description: 'Country ID', examples: ['1'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'Phone number', examples: ['+1-555-123-4567'] })
    .exactOptional(),
  email: z
    .email()
    .meta({ description: 'Email address', examples: ['contact@abcsupply.com'] })
    .exactOptional(),
  website: z
    .url()
    .meta({ description: 'Website URL', examples: ['https://www.abcsupply.com'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the vendor is deleted', examples: [false] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp when vendor was archived', examples: [1640995200] })
    .exactOptional(),
  contacts: z
    .array(
      z.object({
        first_name: z
          .string()
          .meta({ examples: ['John'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ examples: ['Doe'] })
          .exactOptional(),
        email: z
          .email()
          .meta({ examples: ['john.doe@abcsupply.com'] })
          .exactOptional(),
        phone: z
          .string()
          .meta({ examples: ['+1-555-123-4567'] })
          .exactOptional(),
        send_email: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array of vendor contacts' })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type VendorRequest = z.infer<typeof VendorRequestSchema>

export const CompanySettingsSchema = z.object({
  currency_id: z.string().meta({ description: 'The default currency id', examples: ['1'] }),
  timezone_id: z
    .string()
    .meta({ description: 'The timezone id', examples: ['15'] })
    .exactOptional(),
  date_format_id: z
    .string()
    .meta({ description: 'The date format id', examples: ['15'] })
    .exactOptional(),
  military_time: z
    .boolean()
    .meta({ description: 'Toggles 12/24 hour time', examples: [true] })
    .exactOptional(),
  language_id: z
    .string()
    .meta({ description: 'The language id', examples: ['1'] })
    .exactOptional(),
  show_currency_code: z
    .boolean()
    .meta({ description: 'Toggles whether the currency symbol or code is shown', examples: [true] })
    .exactOptional(),
  payment_terms: z
    .string()
    .meta({
      description:
        'The payment terms in days as a string: -1 sets no payment term, 0 sets payment due immediately. An empty string when not set',
      examples: ['30'],
    })
    .exactOptional(),
  company_gateway_ids: z
    .string()
    .meta({ description: 'A commad separate list of available gateways', examples: ['1,2,3,4'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A Custom Label', examples: ['Custom Label'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A Custom Label', examples: ['Custom Label'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A Custom Label', examples: ['Custom Label'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A Custom Label', examples: ['Custom Label'] })
    .exactOptional(),
  default_task_rate: z
    .float32()
    .meta({ description: 'The default task rate', examples: [10] })
    .exactOptional(),
  send_reminders: z
    .boolean()
    .meta({ description: 'Toggles whether reminders are sent', examples: [true] })
    .exactOptional(),
  enable_client_portal_tasks: z
    .boolean()
    .meta({ description: 'Show/hide the tasks panel in the client portal', examples: [true] })
    .exactOptional(),
  email_style: z
    .enum(['plain', 'light', 'dark', 'custom'])
    .meta({ description: 'options include plain,light,dark,custom', examples: ['light'] })
    .exactOptional(),
  reply_to_email: z
    .string()
    .meta({
      description: 'The reply to email address, an empty string when not set',
      examples: ['email@gmail.com'],
    })
    .exactOptional(),
  bcc_email: z
    .string()
    .meta({
      description: 'A comma separate list of BCC emails',
      examples: ['email@gmail.com, contact@gmail.com'],
    })
    .exactOptional(),
  disposition_notification_to: z
    .union([z.literal(''), z.email()])
    .meta({
      description:
        'Address for read receipts. Sent as both the Disposition-Notification-To and Return-Receipt-To (Outlook) headers',
      examples: ['email@gmail.com'],
    })
    .exactOptional(),
  pdf_email_attachment: z
    .boolean()
    .meta({ description: 'Toggles whether to attach PDF as attachment', examples: [true] })
    .exactOptional(),
  ubl_email_attachment: z
    .boolean()
    .meta({ description: 'Toggles whether to attach UBL as attachment', examples: [true] })
    .exactOptional(),
  email_style_custom: z
    .string()
    .meta({ description: 'The custom template', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  counter_number_applied: z
    .enum(['when_saved', 'when_sent', 'when_paid'])
    .meta({ description: 'enum when the invoice number counter is set', examples: ['when_sent'] })
    .exactOptional(),
  quote_number_applied: z
    .enum(['when_saved', 'when_sent'])
    .meta({ description: 'enum when the quote number counter is set', examples: ['when_sent'] })
    .exactOptional(),
  custom_message_dashboard: z
    .string()
    .meta({
      description: 'A custom message which is displayed on the dashboard',
      examples: ['Please pay invoices immediately'],
    })
    .exactOptional(),
  custom_message_unpaid_invoice: z
    .string()
    .meta({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
      examples: ['Please pay invoices immediately'],
    })
    .exactOptional(),
  custom_message_paid_invoice: z
    .string()
    .meta({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
      examples: ['Thanks for paying this invoice!'],
    })
    .exactOptional(),
  custom_message_unapproved_quote: z
    .string()
    .meta({
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
      examples: ['Please approve quote'],
    })
    .exactOptional(),
  lock_invoices: z
    .enum(['off', 'when_sent', 'when_paid', 'end_of_month'])
    .meta({
      description: 'Toggles whether invoices are locked once sent and cannot be modified further',
      examples: ['off'],
    })
    .exactOptional(),
  auto_archive_invoice: z
    .boolean()
    .meta({
      description: 'Toggles whether a invoice is archived immediately following payment',
      examples: [true],
    })
    .exactOptional(),
  auto_archive_quote: z
    .boolean()
    .meta({
      description: 'Toggles whether a quote is archived after being converted to a invoice',
      examples: [true],
    })
    .exactOptional(),
  auto_convert_quote: z
    .boolean()
    .meta({
      description: 'Toggles whether a quote is converted to a invoice when approved',
      examples: [true],
    })
    .exactOptional(),
  inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Boolean flag determining whether inclusive or exclusive taxes are used',
      examples: [true],
    })
    .exactOptional(),
  translations: z
    .object({})
    .meta({ description: 'JSON payload of customized translations', examples: [{}] })
    .exactOptional(),
  task_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the task number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  task_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for tasks', examples: [1] })
    .exactOptional(),
  reminder_send_time: z
    .int()
    .meta({
      description: 'Time from UTC +0 when the email will be sent to the client',
      examples: [32400],
    })
    .exactOptional(),
  expense_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the expense number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  expense_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for expenses', examples: [1] })
    .exactOptional(),
  vendor_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the vendor number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  vendor_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for vendors', examples: [1] })
    .exactOptional(),
  ticket_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the ticket number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  ticket_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for tickets', examples: [1] })
    .exactOptional(),
  payment_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the payment number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  payment_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for payments', examples: [1] })
    .exactOptional(),
  invoice_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the invoice number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  invoice_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for invoices', examples: [1] })
    .exactOptional(),
  quote_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the quote number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  quote_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for quotes', examples: [1] })
    .exactOptional(),
  client_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the client number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  client_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for clients', examples: [1] })
    .exactOptional(),
  credit_number_pattern: z
    .string()
    .meta({
      description: 'Allows customisation of the credit number pattern',
      examples: ['{$year}-{$counter}'],
    })
    .exactOptional(),
  credit_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for credits', examples: [1] })
    .exactOptional(),
  reset_counter_frequency_id: z
    .xor([z.int(), z.string()])
    .meta({
      description:
        'How often the number counters are reset, as a frequency id string (see RecurringInvoice frequency_id). 0, the default, never resets them',
      examples: [1],
    })
    .exactOptional(),
  reset_counter_date: z
    .string()
    .meta({
      description:
        'The explicit date which is used to reset counters, an empty string when not set',
      examples: ['2019-01-01'],
    })
    .exactOptional(),
  counter_padding: z
    .int()
    .meta({ description: 'Pads the counter with leading zeros', examples: [1] })
    .exactOptional(),
  shared_invoice_quote_counter: z
    .boolean()
    .meta({
      description: 'Flags whether to share the counter for invoices and quotes',
      examples: [true],
    })
    .exactOptional(),
  invoice_terms: z
    .string()
    .meta({ description: 'The default invoice terms', examples: ['Invoice Terms are...'] })
    .exactOptional(),
  quote_terms: z
    .string()
    .meta({ description: 'The default quote terms', examples: ['Quote Terms are...'] })
    .exactOptional(),
  invoice_taxes: z
    .int()
    .meta({ description: 'The number of Taxes that can be applied to the invoice', examples: [1] })
    .exactOptional(),
  invoice_design_id: z
    .string()
    .meta({ description: 'The default design id (invoice, quote etc)', examples: ['1'] })
    .exactOptional(),
  quote_design_id: z
    .string()
    .meta({ description: 'The default design id (invoice, quote etc)', examples: ['1'] })
    .exactOptional(),
  invoice_footer: z
    .string()
    .meta({ description: 'The default invoice footer', examples: ['1'] })
    .exactOptional(),
  invoice_labels: z
    .string()
    .meta({ description: 'JSON string of invoice labels', examples: ['1'] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'The tax rate (float)', examples: [10] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'The tax rate (float)', examples: [10] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'The tax rate (float)', examples: [10] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  payment_type_id: z
    .string()
    .meta({ description: 'The default payment type id', examples: ['1'] })
    .exactOptional(),
  email_sending_method: z
    .enum([
      'default',
      'gmail',
      'office365',
      'client_postmark',
      'client_mailgun',
      'mailgun',
      'client_brevo',
    ])
    .meta({ description: 'The email driver to use to send email', examples: ['default'] })
    .exactOptional(),
  gmail_sending_user_id: z
    .string()
    .meta({
      description: 'The hashed_id of the user account to send email from',
      examples: ['F76sd34D'],
    })
    .exactOptional(),
  email_subject_invoice: z
    .string()
    .meta({ description: '', examples: ['Your Invoice Subject'] })
    .exactOptional(),
  email_subject_quote: z
    .string()
    .meta({ description: '', examples: ['Your Quote Subject'] })
    .exactOptional(),
  email_subject_payment: z
    .string()
    .meta({ description: '', examples: ['Your Payment Subject'] })
    .exactOptional(),
  email_template_invoice: z
    .string()
    .meta({ description: 'The full template for invoice emails', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_quote: z
    .string()
    .meta({ description: 'The full template for quote emails', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_payment: z
    .string()
    .meta({ description: 'The full template for payment emails', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_subject_reminder1: z
    .string()
    .meta({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_subject_reminder2: z
    .string()
    .meta({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_subject_reminder3: z
    .string()
    .meta({ description: 'Email subject for Reminder', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_subject_reminder_endless: z
    .string()
    .meta({ description: 'Email subject for endless reminders', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_reminder1: z
    .string()
    .meta({ description: 'The full template for Reminder 1', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_reminder2: z
    .string()
    .meta({ description: 'The full template for Reminder 2', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_reminder3: z
    .string()
    .meta({ description: 'The full template for Reminder 3', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_reminder_endless: z
    .string()
    .meta({ description: 'The full template for enless reminders', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  show_accept_invoice_terms: z
    .boolean()
    .meta({
      description: 'Toggles whether the terms dialogue is shown to the client',
      examples: [true],
    })
    .exactOptional(),
  show_accept_quote_terms: z
    .boolean()
    .meta({
      description: 'Toggles whether the terms dialogue is shown to the client',
      examples: [true],
    })
    .exactOptional(),
  require_invoice_signature: z
    .boolean()
    .meta({ description: 'Toggles whether a invoice signature is required', examples: [true] })
    .exactOptional(),
  require_quote_signature: z
    .boolean()
    .meta({ description: 'Toggles whether a quote signature is required', examples: [true] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The company name', examples: ['Acme Co'] })
    .exactOptional(),
  company_logo: z
    .string()
    .meta({ description: 'The company logo file', examples: ['logo.png'] })
    .exactOptional(),
  website: z
    .url()
    .meta({ description: 'The company website URL', examples: ['https://www.acme.com'] })
    .exactOptional(),
  address1: z
    .string()
    .meta({ description: 'The company address line 1', examples: ['Suite 888'] })
    .exactOptional(),
  address2: z
    .string()
    .meta({ description: 'The company address line 2', examples: ['5 Jimbo Way'] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'The company city', examples: ['Sydney'] })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'The company state', examples: ['Florida'] })
    .exactOptional(),
  postal_code: z
    .string()
    .meta({ description: 'The company zip/postal code', examples: ['90210'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'The company phone', examples: ['555-213-3948'] })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description: 'The company email, an empty string when not set',
      examples: ['joe@acme.co'],
    })
    .exactOptional(),
  country_id: z
    .string()
    .meta({ description: 'The country ID', examples: ['1'] })
    .exactOptional(),
  vat_number: z
    .string()
    .meta({ description: 'The company VAT/TAX ID number', examples: ['32 120 377 720'] })
    .exactOptional(),
  page_size: z
    .string()
    .meta({ description: 'The default page size', examples: ['A4'] })
    .exactOptional(),
  font_size: z
    .number()
    .meta({ description: 'The font size', examples: [9] })
    .exactOptional(),
  primary_font: z
    .string()
    .meta({ description: 'The primary font', examples: ['roboto'] })
    .exactOptional(),
  secondary_font: z
    .string()
    .meta({ description: 'The secondary font', examples: ['roboto'] })
    .exactOptional(),
  hide_paid_to_date: z
    .boolean()
    .meta({ description: 'Flags whether to hide the paid to date field', examples: [false] })
    .exactOptional(),
  embed_documents: z
    .boolean()
    .meta({ description: 'Toggled whether to embed documents in the PDF', examples: [false] })
    .exactOptional(),
  all_pages_header: z
    .boolean()
    .meta({ description: 'The header for the PDF', examples: [false] })
    .exactOptional(),
  all_pages_footer: z
    .boolean()
    .meta({ description: 'The footer for the PDF', examples: [false] })
    .exactOptional(),
  document_email_attachment: z
    .boolean()
    .meta({ description: 'Toggles whether to attach documents in the email', examples: [false] })
    .exactOptional(),
  enable_client_portal_password: z
    .boolean()
    .meta({ description: 'Toggles password protection of the client portal', examples: [false] })
    .exactOptional(),
  enable_email_markup: z
    .boolean()
    .meta({ description: 'Toggles the use of markdown in emails', examples: [false] })
    .exactOptional(),
  enable_client_portal_dashboard: z
    .boolean()
    .meta({
      description: 'Toggles whether the client dashboard is shown in the client portal',
      examples: [false],
    })
    .exactOptional(),
  enable_client_portal: z
    .boolean()
    .meta({
      description:
        'Toggles whether the entire client portal is displayed to the client, or only the context',
      examples: [false],
    })
    .exactOptional(),
  email_template_statement: z
    .string()
    .meta({ description: 'The body of the email for statements', examples: ['template matter'] })
    .exactOptional(),
  email_subject_statement: z
    .string()
    .meta({ description: 'The subject of the email for statements', examples: ['subject matter'] })
    .exactOptional(),
  signature_on_pdf: z
    .boolean()
    .meta({
      description: 'Toggles whether the signature (if available) is displayed on the PDF',
      examples: [false],
    })
    .exactOptional(),
  quote_footer: z
    .string()
    .meta({ description: 'The default quote footer', examples: ['the quote footer'] })
    .exactOptional(),
  email_subject_custom1: z
    .string()
    .meta({ description: 'Custom reminder template subject', examples: ['Custom Subject 1'] })
    .exactOptional(),
  email_subject_custom2: z
    .string()
    .meta({ description: 'Custom reminder template subject', examples: ['Custom Subject 2'] })
    .exactOptional(),
  email_subject_custom3: z
    .string()
    .meta({ description: 'Custom reminder template subject', examples: ['Custom Subject 3'] })
    .exactOptional(),
  email_template_custom1: z
    .string()
    .meta({ description: 'Custom reminder template body', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_custom2: z
    .string()
    .meta({ description: 'Custom reminder template body', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  email_template_custom3: z
    .string()
    .meta({ description: 'Custom reminder template body', examples: ['<HTML></HTML>'] })
    .exactOptional(),
  enable_reminder1: z
    .boolean()
    .meta({ description: 'Toggles whether this reminder is enabled', examples: [false] })
    .exactOptional(),
  enable_reminder2: z
    .boolean()
    .meta({ description: 'Toggles whether this reminder is enabled', examples: [false] })
    .exactOptional(),
  enable_reminder3: z
    .boolean()
    .meta({ description: 'Toggles whether this reminder is enabled', examples: [false] })
    .exactOptional(),
  num_days_reminder1: z
    .int()
    .meta({ description: 'The Reminder interval', examples: [9] })
    .exactOptional(),
  num_days_reminder2: z
    .int()
    .meta({ description: 'The Reminder interval', examples: [9] })
    .exactOptional(),
  num_days_reminder3: z
    .int()
    .meta({ description: 'The Reminder interval', examples: [9] })
    .exactOptional(),
  schedule_reminder1: z
    .enum(['after_invoice_date', 'before_due_date', 'after_due_date', ''])
    .meta({
      description:
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      examples: ['after_invoice_date'],
    })
    .exactOptional(),
  schedule_reminder2: z
    .enum(['after_invoice_date', 'before_due_date', 'after_due_date', ''])
    .meta({
      description:
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      examples: ['after_invoice_date'],
    })
    .exactOptional(),
  schedule_reminder3: z
    .enum(['after_invoice_date', 'before_due_date', 'after_due_date', ''])
    .meta({
      description:
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      examples: ['after_invoice_date'],
    })
    .exactOptional(),
  late_fee_amount1: z
    .float32()
    .meta({ description: 'The late fee amount for reminder 1', examples: [10] })
    .exactOptional(),
  late_fee_amount2: z
    .float32()
    .meta({ description: 'The late fee amount for reminder 2', examples: [20] })
    .exactOptional(),
  late_fee_amount3: z
    .float32()
    .meta({ description: 'The late fee amount for reminder 2', examples: [100] })
    .exactOptional(),
  endless_reminder_frequency_id: z
    .string()
    .meta({ description: 'The frequency id of the endless reminder', examples: ['1'] })
    .exactOptional(),
  client_online_payment_notification: z
    .boolean()
    .meta({
      description: 'Determines if a client should receive the notification for a online payment',
      examples: [false],
    })
    .exactOptional(),
  client_manual_payment_notification: z
    .boolean()
    .meta({
      description:
        'Determines if a client should receive the notification for a manually entered payment',
      examples: [false],
    })
    .exactOptional(),
  enable_e_invoice: z
    .boolean()
    .meta({ description: 'Determines if e-invoicing is enabled', examples: [false] })
    .exactOptional(),
  default_expense_payment_type_id: z
    .string()
    .meta({ description: 'The default payment type for expenses', examples: ['0'] })
    .exactOptional(),
  e_invoice_type: z
    .string()
    .meta({ description: 'The e-invoice type', examples: ['EN16931'] })
    .exactOptional(),
  mailgun_endpoint: z
    .enum(['api.mailgun.net', 'api.eu.mailgun.net'])
    .meta({
      description: 'The mailgun endpoint - used to determine whether US or EU endpoints are used',
      examples: ['api.mailgun.net'],
    })
    .exactOptional(),
  client_initiated_payments: z
    .boolean()
    .meta({
      description: 'Determines if clients can initiate payments directly from the client portal',
      examples: [false],
    })
    .exactOptional(),
  client_initiated_payments_minimum: z
    .float32()
    .meta({ description: 'The minimum amount a client can pay', examples: [10] })
    .exactOptional(),
  sync_invoice_quote_columns: z
    .boolean()
    .meta({
      description:
        'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
      examples: [false],
    })
    .exactOptional(),
  show_task_item_description: z
    .boolean()
    .meta({
      description: 'Determines if the task item description is shown on the invoice',
      examples: [false],
    })
    .exactOptional(),
  allow_billable_task_items: z
    .boolean()
    .meta({ description: 'Determines if task items can be marked as billable', examples: [false] })
    .exactOptional(),
  accept_client_input_quote_approval: z
    .boolean()
    .meta({
      description:
        'Determines if clients can approve quotes and also pass through a PO Number reference',
      examples: [false],
    })
    .exactOptional(),
  custom_sending_email: z
    .string()
    .meta({
      description:
        'The FROM address for emails sent through custom SMTP, Mailgun, Brevo or Postmark, an empty string uses the default',
      examples: ['bob@gmail.com'],
    })
    .exactOptional(),
  show_paid_stamp: z
    .boolean()
    .meta({
      description: 'Determines if the PAID stamp is shown on the invoice',
      examples: [false],
    })
    .exactOptional(),
  show_shipping_address: z
    .boolean()
    .meta({
      description: 'Determines if the shipping address is shown on the invoice',
      examples: [false],
    })
    .exactOptional(),
  company_logo_size: z
    .string()
    .meta({
      description:
        'The size of the company logo on the PDF as a CSS size, an empty string when not set',
      examples: ['65%'],
    })
    .exactOptional(),
  show_email_footer: z
    .boolean()
    .meta({ description: 'Determines if the email footer is shown on emails', examples: [false] })
    .exactOptional(),
  email_alignment: z
    .enum(['left', 'center', 'right'])
    .meta({
      description: 'The alignment of the email body text, options include left / center / right',
      examples: ['left'],
    })
    .exactOptional(),
  auto_bill_standard_invoices: z
    .boolean()
    .meta({
      description:
        'Determines if standard invoices are automatically billed when they are created or due',
      examples: [false],
    })
    .exactOptional(),
  postmark_secret: z
    .string()
    .meta({ description: 'The Postmark secret API key', examples: ['123456'] })
    .exactOptional(),
  mailgun_secret: z
    .string()
    .meta({ description: 'The Mailgun secret API key', examples: ['123456'] })
    .exactOptional(),
  mailgun_domain: z
    .string()
    .meta({ description: 'The Mailgun domain', examples: ['sandbox123456.mailgun.org'] })
    .exactOptional(),
  send_email_on_mark_paid: z
    .boolean()
    .meta({
      description: 'Determines if an email is sent when an invoice is marked as paid',
      examples: [false],
    })
    .exactOptional(),
  vendor_portal_enable_uploads: z
    .boolean()
    .meta({
      description: 'Determines if vendors can upload files to the portal',
      examples: [false],
    })
    .exactOptional(),
  besr_id: z
    .string()
    .meta({ description: 'The BESR ID', examples: ['123456'] })
    .exactOptional(),
  qr_iban: z
    .string()
    .meta({ description: 'The IBAN for the QR code', examples: ['CH123456'] })
    .exactOptional(),
  email_subject_purchase_order: z
    .string()
    .meta({ description: 'The email subject for purchase orders', examples: ['Purchase Order'] })
    .exactOptional(),
  email_template_purchase_order: z
    .string()
    .meta({
      description: 'The email template for purchase orders',
      examples: ['Please see attached your purchase order.'],
    })
    .exactOptional(),
  require_purchase_order_signature: z
    .boolean()
    .meta({
      description: 'Determines if a signature is required on purchase orders',
      examples: [false],
    })
    .exactOptional(),
  purchase_order_public_notes: z
    .string()
    .meta({
      description: 'The public notes for purchase orders',
      examples: ['Please see attached your purchase order.'],
    })
    .exactOptional(),
  purchase_order_terms: z
    .string()
    .meta({
      description: 'The terms for purchase orders',
      examples: ['Please see attached your purchase order.'],
    })
    .exactOptional(),
  purchase_order_footer: z
    .string()
    .meta({
      description: 'The footer for purchase orders',
      examples: ['Please see attached your purchase order.'],
    })
    .exactOptional(),
  purchase_order_design_id: z
    .string()
    .meta({ description: 'The design id for purchase orders', examples: ['hd677df'] })
    .exactOptional(),
  purchase_order_number_pattern: z
    .string()
    .meta({ description: 'The pattern for purchase order numbers', examples: ['PO-000000'] })
    .exactOptional(),
  purchase_order_number_counter: z
    .int()
    .meta({ description: 'The counter for purchase order numbers', examples: [1] })
    .exactOptional(),
  page_numbering_alignment: z
    .enum(['L', 'C', 'R'])
    .meta({
      description: 'The alignment for page numbering: L (left), C (center) or R (right)',
      examples: ['C'],
    })
    .exactOptional(),
  page_numbering: z
    .boolean()
    .meta({
      description: 'Determines if page numbering is enabled on Document PDFs',
      examples: [false],
    })
    .exactOptional(),
  auto_archive_invoice_cancelled: z
    .boolean()
    .meta({
      description: 'Determines if invoices are automatically archived when they are cancelled',
      examples: [false],
    })
    .exactOptional(),
  email_from_name: z
    .string()
    .meta({
      description: 'The FROM name for emails when using Custom emailers',
      examples: ['Bob Smith'],
    })
    .exactOptional(),
  show_all_tasks_client_portal: z
    .enum(['all', 'uninvoiced', 'invoiced'])
    .meta({
      description: 'Determines if all tasks are shown on the client portal',
      examples: ['all'],
    })
    .exactOptional(),
  entity_send_time: z
    .int()
    .min(0)
    .max(24)
    .meta({
      description:
        "The hour (1 to 24) scheduled emails such as recurring invoices and reminders are sent at, in the client's time zone. 0 sends them at midnight UTC",
      examples: [9],
    })
    .exactOptional(),
  shared_invoice_credit_counter: z
    .boolean()
    .meta({
      description: 'Determines if the invoice and credit counter are shared',
      examples: [false],
    })
    .exactOptional(),
  reply_to_name: z
    .string()
    .meta({ description: 'The reply to name for emails', examples: ['Bob Smith'] })
    .exactOptional(),
  hide_empty_columns_on_pdf: z
    .boolean()
    .meta({ description: 'Determines if empty columns are hidden on PDFs', examples: [false] })
    .exactOptional(),
  enable_reminder_endless: z
    .boolean()
    .meta({ description: 'Determines if endless reminders are enabled', examples: [false] })
    .exactOptional(),
  use_credits_payment: z
    .enum(['always', 'option', 'off'])
    .meta({
      description: 'Determines if credits can be used as a payment method',
      examples: ['off'],
    })
    .exactOptional(),
  recurring_invoice_number_pattern: z
    .string()
    .meta({ description: 'The pattern for recurring invoice numbers', examples: ['R-000000'] })
    .exactOptional(),
  recurring_invoice_number_counter: z
    .int()
    .meta({ description: 'The counter for recurring invoice numbers', examples: [1] })
    .exactOptional(),
  client_portal_under_payment_minimum: z
    .float32()
    .meta({ description: 'The minimum payment payment', examples: [10] })
    .exactOptional(),
  auto_bill_date: z
    .enum(['on_send_date', 'on_due_date'])
    .meta({
      description: 'Determines when the invoices are auto billed',
      examples: ['on_send_date'],
    })
    .exactOptional(),
  primary_color: z
    .string()
    .regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .meta({
      description: 'The primary color for the client portal / document highlights',
      examples: ['#ffffff'],
    })
    .exactOptional(),
  secondary_color: z
    .string()
    .regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .meta({
      description: 'The secondary color for the client portal / document highlights',
      examples: ['#ffffff'],
    })
    .exactOptional(),
  client_portal_allow_under_payment: z
    .boolean()
    .meta({
      description: 'Determines if clients can pay invoices under the invoice amount due',
      examples: [false],
    })
    .exactOptional(),
  client_portal_allow_over_payment: z
    .boolean()
    .meta({
      description: 'Determines if clients can pay invoices over the invoice amount',
      examples: [false],
    })
    .exactOptional(),
  auto_bill: z
    .enum(['off', 'always', 'optin', 'optout'])
    .meta({
      description: 'Determines how autobilling is applied for recurring invoices',
      examples: ['off'],
    })
    .exactOptional(),
  client_portal_terms: z
    .string()
    .meta({
      description: 'The terms which are displayed on the client portal',
      examples: ['Please see attached your invoice.'],
    })
    .exactOptional(),
  client_portal_privacy_policy: z
    .string()
    .meta({
      description: 'The privacy policy which is displayed on the client portal',
      examples: ['These are the terms of use for using the client portal.'],
    })
    .exactOptional(),
  client_can_register: z
    .boolean()
    .meta({
      description: 'Determines if clients can register on the client portal',
      examples: [false],
    })
    .exactOptional(),
  portal_design_id: z
    .string()
    .meta({ description: 'The design id for the client portal', examples: ['hd677df'] })
    .exactOptional(),
  late_fee_endless_percent: z
    .float32()
    .meta({ description: 'The late fee percentage for endless late fees', examples: [10] })
    .exactOptional(),
  late_fee_endless_amount: z
    .float32()
    .meta({ description: 'The late fee amount for endless late fees', examples: [10] })
    .exactOptional(),
  auto_email_invoice: z
    .boolean()
    .meta({
      description: 'Determines if invoices are automatically emailed when they are created',
      examples: [false],
    })
    .exactOptional(),
  email_signature: z
    .string()
    .meta({ description: 'The email signature for emails', examples: ['Bob Smith'] })
    .exactOptional(),
  classification: z
    .string()
    .meta({ description: 'The classification for the company', examples: ['individual'] })
    .exactOptional(),
  valid_until: z
    .string()
    .meta({ description: 'Default validity period for quotes', examples: ['30 days'] })
    .exactOptional(),
  credit_terms: z
    .string()
    .meta({ description: 'Default terms for credit notes', examples: ['Credit note terms'] })
    .exactOptional(),
  credit_footer: z
    .string()
    .meta({ description: 'Default footer for credit notes', examples: ['Credit note footer'] })
    .exactOptional(),
  global_tag_inheritance: z
    .boolean()
    .meta({
      description:
        'When true, newly created records inherit matching global tags from related records',
      examples: [false],
    })
    .exactOptional(),
  documents_public_by_default: z
    .boolean()
    .meta({
      description: 'When true, newly uploaded documents are public by default',
      examples: [true],
    })
    .exactOptional(),
  hidden_payment_types: z
    .string()
    .meta({
      description: 'Comma separated payment type ids hidden from the manual payment type pickers',
      examples: ['3,25'],
    })
    .exactOptional(),
  france_reporting_enabled: z
    .boolean()
    .meta({ description: 'When true, French tax reporting extras are enabled', examples: [false] })
    .exactOptional(),
  france_reporting_schedule: z
    .string()
    .meta({
      description: 'The French reporting schedule. ten_day or monthly',
      examples: ['ten_day'],
    })
    .exactOptional(),
  brevo_secret: z
    .string()
    .meta({ description: 'The Brevo API key used to send emails' })
    .exactOptional(),
  client_portal_enable_uploads: z
    .boolean()
    .meta({ description: 'Whether clients can upload documents in the client portal' })
    .exactOptional(),
  credit_design_id: z
    .string()
    .meta({ description: 'The hashed id of the default credit design' })
    .exactOptional(),
  delivery_note_design_id: z
    .string()
    .meta({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the delivery note PDF. When it is empty or not a template, the built-in layout is used',
    })
    .exactOptional(),
  e_expense_forward_email: z
    .string()
    .meta({
      description:
        'Email address received e-expenses are forwarded to, for a processing service such as Yuki or WinAuditor',
    })
    .exactOptional(),
  e_invoice_forward_email: z
    .string()
    .meta({
      description:
        'Email address sent e-invoices are forwarded to, for a processing service such as Yuki or WinAuditor',
    })
    .exactOptional(),
  e_quote_type: z
    .string()
    .meta({ description: 'The e-quote standard, for example OrderX_Comfort' })
    .exactOptional(),
  email_quote_subject_reminder1: z
    .string()
    .meta({
      description:
        'Subject line of the first quote reminder email. Empty uses the built-in default subject; template variables such as $number are replaced',
    })
    .exactOptional(),
  email_quote_template_reminder1: z
    .string()
    .meta({
      description:
        'Body of the first quote reminder email. Empty uses the built-in default template; template variables such as $number are replaced',
    })
    .exactOptional(),
  email_subject_credit: z
    .string()
    .meta({
      description:
        'Subject line of the email sent with a credit. Empty uses the built-in default subject; template variables such as $number are replaced',
    })
    .exactOptional(),
  email_subject_payment_failed: z
    .string()
    .meta({
      description:
        'Subject line of the email sent when a payment fails. Empty uses the built-in default subject; template variables such as $number are replaced',
    })
    .exactOptional(),
  email_subject_payment_partial: z
    .string()
    .meta({
      description:
        'Subject line of the email sent when a partial payment is received. Empty uses the built-in default subject; template variables such as $number are replaced',
    })
    .exactOptional(),
  email_template_credit: z
    .string()
    .meta({
      description:
        'Body of the email sent with a credit. Empty uses the built-in default template; template variables such as $number are replaced',
    })
    .exactOptional(),
  email_template_payment_failed: z
    .string()
    .meta({
      description:
        'Body of the email sent when a payment fails. Empty uses the built-in default template; template variables such as $number are replaced',
    })
    .exactOptional(),
  email_template_payment_partial: z
    .string()
    .meta({
      description:
        'Body of the email sent when a partial payment is received. Empty uses the built-in default template; template variables such as $number are replaced',
    })
    .exactOptional(),
  enable_client_profile_update: z
    .boolean()
    .meta({ description: "Whether contacts can edit the client's details in the client portal" })
    .exactOptional(),
  enable_quote_reminder1: z
    .boolean()
    .meta({ description: 'Whether the first quote reminder is sent' })
    .exactOptional(),
  enable_rappen_rounding: z
    .boolean()
    .meta({
      description: 'Whether invoice totals are rounded to the nearest 0.05 (Swiss Rappen rounding)',
    })
    .exactOptional(),
  id_number: z
    .string()
    .meta({
      description: "The company's registration number, shown on documents as $company.id_number",
    })
    .exactOptional(),
  late_fee_percent1: z
    .int()
    .meta({
      description: 'The late fee added with the first reminder, as a percentage of the balance',
    })
    .exactOptional(),
  late_fee_percent2: z
    .int()
    .meta({
      description: 'The late fee added with the second reminder, as a percentage of the balance',
    })
    .exactOptional(),
  late_fee_percent3: z
    .int()
    .meta({
      description: 'The late fee added with the third reminder, as a percentage of the balance',
    })
    .exactOptional(),
  merge_e_invoice_to_pdf: z
    .boolean()
    .meta({ description: 'Whether the e-invoice XML is embedded in the PDF' })
    .exactOptional(),
  page_layout: z
    .string()
    .meta({ description: 'The PDF page orientation, portrait or landscape' })
    .exactOptional(),
  payment_email_all_contacts: z
    .boolean()
    .meta({ description: 'Whether the payment email is sent to all contacts' })
    .exactOptional(),
  payment_flow: z
    .string()
    .meta({ description: 'The client portal payment flow, smooth or default' })
    .exactOptional(),
  payment_receipt_design_id: z
    .string()
    .meta({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the payment receipt PDF attached to the payment email. When it is empty or not a template, the built-in layout is used',
    })
    .exactOptional(),
  payment_refund_design_id: z
    .string()
    .meta({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the refund receipt PDF attached to the refund email. When it is empty or not a template, the built-in layout is used',
    })
    .exactOptional(),
  pdf_variables: z
    .any()
    .meta({ description: 'The fields shown in each section of the PDF' })
    .exactOptional(),
  portal_custom_css: z
    .string()
    .meta({ description: 'Custom CSS for the client portal' })
    .exactOptional(),
  portal_custom_footer: z
    .string()
    .meta({ description: 'Custom footer HTML for the client portal' })
    .exactOptional(),
  portal_custom_head: z
    .string()
    .meta({ description: 'Custom HTML added to the head of the client portal' })
    .exactOptional(),
  portal_custom_js: z
    .string()
    .meta({ description: 'Custom JavaScript for the client portal' })
    .exactOptional(),
  preference_product_notes_for_html_view: z
    .boolean()
    .meta({
      description:
        'Whether the item description is shown instead of the item title in the HTML view of an invoice',
    })
    .exactOptional(),
  project_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for project numbers' })
    .exactOptional(),
  project_number_pattern: z
    .string()
    .meta({ description: 'Allows customisation of the project number pattern' })
    .exactOptional(),
  quote_late_fee_amount1: z
    .int()
    .meta({ description: 'Stored only: no late fee is added to quotes' })
    .exactOptional(),
  quote_late_fee_percent1: z
    .int()
    .meta({ description: 'Stored only: no late fee is added to quotes' })
    .exactOptional(),
  quote_num_days_reminder1: z
    .int()
    .meta({
      description:
        'The number of days before or after the date chosen by quote_schedule_reminder1 that the first quote reminder is sent',
    })
    .exactOptional(),
  quote_schedule_reminder1: z
    .string()
    .meta({
      description:
        'When the first quote reminder is sent: before_valid_until_date, after_valid_until_date or after_quote_date',
    })
    .exactOptional(),
  recurring_expense_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for recurring expense numbers' })
    .exactOptional(),
  recurring_expense_number_pattern: z
    .string()
    .meta({ description: 'Allows customisation of the recurring expense number pattern' })
    .exactOptional(),
  recurring_number_prefix: z
    .string()
    .meta({
      description: 'A prefix added to the numbers of invoices generated by recurring invoices',
    })
    .exactOptional(),
  recurring_quote_number_counter: z
    .int()
    .meta({ description: 'The incrementing counter for recurring quote numbers' })
    .exactOptional(),
  recurring_quote_number_pattern: z
    .string()
    .meta({ description: 'Allows customisation of the recurring quote number pattern' })
    .exactOptional(),
  ses_access_key: z.string().meta({ description: 'The Amazon SES access key id' }).exactOptional(),
  ses_from_address: z
    .string()
    .meta({ description: 'The Amazon SES sending address, must be verified in AWS' })
    .exactOptional(),
  ses_region: z
    .string()
    .meta({ description: 'The Amazon SES region, for example us-east-1' })
    .exactOptional(),
  ses_secret_key: z.string().meta({ description: 'The Amazon SES secret key' }).exactOptional(),
  ses_topic_arn: z
    .string()
    .meta({ description: 'The Amazon SES topic ARN, only needed for webhook tracking' })
    .exactOptional(),
  show_pdfhtml_on_mobile: z
    .boolean()
    .meta({
      description:
        'Whether the client portal shows invoices as HTML instead of the PDF on mobile devices',
    })
    .exactOptional(),
  skip_automatic_email_with_peppol: z
    .boolean()
    .meta({
      description:
        'Whether invoices generated by recurring invoices and sent through PEPPOL are not also emailed to the client',
    })
    .exactOptional(),
  statement_design_id: z
    .string()
    .meta({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the client statement PDF. When it is empty or not a template, the built-in layout is used',
    })
    .exactOptional(),
  task_round_to_nearest: z
    .int()
    .meta({ description: 'The interval in seconds task times are rounded to' })
    .exactOptional(),
  task_round_up: z
    .boolean()
    .meta({ description: 'Whether task times are rounded up, otherwise down' })
    .exactOptional(),
  unlock_invoice_documents_after_payment: z
    .boolean()
    .meta({
      description:
        "Whether the invoice's documents are made public, and so visible to the client, once the invoice is paid",
    })
    .exactOptional(),
  use_unapplied_payment: z
    .string()
    .meta({
      description:
        "Whether auto billing first uses the client's unapplied payments: always, option or off",
    })
    .exactOptional(),
})

export type CompanySettings = z.infer<typeof CompanySettingsSchema>

export const CompanyUserRefSchema = z.object({
  archived_at: z
    .int()
    .meta({
      description:
        'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the company user was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  ninja_portal_url: z
    .string()
    .meta({ description: 'The URL of the Invoice Ninja account portal' })
    .exactOptional(),
  notifications: z
    .any()
    .meta({ description: 'The notification preferences of the user in this company' })
    .exactOptional(),
  permissions_updated_at: z
    .int()
    .meta({
      description:
        "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
    })
    .exactOptional(),
  permissions: z
    .string()
    .meta({
      description: 'The user permissions for this company in a comma separated list',
      examples: ['create_invoice,create_client,view_client'],
    })
    .exactOptional(),
  settings: z
    .object({})
    .meta({
      description:
        'Settings that are used for the flutter applications to store user preferences / metadata',
      readOnly: true,
    })
    .exactOptional(),
  react_settings: z
    .object({})
    .meta({
      description: 'Dedicated settings object for the react web application',
      readOnly: true,
    })
    .exactOptional(),
  flutter_settings: z
    .object({})
    .meta({
      description:
        'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
      readOnly: true,
    })
    .exactOptional(),
  is_owner: z
    .boolean()
    .meta({
      description: 'Determines whether the user owns this company',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  is_admin: z
    .boolean()
    .meta({
      description: 'Determines whether the user is the admin of this company',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  is_locked: z
    .boolean()
    .meta({
      description: 'Determines whether the users access to this company has been locked',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'The last time the record was modified, format Unix Timestamp',
      examples: [1231232312321],
    })
    .exactOptional(),
})

export type CompanyUserRef = z.infer<typeof CompanyUserRefSchema>

export const UserSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The hashed id of the user', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  first_name: z
    .string()
    .meta({ description: 'The first name of the user', examples: ['Brad'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ description: 'The last name of the user', examples: ['Pitt'] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'The users email address', examples: ['brad@pitt.com'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'The users phone number', examples: ['555-1233-23232'] })
    .exactOptional(),
  signature: z
    .string()
    .meta({ description: 'The users sign off signature', examples: ['Have a nice day!'] })
    .exactOptional(),
  oauth_provider_id: z
    .string()
    .meta({ description: 'The oauth entity id', examples: ['google'], readOnly: true })
    .exactOptional(),
  language_id: z
    .string()
    .meta({ description: 'The language id of the user', examples: ['1'] })
    .exactOptional(),
  verified_phone_number: z
    .boolean()
    .meta({
      description: 'Boolean flag if the user has their phone verified. Required to settings up 2FA',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  has_password: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the user has a password',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  last_confirmed_email_address: z
    .string()
    .meta({
      description: 'The last confirmed email address of the user',
      examples: ['bob@gmail.com'],
      readOnly: true,
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom value', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom value', examples: ['$1000'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom value', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom value', examples: ['Custom value 4'] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the user has been deleted',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  google_2fa_secret: z
    .boolean()
    .meta({
      description: 'Whether the user has two factor authentication enabled',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  passkey_enabled: z
    .boolean()
    .meta({
      description: 'Boolean flag if passkey auth is enabled for this user',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  passkey_count: z
    .int()
    .meta({
      description: 'The number of registered passkeys for this user',
      examples: [2],
      readOnly: true,
    })
    .exactOptional(),
  company_user: CompanyUserRefSchema.exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the user was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  email_verified_at: z
    .any()
    .nullable()
    .meta({
      description:
        'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
    })
    .exactOptional(),
  last_login: z
    .int()
    .meta({
      description: 'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
    })
    .exactOptional(),
  oauth_user_token: z
    .string()
    .meta({ description: 'Masked as *** when an OAuth token is stored, otherwise an empty string' })
    .exactOptional(),
  referral_code: z
    .string()
    .meta({
      description: 'The code that new accounts sign up with to be counted as referred by this user',
    })
    .exactOptional(),
  referral_meta: z
    .any()
    .meta({
      description: 'The number of accounts the user referred, by plan: free, pro and enterprise',
    })
    .exactOptional(),
  settings: z
    .any()
    .meta({
      description:
        "The user's settings, currently calendar_connection with the status and email of the connected calendar",
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'When the user was last changed, as a Unix timestamp in seconds' })
    .exactOptional(),
  user_logged_in_notification: z
    .boolean()
    .meta({ description: 'Whether the user is emailed when they log in from a new IP address' })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const RecurringInvoiceSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The hashed id of the recurring invoice',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  status_id: z
    .string()
    .meta({ description: 'The invoice status variable', examples: ['4'] })
    .exactOptional(),
  frequency_id: z
    .string()
    .meta({ description: 'The recurring invoice frequency', examples: ['4'] })
    .exactOptional(),
  remaining_cycles: z
    .int()
    .meta({ description: 'The number of invoices left to be generated', examples: [4] })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description:
        'The recurringinvoice number - is a unique alpha numeric number per invoice per company',
      examples: ['INV_101'],
    })
    .exactOptional(),
  po_number: z
    .string()
    .meta({
      description: 'The purchase order associated with this recurring invoice',
      examples: ['PO-1234'],
    })
    .exactOptional(),
  terms: z
    .string()
    .meta({ description: 'The invoice terms', examples: ['These are invoice terms'] })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'The public notes of the invoice',
      examples: ['These are some public notes'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'The private notes of the invoice',
      examples: ['These are some private notes'],
    })
    .exactOptional(),
  footer: z
    .string()
    .meta({ description: 'The invoice footer notes', examples: [''] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom field value', examples: ['2022-10-01'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Something custom'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom field value', examples: [''] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom field value', examples: [''] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  total_taxes: z
    .float32()
    .meta({ description: 'The total taxes for the invoice', examples: [10] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the invoice' })
    .exactOptional(),
  amount: z
    .float32()
    .meta({ description: 'The invoice amount', examples: [10] })
    .exactOptional(),
  balance: z
    .float32()
    .meta({ description: 'The invoice balance', examples: [10] })
    .exactOptional(),
  paid_to_date: z
    .float32()
    .meta({ description: 'The amount paid on the invoice to date', examples: [10] })
    .exactOptional(),
  discount: z
    .float32()
    .meta({ description: 'The invoice discount, can be an amount or a percentage', examples: [10] })
    .exactOptional(),
  partial: z
    .float32()
    .meta({ description: 'The deposit/partial amount', examples: [10] })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description: 'Flag determining if the discount is an amount or a percentage',
      examples: [true],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Defines if the invoice has been deleted', examples: [true] })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      examples: [true],
    })
    .exactOptional(),
  date: z
    .string()
    .meta({
      description: 'The date of the recurring invoice, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  last_sent_date: z
    .string()
    .meta({
      description: 'The date the last invoice was generated and sent, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  next_send_date: z
    .string()
    .meta({
      description:
        'The date the next invoice is generated, in the client time zone, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  partial_due_date: z
    .string()
    .meta({
      description: 'The due date for the deposit/partial amount, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  due_date: z
    .string()
    .meta({
      description:
        'The due date of the recurring invoice, an empty string when not set. The generated invoices get their due date from due_date_days',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  custom_surcharge1: z
    .float32()
    .meta({ description: 'First Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge2: z
    .float32()
    .meta({ description: 'Second Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge3: z
    .float32()
    .meta({ description: 'Third Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge4: z
    .float32()
    .meta({ description: 'Fourth Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge_tax1: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax2: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax3: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax4: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  location_id: z
    .string()
    .meta({
      description: 'The client location id that this invoice relates to',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  auto_bill: z
    .string()
    .meta({ description: 'Auto-billing configuration setting', examples: ['always'] })
    .exactOptional(),
  auto_bill_enabled: z
    .boolean()
    .meta({ description: 'Flag indicating whether auto-billing is enabled', examples: [true] })
    .exactOptional(),
  design_id: z
    .string()
    .meta({
      description: 'The unique identifier of the design template used for this recurring invoice',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  due_date_days: z
    .string()
    .meta({
      description:
        "The day of the month the invoices are due, 'terms' to use the payment terms or 'on_receipt'",
      examples: ['terms'],
    })
    .exactOptional(),
  e_invoice: z.any().meta({ description: 'E-invoice configuration and data' }).exactOptional(),
  exchange_rate: z
    .float32()
    .meta({ description: 'The exchange rate used for currency conversion', examples: [1] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({
      description: 'The unique identifier of the project associated with this recurring invoice',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The unique identifier of the vendor associated with this recurring invoice',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The entity type identifier returned by the API' })
    .exactOptional(),
  has_tasks: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  has_expenses: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the recurring invoice was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the recurring invoice' })
    .exactOptional(),
  invitations: z
    .array(z.object({}))
    .meta({ description: 'The invitations of the recurring invoice' })
    .exactOptional(),
  next_send_datetime: z
    .string()
    .meta({
      description:
        'The date and time the next invoice is generated, in UTC (YYYY-MM-DD HH:MM:SS), an empty string when not set',
    })
    .exactOptional(),
  recurring_dates: z
    .array(z.object({}))
    .meta({
      description:
        'The upcoming dates a new invoice is created on, only returned with ?show_dates=true; otherwise an empty array',
    })
    .exactOptional(),
  subscription_id: z
    .string()
    .meta({ description: 'The hashed id of the subscription that created the recurring invoice' })
    .exactOptional(),
})

export type RecurringInvoice = z.infer<typeof RecurringInvoiceSchema>

export const InvoiceSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The invoice hashed id', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  status_id: z
    .string()
    .meta({ description: 'The invoice status variable', examples: ['4'] })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The invoice number - is a unique alpha numeric number per invoice per company',
      examples: ['INV_101'],
    })
    .exactOptional(),
  po_number: z
    .string()
    .meta({ description: 'The purchase order associated with this invoice', examples: ['PO-1234'] })
    .exactOptional(),
  terms: z
    .string()
    .meta({ description: 'The invoice terms', examples: ['These are invoice terms'] })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'The public notes of the invoice',
      examples: ['These are some public notes'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'The private notes of the invoice',
      examples: ['These are some private notes'],
    })
    .exactOptional(),
  footer: z
    .string()
    .meta({ description: 'The invoice footer notes', examples: [''] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom field value', examples: ['2022-10-01'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Something custom'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom field value', examples: [''] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom field value', examples: [''] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  total_taxes: z
    .float32()
    .meta({ description: 'The total taxes for the invoice', examples: [10] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the invoice' })
    .exactOptional(),
  invitations: z
    .array(InvoiceInvitationSchema)
    .meta({ description: 'An array of objects which define the invitations of the invoice' })
    .exactOptional(),
  amount: z
    .float32()
    .meta({ description: 'The invoice amount', examples: [10] })
    .exactOptional(),
  balance: z
    .float32()
    .meta({ description: 'The invoice balance', examples: [10] })
    .exactOptional(),
  paid_to_date: z
    .float32()
    .meta({ description: 'The amount paid on the invoice to date', examples: [10] })
    .exactOptional(),
  discount: z
    .float32()
    .meta({ description: 'The invoice discount, can be an amount or a percentage', examples: [10] })
    .exactOptional(),
  partial: z
    .float32()
    .meta({ description: 'The deposit/partial amount', examples: [10] })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description: 'Flag determining if the discount is an amount or a percentage',
      examples: [true],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Defines if the invoice has been deleted', examples: [true] })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      examples: [true],
    })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({ description: 'The Invoice Date', examples: ['1994-07-30'] })
    .exactOptional(),
  last_sent_date: z
    .string()
    .meta({
      description:
        'The last date the invoice was sent out (YYYY-MM-DD), an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  next_send_date: z
    .string()
    .meta({
      description: 'The next date a reminder is sent (YYYY-MM-DD), an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  partial_due_date: z
    .string()
    .meta({
      description:
        'The due date for the deposit/partial amount (YYYY-MM-DD), an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  due_date: z
    .string()
    .meta({
      description: 'The due date of the invoice (YYYY-MM-DD), an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  custom_surcharge1: z
    .float32()
    .meta({ description: 'First Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge2: z
    .float32()
    .meta({ description: 'Second Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge3: z
    .float32()
    .meta({ description: 'Third Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge4: z
    .float32()
    .meta({ description: 'Fourth Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge_tax1: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax2: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax3: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax4: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({ description: 'The project associated with this invoice', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  auto_bill_enabled: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the invoice is set to auto bill',
      examples: [true],
    })
    .exactOptional(),
  subscription_id: z
    .string()
    .meta({
      description: 'The subscription associated with this invoice',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  location_id: z
    .string()
    .meta({
      description: 'The client location id that this invoice relates to',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  design_id: z
    .string()
    .meta({
      description: 'The unique identifier of the design template used for this invoice',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  e_invoice: z.any().meta({ description: 'E-invoice configuration and data' }).exactOptional(),
  recurring_id: z
    .string()
    .meta({
      description:
        'The hashed id of the recurring invoice that generated this invoice, an empty string when there is none',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to this invoice', readOnly: true })
    .exactOptional(),
  exchange_rate: z
    .float32()
    .meta({ description: 'The exchange rate used for currency conversion', examples: [1] })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The unique identifier of the vendor associated with this invoice',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  tax_info: z.any().meta({ description: 'Calculated tax data for this entity' }).exactOptional(),
  sync: z
    .any()
    .nullable()
    .meta({ description: 'External accounting sync metadata for this entity' })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The entity type identifier returned by the API' })
    .exactOptional(),
  has_tasks: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  has_expenses: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the invoice was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  backup: z.any().nullable().meta({ description: 'Invoice backup metadata' }).exactOptional(),
  reminder1_sent: z
    .string()
    .meta({ description: 'Date the first reminder was sent', examples: ['2024-01-15'] })
    .exactOptional(),
  reminder2_sent: z
    .string()
    .meta({ description: 'Date the second reminder was sent', examples: ['2024-01-22'] })
    .exactOptional(),
  reminder3_sent: z
    .string()
    .meta({ description: 'Date the third reminder was sent', examples: ['2024-01-29'] })
    .exactOptional(),
  reminder_last_sent: z
    .string()
    .meta({ description: 'Date the last reminder was sent', examples: ['2024-01-29'] })
    .exactOptional(),
  reminder_schedule: z
    .string()
    .meta({
      description:
        'A description of the reminder schedule, only returned with ?reminder_schedule=true',
    })
    .exactOptional(),
  is_locked: z
    .boolean()
    .meta({
      description:
        'Whether the invoice is locked by the lock_invoices setting, only returned with ?is_locked=true',
    })
    .exactOptional(),
  schedule: z
    .array(
      z.object({
        date: z
          .string()
          .meta({ description: 'The payment date, formatted in the client date format' })
          .exactOptional(),
        amount: z
          .string()
          .meta({ description: 'The formatted amount, or a percentage such as "50 %"' })
          .exactOptional(),
        auto_bill: z
          .boolean()
          .meta({ description: 'Whether the scheduled payment is auto billed' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The payment schedule, only returned with ?show_schedule=true' })
    .exactOptional(),
})

export type Invoice = z.infer<typeof InvoiceSchema>

export const CreditInvitationSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The entity invitation hashed id',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  client_contact_id: z
    .string()
    .meta({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  key: z
    .string()
    .meta({
      description: 'The invitation key',
      examples: ['Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    })
    .exactOptional(),
  link: z
    .string()
    .meta({
      description: 'The invitation link',
      examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    })
    .exactOptional(),
  sent_date: z
    .string()
    .meta({
      description: 'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    })
    .exactOptional(),
  viewed_date: z
    .string()
    .meta({
      description: 'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    })
    .exactOptional(),
  opened_date: z
    .string()
    .meta({
      description: 'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  email_error: z
    .string()
    .meta({ description: 'The email error', examples: ['The email error'], readOnly: true })
    .exactOptional(),
  email_status: z
    .string()
    .meta({ description: 'The email status', readOnly: true })
    .exactOptional(),
  can_sign: z
    .boolean()
    .meta({
      description:
        'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the invitation was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  message_id: z
    .string()
    .meta({
      description:
        'The message id the mail provider returned for the last email sent for this invitation',
    })
    .exactOptional(),
})

export type CreditInvitation = z.infer<typeof CreditInvitationSchema>

export const CreditSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique hashed ID of the credit',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description: 'The unique hashed ID of the user associated with the credit',
      examples: ['1a2b3c4d5e'],
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({
      description: 'The unique hashed ID of the assigned user responsible for the credit',
      examples: ['6f7g8h9i0j'],
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description: 'The unique hashed ID of the client associated with the credit',
      examples: ['p1q2r3s4t5'],
    })
    .exactOptional(),
  status_id: z
    .string()
    .meta({ description: 'The ID representing the current status of the credit', examples: ['3'] })
    .exactOptional(),
  invoice_id: z
    .string()
    .meta({
      description: 'The unique hashed ID of the linked invoice to which the credit is applied',
      examples: ['u1v2w3x4y5'],
    })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The unique alphanumeric credit number per company',
      examples: ['QUOTE_101'],
    })
    .exactOptional(),
  po_number: z
    .string()
    .meta({
      description: 'The purchase order number referred to by the credit',
      examples: ['PO_12345'],
    })
    .exactOptional(),
  terms: z
    .string()
    .meta({ description: 'The terms associated with the credit', examples: ['Net 30'] })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'Public notes for the credit',
      examples: ['Thank you for your business.'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'Private notes for internal use, not visible to the client',
      examples: ['Client is requesting a discount.'],
    })
    .exactOptional(),
  footer: z
    .string()
    .meta({ description: 'The footer text for the credit', examples: ['Footer text goes here.'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({
      description: 'Custom value 1 for additional credit information',
      examples: ['Custom data 1'],
    })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({
      description: 'Custom value 2 for additional credit information',
      examples: ['Custom data 2'],
    })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({
      description: 'Custom value 3 for additional credit information',
      examples: ['Custom data 3'],
    })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({
      description: 'Custom value 4 for additional credit information',
      examples: ['Custom data 4'],
    })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The name of the first tax applied to the credit', examples: ['VAT'] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The name of the second tax applied to the credit', examples: ['GST'] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'The rate of the first tax applied to the credit', examples: [10] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'The rate of the second tax applied to the credit', examples: [5] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The name of the third tax applied to the credit', examples: ['PST'] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'The rate of the third tax applied to the credit', examples: [8] })
    .exactOptional(),
  total_taxes: z
    .float32()
    .meta({ description: 'The total amount of taxes for the credit', examples: [23] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the credit' })
    .exactOptional(),
  invitations: z
    .array(CreditInvitationSchema)
    .meta({ description: 'An array of objects which define the invitations of the credit' })
    .exactOptional(),
  amount: z
    .float32()
    .meta({ description: 'The total amount of the credit', examples: [100] })
    .exactOptional(),
  balance: z
    .float32()
    .meta({ description: 'The outstanding balance of the credit', examples: [50] })
    .exactOptional(),
  paid_to_date: z
    .float32()
    .meta({ description: 'The total amount paid to date for the credit', examples: [50] })
    .exactOptional(),
  discount: z
    .float32()
    .meta({ description: 'The discount applied to the credit', examples: [10] })
    .exactOptional(),
  partial: z
    .float32()
    .meta({ description: 'The partial amount applied to the credit', examples: [20] })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description: 'Indicates whether the discount applied is a fixed amount or a percentage',
      examples: [true],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Indicates whether the credit has been deleted', examples: [false] })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description:
        'Indicates whether the tax rates applied to the credit are inclusive or exclusive',
      examples: [true],
    })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({ description: 'The date the credit was issued', examples: ['1994-07-30'] })
    .exactOptional(),
  last_sent_date: z
    .string()
    .meta({
      description: 'The date the credit was last sent out, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  next_send_date: z
    .string()
    .meta({
      description:
        'Not used: no reminders are sent for credits, so this is normally an empty string',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  partial_due_date: z.iso
    .date()
    .meta({
      description: 'The due date for the partial amount of the credit',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  due_date: z
    .string()
    .meta({
      description: 'The due date for the total amount of the credit, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'The timestamp of the last time the credit was updated',
      examples: [1434342123],
    })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description: 'The timestamp of the last time the credit was archived',
      examples: [1434342123],
    })
    .exactOptional(),
  custom_surcharge1: z
    .float32()
    .meta({ description: 'First custom surcharge amount', examples: [10] })
    .exactOptional(),
  custom_surcharge2: z
    .float32()
    .meta({ description: 'Second Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge3: z
    .float32()
    .meta({ description: 'Third Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge4: z
    .float32()
    .meta({ description: 'Fourth Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge_tax1: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax2: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax3: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax4: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  location_id: z
    .string()
    .meta({
      description: 'The client location id that this invoice relates to',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  design_id: z
    .string()
    .meta({
      description: 'The unique identifier of the design template used for this credit',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  exchange_rate: z
    .float32()
    .meta({ description: 'The exchange rate used for currency conversion', examples: [1] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({
      description: 'The unique identifier of the project associated with this credit',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  subscription_id: z
    .string()
    .meta({
      description: 'The unique identifier of the subscription associated with this credit',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The unique identifier of the vendor associated with this credit',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  tax_info: z.any().meta({ description: 'Calculated tax data for this entity' }).exactOptional(),
  sync: z
    .any()
    .nullable()
    .meta({ description: 'External accounting sync metadata for this entity' })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The entity type identifier returned by the API' })
    .exactOptional(),
  has_tasks: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  has_expenses: z
    .boolean()
    .meta({
      description: 'Deprecated. Always false in current API versions.',
      examples: [false],
      deprecated: true,
    })
    .exactOptional(),
  e_invoice: z.any().meta({ description: 'E-invoice configuration and data' }).exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the credit was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  backup: z.any().nullable().meta({ description: 'Invoice backup metadata' }).exactOptional(),
  reminder1_sent: z
    .string()
    .meta({ description: 'Date the first reminder was sent', examples: ['2024-01-15'] })
    .exactOptional(),
  reminder2_sent: z
    .string()
    .meta({ description: 'Date the second reminder was sent', examples: ['2024-01-22'] })
    .exactOptional(),
  reminder3_sent: z
    .string()
    .meta({ description: 'Date the third reminder was sent', examples: ['2024-01-29'] })
    .exactOptional(),
  reminder_last_sent: z
    .string()
    .meta({ description: 'Date the last reminder was sent', examples: ['2024-01-29'] })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the credit' })
    .exactOptional(),
})

export type Credit = z.infer<typeof CreditSchema>

export const PaymentableSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The paymentable hashed id', examples: ['AS3df3A'], readOnly: true })
    .exactOptional(),
  invoice_id: z
    .string()
    .meta({ description: 'The invoice hashed id', examples: ['AS3df3A'] })
    .exactOptional(),
  credit_id: z
    .string()
    .meta({ description: 'The credit hashed id', examples: ['AS3df3A'] })
    .exactOptional(),
  refunded: z
    .float32()
    .meta({ description: 'The amount that has been refunded for this payment', examples: [10] })
    .exactOptional(),
  amount: z
    .float32()
    .meta({ description: 'The amount that has been applied to the payment', examples: [10] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  payment_id: z
    .string()
    .meta({ description: 'The hashed id of the payment this allocation belongs to' })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the payment allocation was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
})

export type Paymentable = z.infer<typeof PaymentableSchema>

export const PaymentSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The payment hashed id', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  invitation_id: z
    .string()
    .meta({ description: 'The invitation hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  client_contact_id: z
    .string()
    .meta({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  type_id: z
    .string()
    .meta({
      description:
        'The payment type id (see PaymentType for the values), an empty string when not set',
      examples: ['1'],
    })
    .exactOptional(),
  date: z
    .string()
    .meta({ description: 'The Payment date', examples: ['1-1-2014'] })
    .exactOptional(),
  transaction_reference: z
    .string()
    .meta({
      description: 'The transaction reference as defined by the payment gateway',
      examples: ['xcsSxcs124asd'],
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'The private notes of the payment',
      examples: ['The payment was refunded due to error'],
    })
    .exactOptional(),
  is_manual: z
    .boolean()
    .meta({
      description: 'Flags whether the payment was made manually or processed via a gateway',
      examples: [true],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Defines if the payment has been deleted', examples: [true] })
    .exactOptional(),
  amount: z
    .number()
    .meta({ description: 'The amount of this payment', examples: [10] })
    .exactOptional(),
  refunded: z
    .number()
    .meta({ description: 'The refunded amount of this payment', examples: [10] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  company_gateway_id: z
    .string()
    .meta({ description: 'The company gateway id', examples: ['3'] })
    .exactOptional(),
  paymentables: z
    .array(PaymentableSchema)
    .meta({ description: 'The invoices and credits this payment is applied to' })
    .exactOptional(),
  invoices: z.array(InvoicePaymentableSchema).meta({ description: '' }).exactOptional(),
  credits: z.array(CreditPaymentableSchema).meta({ description: '' }).exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The payment number - is a unique alpha numeric number per payment per company',
      examples: ['PAY_101'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({
      description: 'Custom field for storing additional information',
      examples: ['Payment reference 123'],
    })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({
      description: 'Custom field for storing additional information',
      examples: ['Approved by John'],
    })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({
      description: 'Custom field for storing additional information',
      examples: ['Urgent payment'],
    })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom field for storing additional information', examples: ['Q1 2024'] })
    .exactOptional(),
  exchange_currency_id: z
    .string()
    .meta({ description: 'The unique identifier of the exchange currency', examples: ['2'] })
    .exactOptional(),
  exchange_rate: z
    .float32()
    .meta({ description: 'The exchange rate used for currency conversion', examples: [1] })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  applied: z
    .float32()
    .meta({
      description: 'The amount of this payment already applied to invoices or credits',
      examples: [50],
      readOnly: true,
    })
    .exactOptional(),
  transaction_id: z
    .string()
    .meta({
      description: 'The hashed id of the related bank transaction',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the payment was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  gateway_type_id: z
    .string()
    .meta({ description: 'The payment gateway type id', examples: ['1'] })
    .exactOptional(),
  status_id: z
    .string()
    .meta({ description: 'The payment status id', examples: ['4'] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({ description: 'The project associated with this payment', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({ description: 'The vendor associated with this payment', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  currency_id: z
    .string()
    .meta({ description: 'The currency id of the payment', examples: ['1'] })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the payment' })
    .exactOptional(),
})

export type Payment = z.infer<typeof PaymentSchema>

export const ExpenseSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The expense hashed id', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({ description: 'The associated project_id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  invoice_id: z
    .string()
    .meta({ description: 'The related invoice hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  bank_id: z
    .string()
    .meta({ description: 'The bank id related to this expense', examples: [''] })
    .exactOptional(),
  invoice_currency_id: z
    .string()
    .meta({ description: 'The currency id of the related invoice', examples: ['1'] })
    .exactOptional(),
  currency_id: z
    .string()
    .meta({ description: 'The currency id of the expense', examples: ['2'] })
    .exactOptional(),
  payment_type_id: z
    .string()
    .meta({ description: 'The payment type id', examples: [''] })
    .exactOptional(),
  recurring_expense_id: z
    .string()
    .meta({
      description: 'The related recurring expense this expense was created from',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({ description: 'The private notes of the expense', examples: [''] })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({ description: 'The public notes of the expense', examples: [''] })
    .exactOptional(),
  transaction_reference: z
    .string()
    .meta({ description: 'The transaction references of the expense', examples: [''] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom value', examples: [''] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom value', examples: [''] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom value', examples: [''] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom value', examples: [''] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'Tax Name 1', examples: ['GST'] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'Tax Name 2', examples: ['VAT'] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'Tax Name 3', examples: ['IVA'] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'Tax rate 1', examples: [10] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'Tax rate 2', examples: [10] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'Tax rate 3', examples: [10] })
    .exactOptional(),
  amount: z
    .float32()
    .meta({ description: 'The total expense amont', examples: [10] })
    .exactOptional(),
  foreign_amount: z
    .float32()
    .meta({ description: 'The total foreign amount of the expense', examples: [10] })
    .exactOptional(),
  exchange_rate: z
    .float32()
    .meta({ description: 'The exchange rate at the time of the expense', examples: [0.8] })
    .exactOptional(),
  date: z
    .string()
    .meta({ description: 'The expense date format Y-m-d', examples: ['2022-12-01'] })
    .exactOptional(),
  payment_date: z
    .string()
    .meta({
      description: 'The date of payment for the expense, format Y-m-d',
      examples: ['2022-12-01'],
    })
    .exactOptional(),
  should_be_invoiced: z
    .boolean()
    .meta({ description: 'Flag whether the expense should be invoiced', examples: [true] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Boolean determining whether the expense has been deleted',
      examples: [true],
    })
    .exactOptional(),
  invoice_documents: z
    .boolean()
    .meta({ description: 'Passing the expense documents over to the invoice', examples: [true] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  calculate_tax_by_amount: z
    .boolean()
    .meta({
      description:
        'Flag indicating whether to calculate tax based on amount rather than percentage',
      examples: [true],
    })
    .exactOptional(),
  category_id: z
    .string()
    .meta({
      description: 'The unique identifier of the expense category',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  number: z
    .string()
    .meta({ description: 'The unique number assigned to this expense', examples: ['EXP-0001'] })
    .exactOptional(),
  tax_amount1: z
    .float32()
    .meta({ description: 'The amount of the first tax', examples: [10] })
    .exactOptional(),
  tax_amount2: z
    .float32()
    .meta({ description: 'The amount of the second tax', examples: [5] })
    .exactOptional(),
  tax_amount3: z
    .float32()
    .meta({ description: 'The amount of the third tax', examples: [2.5] })
    .exactOptional(),
  transaction_id: z
    .string()
    .meta({ description: 'The unique identifier of the transaction', examples: ['txn_1234567890'] })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Flag indicating whether taxes are included in the price',
      examples: [true],
    })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The unique identifier of the vendor associated with this expense',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  expense_currency_id: z
    .string()
    .meta({ description: 'The currency id of the expense (alias of currency_id)', examples: ['2'] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the expense was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The entity type identifier returned by the API', examples: ['expense'] })
    .exactOptional(),
  e_invoice: z.any().meta({ description: 'E-invoice configuration and data' }).exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the expense' })
    .exactOptional(),
})

export type Expense = z.infer<typeof ExpenseSchema>

export const ProjectSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The project hashed id', examples: ['Opnel5aKBz'], readOnly: true }),
  user_id: z.string().meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] }),
  assigned_user_id: z
    .string()
    .meta({
      description: 'The assigned user identifier associated with the project',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description: 'The client identifier associated with the project',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the project', examples: ['New Project'] }),
  task_rate: z
    .float32()
    .meta({ description: 'The default rate per task for the project', examples: [10] }),
  due_date: z
    .string()
    .meta({
      description: 'The due date for the project, an empty string when not set',
      examples: ['2019-01-01'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({ description: 'Private notes associated with the project' })
    .exactOptional(),
  budgeted_hours: z.float32().meta({ description: 'The number of budgeted hours for the project' }),
  custom_value1: z.string().meta({ description: 'Custom value field 1' }).exactOptional(),
  custom_value2: z.string().meta({ description: 'Custom value field 2' }).exactOptional(),
  custom_value3: z.string().meta({ description: 'Custom value field 3' }).exactOptional(),
  custom_value4: z.string().meta({ description: 'Custom value field 4' }).exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'The timestamp of the project creation', examples: [134341234234] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'The timestamp of the last project update', examples: [134341234234] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'The timestamp of the project deletion', examples: [134341234234] })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({ description: 'Public notes associated with the project' })
    .exactOptional(),
  is_deleted: z.boolean().meta({ description: 'A flag indicating if the project is deleted' }),
  number: z.string().meta({ description: 'The project number' }).exactOptional(),
  color: z.string().meta({ description: 'The color associated with the project' }),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to the project' })
    .exactOptional(),
  current_hours: z
    .int()
    .meta({
      description: 'Logged hours currently recorded against the project',
      examples: [12],
      readOnly: true,
    })
    .exactOptional(),
  budgeted_amount: z
    .float32()
    .meta({ description: 'The budgeted monetary amount for the project', examples: [5000] })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the project' })
    .exactOptional(),
})

export type Project = z.infer<typeof ProjectSchema>

export const TaskSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The hashed id of the task', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description: 'The hashed id of the user who created the task',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user of the task', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The hashed if of the client', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  invoice_id: z
    .string()
    .meta({
      description: 'The hashed id of the invoice associated with the task',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  project_id: z
    .string()
    .meta({
      description: 'The hashed id of the project associated with the task',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  number: z
    .string()
    .meta({ description: 'The number of the task', examples: ['TASK-123'] })
    .exactOptional(),
  time_log: z
    .string()
    .meta({
      description: 'An array of unix time stamps defining the start and end times of the task',
      examples: ['[[1,2],[3,4]]'],
    })
    .exactOptional(),
  is_running: z
    .boolean()
    .meta({ description: 'Determines if the task is still running', examples: [true] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the task has been deleted',
      examples: [true],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The task description', examples: ['A wonder task to work on'] })
    .exactOptional(),
  duration: z
    .int()
    .meta({ description: 'The task duration in seconds', examples: [3600] })
    .exactOptional(),
  due_date: z
    .string()
    .meta({
      description: 'The due date of the task, an empty string when not set',
      examples: ['2024-01-31'],
    })
    .exactOptional(),
  estimated_duration: z
    .int()
    .nullable()
    .meta({
      description: 'The estimated duration of the task in seconds, null when not set',
      examples: [7200],
    })
    .exactOptional(),
  rate: z
    .number()
    .meta({ description: 'The task rate', examples: [10] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom value', examples: ['2022-10-10'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom value', examples: ['$1100'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom value', examples: ['I need help'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom value', examples: ['INV-3343'] })
    .exactOptional(),
  is_date_based: z
    .boolean()
    .meta({ description: 'Boolean flag determining if the task is date based', examples: [true] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  meta: z
    .any()
    .meta({
      description:
        'Calendar sync data: calendar_event_id, the id of the calendar event linked to the task. An empty object when there is none',
    })
    .exactOptional(),
  status_id: z
    .string()
    .meta({ description: 'The unique identifier of the task status', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  status_order: z
    .int()
    .nullable()
    .meta({
      description: 'Sort order for status display, null when the task has not been sorted',
      examples: [1],
    })
    .exactOptional(),
  status_sort_order: z
    .int()
    .meta({ description: 'Alternative sort order for status', examples: [1] })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to the task' })
    .exactOptional(),
  date: z
    .string()
    .meta({
      description:
        "The date the task's first time log starts (YYYY-MM-DD), an empty string when the task has no time log",
      examples: ['2024-01-15'],
    })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the task' })
    .exactOptional(),
  project: ProjectSchema.exactOptional(),
})

export type Task = z.infer<typeof TaskSchema>

export const VendorSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The hashed id of the vendor. This is a unique identifier for the vendor.',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description:
        'The hashed id of the user who created the vendor. This is a unique identifier for the user.',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({
      description:
        'The hashed id of the assigned user to this vendor. This is a unique identifier for the user.',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  contacts: z
    .array(VendorContactSchema)
    .meta({ description: 'An array of contacts associated with the vendor.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the vendor.', examples: ['Harry cafe de wheels'] })
    .exactOptional(),
  classification: z
    .string()
    .meta({ description: 'The classification of the vendor.', examples: ['individual'] })
    .exactOptional(),
  website: z
    .string()
    .meta({ description: 'The website of the vendor.', examples: ['www.harry.com'] })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description:
        'The private notes of the vendor. These notes are only visible to users with appropriate permissions.',
      examples: ['Shhh, do not tell the vendor'],
    })
    .exactOptional(),
  address1: z
    .string()
    .meta({ description: "The first line of the vendor's address.", examples: [''] })
    .exactOptional(),
  address2: z
    .string()
    .meta({ description: "The second line of the vendor's address.", examples: [''] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: "The city of the vendor's address.", examples: [''] })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: "The state of the vendor's address.", examples: [''] })
    .exactOptional(),
  postal_code: z
    .string()
    .meta({ description: "The postal code of the vendor's address.", examples: [''] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'The phone number of the vendor.', examples: ['555-3434-3434'] })
    .exactOptional(),
  country_id: z
    .string()
    .meta({
      description: 'The country id of the vendor. This is a unique identifier for the country.',
      examples: [''],
    })
    .exactOptional(),
  currency_id: z
    .string()
    .meta({
      description: 'The currency id of the vendor. This is a unique identifier for the currency.',
      examples: ['4'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'The value of the first custom field for the vendor.', examples: [''] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'The value of the second custom field for the vendor.', examples: [''] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'The value of the third custom field for the vendor.', examples: [''] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'The value of the fourth custom field for the vendor.', examples: [''] })
    .exactOptional(),
  vat_number: z
    .string()
    .meta({ description: 'The VAT number of the vendor.', examples: [''] })
    .exactOptional(),
  id_number: z
    .string()
    .meta({ description: 'The ID number of the vendor.', examples: [''] })
    .exactOptional(),
  number: z
    .string()
    .meta({ description: 'The number of the vendor', examples: ['11234'] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the vendor has been deleted',
      examples: [true],
    })
    .exactOptional(),
  language_id: z
    .string()
    .meta({
      description: 'The language id of the vendor. This is a unique identifier for the language.',
      examples: ['1'],
    })
    .exactOptional(),
  last_login: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
    .exactOptional(),
  display_name: z
    .string()
    .meta({
      description: 'The display name of the vendor.',
      examples: ['Bob the vendor'],
      readOnly: true,
    })
    .exactOptional(),
  is_tax_exempt: z
    .boolean()
    .meta({
      description: 'Flag indicating whether the vendor is exempt from taxes',
      examples: [false],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'Notes that are visible to the vendor',
      examples: ['These are public notes visible to vendors'],
    })
    .exactOptional(),
  routing_id: z
    .string()
    .meta({ description: 'The routing identifier for e-invoicing', examples: ['0088:12345678901'] })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the vendor was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the vendor' })
    .exactOptional(),
})

export type Vendor = z.infer<typeof VendorSchema>

export const ActivitySchema = z.object({
  id: z
    .string()
    .meta({ description: 'The id field of the activity', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  activity_type_id: z
    .string()
    .meta({ description: 'The activity type id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  company_id: z
    .string()
    .meta({ description: 'The company hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  invoice_id: z
    .string()
    .meta({ description: 'The invoice hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  payment_id: z
    .string()
    .meta({ description: 'The payment hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  credit_id: z
    .string()
    .meta({ description: 'The credit hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'Unixtimestamp the last time the record was updated',
      examples: [343421434],
    })
    .exactOptional(),
  expense_id: z
    .string()
    .meta({ description: 'The expense hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  is_system: z
    .boolean()
    .meta({ description: 'Defines is the activity was performed by the system', examples: [true] })
    .exactOptional(),
  contact_id: z
    .string()
    .meta({ description: 'The contact hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  task_id: z
    .string()
    .meta({ description: 'The task hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  notes: z
    .string()
    .meta({ description: 'Activity Notes', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  token_id: z
    .string()
    .meta({
      description: 'The hashed ID of the token who performed the action',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  ip: z
    .string()
    .meta({
      description: 'The IP Address of the user who performed the action',
      examples: ['192.168.1.252'],
    })
    .exactOptional(),
  user: UserSchema.exactOptional(),
  client: ClientSchema.exactOptional(),
  contact: ClientContactSchema.exactOptional(),
  recurring_invoice: RecurringInvoiceSchema.exactOptional(),
  invoice: InvoiceSchema.exactOptional(),
  credit: CreditSchema.exactOptional(),
  quote: QuoteSchema.exactOptional(),
  payment: PaymentSchema.exactOptional(),
  expense: ExpenseSchema.exactOptional(),
  task: TaskSchema.exactOptional(),
  purchase_order: PurchaseOrderSchema.exactOptional(),
  vendor: VendorSchema.exactOptional(),
  vendor_contact: VendorContactSchema.exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the activity was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  purchase_order_id: z
    .string()
    .meta({ description: 'The hashed id of the purchase order, an empty string when not related' })
    .exactOptional(),
  quote_id: z
    .string()
    .meta({ description: 'The hashed id of the quote, an empty string when not related' })
    .exactOptional(),
  recurring_expense_id: z
    .string()
    .meta({
      description: 'The hashed id of the recurring expense, an empty string when not related',
    })
    .exactOptional(),
  recurring_invoice_id: z
    .string()
    .meta({
      description: 'The hashed id of the recurring invoice, an empty string when not related',
    })
    .exactOptional(),
  vendor_contact_id: z
    .string()
    .meta({ description: 'The hashed id of the vendor contact, an empty string when not related' })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({ description: 'The hashed id of the vendor, an empty string when not related' })
    .exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

export const BTRulesSchema = z.object({
  data_key: z
    .string()
    .meta({ description: 'The key to search', examples: ['description,amount'] })
    .exactOptional(),
  operator: z
    .string()
    .meta({ description: 'The operator flag of the search', examples: ['>'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'The value to search for', examples: ['bob'] })
    .exactOptional(),
  search_key: z
    .string()
    .meta({
      description:
        'The transaction field a debit rule matches: description, amount, participant or participant_name. Credit rules match on value instead',
    })
    .exactOptional(),
})

export type BTRules = z.infer<typeof BTRulesSchema>

export const BankTransactionRuleSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The bank transaction rules hashed id',
      examples: ['AS3df3A'],
      readOnly: true,
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the transaction', examples: ['Rule 1'] })
    .exactOptional(),
  rules: z
    .array(BTRulesSchema)
    .meta({ description: 'A mapped collection of the sub rules for the BankTransactionRule' })
    .exactOptional(),
  auto_convert: z
    .boolean()
    .meta({
      description: 'Flags whether the rule converts the transaction automatically',
      examples: [true],
    })
    .exactOptional(),
  matches_on_all: z
    .boolean()
    .meta({
      description: 'Flags whether all subrules are required for the match',
      examples: [true],
    })
    .exactOptional(),
  applies_to: z
    .string()
    .meta({
      description: 'Flags whether the rule applies to a CREDIT or DEBIT',
      examples: ['CREDIT'],
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['AS3df3A'] })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({ description: 'The vendor hashed id', examples: ['AS3df3A'] })
    .exactOptional(),
  category_id: z
    .string()
    .meta({ description: 'The category hashed id', examples: ['AS3df3A'] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the bank transaction rule was created, as a Unix timestamp in seconds',
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the bank transaction rule has been deleted' })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description:
        'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
    })
    .exactOptional(),
})

export type BankTransactionRule = z.infer<typeof BankTransactionRuleSchema>

export const BankTransactionSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The bank integration hashed id', examples: ['AS3df3A'], readOnly: true })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['AS3df3A'] })
    .exactOptional(),
  transaction_id: z
    .int()
    .meta({ description: 'The id of the transaction rule', examples: [343434] })
    .exactOptional(),
  amount: z
    .number()
    .meta({ description: 'The transaction amount', examples: [10] })
    .exactOptional(),
  currency_id: z
    .string()
    .meta({ description: 'The currency ID of the currency', examples: ['1'] })
    .exactOptional(),
  account_type: z
    .string()
    .meta({ description: 'The account type', examples: ['creditCard'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description of the transaction',
      examples: ['Potato purchases for kevin'],
    })
    .exactOptional(),
  category_id: z
    .int()
    .meta({ description: 'The category id', examples: [1] })
    .exactOptional(),
  category_type: z
    .string()
    .meta({ description: 'The category description', examples: ['Expenses'] })
    .exactOptional(),
  base_type: z
    .string()
    .meta({ description: 'Either CREDIT or DEBIT', examples: ['CREDIT'] })
    .exactOptional(),
  date: z
    .string()
    .meta({ description: 'The date of the transaction', examples: ['2022-09-01'] })
    .exactOptional(),
  bank_account_id: z
    .int()
    .meta({ description: 'The ID number of the bank account', examples: [1] })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  bank_integration_id: z
    .string()
    .meta({
      description:
        'The hashed id of the bank account (bank integration) the transaction was imported from',
      examples: ['AS3df3A'],
    })
    .exactOptional(),
  ninja_category_id: z
    .string()
    .meta({
      description: 'The hashed id of the mapped Invoice Ninja expense category',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  status_id: z
    .string()
    .meta({ description: 'The bank transaction status id', examples: ['1'] })
    .exactOptional(),
  participant: z
    .string()
    .meta({
      description: 'The counterparty account identifier from the bank feed',
      examples: ['DE89370400440532013000'],
    })
    .exactOptional(),
  participant_name: z
    .string()
    .meta({ description: 'The counterparty name from the bank feed', examples: ['ACME Supplies'] })
    .exactOptional(),
  invoice_ids: z
    .string()
    .meta({
      description: 'Comma-separated hashed invoice ids matched to this transaction',
      examples: ['JxboYBLegw,JxboYBLeXX'],
    })
    .exactOptional(),
  expense_id: z
    .string()
    .meta({
      description: 'The hashed expense id created from this transaction',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  payment_id: z
    .string()
    .meta({
      description: 'The hashed payment id matched to this transaction',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The hashed vendor id matched to this transaction',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  bank_transaction_rule_id: z
    .string()
    .meta({
      description: 'The hashed id of the rule that matched this transaction',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the bank transaction is deleted', examples: [false] })
    .exactOptional(),
  nordigen_transaction_id: z
    .string()
    .meta({
      description: 'The upstream Nordigen/GoCardless transaction id',
      examples: ['20220101-abc123'],
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'When the bank transaction was created, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'When the bank transaction was last changed, as a Unix timestamp in seconds',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      examples: [1434342123],
      readOnly: true,
    })
    .exactOptional(),
})

export type BankTransaction = z.infer<typeof BankTransactionSchema>

export const GatewaySchema = z
  .object({
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    key: z.string().exactOptional(),
    provider: z.string().exactOptional(),
    visible: z.boolean().exactOptional(),
    sort_order: z.int().exactOptional(),
    default_gateway_type_id: z.string().exactOptional(),
    site_url: z.string().exactOptional(),
    is_offsite: z.boolean().exactOptional(),
    is_secure: z.boolean().exactOptional(),
    fields: z.string().exactOptional(),
    updated_at: z.int().exactOptional(),
    created_at: z.int().exactOptional(),
    options: z
      .union([
        z.record(
          z.string(),
          z.object({
            refund: z.boolean().exactOptional(),
            token_billing: z.boolean().exactOptional(),
            webhooks: z.array(z.string()).exactOptional(),
          }),
        ),
        z.array(z.object({})).max(0),
      ])
      .meta({
        description: 'Capabilities keyed by gateway type id; an empty array when none are defined',
      })
      .exactOptional(),
  })
  .meta({ description: 'Payment gateway provider details' })

export type Gateway = z.infer<typeof GatewaySchema>

export const FeesAndLimitsSchema = z.object({
  min_limit: z
    .float32()
    .meta({ description: 'The minimum amount accepted for this gateway', examples: [2] })
    .exactOptional(),
  max_limit: z
    .float32()
    .meta({ description: 'The maximum amount accepted for this gateway', examples: [2] })
    .exactOptional(),
  fee_amount: z
    .float32()
    .meta({ description: 'The gateway fee amount', examples: [2] })
    .exactOptional(),
  fee_percent: z
    .float32()
    .meta({ description: 'The gateway fee percentage', examples: [2] })
    .exactOptional(),
  fee_tax_name1: z
    .string()
    .meta({ description: 'Fee tax name', examples: ['GST'] })
    .exactOptional(),
  fee_tax_name2: z
    .string()
    .meta({ description: 'Fee tax name', examples: ['VAT'] })
    .exactOptional(),
  fee_tax_name3: z
    .string()
    .meta({ description: 'Fee tax name', examples: ['CA Sales Tax'] })
    .exactOptional(),
  fee_tax_rate1: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  fee_tax_rate2: z
    .float32()
    .meta({ description: 'The tax rate', examples: [17.5] })
    .exactOptional(),
  fee_tax_rate3: z
    .float32()
    .meta({ description: 'The tax rate', examples: [25] })
    .exactOptional(),
  fee_cap: z
    .float32()
    .meta({
      description: 'If set the fee amount will be no higher than this amount',
      examples: [2],
    })
    .exactOptional(),
  adjust_fee_percent: z
    .boolean()
    .meta({ description: 'Adjusts the fee to match the exact gateway fee.', examples: [true] })
    .exactOptional(),
  is_enabled: z
    .boolean()
    .meta({ description: 'Whether this payment type is enabled on the gateway', examples: [true] })
    .exactOptional(),
})

export type FeesAndLimits = z.infer<typeof FeesAndLimitsSchema>

export const CompanyGatewaySchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The hashed id of the company gateway',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  gateway_key: z
    .string()
    .meta({ description: 'The gateway key (hash)', examples: ['2'] })
    .exactOptional(),
  gateway: GatewaySchema.meta({
    description: 'The gateway provider details, when included',
  }).exactOptional(),
  accepted_credit_cards: z
    .int()
    .meta({ description: 'Bitmask representation of cards', examples: [32] })
    .exactOptional(),
  require_billing_address: z
    .boolean()
    .meta({
      description: 'Determines if the the billing address is required prior to payment.',
      examples: [true],
    })
    .exactOptional(),
  require_shipping_address: z
    .boolean()
    .meta({
      description: 'Determines if the the billing address is required prior to payment.',
      examples: [true],
    })
    .exactOptional(),
  config: z
    .string()
    .meta({ description: 'The configuration map for the gateway', examples: ['dfadsfdsafsafd'] })
    .exactOptional(),
  update_details: z
    .boolean()
    .meta({ description: 'Determines if the client details should be updated.', examples: [true] })
    .exactOptional(),
  fees_and_limits: z
    .record(z.string(), FeesAndLimitsSchema)
    .meta({
      description: 'The fees and limits for the configured gateway, keyed by gateway type id',
    })
    .exactOptional(),
  always_show_required_fields: z
    .boolean()
    .meta({
      description:
        "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
    })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the gateway was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({
      description:
        'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({
      description:
        'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({
      description:
        'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({
      description:
        'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the company gateway has been deleted' })
    .exactOptional(),
  label: z
    .string()
    .meta({ description: "The name of this gateway configuration, defaults to the gateway's name" })
    .exactOptional(),
  require_client_name: z
    .boolean()
    .meta({
      description: 'Whether the client must enter the client name before paying with this gateway',
    })
    .exactOptional(),
  require_client_phone: z
    .boolean()
    .meta({
      description:
        'Whether the client must enter the client phone number before paying with this gateway',
    })
    .exactOptional(),
  require_contact_email: z
    .boolean()
    .meta({
      description:
        'Whether the client must enter the contact email before paying with this gateway',
    })
    .exactOptional(),
  require_contact_name: z
    .boolean()
    .meta({
      description: 'Whether the client must enter the contact name before paying with this gateway',
    })
    .exactOptional(),
  require_custom_value1: z
    .boolean()
    .meta({
      description:
        'Whether the client must fill in client custom field 1 before paying with this gateway',
    })
    .exactOptional(),
  require_custom_value2: z
    .boolean()
    .meta({
      description:
        'Whether the client must fill in client custom field 2 before paying with this gateway',
    })
    .exactOptional(),
  require_custom_value3: z
    .boolean()
    .meta({
      description:
        'Whether the client must fill in client custom field 3 before paying with this gateway',
    })
    .exactOptional(),
  require_custom_value4: z
    .boolean()
    .meta({
      description:
        'Whether the client must fill in client custom field 4 before paying with this gateway',
    })
    .exactOptional(),
  require_cvv: z
    .boolean()
    .meta({ description: "Whether the Authorize.net card form asks for the card's CVV" })
    .exactOptional(),
  require_postal_code: z
    .boolean()
    .meta({
      description: 'Whether the client must enter a postal code before paying with this gateway',
    })
    .exactOptional(),
  require_zip: z
    .boolean()
    .meta({
      description: 'Legacy flag, not used by the payment flow. require_postal_code is used instead',
    })
    .exactOptional(),
  settings: z
    .any()
    .meta({ description: 'Gateway settings that override the company settings' })
    .exactOptional(),
  show_billing_address: z
    .boolean()
    .meta({ description: 'Deprecated and not used. require_billing_address is used instead' })
    .exactOptional(),
  show_shipping_address: z
    .boolean()
    .meta({ description: 'Deprecated and not used. require_shipping_address is used instead' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .meta({ description: 'Whether the gateway runs in test mode' })
    .exactOptional(),
  token_billing: z
    .string()
    .meta({ description: 'When card details are saved: always, optin, optout or off' })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'When the gateway was last changed, as a Unix timestamp in seconds' })
    .exactOptional(),
})

export type CompanyGateway = z.infer<typeof CompanyGatewaySchema>

export const DesignSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The design hashed id', examples: ['AS3df3A'], readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The design name', examples: ['Beauty'] })
    .exactOptional(),
  design: z
    .object({
      includes: z
        .string()
        .meta({
          description:
            'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        })
        .exactOptional(),
      header: z
        .string()
        .meta({
          description:
            'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        })
        .exactOptional(),
      body: z
        .string()
        .meta({
          description:
            'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        })
        .exactOptional(),
      product: z
        .string()
        .meta({
          description:
            'Legacy product table section, kept for older designs. It is not used when the PDF is built',
        })
        .exactOptional(),
      task: z
        .string()
        .meta({
          description:
            'Legacy task table section, kept for older designs. It is not used when the PDF is built',
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({
          description:
            'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        })
        .exactOptional(),
    })
    .meta({ description: 'The HTML sections of the design' })
    .exactOptional(),
  is_custom: z
    .boolean()
    .meta({
      description: 'Flag to determine if the design is a custom user design',
      examples: [true],
    })
    .exactOptional(),
  is_active: z
    .boolean()
    .meta({ description: 'Flag to determine if the design is available for use', examples: [true] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Flag to determine if the design is deleted', examples: [true] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  entities: z
    .string()
    .meta({ description: 'A comma separated list of the entities the design can be used for' })
    .exactOptional(),
  is_free: z
    .boolean()
    .meta({ description: 'Whether the design is one of the built-in free designs (ids 1 to 4)' })
    .exactOptional(),
  is_template: z
    .boolean()
    .meta({
      description:
        'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
    })
    .exactOptional(),
})

export type Design = z.infer<typeof DesignSchema>

export const LocationSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The location hashed id', examples: ['Kd5S2M'], readOnly: true })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The location name', examples: ['Warehouse A'] })
    .exactOptional(),
  address1: z
    .string()
    .meta({ description: 'The first line of the address', examples: ['123 Business Street'] })
    .exactOptional(),
  address2: z
    .string()
    .meta({ description: 'The second line of the address', examples: ['Suite 100'] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'The city name', examples: ['San Francisco'] })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'The state or region', examples: ['CA'] })
    .exactOptional(),
  postal_code: z
    .string()
    .meta({ description: 'The postal or zip code', examples: ['94107'] })
    .exactOptional(),
  country_id: z
    .string()
    .meta({ description: 'The ID of the associated country', examples: ['840'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .nullable()
    .meta({ description: 'Custom field value 1' })
    .exactOptional(),
  custom_value2: z
    .string()
    .nullable()
    .meta({ description: 'Custom field value 2' })
    .exactOptional(),
  custom_value3: z
    .string()
    .nullable()
    .meta({ description: 'Custom field value 3' })
    .exactOptional(),
  custom_value4: z
    .string()
    .nullable()
    .meta({ description: 'Custom field value 4' })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Indicates if the location has been deleted', examples: [false] })
    .exactOptional(),
  is_shipping_location: z
    .boolean()
    .meta({ description: 'Indicates if this is a shipping location', examples: [true] })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({ description: 'The vendor hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp of when the location was created', examples: [1623456789] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'Timestamp of when the location was last updated',
      examples: [1623456999],
    })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the location was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  tax_data: z
    .any()
    .meta({
      description:
        "Sales tax data the tax provider looked up for the location's address, an empty object when none",
    })
    .exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const PaymentTermSchema = z.object({
  num_days: z
    .int()
    .meta({ description: 'The payment term length in days', examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The payment term length in string format', examples: ['NET 1'] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234] })
    .exactOptional(),
  id: z.string().meta({ description: 'The payment term hashed id' }).exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the payment term has been deleted' })
    .exactOptional(),
})

export type PaymentTerm = z.infer<typeof PaymentTermSchema>

export const ProductSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The hashed product ID.', examples: ['eP01N'], readOnly: true })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description: 'The hashed ID of the user that created this product.',
      examples: ['n30m4'],
      readOnly: true,
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({
      description: 'The hashed ID of the user assigned to this product.',
      examples: ['pR0j3'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'Custom value field 1.', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'Custom value field 2.', examples: ['Custom value 2'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'Custom value field 3.', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom value field 4.', examples: ['Custom value 4'] })
    .exactOptional(),
  product_key: z
    .string()
    .meta({ description: 'The product key.', examples: ['1234'] })
    .exactOptional(),
  notes: z
    .string()
    .meta({
      description: 'Notes about the product.',
      examples: ['These are some notes about the product.'],
    })
    .exactOptional(),
  cost: z
    .number()
    .meta({
      description: 'The cost of the product. (Your purchase price for this product)',
      examples: [10],
    })
    .exactOptional(),
  price: z
    .number()
    .meta({ description: 'The price of the product that you are charging.', examples: [20] })
    .exactOptional(),
  quantity: z
    .number()
    .meta({ description: 'The quantity of the product. (used as a default)', examples: [5] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The name of tax 1.', examples: ['Tax 1'] })
    .exactOptional(),
  tax_rate1: z
    .number()
    .meta({ description: 'The rate of tax 1.', examples: [10] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The name of tax 2.', examples: ['Tax 2'] })
    .exactOptional(),
  tax_rate2: z
    .number()
    .meta({ description: 'The rate of tax 2.', examples: [5] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The name of tax 3.', examples: ['Tax 3'] })
    .exactOptional(),
  tax_rate3: z
    .number()
    .meta({ description: 'The rate of tax 3.', examples: [0] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description: 'The timestamp when the product was archived.',
      examples: [1647604800],
      readOnly: true,
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({
      description: 'The timestamp when the product was created.',
      examples: [1647604800],
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1647691496], readOnly: true })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the product has been deleted',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  in_stock_quantity: z
    .int32()
    .default(0)
    .meta({ description: 'The quantity of the product that is currently in stock' })
    .exactOptional(),
  stock_notification: z
    .boolean()
    .default(true)
    .meta({ description: 'Indicates whether stock notifications are enabled for this product' })
    .exactOptional(),
  stock_notification_threshold: z
    .int32()
    .default(0)
    .meta({
      description: 'The minimum quantity threshold for which stock notifications will be triggered',
    })
    .exactOptional(),
  max_quantity: z
    .int32()
    .meta({ description: 'The maximum quantity that can be ordered for this product' })
    .exactOptional(),
  product_image: z.string().meta({ description: 'The URL of the product image' }).exactOptional(),
  tax_id: z
    .string()
    .default('1')
    .meta({
      description:
        "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      examples: ['1'],
    })
    .exactOptional(),
  income_account_id: z
    .string()
    .meta({
      description:
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
      examples: ['42'],
    })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the product' })
    .exactOptional(),
})

export type Product = z.infer<typeof ProductSchema>

export const RecurringExpenseSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The hashed id of the recurring expense',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description: 'The hashed id of the user who created the recurring expense',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({
      description: 'The hashed id of the user assigned to this recurring expense',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The hashed id of the client', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  invoice_id: z
    .string()
    .meta({ description: 'The hashed id of the invoice', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  bank_id: z
    .string()
    .meta({
      description: 'The id of the bank associated with this recurring expense',
      examples: ['22'],
    })
    .exactOptional(),
  invoice_currency_id: z
    .string()
    .meta({
      description: 'The currency id of the invoice associated with this recurring expense',
      examples: ['1'],
    })
    .exactOptional(),
  payment_type_id: z
    .string()
    .meta({ description: 'The payment type id', examples: ['1'] })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'The recurring expense private notes',
      examples: ['Private and confidential'],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'The recurring expense public notes',
      examples: ['This is the best client in the world'],
    })
    .exactOptional(),
  transaction_reference: z
    .string()
    .meta({
      description: 'The recurring expense transaction reference',
      examples: ['EXP-1223-2333'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'Custom value field', examples: ['$1000'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'Custom value field', examples: ['2022-10-10'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'Custom value field', examples: ['short text'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom value field', examples: ['very long text'] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The tax name', examples: ['VAT'] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  amount: z
    .float32()
    .meta({ description: 'The total amount of the recurring expense', examples: [10] })
    .exactOptional(),
  frequency_id: z
    .string()
    .meta({
      description:
        'How often an expense is created, as a frequency id string (see RecurringInvoice frequency_id), an empty string when not set',
      examples: ['1'],
    })
    .exactOptional(),
  remaining_cycles: z
    .int()
    .meta({
      description: 'The number of remaining cycles for this recurring expense',
      examples: [1],
    })
    .exactOptional(),
  foreign_amount: z
    .float32()
    .meta({ description: 'The foreign currency amount of the recurring expense', examples: [10] })
    .exactOptional(),
  exchange_rate: z
    .float32()
    .meta({ description: 'The exchange rate for the expernse', examples: [0.8] })
    .exactOptional(),
  date: z
    .string()
    .meta({ description: 'The date of the expense', examples: [''] })
    .exactOptional(),
  payment_date: z
    .string()
    .meta({ description: 'The date the expense was paid', examples: [''] })
    .exactOptional(),
  should_be_invoiced: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the expense should be invoiced',
      examples: [true],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the recurring expense is deleted',
      examples: [true],
    })
    .exactOptional(),
  last_sent_date: z
    .string()
    .meta({
      description: 'The date the last expense was created, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  next_send_date: z
    .string()
    .meta({
      description: 'The date the next expense is created, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  invoice_documents: z
    .boolean()
    .meta({
      description:
        'Boolean flag determining if the documents associated with this expense should be passed onto the invoice if it is converted to an invoice',
      examples: [true],
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  calculate_tax_by_amount: z
    .boolean()
    .meta({
      description:
        'Flag indicating whether to calculate tax based on amount rather than percentage',
      examples: [true],
    })
    .exactOptional(),
  category_id: z
    .string()
    .meta({
      description: 'The unique identifier of the expense category',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  currency_id: z
    .string()
    .meta({ description: 'The unique identifier of the currency', examples: ['1'] })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The unique number assigned to this recurring expense',
      examples: ['RE-0001'],
    })
    .exactOptional(),
  project_id: z
    .string()
    .meta({
      description: 'The unique identifier of the project associated with this recurring expense',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  tax_amount1: z
    .float32()
    .meta({ description: 'The amount of the first tax', examples: [10] })
    .exactOptional(),
  tax_amount2: z
    .float32()
    .meta({ description: 'The amount of the second tax', examples: [5] })
    .exactOptional(),
  tax_amount3: z
    .float32()
    .meta({ description: 'The amount of the third tax', examples: [2.5] })
    .exactOptional(),
  transaction_id: z
    .string()
    .meta({ description: 'The unique identifier of the transaction', examples: ['txn_1234567890'] })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Flag indicating whether taxes are included in the price',
      examples: [true],
    })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The unique identifier of the vendor associated with this recurring expense',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  tags: z
    .array(TagAssignmentSchema)
    .meta({ description: 'Tags assigned to this entity' })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the recurring expense was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the recurring expense' })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The type of the record, always "recurringExpense"' })
    .exactOptional(),
  recurring_dates: z
    .array(z.object({}))
    .meta({
      description:
        'The upcoming dates a new expense is created on, only returned with ?show_dates=true; otherwise an empty array',
    })
    .exactOptional(),
  recurring_expense_currency_id: z
    .string()
    .meta({ description: 'Deprecated, always an empty string' })
    .exactOptional(),
  status_id: z
    .string()
    .meta({
      description: 'The status of the recurring expense: 1 draft, 2 active, 3 paused, 4 completed',
    })
    .exactOptional(),
})

export type RecurringExpense = z.infer<typeof RecurringExpenseSchema>

export const SubscriptionSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Unique identifier for the subscription',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description: 'Unique identifier for the user associated with the subscription',
      examples: ['Ua6Rw4pVbS'],
    })
    .exactOptional(),
  frequency_id: z
    .string()
    .meta({ description: 'integer const representation of the frequency', examples: ['1'] })
    .exactOptional(),
  auto_bill: z
    .string()
    .meta({ description: 'enum setting', examples: ['always'] })
    .exactOptional(),
  promo_code: z
    .string()
    .meta({
      description: 'Promotional code applied to the subscription',
      examples: ['PROMOCODE4U'],
    })
    .exactOptional(),
  promo_discount: z
    .number()
    .meta({
      description: 'Discount percentage or amount applied to the subscription',
      examples: [10],
    })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({ description: 'Indicates whether the discount is a fixed amount', examples: [true] })
    .exactOptional(),
  allow_cancellation: z
    .boolean()
    .meta({ description: 'Indicates whether the subscription can be cancelled', examples: [true] })
    .exactOptional(),
  per_seat_enabled: z
    .boolean()
    .meta({
      description: 'Indicates whether the subscription pricing is per seat',
      examples: [true],
    })
    .exactOptional(),
  currency_id: z
    .string()
    .meta({
      description:
        'Unique identifier for the currency used in the subscription, an empty string when not set',
      examples: ['1'],
    })
    .exactOptional(),
  max_seats_limit: z
    .int()
    .meta({ description: 'Maximum number of seats allowed for the subscription', examples: [100] })
    .exactOptional(),
  trial_enabled: z
    .boolean()
    .meta({
      description: 'Indicates whether the subscription has a trial period',
      examples: [true],
    })
    .exactOptional(),
  trial_duration: z
    .int()
    .meta({ description: 'Duration of the trial period in days', examples: [14] })
    .exactOptional(),
  allow_query_overrides: z
    .boolean()
    .meta({
      description: 'Indicates whether query overrides are allowed for the subscription',
      examples: [true],
    })
    .exactOptional(),
  allow_plan_changes: z
    .boolean()
    .meta({
      description: 'Indicates whether plan changes are allowed for the subscription',
      examples: [true],
    })
    .exactOptional(),
  refund_period: z
    .int()
    .meta({ description: 'Number of days within which refunds can be requested', examples: [30] })
    .exactOptional(),
  webhook_configuration: z
    .any()
    .meta({
      description:
        'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Indicates whether the subscription has been deleted', examples: [false] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [134341234234] })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({
      description: 'The hashed id of the user the subscription is assigned to; empty if none',
    })
    .exactOptional(),
  company_id: z
    .string()
    .meta({ description: 'The hashed id of the company the subscription belongs to' })
    .exactOptional(),
  group_id: z
    .string()
    .meta({ description: 'The hashed id of the group settings applied to clients who subscribe' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the subscription, shown in the billing portal' })
    .exactOptional(),
  optional_product_ids: z
    .string()
    .meta({ description: 'A comma separated list of the hashed ids of optional one-off products' })
    .exactOptional(),
  optional_recurring_product_ids: z
    .string()
    .meta({
      description: 'A comma separated list of the hashed ids of optional recurring products',
    })
    .exactOptional(),
  plan_map: z.string().meta({ description: 'Deprecated, always an empty string' }).exactOptional(),
  price: z
    .number()
    .meta({ description: 'The price charged in the billing portal when no promo code is applied' })
    .exactOptional(),
  product_ids: z
    .string()
    .meta({ description: 'A comma separated list of the hashed ids of one-off products' })
    .exactOptional(),
  promo_price: z
    .number()
    .meta({ description: 'The price charged in the billing portal once the promo_code is entered' })
    .exactOptional(),
  purchase_page: z
    .string()
    .meta({ description: 'The client portal URL to purchase the subscription' })
    .exactOptional(),
  recurring_product_ids: z
    .string()
    .meta({ description: 'A comma separated list of the hashed ids of recurring products' })
    .exactOptional(),
  registration_required: z
    .boolean()
    .meta({ description: 'Whether clients have to register before purchasing' })
    .exactOptional(),
  remaining_cycles: z
    .int()
    .meta({ description: 'The number of billing cycles, -1 for endless' })
    .exactOptional(),
  steps: z
    .string()
    .meta({
      description:
        'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
    })
    .exactOptional(),
  use_inventory_management: z
    .boolean()
    .meta({
      description:
        'Whether the billing portal checks product stock and blocks products that are out of stock',
    })
    .exactOptional(),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SystemLogSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The account hashed id', examples: ['AS3df3A'], readOnly: true })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user_id hashed id', examples: ['AS3df3A'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client_id hashed id', examples: ['AS3df3A'] })
    .exactOptional(),
  event_id: z
    .int()
    .meta({ description: 'The Log Type ID', examples: [1] })
    .exactOptional(),
  category_id: z
    .int()
    .meta({ description: 'The Category Type ID', examples: [1] })
    .exactOptional(),
  type_id: z
    .int()
    .meta({ description: 'The Type Type ID', examples: [1] })
    .exactOptional(),
  log: z
    .xor([z.any(), z.array(z.any()), z.string()])
    .meta({ description: 'The log entry: an object, or a string for plain messages' })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  company_id: z
    .string()
    .meta({ description: 'The hashed id of the company the log entry belongs to' })
    .exactOptional(),
})

export type SystemLog = z.infer<typeof SystemLogSchema>

export const CompanySchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique hashed identifier for the company',
      examples: ['WJxbojagwO'],
      readOnly: true,
    })
    .exactOptional(),
  size_id: z
    .string()
    .meta({
      description: "The unique identifier representing the company's size category",
      examples: ['2'],
    })
    .exactOptional(),
  industry_id: z
    .string()
    .meta({
      description: "The unique identifier representing the company's industry category",
      examples: ['5'],
    })
    .exactOptional(),
  slack_webhook_url: z
    .string()
    .meta({
      description: "The URL for the company's Slack webhook notifications",
      examples: ['https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX'],
    })
    .exactOptional(),
  google_analytics_key: z
    .string()
    .meta({
      description: "The company's Google Analytics tracking ID",
      examples: ['UA-123456789-1'],
    })
    .exactOptional(),
  portal_mode: z
    .string()
    .meta({
      description:
        'The mode determining how client-facing URLs are structured (e.g., subdomain, domain, or iframe)',
      examples: ['subdomain'],
    })
    .exactOptional(),
  subdomain: z
    .string()
    .meta({
      description:
        "The subdomain prefix for the company's domain (e.g., 'acme' in acme.domain.com)",
      examples: ['acme'],
    })
    .exactOptional(),
  portal_domain: z
    .string()
    .meta({
      description: 'The fully qualified domain used for client-facing URLs',
      examples: ['https://subdomain.invoicing.co'],
    })
    .exactOptional(),
  enabled_tax_rates: z
    .int()
    .meta({ description: 'The number of tax rates used per entity', examples: [2] })
    .exactOptional(),
  fill_products: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to auto-fill product descriptions based on the product key',
      examples: [true],
    })
    .exactOptional(),
  convert_products: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to convert products between different types or units',
      examples: [true],
    })
    .exactOptional(),
  update_products: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to update product descriptions when the description changes',
      examples: [true],
    })
    .exactOptional(),
  show_product_details: z
    .boolean()
    .meta({
      description: 'A flag determining whether to display product details in the user interface',
      examples: [true],
    })
    .exactOptional(),
  show_product_cost: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to display product cost is shown in the user interface',
      examples: [true],
    })
    .exactOptional(),
  custom_fields: z
    .object({})
    .meta({
      description:
        'A mapping of custom fields for various objects within the company\n\n**note** \nThe custom fields object is formatted as follows\n\n  key : value\n  entity(integer) : label|type\n\n  for example:\n  "company1": "Number|single_line_text",\n\n  This defines the first company custom field, with label Number which has a custom field type of a single text line\n\n  Supported entity types\n\n  invoice\n  product\n  client\n  contact\n  task\n  user\n  project\n  vendor \n  expense\n  payment     \n\n  Supported input types values\n\n  single_line_text\n  date\n  switch\n\n  For text areas, you only need to supply the label ie "TextArea", the | and type values are not required.\n  For the dropdown the data format is as follows:\n\n  label|your,drop,down,values,in,comma,separated,format\n',
    })
    .exactOptional(),
  enable_product_cost: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to show or hide the product cost field in the user interface',
      examples: [true],
    })
    .exactOptional(),
  enable_product_quantity: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to show or hide the product quantity field in the user interface',
      examples: [true],
    })
    .exactOptional(),
  default_quantity: z
    .boolean()
    .meta({
      description: 'A flag determining whether to use a default quantity for products',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_taxes1: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the first custom surcharge field',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_taxes2: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the second custom surcharge field',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_taxes3: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the third custom surcharge field',
      examples: [true],
    })
    .exactOptional(),
  custom_surcharge_taxes4: z
    .any()
    .meta({
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the fourth custom',
    })
    .exactOptional(),
  company_key: z
    .string()
    .meta({
      description: 'The static company key hash used to identify the Company',
      examples: ['Vnb14bRlwiFjc5ckte6cfbygTRkn5IMQ'],
      readOnly: true,
    })
    .exactOptional(),
  client_can_register: z
    .boolean()
    .meta({
      description: 'A flag determining whether clients can register for the client portal',
      examples: [true],
    })
    .exactOptional(),
  enabled_modules: z
    .int()
    .meta({
      description:
        'Bitmask representation of the modules that are enabled in the application\n\n```\nself::ENTITY_RECURRING_INVOICE => 1,\nself::ENTITY_CREDIT => 2,\nself::ENTITY_QUOTE => 4,\nself::ENTITY_TASK => 8,\nself::ENTITY_EXPENSE => 16,\nself::ENTITY_PROJECT => 32,\nself::ENTITY_VENDOR => 64,\nself::ENTITY_TICKET => 128,\nself::ENTITY_PROPOSAL => 256,\nself::ENTITY_RECURRING_EXPENSE => 512,\nself::ENTITY_RECURRING_TASK => 1024,\nself::ENTITY_RECURRING_QUOTE => 2048,\n```\n\nThe default per_page value is 20.\n',
      examples: [2048],
    })
    .exactOptional(),
  first_day_of_week: z
    .string()
    .meta({ description: 'The first day of the week for the company', examples: ['1'] })
    .exactOptional(),
  first_month_of_year: z
    .string()
    .meta({ description: 'The first month for the company financial year', examples: ['1'] })
    .exactOptional(),
  enabled_item_tax_rates: z
    .int()
    .meta({ description: 'The number of tax rates used per item', examples: [2] })
    .exactOptional(),
  is_large: z
    .boolean()
    .meta({
      description: 'A flag determining whether the company is considered large',
      examples: [true],
    })
    .exactOptional(),
  mark_expenses_invoiceable: z
    .boolean()
    .meta({
      description: 'A flag determining whether to mark expenses as invoiceable by default',
      examples: [true],
    })
    .exactOptional(),
  mark_expenses_paid: z
    .boolean()
    .meta({
      description: 'A flag determining whether to mark expenses as paid by default',
      examples: [true],
    })
    .exactOptional(),
  invoice_expense_documents: z
    .boolean()
    .meta({
      description: 'A flag determining whether to include expense documents on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  auto_start_tasks: z
    .boolean()
    .meta({
      description: 'A flag determining whether to auto-start tasks by default',
      examples: [true],
    })
    .exactOptional(),
  invoice_task_timelog: z
    .boolean()
    .meta({
      description: 'A flag determining whether to include task time logs on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  invoice_task_documents: z
    .boolean()
    .meta({
      description: 'A flag determining whether to include task documents on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  show_tasks_table: z
    .boolean()
    .meta({
      description: 'A flag determining whether to show the tasks table on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  is_disabled: z
    .boolean()
    .meta({ description: 'A flag determining whether the company is disabled', examples: [true] })
    .exactOptional(),
  default_task_is_date_based: z
    .boolean()
    .meta({
      description: 'A flag determining whether to default tasks to be date-based',
      examples: [true],
    })
    .exactOptional(),
  enable_product_discount: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to show or hide the product discount field in the user interface',
      examples: [true],
    })
    .exactOptional(),
  calculate_expense_tax_by_amount: z
    .boolean()
    .meta({
      description: 'A flag determining whether to calculate expense taxes by amount',
      examples: [true],
    })
    .exactOptional(),
  expense_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'A flag determining whether to include taxes in the expense amount',
      examples: [true],
    })
    .exactOptional(),
  session_timeout: z
    .int()
    .meta({ description: 'The session timeout for the company', examples: [60] })
    .exactOptional(),
  oauth_password_required: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to require a password for `dangerous` actions when using OAuth',
      examples: [true],
    })
    .exactOptional(),
  invoice_task_datelog: z
    .boolean()
    .meta({
      description: 'A flag determining whether to include task date logs on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  default_password_timeout: z
    .int()
    .meta({ description: 'The default password timeout for the company', examples: [60] })
    .exactOptional(),
  show_task_end_date: z
    .boolean()
    .meta({
      description: 'A flag determining whether to show the task end date on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  markdown_enabled: z
    .boolean()
    .meta({
      description: 'A flag determining whether markdown is enabled for the company',
      examples: [true],
    })
    .exactOptional(),
  report_include_drafts: z
    .boolean()
    .meta({
      description: 'A flag determining whether to include draft invoices in reports',
      examples: [true],
    })
    .exactOptional(),
  client_registration_fields: z
    .array(
      z.object({
        key: z
          .string()
          .meta({
            description:
              'The client or contact field this entry controls, e.g. first_name, email, phone, password, name or address1',
            examples: ['first_name'],
          })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether the field must be filled in to register' })
          .exactOptional(),
        visible: z
          .boolean()
          .meta({ description: 'Whether the field is shown on the registration form' })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'The fields of the client portal registration form, as a list of {key, required, visible} entries',
    })
    .exactOptional(),
  stop_on_unpaid_recurring: z
    .boolean()
    .meta({
      description: 'A flag determining whether to stop recurring invoices when they are unpaid',
      examples: [true],
    })
    .exactOptional(),
  use_quote_terms_on_conversion: z
    .boolean()
    .meta({
      description: 'A flag determining whether to use quote terms on conversion to an invoice',
      examples: [true],
    })
    .exactOptional(),
  enable_applying_payments: z
    .boolean()
    .meta({
      description: 'A flag determining whether to enable applying payments to invoices',
      examples: [true],
    })
    .exactOptional(),
  track_inventory: z
    .boolean()
    .meta({
      description: 'A flag determining whether to track inventory for the company',
      examples: [true],
    })
    .exactOptional(),
  inventory_notification_threshold: z
    .int()
    .meta({ description: 'The inventory notification threshold for the company', examples: [60] })
    .exactOptional(),
  stock_notification: z
    .boolean()
    .meta({
      description: 'A flag determining whether to send stock notifications for the company',
      examples: [true],
    })
    .exactOptional(),
  matomo_url: z
    .string()
    .meta({
      description: 'The Matomo URL for the company',
      examples: ['https://matomo.example.com'],
    })
    .exactOptional(),
  matomo_id: z
    .string()
    .meta({ description: 'The Matomo ID for the company', examples: ['1'] })
    .exactOptional(),
  enabled_expense_tax_rates: z
    .int()
    .meta({ description: 'The number of tax rates used per expense', examples: [2] })
    .exactOptional(),
  invoice_task_project: z
    .boolean()
    .meta({
      description: 'A flag determining whether to include the project on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  report_include_deleted: z
    .boolean()
    .meta({
      description: 'A flag determining whether to include deleted invoices in reports',
      examples: [true],
    })
    .exactOptional(),
  invoice_task_lock: z
    .boolean()
    .meta({
      description: 'A flag determining whether to lock tasks when invoiced',
      examples: [true],
    })
    .exactOptional(),
  convert_payment_currency: z
    .boolean()
    .meta({
      description: 'A flag determining whether to convert the payment currency',
      examples: [true],
    })
    .exactOptional(),
  convert_expense_currency: z
    .boolean()
    .meta({
      description: 'A flag determining whether to convert the expense currency',
      examples: [true],
    })
    .exactOptional(),
  notify_vendor_when_paid: z
    .boolean()
    .meta({
      description: 'A flag determining whether to notify the vendor when an expense is paid',
      examples: [true],
    })
    .exactOptional(),
  invoice_task_hours: z
    .boolean()
    .meta({
      description: 'A flag determining whether to include the task hours on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  calculate_taxes: z
    .boolean()
    .meta({
      description: 'A flag determining whether to calculate taxes for the company',
      examples: [true],
    })
    .exactOptional(),
  tax_data: z.object({}).meta({ description: 'The tax data for the company' }).exactOptional(),
  origin_tax_data: z
    .object({})
    .meta({ description: 'The origin tax data for the company' })
    .exactOptional(),
  invoice_task_project_header: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to include the project header on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  invoice_task_item_description: z
    .boolean()
    .meta({
      description:
        'A flag determining whether to include the item description on invoices by default',
      examples: [true],
    })
    .exactOptional(),
  expense_mailbox: z
    .string()
    .meta({
      description: 'The email address for the expense mailbox',
      examples: ['expenses@company.com'],
    })
    .exactOptional(),
  expense_mailbox_active: z
    .boolean()
    .meta({ description: 'Whether the expense mailbox is active', examples: [true] })
    .exactOptional(),
  inbound_mailbox_allow_company_users: z
    .boolean()
    .meta({
      description: 'Whether company users are allowed to use the inbound mailbox',
      examples: [true],
    })
    .exactOptional(),
  inbound_mailbox_allow_vendors: z
    .boolean()
    .meta({
      description: 'Whether vendors are allowed to use the inbound mailbox',
      examples: [false],
    })
    .exactOptional(),
  inbound_mailbox_allow_clients: z
    .boolean()
    .meta({
      description: 'Whether clients are allowed to use the inbound mailbox',
      examples: [true],
    })
    .exactOptional(),
  inbound_mailbox_allow_unknown: z
    .boolean()
    .meta({
      description: 'Whether unknown senders are allowed to use the inbound mailbox',
      examples: [false],
    })
    .exactOptional(),
  inbound_mailbox_whitelist: z
    .string()
    .meta({
      description: 'Comma-separated list of whitelisted email addresses for the inbound mailbox',
      examples: ['user1@example.com,user2@example.com'],
    })
    .exactOptional(),
  inbound_mailbox_blacklist: z
    .string()
    .meta({
      description: 'Comma-separated list of blacklisted email addresses for the inbound mailbox',
      examples: ['spam@example.com,unwanted@example.com'],
    })
    .exactOptional(),
  smtp_host: z
    .string()
    .meta({ description: 'The SMTP host for sending emails', examples: ['smtp.gmail.com'] })
    .exactOptional(),
  smtp_port: z
    .int()
    .meta({ description: 'The SMTP port for sending emails', examples: [587] })
    .exactOptional(),
  smtp_encryption: z
    .enum(['tls', 'ssl', ''])
    .nullable()
    .meta({
      description:
        'The encryption used for the custom SMTP server, for example tls or ssl; tls is used when it is not set',
      examples: ['tls'],
    })
    .exactOptional(),
  smtp_local_domain: z
    .string()
    .meta({ description: 'The local domain for SMTP', examples: ['company.com'] })
    .exactOptional(),
  smtp_verify_peer: z
    .boolean()
    .meta({ description: 'Whether to verify the SMTP peer', examples: [true] })
    .exactOptional(),
  e_invoice: z.any().meta({ description: 'E-invoice settings for the company' }).exactOptional(),
  legal_entity_id: z
    .int()
    .nullable()
    .meta({
      description:
        "The id of the company's legal entity on the Storecove e-invoicing network, null when the company is not registered",
      examples: [1234],
    })
    .exactOptional(),
  convert_rate_to_client: z
    .boolean()
    .meta({
      description: 'Flag indicating whether to convert rates to the client currency',
      examples: [true],
    })
    .exactOptional(),
  enable_shop_api: z
    .boolean()
    .meta({ description: 'Flag indicating whether the shop API is enabled', examples: [true] })
    .exactOptional(),
  markdown_email_enabled: z
    .boolean()
    .meta({
      description: 'Flag indicating whether markdown formatting is enabled in emails',
      examples: [true],
    })
    .exactOptional(),
  use_comma_as_decimal_place: z
    .boolean()
    .meta({
      description: 'Flag indicating whether to use comma as decimal separator instead of period',
      examples: [true],
    })
    .exactOptional(),
  settings: CompanySettingsSchema.exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Always 0: companies cannot be archived' })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the company was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the company' })
    .exactOptional(),
  enable_modules: z
    .boolean()
    .meta({ description: 'Whether DocuNinja is enabled for the company' })
    .exactOptional(),
  expense_amount_is_pretax: z
    .boolean()
    .meta({ description: 'Deprecated, always true' })
    .exactOptional(),
  google_analytics_url: z
    .string()
    .meta({ description: 'Deprecated, the Google Analytics key' })
    .exactOptional(),
  has_e_invoice_certificate: z
    .boolean()
    .meta({
      description:
        'Whether an e-invoicing certificate has been uploaded. The certificate itself is never returned',
    })
    .exactOptional(),
  has_e_invoice_certificate_passphrase: z
    .boolean()
    .meta({
      description:
        'Whether a passphrase for the e-invoicing certificate is stored. The passphrase itself is never returned',
    })
    .exactOptional(),
  hide_empty_columns_on_pdf: z
    .boolean()
    .meta({
      description: 'Deprecated, always false. The setting is settings.hide_empty_columns_on_pdf',
    })
    .exactOptional(),
  quickbooks: z
    .any()
    .nullable()
    .meta({
      description:
        'The QuickBooks Online connection and sync settings without the access and refresh tokens, null when QuickBooks is not connected',
    })
    .exactOptional(),
  smtp_password: z
    .string()
    .meta({
      description: 'Masked as ******** when an SMTP password is set, otherwise an empty string',
    })
    .exactOptional(),
  smtp_username: z
    .string()
    .meta({
      description: 'Masked as ******** when an SMTP username is set, otherwise an empty string',
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'When the company was last changed, as a Unix timestamp in seconds' })
    .exactOptional(),
  use_credits_payment: z
    .string()
    .meta({
      description: "Deprecated, always 'always'. The setting is settings.use_credits_payment",
    })
    .exactOptional(),
  activities: z
    .array(ActivitySchema)
    .meta({ description: 'The activities of the company, returned with include=activities' })
    .exactOptional(),
  bank_integrations: z
    .array(BankIntegrationSchema)
    .meta({
      description: 'The bank integrations of the company, returned with include=bank_integrations',
    })
    .exactOptional(),
  bank_transaction_rules: z
    .array(BankTransactionRuleSchema)
    .meta({
      description:
        'The bank transaction rules of the company, returned with include=bank_transaction_rules',
    })
    .exactOptional(),
  bank_transactions: z
    .array(BankTransactionSchema)
    .meta({
      description: 'The bank transactions of the company, returned with include=bank_transactions',
    })
    .exactOptional(),
  clients: z
    .array(ClientSchema)
    .meta({ description: 'The clients of the company, returned with include=clients' })
    .exactOptional(),
  company_gateways: z
    .array(CompanyGatewaySchema)
    .meta({
      description: 'The payment gateways of the company, returned with include=company_gateways',
    })
    .exactOptional(),
  credits: z
    .array(CreditSchema)
    .meta({ description: 'The credits of the company, returned with include=credits' })
    .exactOptional(),
  designs: z
    .array(DesignSchema)
    .meta({ description: 'The designs of the company, returned with include=designs' })
    .exactOptional(),
  expense_categories: z
    .array(ExpenseCategorySchema)
    .meta({
      description:
        'The expense categories of the company, returned with include=expense_categories',
    })
    .exactOptional(),
  expenses: z
    .array(ExpenseSchema)
    .meta({ description: 'The expenses of the company, returned with include=expenses' })
    .exactOptional(),
  groups: z
    .array(GroupSettingSchema)
    .meta({ description: 'The group settings of the company, returned with include=groups' })
    .exactOptional(),
  invoices: z
    .array(InvoiceSchema)
    .meta({ description: 'The invoices of the company, returned with include=invoices' })
    .exactOptional(),
  locations: z
    .array(LocationSchema)
    .meta({ description: 'The locations of the company, returned with include=locations' })
    .exactOptional(),
  payment_terms: z
    .array(PaymentTermSchema)
    .meta({ description: 'The payment terms of the company, returned with include=payment_terms' })
    .exactOptional(),
  payments: z
    .array(PaymentSchema)
    .meta({ description: 'The payments of the company, returned with include=payments' })
    .exactOptional(),
  products: z
    .array(ProductSchema)
    .meta({ description: 'The products of the company, returned with include=products' })
    .exactOptional(),
  projects: z
    .array(ProjectSchema)
    .meta({ description: 'The projects of the company, returned with include=projects' })
    .exactOptional(),
  purchase_orders: z
    .array(PurchaseOrderSchema)
    .meta({
      description: 'The purchase orders of the company, returned with include=purchase_orders',
    })
    .exactOptional(),
  quotes: z
    .array(QuoteSchema)
    .meta({ description: 'The quotes of the company, returned with include=quotes' })
    .exactOptional(),
  recurring_expenses: z
    .array(RecurringExpenseSchema)
    .meta({
      description:
        'The recurring expenses of the company, returned with include=recurring_expenses',
    })
    .exactOptional(),
  recurring_invoices: z
    .array(RecurringInvoiceSchema)
    .meta({
      description:
        'The recurring invoices of the company, returned with include=recurring_invoices',
    })
    .exactOptional(),
  subscriptions: z
    .array(SubscriptionSchema)
    .meta({ description: 'The subscriptions of the company, returned with include=subscriptions' })
    .exactOptional(),
  system_logs: z
    .array(SystemLogSchema)
    .meta({ description: 'The system logs of the company, returned with include=system_logs' })
    .exactOptional(),
  task_schedulers: z
    .array(z.object({}))
    .meta({
      description: 'The task schedulers of the company, returned with include=task_schedulers',
    })
    .exactOptional(),
  task_statuses: z
    .array(TaskStatusSchema)
    .meta({ description: 'The task statuses of the company, returned with include=task_statuses' })
    .exactOptional(),
  tasks: z
    .array(TaskSchema)
    .meta({ description: 'The tasks of the company, returned with include=tasks' })
    .exactOptional(),
  tax_rates: z
    .array(TaxRateSchema)
    .meta({ description: 'The tax rates of the company, returned with include=tax_rates' })
    .exactOptional(),
  tokens_hashed: z
    .array(CompanyTokenSchema)
    .meta({
      description:
        'The API tokens of the company with the token masked, returned with include=tokens_hashed',
    })
    .exactOptional(),
  users: z
    .array(z.object({}))
    .meta({ description: 'The users of the company, returned with include=users' })
    .exactOptional(),
  vendors: z
    .array(VendorSchema)
    .meta({ description: 'The vendors of the company, returned with include=vendors' })
    .exactOptional(),
  webhooks: z
    .array(WebhookSchema)
    .meta({ description: 'The webhooks of the company, returned with include=webhooks' })
    .exactOptional(),
})

export type Company = z.infer<typeof CompanySchema>

export const CompanyLedgerSchema = z.object({
  notes: z
    .string()
    .meta({
      description: 'The notes which reference this entry of the ledger',
      examples: ['Credit note for invoice #3212'],
    })
    .exactOptional(),
  balance: z
    .float32()
    .meta({ description: 'The client balance', examples: [10] })
    .exactOptional(),
  adjustment: z
    .float32()
    .meta({ description: 'The amount the client balance is adjusted by', examples: [10] })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  activity_id: z
    .int()
    .meta({ description: 'The unhashed numeric id of the activity that created the entry' })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Always 0: ledger entries cannot be archived' })
    .exactOptional(),
  credit_id: z
    .string()
    .meta({ description: 'The credit hashed id, present when the entry belongs to a credit' })
    .exactOptional(),
  invoice_id: z
    .string()
    .meta({ description: 'The invoice hashed id, present when the entry belongs to an invoice' })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id, present when the entry belongs to a client' })
    .exactOptional(),
  payment_id: z
    .string()
    .meta({ description: 'The payment hashed id, present when the entry belongs to a payment' })
    .exactOptional(),
})

export type CompanyLedger = z.infer<typeof CompanyLedgerSchema>

export const CompanyRequestSchema = z
  .intersection(
    CompanySchema,
    z.object({
      e_invoice_certificate_passphrase: z
        .string()
        .meta({
          description: 'The e-invoice certificate passphrase for the company',
          examples: ['secret'],
        })
        .exactOptional(),
      e_invoicing_token: z
        .string()
        .meta({
          description: 'Authentication token for e-invoicing services',
          examples: ['eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The company fields a request can send: the Company fields, plus inputs the API accepts but does not return',
  })

export type CompanyRequest = z.infer<typeof CompanyRequestSchema>

export const PurchaseOrderRequestSchema = z.object({
  vendor_id: z
    .string()
    .meta({ description: 'The hashed ID of the vendor', examples: ['D2J234DFA'] }),
  date: z.iso
    .date()
    .meta({ description: 'Purchase order date', examples: ['2024-01-01'] })
    .exactOptional(),
  due_date: z.iso
    .date()
    .meta({ description: 'Due date for the purchase order', examples: ['2024-01-31'] })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'Private notes for the purchase order',
      examples: ['Internal notes about this purchase order'],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'Public notes for the purchase order',
      examples: ['Please deliver to our warehouse'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
    .exactOptional(),
  line_items: z
    .array(
      z.object({
        quantity: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        cost: z
          .number()
          .meta({ examples: [25] })
          .exactOptional(),
        product_key: z
          .string()
          .meta({ examples: ['PROD_001'] })
          .exactOptional(),
        notes: z
          .string()
          .meta({ examples: ['Office supplies'] })
          .exactOptional(),
        discount: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        is_amount_discount: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        tax_name1: z
          .string()
          .meta({ examples: ['Sales Tax'] })
          .exactOptional(),
        tax_rate1: z
          .number()
          .meta({ examples: [8.5] })
          .exactOptional(),
        tax_name2: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        tax_rate2: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        tax_name3: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        tax_rate3: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        sort_id: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        custom_value1: z
          .string()
          .meta({ examples: ['Department: IT'] })
          .exactOptional(),
        custom_value2: z
          .string()
          .meta({ examples: ['Priority: High'] })
          .exactOptional(),
        custom_value3: z
          .string()
          .meta({ examples: ['Approved by Manager'] })
          .exactOptional(),
        custom_value4: z
          .string()
          .meta({ examples: ['Budget Code: IT-2024'] })
          .exactOptional(),
        type_id: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        tax_id: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array of line items for the purchase order' })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type PurchaseOrderRequest = z.infer<typeof PurchaseOrderRequestSchema>

export const BulkActionSchema = z.array(z.int().meta({ examples: [0] }))

export type BulkAction = z.infer<typeof BulkActionSchema>

export const TaxRateRequestSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Unique among active tax rates in the authenticated company.' }),
  rate: z.number(),
})

export type TaxRateRequest = z.infer<typeof TaxRateRequestSchema>

export const AccountSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The account hashed id', examples: ['AS3df3A'], readOnly: true })
    .exactOptional(),
  account_sms_verified: z
    .boolean()
    .meta({
      description: 'Whether the account phone number has been verified by SMS',
      examples: [true],
    })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Always 0: accounts cannot be archived' })
    .exactOptional(),
  can_trial: z
    .boolean()
    .meta({
      description:
        'Whether the account can still start a free trial: it is less than 14 days old and has never had a plan or trial',
    })
    .exactOptional(),
  current_version: z
    .string()
    .meta({ description: 'The version of Invoice Ninja this server runs' })
    .exactOptional(),
  debug_enabled: z
    .boolean()
    .meta({ description: 'Whether debug mode is enabled on this server' })
    .exactOptional(),
  default_company_id: z
    .string()
    .meta({ description: 'The hashed id of the company the account opens by default' })
    .exactOptional(),
  default_url: z
    .string()
    .meta({ description: 'The base URL of this Invoice Ninja installation (APP_URL)' })
    .exactOptional(),
  disable_auto_update: z
    .boolean()
    .meta({ description: 'Whether automatic self-updates are disabled on this server' })
    .exactOptional(),
  docuninja_num_users: z
    .int()
    .meta({ description: 'The number of DocuNinja users included in the plan' })
    .exactOptional(),
  e_invoice_quota: z
    .int()
    .meta({
      description:
        'The number of e-invoices the account can still send through the e-invoicing network',
    })
    .exactOptional(),
  email_quota: z
    .int()
    .meta({
      description:
        'The number of emails the account may send per day, 0 when the account is flagged',
    })
    .exactOptional(),
  emails_sent: z
    .int()
    .meta({ description: 'The number of emails the account has sent today' })
    .exactOptional(),
  has_iap_plan: z
    .boolean()
    .meta({
      description:
        'Whether the account pays for its plan through an in-app purchase (App Store or Google Play)',
    })
    .exactOptional(),
  hosted_client_count: z
    .int()
    .meta({ description: 'The maximum number of clients allowed on the hosted plan' })
    .exactOptional(),
  hosted_company_count: z
    .int()
    .meta({ description: 'The maximum number of companies allowed on the hosted plan' })
    .exactOptional(),
  is_docker: z
    .boolean()
    .meta({ description: 'Whether this server runs the official Docker image (IS_DOCKER is set)' })
    .exactOptional(),
  is_hosted: z
    .boolean()
    .meta({
      description: 'Whether this is the hosted platform rather than a self-hosted installation',
    })
    .exactOptional(),
  is_migrated: z
    .boolean()
    .meta({
      description:
        'Whether the account was migrated from Invoice Ninja v4. Migrated accounts get no trial days',
    })
    .exactOptional(),
  is_premium: z
    .boolean()
    .meta({
      description:
        'Hosted only: whether the account is on a paid plan, not in a trial and more than a month old. Always false on self-hosted installations',
    })
    .exactOptional(),
  is_scheduler_running: z
    .boolean()
    .meta({
      description:
        'Whether the cron scheduler has run on this server. Always true on the hosted platform',
    })
    .exactOptional(),
  key: z
    .string()
    .meta({ description: 'A random 32 character key generated when the account is created' })
    .exactOptional(),
  latest_version: z
    .string()
    .meta({ description: 'The latest released version of Invoice Ninja' })
    .exactOptional(),
  nordigen_enabled: z
    .boolean()
    .meta({
      description: 'Whether the server is configured for Nordigen (GoCardless) bank integrations',
    })
    .exactOptional(),
  num_users: z
    .int()
    .meta({ description: 'The number of users included in the plan' })
    .exactOptional(),
  payment_id: z
    .string()
    .meta({
      description:
        'The hashed id of the payment for the current plan, an empty string when there is none',
    })
    .exactOptional(),
  plan: z
    .string()
    .meta({
      description:
        'The active plan, for example pro or enterprise, an empty string when there is no plan or it has expired',
    })
    .exactOptional(),
  plan_expires: z
    .string()
    .meta({ description: 'The date the plan expires (YYYY-MM-DD), an empty string when not set' })
    .exactOptional(),
  plan_paid: z
    .string()
    .meta({
      description:
        'The date the current plan term was paid (YYYY-MM-DD), an empty string when not set',
    })
    .exactOptional(),
  plan_price: z
    .number()
    .meta({
      description:
        'The price of the hosted plan per plan_term (month or year); 0 when there is no paid plan',
    })
    .exactOptional(),
  plan_started: z
    .string()
    .meta({ description: 'The date the plan started (YYYY-MM-DD), an empty string when not set' })
    .exactOptional(),
  plan_term: z
    .string()
    .meta({ description: 'The billing term of the plan, month or year' })
    .exactOptional(),
  referral_code: z
    .string()
    .meta({
      description:
        'The referral code the account signed up with (the rc parameter), an empty string when none',
    })
    .exactOptional(),
  report_errors: z
    .boolean()
    .meta({ description: 'Whether errors are reported to Invoice Ninja' })
    .exactOptional(),
  set_react_as_default_ap: z
    .boolean()
    .meta({ description: 'Whether the React app is the default web app' })
    .exactOptional(),
  tax_api_enabled: z
    .boolean()
    .meta({ description: 'Whether the server is configured for the Zip-Tax sales tax API' })
    .exactOptional(),
  trial_days_left: z
    .int()
    .meta({ description: 'The number of days left in the trial, always 0 on the hosted platform' })
    .exactOptional(),
  trial_plan: z
    .string()
    .meta({
      description:
        'The plan being trialled, for example pro or enterprise, an empty string when there is no trial',
    })
    .exactOptional(),
  trial_started: z
    .string()
    .meta({ description: 'The date the trial started (YYYY-MM-DD), an empty string when not set' })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'When the account was last changed, as a Unix timestamp in seconds' })
    .exactOptional(),
  upload_extensions: z
    .string()
    .meta({
      description:
        'A comma separated list of the file extensions that can be uploaded as documents',
    })
    .exactOptional(),
  user_agent: z
    .string()
    .meta({ description: 'The user agent of the browser the account was created with' })
    .exactOptional(),
  utm_content: z
    .string()
    .meta({ description: 'The utm_content campaign parameter recorded at sign up' })
    .exactOptional(),
  utm_medium: z
    .string()
    .meta({ description: 'The utm_medium campaign parameter recorded at sign up' })
    .exactOptional(),
  utm_source: z
    .string()
    .meta({ description: 'The utm_source campaign parameter recorded at sign up' })
    .exactOptional(),
  utm_term: z
    .string()
    .meta({ description: 'The utm_term campaign parameter recorded at sign up' })
    .exactOptional(),
})

export type Account = z.infer<typeof AccountSchema>

export const ClientContactRequestSchema = z.object({
  first_name: z
    .string()
    .meta({ description: 'The first name of the contact', examples: ['Sarah'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ description: 'The last name of the contact', examples: ['Johnson'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'The phone number of the contact', examples: ['+1-555-123-4567'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A Custom field value', examples: ['Preferred Customer'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A Custom field value', examples: ['West Region'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A Custom field value', examples: ['Referral: Jane Smith'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A Custom field value', examples: ['Account #12345'] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'The email of the contact', examples: ['sarah.johnson@example.com'] })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description: 'The hashed password of the contact',
      examples: ['$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'],
    })
    .exactOptional(),
  send_email: z
    .boolean()
    .meta({
      description: 'Boolean flag that determines if this contact should receive emails',
      examples: [true],
    })
    .exactOptional(),
  cc_only: z
    .boolean()
    .meta({
      description:
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
      examples: [false],
    })
    .exactOptional(),
  can_sign: z
    .boolean()
    .meta({
      description: 'When true this contact is permitted to electronically sign invitations.',
      examples: [false],
    })
    .exactOptional(),
})

export type ClientContactRequest = z.infer<typeof ClientContactRequestSchema>

export const ClientRequestSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the client',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  contacts: z
    .array(ClientContactRequestSchema)
    .meta({ description: 'A list of contacts associated with the client' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'The name of the client company or organization',
      examples: ['Bob & Co Housekeeping'],
    })
    .exactOptional(),
  website: z
    .string()
    .meta({
      description: 'The website URL of the client company or organization',
      examples: ['https://www.boandco-housekeeping.com'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'Notes that are only visible to the user who created the client',
      examples: ['Client prefers email communication over phone calls'],
    })
    .exactOptional(),
  industry_id: z
    .number()
    .meta({
      description: 'The unique identifier of the industry the client operates in',
      examples: [5],
    })
    .exactOptional(),
  size_id: z
    .number()
    .meta({
      description:
        'The unique identifier for the size category of the client company or organization',
      examples: [2],
    })
    .exactOptional(),
  address1: z
    .string()
    .meta({ description: "First line of the client's address", examples: ['123 Main St'] })
    .exactOptional(),
  address2: z
    .string()
    .meta({ description: "Second line of the client's address, if needed", examples: ['Apt 4B'] })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'The city the client is located in', examples: ['Beverly Hills'] })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description: 'The state, province, or locality the client is located in',
      examples: ['California'],
    })
    .exactOptional(),
  postal_code: z
    .string()
    .meta({ description: 'The postal code or ZIP code of the client', examples: ['90210'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: "The client's phone number", examples: ['555-3434-3434'] })
    .exactOptional(),
  country_id: CountryTypeSchema.meta({
    description:
      "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
    examples: [1],
  }).exactOptional(),
  custom_value1: z
    .string()
    .meta({
      description: 'A custom field for storing additional information',
      examples: ['Preferred contact: Email'],
    })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({
      description: 'A custom field for storing additional information',
      examples: ['Account manager: John Doe'],
    })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({
      description: 'A custom field for storing additional information',
      examples: ['VIP client: Yes'],
    })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({
      description: 'A custom field for storing additional information',
      examples: ['Annual contract value: $50,000'],
    })
    .exactOptional(),
  vat_number: z
    .string()
    .meta({
      description: "The client's VAT (Value Added Tax) number, if applicable",
      examples: ['VAT123456'],
    })
    .exactOptional(),
  id_number: z
    .string()
    .meta({
      description:
        'A unique identification number for the client, such as a tax ID or business registration number',
    })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description:
        'A system-assigned unique number for the client, typically used for invoicing purposes',
      examples: ['CL-0001'],
    })
    .exactOptional(),
  shipping_address1: z
    .string()
    .meta({
      description: "First line of the client's shipping address",
      examples: ['5 Wallaby Way'],
    })
    .exactOptional(),
  shipping_address2: z
    .string()
    .meta({
      description: "Second line of the client's shipping address, if needed",
      examples: ['Suite 5'],
    })
    .exactOptional(),
  shipping_city: z
    .string()
    .meta({ description: "The city of the client's shipping address", examples: ['Perth'] })
    .exactOptional(),
  shipping_state: z
    .string()
    .meta({
      description: "The state, province, or locality of the client's shipping address",
      examples: ['Western Australia'],
    })
    .exactOptional(),
  shipping_postal_code: z
    .string()
    .meta({
      description: "The postal code or ZIP code of the client's shipping address",
      examples: ['6110'],
    })
    .exactOptional(),
  shipping_country_id: z
    .int()
    .meta({
      description:
        "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
      examples: [4],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'A boolean value indicating whether the client has been deleted or not',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  group_settings_id: z
    .string()
    .meta({ description: 'The group settings assigned to the client', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  routing_id: z
    .string()
    .meta({
      description: 'The routing address id for e-invoicing for this client',
      examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
    })
    .exactOptional(),
  is_tax_exempt: z
    .boolean()
    .meta({
      description: 'Flag which defines if the client is exempt from taxes',
      examples: [false],
    })
    .exactOptional(),
  has_valid_vat_number: z
    .boolean()
    .meta({
      description: 'Flag which defines if the client has a valid VAT number',
      examples: [false],
    })
    .exactOptional(),
  classification: z
    .string()
    .meta({ description: 'The classification of the client', examples: ['individual'] })
    .exactOptional(),
  settings: ClientSettingsSchema.exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type ClientRequest = z.infer<typeof ClientRequestSchema>

export const ChartDateRequestSchema = z.object({
  date_range: z
    .enum([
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
    ])
    .exactOptional(),
  start_date: z.iso.date().exactOptional(),
  end_date: z.iso.date().exactOptional(),
  include_drafts: z.boolean().exactOptional(),
})

export type ChartDateRequest = z.infer<typeof ChartDateRequestSchema>

export const GenericBulkActionSchema = z.object({
  action: z
    .string()
    .meta({
      description: 'The action to perform ie. archive / restore / delete',
      examples: ['archive'],
    })
    .exactOptional(),
  ids: z
    .array(
      z
        .string()
        .meta({
          description: 'string array of client hashed ids',
          examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
        }),
    )
    .exactOptional(),
})

export type GenericBulkAction = z.infer<typeof GenericBulkActionSchema>

export const CreditInvitationRequestSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The entity invitation hashed id',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  client_contact_id: z
    .string()
    .meta({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] }),
  key: z
    .string()
    .meta({
      description: 'The invitation key',
      examples: ['Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    })
    .exactOptional(),
  link: z
    .string()
    .meta({
      description: 'The invitation link',
      examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
      readOnly: true,
    })
    .exactOptional(),
  sent_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The invitation sent date', readOnly: true })
    .exactOptional(),
  viewed_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The invitation viewed date', readOnly: true })
    .exactOptional(),
  opened_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The invitation opened date', readOnly: true })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123], readOnly: true })
    .exactOptional(),
  email_error: z
    .string()
    .meta({ description: 'The email error', examples: ['The email error'], readOnly: true })
    .exactOptional(),
  email_status: z
    .string()
    .meta({ description: 'The email status', readOnly: true })
    .exactOptional(),
})

export type CreditInvitationRequest = z.infer<typeof CreditInvitationRequestSchema>

export const TagSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The hashed tag id', examples: ['Opnel5aKBz'], readOnly: true }),
  entity_type: z
    .enum([
      'App\\Models\\Company',
      'App\\Models\\BankTransaction',
      'App\\Models\\Client',
      'App\\Models\\Credit',
      'App\\Models\\Expense',
      'App\\Models\\Invoice',
      'App\\Models\\Payment',
      'App\\Models\\Product',
      'App\\Models\\Project',
      'App\\Models\\PurchaseOrder',
      'App\\Models\\Quote',
      'App\\Models\\RecurringExpense',
      'App\\Models\\RecurringInvoice',
      'App\\Models\\Task',
      'App\\Models\\Vendor',
    ])
    .meta({
      description: 'The fully qualified class name this tag may be assigned to',
      examples: ['App\\Models\\Task'],
    }),
  name: z
    .string()
    .regex(/^[^,]+$/)
    .max(191)
    .meta({
      description:
        'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
      examples: ['Urgent'],
    }),
  color: z
    .string()
    .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/)
    .nullable()
    .meta({
      description: 'The tag color as a 3 or 6 digit hex value, or null when unset',
      examples: ['#FF0000'],
    }),
  is_deleted: z
    .boolean()
    .meta({
      description: 'A boolean flag determining if the tag has been deleted',
      examples: [false],
      readOnly: true,
    }),
  created_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1710410400], readOnly: true })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1710410400], readOnly: true })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [0], readOnly: true })
    .exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TagRequestSchema = z.object({
  entity_type: z
    .enum([
      'App\\Models\\Company',
      'App\\Models\\BankTransaction',
      'App\\Models\\Client',
      'App\\Models\\Credit',
      'App\\Models\\Expense',
      'App\\Models\\Invoice',
      'App\\Models\\Payment',
      'App\\Models\\Product',
      'App\\Models\\Project',
      'App\\Models\\PurchaseOrder',
      'App\\Models\\Quote',
      'App\\Models\\RecurringExpense',
      'App\\Models\\RecurringInvoice',
      'App\\Models\\Task',
      'App\\Models\\Vendor',
    ])
    .meta({
      description: 'Required on create. Immutable after creation.',
      examples: ['App\\Models\\Task'],
    }),
  name: z
    .string()
    .regex(/^[^,]+$/)
    .max(191)
    .meta({
      description:
        'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
      examples: ['Urgent'],
    }),
  color: z
    .string()
    .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/)
    .nullable()
    .meta({
      description: 'The tag color as a 3 or 6 digit hex value, or null to clear it.',
      examples: ['#FF0000'],
    })
    .exactOptional(),
})

export type TagRequest = z.infer<typeof TagRequestSchema>

export const TagBulkActionSchema = z.object({
  ids: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({ description: 'Array of hashed tag IDs to action' }),
  action: z
    .enum(['archive', 'restore', 'delete'])
    .meta({
      description: 'Bulk action to perform. May be supplied in the query string or request body.',
      examples: ['archive'],
    })
    .exactOptional(),
})

export type TagBulkAction = z.infer<typeof TagBulkActionSchema>

export const ProjectBurnupRequestSchema = z.object({
  date_range: z.unknown().exactOptional(),
  start_date: z.iso.date().exactOptional(),
  end_date: z.iso.date().exactOptional(),
  include_drafts: z.boolean().exactOptional(),
  bucket_type: z.enum(['daily', 'weekly', 'monthly']).default('daily').exactOptional(),
})

export type ProjectBurnupRequest = z.infer<typeof ProjectBurnupRequestSchema>

export const RecurringInvoiceRequestSchema = z.object({
  client_id: z
    .string()
    .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
  date: z.iso
    .date()
    .meta({ description: 'Recurring invoice date', examples: ['2024-01-01'] })
    .exactOptional(),
  due_date: z.iso
    .date()
    .meta({ description: 'Due date for the recurring invoice', examples: ['2024-01-31'] })
    .exactOptional(),
  frequency_id: z
    .string()
    .meta({ description: 'Frequency ID for recurring invoice', examples: ['1'] }),
  remaining_cycles: z
    .string()
    .meta({ description: 'Number of remaining cycles', examples: ['5'] })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'Private notes for the recurring invoice',
      examples: ['Internal notes about this recurring invoice'],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'Public notes for the recurring invoice',
      examples: ['Thank you for your business!'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the invoice' })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type RecurringInvoiceRequest = z.infer<typeof RecurringInvoiceRequestSchema>

export const PaymentRequestSchema = z.object({
  category_id: z
    .string()
    .meta({
      description: 'The unique identifier of the payment category',
      examples: ['Opnel5aKBz'],
    })
    .exactOptional(),
  idempotency_key: z
    .string()
    .meta({
      description: 'Unique key to ensure idempotent payment processing',
      examples: ['key_1234567890abcdef'],
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  client_contact_id: z
    .string()
    .meta({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  type_id: PaymentTypeSchema.exactOptional(),
  date: z.iso
    .date()
    .meta({ description: 'The Payment date', examples: ['2024-01-01'] })
    .exactOptional(),
  transaction_reference: z
    .string()
    .meta({
      description: 'The transaction reference as defined by the payment gateway',
      examples: ['xcsSxcs124asd'],
    })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'The private notes of the payment',
      examples: ['The payment was refunded due to error'],
    })
    .exactOptional(),
  amount: z
    .number()
    .meta({ description: 'The amount of this payment', examples: [10] })
    .exactOptional(),
  invoices: z.array(InvoicePaymentableSchema).meta({ description: '' }).exactOptional(),
  credits: z.array(CreditPaymentableSchema).meta({ description: '' }).exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The payment number - is a unique alpha numeric number per payment per company',
      examples: ['PAY_101'],
    })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type PaymentRequest = z.infer<typeof PaymentRequestSchema>

export const RecurringQuoteSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The hashed id of the recurring quote',
      examples: ['Opnel5aKBz'],
      readOnly: true,
    })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  status_id: z
    .string()
    .meta({ description: 'The quote status variable', examples: ['4'] })
    .exactOptional(),
  frequency_id: z
    .string()
    .meta({ description: 'The recurring quote frequency', examples: ['4'] })
    .exactOptional(),
  remaining_cycles: z
    .int()
    .meta({ description: 'The number of quotes left to be generated', examples: [4] })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description:
        'The recurringquote number - is a unique alpha numeric number per quote per company',
      examples: ['INV_101'],
    })
    .exactOptional(),
  po_number: z
    .string()
    .meta({
      description: 'The purchase order associated with this recurring quote',
      examples: ['PO-1234'],
    })
    .exactOptional(),
  terms: z
    .string()
    .meta({ description: 'The quote terms', examples: ['These are quote terms'] })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'The public notes of the quote',
      examples: ['These are some public notes'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'The private notes of the quote',
      examples: ['These are some private notes'],
    })
    .exactOptional(),
  footer: z
    .string()
    .meta({ description: 'The quote footer notes', examples: [''] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom field value', examples: ['2022-10-01'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Something custom'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom field value', examples: [''] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom field value', examples: [''] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The tax name', examples: [''] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'The tax rate', examples: [10] })
    .exactOptional(),
  total_taxes: z
    .float32()
    .meta({ description: 'The total taxes for the quote', examples: [10] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the quote' })
    .exactOptional(),
  amount: z
    .float32()
    .meta({ description: 'The quote amount', examples: [10] })
    .exactOptional(),
  balance: z
    .float32()
    .meta({ description: 'The quote balance', examples: [10] })
    .exactOptional(),
  paid_to_date: z
    .float32()
    .meta({ description: 'The amount paid on the quote to date', examples: [10] })
    .exactOptional(),
  discount: z
    .float32()
    .meta({ description: 'The quote discount, can be an amount or a percentage', examples: [10] })
    .exactOptional(),
  partial: z
    .float32()
    .meta({ description: 'The deposit/partial amount', examples: [10] })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description: 'Flag determining if the discount is an amount or a percentage',
      examples: [true],
    })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Defines if the quote has been deleted', examples: [true] })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      examples: [true],
    })
    .exactOptional(),
  date: z
    .string()
    .meta({
      description: 'The date of the recurring quote, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  last_sent_date: z
    .string()
    .meta({
      description: 'The date the last quote was generated and sent, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  next_send_date: z
    .string()
    .meta({
      description:
        'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  partial_due_date: z
    .string()
    .meta({
      description: 'The due date for the deposit/partial amount, an empty string when not set',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  due_date: z
    .string()
    .meta({
      description:
        'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
      examples: ['1994-07-30'],
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp', examples: [1434342123] })
    .exactOptional(),
  custom_surcharge1: z
    .float32()
    .meta({ description: 'First Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge2: z
    .float32()
    .meta({ description: 'Second Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge3: z
    .float32()
    .meta({ description: 'Third Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge4: z
    .float32()
    .meta({ description: 'Fourth Custom Surcharge', examples: [10] })
    .exactOptional(),
  custom_surcharge_tax1: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax2: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax3: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax4: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  auto_bill: z
    .string()
    .meta({
      description:
        "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
    })
    .exactOptional(),
  auto_bill_enabled: z
    .boolean()
    .meta({ description: 'True when auto_bill is always or optout' })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the recurring quote was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  design_id: z
    .string()
    .meta({
      description:
        'The hashed id of the design used to render the quotes this recurring quote generates',
    })
    .exactOptional(),
  documents: z
    .array(DocumentSchema)
    .meta({ description: 'The documents attached to the recurring quote' })
    .exactOptional(),
  due_date_days: z
    .string()
    .meta({
      description:
        "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
    })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The type of the record, always "recurringQuote"' })
    .exactOptional(),
  exchange_rate: z
    .number()
    .meta({ description: 'The exchange rate between the client currency and the company currency' })
    .exactOptional(),
  has_expenses: z
    .boolean()
    .meta({
      description:
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
    })
    .exactOptional(),
  has_tasks: z
    .boolean()
    .meta({
      description:
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
    })
    .exactOptional(),
  invitations: z
    .array(z.object({}))
    .meta({ description: 'The invitations of the recurring quote' })
    .exactOptional(),
  project_id: z
    .string()
    .meta({
      description: 'The hashed id of the project the recurring quote belongs to; empty if none',
    })
    .exactOptional(),
  recurring_dates: z
    .array(z.object({}))
    .meta({ description: 'The upcoming dates quotes are generated on' })
    .exactOptional(),
  subscription_id: z
    .string()
    .meta({ description: 'The hashed id of the subscription that created the recurring quote' })
    .exactOptional(),
  vendor_id: z
    .string()
    .meta({
      description: 'The hashed id of the vendor linked to the recurring quote; empty if none',
    })
    .exactOptional(),
})

export type RecurringQuote = z.infer<typeof RecurringQuoteSchema>

export const ProjectRequestSchema = z.object({
  name: z.string().meta({ description: 'Project name', examples: ['Website Redesign Project'] }),
  client_id: z
    .string()
    .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
  description: z
    .string()
    .meta({
      description: 'Project description',
      examples: ['Complete redesign of company website'],
    })
    .exactOptional(),
  budgeted_hours: z
    .number()
    .meta({ description: 'Budgeted hours for the project', examples: [120.5] })
    .exactOptional(),
  task_rate: z
    .number()
    .meta({ description: 'Hourly rate for tasks in this project', examples: [75] })
    .exactOptional(),
  due_date: z.iso
    .date()
    .meta({ description: 'Due date for the project', examples: ['2024-03-31'] })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({ description: 'Whether the project is deleted', examples: [false] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({ description: 'Timestamp when project was archived', examples: [1640995200] })
    .exactOptional(),
  color: z
    .string()
    .meta({ description: 'Project color for UI display', examples: ['#FF5733'] })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type ProjectRequest = z.infer<typeof ProjectRequestSchema>

export const ProductBulkActionSchema = z.object({
  action: z
    .string()
    .meta({
      description: 'The action to perform ie. archive / restore / delete / set_tax_id',
      examples: ['archive'],
    }),
  ids: z.array(
    z
      .string()
      .meta({
        description: 'string array of client hashed ids',
        examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
      }),
  ),
  tax_id: z
    .string()
    .meta({
      description:
        "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      examples: ['1'],
    })
    .exactOptional(),
})

export type ProductBulkAction = z.infer<typeof ProductBulkActionSchema>

export const FillableInvoiceSchema = z.object({
  assigned_user_id: z
    .string()
    .meta({ description: "The assigned user's hashed ID", examples: ['a1b2c3d4'] })
    .exactOptional(),
  client_id: z
    .string()
    .meta({ description: "The client's hashed ID", examples: ['x1y2z3a4'] })
    .exactOptional(),
  number: z
    .string()
    .meta({
      description: 'The unique alphanumeric invoice number for each invoice per company',
      examples: ['INV_101'],
    })
    .exactOptional(),
  po_number: z
    .string()
    .meta({
      description: 'The purchase order number associated with the invoice',
      examples: ['PO12345'],
    })
    .exactOptional(),
  terms: z
    .string()
    .meta({ description: 'The terms and conditions for the invoice', examples: ['Net 30'] })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'Public notes visible to the client on the invoice',
      examples: ['Thank you for your business.'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'Private notes for internal use only',
      examples: ['Client is a slow payer.'],
    })
    .exactOptional(),
  footer: z
    .string()
    .meta({
      description: 'The footer text displayed on the invoice',
      examples: ['Authorized Signature'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({
      description: 'First custom value for additional information',
      examples: ['Project ABC'],
    })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({
      description: 'Second custom value for additional information',
      examples: ['Department XYZ'],
    })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({
      description: 'Third custom value for additional information',
      examples: ['Location 123'],
    })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({
      description: 'Fourth custom value for additional information',
      examples: ['Currency USD'],
    })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'Name of the first tax applied to the invoice', examples: ['VAT'] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'Name of the second tax applied to the invoice', examples: ['GST'] })
    .exactOptional(),
  tax_rate1: z
    .number()
    .meta({ description: 'Rate of the first tax applied to the invoice', examples: [10] })
    .exactOptional(),
  tax_rate2: z
    .number()
    .meta({ description: 'Rate of the second tax applied to the invoice', examples: [5] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'Name of the third tax applied to the invoice', examples: ['PST'] })
    .exactOptional(),
  tax_rate3: z
    .number()
    .meta({ description: 'Rate of the third tax applied to the invoice', examples: [8] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the invoice' })
    .exactOptional(),
  discount: z
    .number()
    .meta({ description: 'The discount applied to the invoice', examples: [10] })
    .exactOptional(),
  partial: z
    .number()
    .meta({ description: 'The partial amount applied to the invoice', examples: [20] })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description: 'Indicates whether the discount applied is a fixed amount or a percentage',
      examples: [true],
    })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description:
        'Indicates whether the tax rates applied to the invoice are inclusive or exclusive',
      examples: [true],
    })
    .exactOptional(),
  date: z
    .string()
    .meta({ description: 'The date the invoice was issued', examples: ['1994-07-30'] })
    .exactOptional(),
  partial_due_date: z
    .string()
    .meta({ description: 'The due date for the partial payment', examples: ['1994-08-15'] })
    .exactOptional(),
  due_date: z
    .string()
    .meta({ description: 'The due date for the invoice', examples: ['1994-08-30'] })
    .exactOptional(),
  custom_surcharge1: z
    .number()
    .meta({ description: 'First custom surcharge applied to the invoice', examples: [10] })
    .exactOptional(),
  custom_surcharge2: z
    .number()
    .meta({ description: 'Second custom surcharge applied to the invoice', examples: [15] })
    .exactOptional(),
  custom_surcharge3: z
    .number()
    .meta({ description: 'Third custom surcharge applied to the invoice', examples: [5] })
    .exactOptional(),
  custom_surcharge4: z
    .number()
    .meta({ description: 'Fourth custom surcharge applied to the invoice', examples: [20] })
    .exactOptional(),
})

export type FillableInvoice = z.infer<typeof FillableInvoiceSchema>

export const CreditRequestSchema = z.object({
  user_id: z
    .string()
    .meta({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] })
    .exactOptional(),
  assigned_user_id: z
    .string()
    .meta({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] })
    .exactOptional(),
  client_id: z.string().meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
  number: z
    .string()
    .meta({
      description: 'The credit number - is a unique alpha numeric number per credit per company',
      examples: ['INV-2024-0001'],
    })
    .exactOptional(),
  po_number: z
    .string()
    .meta({
      description: 'The purchase order associated with this credit',
      examples: ['PO-2024-0123'],
    })
    .exactOptional(),
  terms: z
    .string()
    .meta({
      description: 'The credit terms',
      examples: ['Net 30 - Payment is due within 30 days of credit date'],
    })
    .exactOptional(),
  public_notes: z
    .string()
    .meta({
      description: 'The public notes of the credit',
      examples: ['Thank you for your business. Please include credit number with payment.'],
    })
    .exactOptional(),
  private_notes: z
    .string()
    .meta({
      description: 'The private notes of the credit',
      examples: ['Client requested expedited delivery - premium rates apply'],
    })
    .exactOptional(),
  footer: z
    .string()
    .meta({
      description: 'The credit footer notes',
      examples: ['Payment accepted via bank transfer or credit card'],
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Department: Sales'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Region: North America'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Contract: C-2024-156'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom field value', examples: ['Priority: High'] })
    .exactOptional(),
  tax_name1: z
    .string()
    .meta({ description: 'The tax name', examples: ['VAT'] })
    .exactOptional(),
  tax_name2: z
    .string()
    .meta({ description: 'The tax name', examples: ['GST'] })
    .exactOptional(),
  tax_rate1: z
    .float32()
    .meta({ description: 'The tax rate', examples: [20] })
    .exactOptional(),
  tax_rate2: z
    .float32()
    .meta({ description: 'The tax rate', examples: [5] })
    .exactOptional(),
  tax_name3: z
    .string()
    .meta({ description: 'The tax name', examples: ['State Tax'] })
    .exactOptional(),
  tax_rate3: z
    .float32()
    .meta({ description: 'The tax rate', examples: [8.5] })
    .exactOptional(),
  line_items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'An array of objects which define the line items of the credit' })
    .exactOptional(),
  invitations: z
    .array(CreditInvitationRequestSchema)
    .meta({ description: 'An array of objects which define the invitations of the credit' })
    .exactOptional(),
  discount: z
    .float32()
    .meta({ description: 'The credit discount, can be an amount or a percentage', examples: [15] })
    .exactOptional(),
  partial: z
    .float32()
    .meta({ description: 'The deposit/partial amount', examples: [250] })
    .exactOptional(),
  is_amount_discount: z
    .boolean()
    .meta({
      description: 'Flag determining if the discount is an amount or a percentage',
      examples: [true],
    })
    .exactOptional(),
  uses_inclusive_taxes: z
    .boolean()
    .meta({
      description: 'Defines the type of taxes used as either inclusive or exclusive',
      examples: [true],
    })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({ description: 'The credit Date', examples: ['2024-03-15'] })
    .exactOptional(),
  partial_due_date: z.iso
    .date()
    .meta({ description: 'The due date for the deposit/partial amount', examples: ['2024-03-29'] })
    .exactOptional(),
  due_date: z.iso
    .date()
    .meta({ description: 'The due date of the credit', examples: ['2024-04-14'] })
    .exactOptional(),
  custom_surcharge1: z
    .float32()
    .meta({ description: 'First Custom Surcharge', examples: [25] })
    .exactOptional(),
  custom_surcharge2: z
    .float32()
    .meta({ description: 'Second Custom Surcharge', examples: [35] })
    .exactOptional(),
  custom_surcharge3: z
    .float32()
    .meta({ description: 'Third Custom Surcharge', examples: [45] })
    .exactOptional(),
  custom_surcharge4: z
    .float32()
    .meta({ description: 'Fourth Custom Surcharge', examples: [55] })
    .exactOptional(),
  custom_surcharge_tax1: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax2: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax3: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  custom_surcharge_tax4: z
    .boolean()
    .meta({ description: 'Toggles charging taxes on custom surcharge amounts', examples: [true] })
    .exactOptional(),
  project_id: z
    .string()
    .meta({ description: 'The project associated with this credit', examples: ['Opnel5aKBz'] })
    .exactOptional(),
  tags: z
    .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
    .meta({
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    })
    .exactOptional(),
})

export type CreditRequest = z.infer<typeof CreditRequestSchema>

export const UserRefSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The hashed id of the user', examples: ['Opnel5aKBz'], readOnly: true })
    .exactOptional(),
  first_name: z
    .string()
    .meta({ description: 'The first name of the user', examples: ['Brad'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ description: 'The last name of the user', examples: ['Pitt'] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'The users email address', examples: ['brad@pitt.com'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'The users phone number', examples: ['555-1233-23232'] })
    .exactOptional(),
  signature: z
    .string()
    .meta({ description: 'The users sign off signature', examples: ['Have a nice day!'] })
    .exactOptional(),
  oauth_provider_id: z
    .string()
    .meta({ description: 'The oauth entity id', examples: ['google'], readOnly: true })
    .exactOptional(),
  language_id: z
    .string()
    .meta({ description: 'The language id of the user', examples: ['1'] })
    .exactOptional(),
  verified_phone_number: z
    .boolean()
    .meta({
      description: 'Boolean flag if the user has their phone verified. Required to settings up 2FA',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  has_password: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the user has a password',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  last_confirmed_email_address: z
    .string()
    .meta({
      description: 'The last confirmed email address of the user',
      examples: ['bob@gmail.com'],
      readOnly: true,
    })
    .exactOptional(),
  custom_value1: z
    .string()
    .meta({ description: 'A custom value', examples: ['Custom value 1'] })
    .exactOptional(),
  custom_value2: z
    .string()
    .meta({ description: 'A custom value', examples: ['$1000'] })
    .exactOptional(),
  custom_value3: z
    .string()
    .meta({ description: 'A custom value', examples: ['Custom value 3'] })
    .exactOptional(),
  custom_value4: z
    .string()
    .meta({ description: 'A custom value', examples: ['Custom value 4'] })
    .exactOptional(),
  is_deleted: z
    .boolean()
    .meta({
      description: 'Boolean flag determining if the user has been deleted',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  google_2fa_secret: z
    .boolean()
    .meta({
      description: 'Whether the user has two factor authentication enabled',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  passkey_enabled: z
    .boolean()
    .meta({
      description: 'Boolean flag if passkey auth is enabled for this user',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  passkey_count: z
    .int()
    .meta({
      description: 'The number of registered passkeys for this user',
      examples: [2],
      readOnly: true,
    })
    .exactOptional(),
  oauth_user_token: z
    .string()
    .meta({
      description: 'Masked as *** when an OAuth token is stored, otherwise an empty string',
      examples: ['***'],
    })
    .exactOptional(),
  user_logged_in_notification: z
    .boolean()
    .meta({ description: 'Flag indicating whether to send login notifications', examples: [true] })
    .exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  company_user: z
    .any()
    .meta({
      description:
        'The company user of the user in the current company, returned with include=company_user',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the user was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  email_verified_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
    })
    .exactOptional(),
  last_login: z
    .int()
    .meta({
      description: 'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
    })
    .exactOptional(),
  referral_code: z
    .string()
    .meta({
      description: 'The code that new accounts sign up with to be counted as referred by this user',
    })
    .exactOptional(),
  referral_meta: z
    .any()
    .meta({
      description: 'The number of accounts the user referred, by plan: free, pro and enterprise',
    })
    .exactOptional(),
  settings: z
    .any()
    .meta({
      description:
        "The user's settings, currently calendar_connection with the status and email of the connected calendar",
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({ description: 'When the user was last changed, as a Unix timestamp in seconds' })
    .exactOptional(),
})

export type UserRef = z.infer<typeof UserRefSchema>

export const UserRequestSchema = z
  .intersection(
    UserSchema,
    z.object({
      avatar: z
        .string()
        .meta({ description: 'The users avatar', examples: ['https://url.to.your/avatar.png'] })
        .exactOptional(),
      accepted_terms_version: z
        .string()
        .meta({
          description: 'The version of the invoice ninja terms that has been accepted by the user',
          examples: ['1.0.1'],
        })
        .exactOptional(),
      oauth_user_id: z
        .string()
        .meta({
          description: 'The provider id of the oauth entity',
          examples: ['jkhasdf789as6f675sdf768sdfs'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The user fields a request can send: the User fields, plus inputs the API accepts but does not return',
  })

export type UserRequest = z.infer<typeof UserRequestSchema>

export const CompanyUserSchema = z.object({
  permissions: z
    .string()
    .meta({
      description: 'The user permissions for this company in a comma separated list',
      examples: ['create_invoice,create_client,view_client'],
    })
    .exactOptional(),
  settings: z
    .object({})
    .meta({
      description:
        'Settings that are used for the flutter applications to store user preferences / metadata',
      readOnly: true,
    })
    .exactOptional(),
  react_settings: z
    .object({})
    .meta({
      description: 'Dedicated settings object for the react web application',
      readOnly: true,
    })
    .exactOptional(),
  flutter_settings: z
    .object({})
    .meta({
      description:
        'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
      readOnly: true,
    })
    .exactOptional(),
  is_owner: z
    .boolean()
    .meta({
      description: 'Determines whether the user owns this company',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  is_admin: z
    .boolean()
    .meta({
      description: 'Determines whether the user is the admin of this company',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  is_locked: z
    .boolean()
    .meta({
      description: 'Determines whether the users access to this company has been locked',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .int()
    .meta({
      description: 'The last time the record was modified, format Unix Timestamp',
      examples: [1231232312321],
    })
    .exactOptional(),
  account: AccountSchema.exactOptional(),
  company: CompanySchema.exactOptional(),
  user: UserRefSchema.exactOptional(),
  token: CompanyTokenSchema.exactOptional(),
  archived_at: z
    .int()
    .meta({
      description:
        'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'When the company user was created, as a Unix timestamp in seconds' })
    .exactOptional(),
  ninja_portal_url: z
    .string()
    .meta({ description: 'The URL of the Invoice Ninja account portal' })
    .exactOptional(),
  notifications: z
    .any()
    .meta({ description: 'The notification preferences of the user in this company' })
    .exactOptional(),
  permissions_updated_at: z
    .int()
    .meta({
      description:
        "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
    })
    .exactOptional(),
})

export type CompanyUser = z.infer<typeof CompanyUserSchema>

export const ExpenseRequestSchema = z
  .intersection(
    ExpenseSchema,
    z.object({
      purchase_order_id: z
        .string()
        .meta({
          description: 'The unique identifier of the associated purchase order',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The expense fields a request can send: the Expense fields, plus inputs the API accepts but does not return',
  })

export type ExpenseRequest = z.infer<typeof ExpenseRequestSchema>

export const InvoicePaymentScheduleRequestSchema = z
  .object({
    next_run: z.iso.date(),
    frequency_id: z
      .int()
      .meta({
        description:
          'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
      })
      .exactOptional(),
    remaining_cycles: z.int().meta({ description: 'Required with frequency_id.' }).exactOptional(),
    parameters: z
      .object({
        auto_bill: z.boolean().default(false).exactOptional(),
        schedule: z
          .array(
            z.object({
              id: z.int(),
              date: z.iso.date(),
              amount: z.number(),
              is_amount: z.boolean(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    schedule: z
      .array(z.object({ date: z.iso.date(), amount: z.number(), is_amount: z.boolean() }))
      .meta({
        description:
          'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Supply frequency_id with remaining_cycles, or explicit schedule entries. The server supplies parameters.invoice_id from the route and normalizes the schedule.',
  })

export type InvoicePaymentScheduleRequest = z.infer<typeof InvoicePaymentScheduleRequestSchema>

export const TaskSortRequestSchema = z.object({
  status_ids: z
    .array(z.string())
    .meta({
      description:
        'Hashed task status ids in their new order; each status gets its position as status_order',
      examples: [['Wpmbk5ezJn', 'Opnel5aKBz']],
    })
    .exactOptional(),
  task_ids: z
    .record(z.string(), z.array(z.string()))
    .meta({
      description:
        'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
      examples: [{ Wpmbk5ezJn: ['D2J234DFA', 'E3K345EFB'], Opnel5aKBz: ['F4L456FGC'] }],
    }),
})

export type TaskSortRequest = z.infer<typeof TaskSortRequestSchema>

export const RecurringExpenseRequestSchema = z
  .intersection(
    RecurringExpenseSchema,
    z.object({
      next_send_date_client: z.iso
        .date()
        .meta({
          description: 'The next scheduled send date for the client',
          examples: ['2024-12-31'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The recurring expense fields a request can send: the RecurringExpense fields, plus inputs the API accepts but does not return',
  })

export type RecurringExpenseRequest = z.infer<typeof RecurringExpenseRequestSchema>

export const DocumentUpdateRequestSchema = z.object({
  name: z.string().exactOptional(),
  is_public: z.boolean().exactOptional(),
})

export type DocumentUpdateRequest = z.infer<typeof DocumentUpdateRequestSchema>

export const EntityEmailHistoryRequestSchema = z.object({
  entity: z.enum(['invoice', 'quote', 'credit', 'recurring_invoice', 'purchase_order']),
  entity_id: z
    .string()
    .meta({ description: 'Entity hashed ID belonging to the authenticated company.' }),
})

export type EntityEmailHistoryRequest = z.infer<typeof EntityEmailHistoryRequestSchema>

export const XAPISECRETParamsSchema = z.string().meta({ examples: ['password'] })
export const XRequestedWithParamsSchema = z.string().meta({ examples: ['XMLHttpRequest'] })
export const XAPITOKENParamsSchema = z.string().meta({ examples: ['TOKEN'] })
export const XAPIPASSWORDParamsSchema = z.string().meta({ examples: ['supersecretpassword'] })
export const BankIntegrationIncludeParamsSchema = z.string()
export const ClientIncludeParamsSchema = z.string()
export const ActivityIncludeParamsSchema = z.string()
export const LoginIncludeParamsSchema = z.string()
export const PerPageMetaParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [20] })
export const PageMetaParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [1] })
export const IncludeParamsSchema = z.string().meta({ examples: ['first_load'] })
export const IncludeStaticParamsSchema = z.string().meta({ examples: ['include_static=true'] })
export const ClearCacheParamsSchema = z.string().meta({ examples: ['clear_cache=true'] })
export const IndexParamsSchema = z.string().meta({ examples: ['user'] })
export const ApiVersionParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [1] })
export const SortClientsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['name|desc', 'balance|asc']] })
export const SortInvoicesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['number|asc', 'balance|desc']] })
export const SortQuotesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['number|asc', 'id|desc']] })
export const SortPaymentsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['date|desc', 'amount|asc']] })
export const SortProductsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['product_key|asc', 'id|desc']] })
export const SortRecurringInvoicesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['number|asc', 'next_send_date|desc']] })
export const SortLocationsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['name|desc']] })
export const SortProjectsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['name|asc', 'due_date|desc']] })
export const SortCreditsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['number|asc', 'balance|desc']] })
export const SortVendorsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['name|asc', 'id|desc']] })
export const SortTasksParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['due_date|asc', 'id|desc']] })
export const SortPurchaseOrdersParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['number|asc', 'date|desc']] })
export const SortBankIntegrationsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['id|desc']] })
export const SortBankTransactionsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['date|desc', 'amount|asc']] })
export const SortBankTransactionRulesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['id|desc']] })
export const SortCompanyGatewaysParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['label|asc']] })
export const SortDesignsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['name|asc']] })
export const SortDocumentsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['created_at|desc']] })
export const SortExpenseCategoriesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['name|asc']] })
export const SortExpensesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['date|desc', 'amount|asc']] })
export const SortGroupSettingsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['id|desc']] })
export const SortPaymentTermsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['number_of_days|asc']] })
export const SortRecurringExpensesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['next_send_date|asc']] })
export const SortRecurringQuotesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['number|asc']] })
export const SortSubscriptionsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['created_at|desc']] })
export const SortSystemLogsParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['created_at|desc']] })
export const SortTaskStatusesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['sort_order|asc']] })
export const SortTaxRatesParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['name|asc']] })
export const SortTokensParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['name|asc']] })
export const SortUsersParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['first_name|asc', 'email|asc']] })
export const SortWebhooksParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['created_at|desc']] })
export const StatusParamsSchema = z.string()
export const ClientIdParamsSchema = z.string()
export const CreatedAtParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const UpdatedAtParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const IsDeletedParamsSchema = z.stringbool()
export const VendorIdParamsSchema = z.string()
export const FilterDeletedClientsParamsSchema = z.string()

export const XMINIMUMCLIENTVERSIONHeaderSchema = z.string()
export const XRateLimitRemainingHeaderSchema = z.int()
export const XRateLimitLimitHeaderSchema = z.int()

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
  query: z.object({
    include: z.string().exactOptional(),
    include_static: z
      .string()
      .meta({ examples: ['include_static=true'] })
      .exactOptional(),
    clear_cache: z
      .string()
      .meta({ examples: ['clear_cache=true'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-secret': z
      .string()
      .meta({ examples: ['password'] })
      .exactOptional(),
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    email: z
      .string()
      .meta({ description: 'The users email address.', examples: ['demo@invoiceninja.com'] }),
    password: z
      .string()
      .meta({
        description: 'The user password. Optional when performing passkey passwordless login.',
        examples: ['Password0'],
      })
      .exactOptional(),
    one_time_password: z
      .string()
      .meta({ description: 'The one time password if 2FA is enabled', examples: ['123456'] })
      .exactOptional(),
    passkey_challenge_token: z
      .string()
      .meta({
        description:
          'Challenge token returned by passkey login options or second-factor challenge.',
        examples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'],
      })
      .exactOptional(),
    passkey_authentication: z
      .any()
      .meta({ description: 'WebAuthn assertion payload.' })
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(CompanyUserSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const getApiV1ActivitiesHandler = defineHandler({
  query: z.object({
    include: z.string().exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(ActivitySchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const getApiV1ActivitiesDownloadEntityActivityIdHandler = defineHandler({
  param: z.object({ activity_id: z.string() }),
  query: z.object({ include: z.string().exactOptional() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1ActivitiesEntityHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({}),
  response: z.object({
    data: z
      .array(
        z.object({
          user: z.any().exactOptional(),
          invoice: z.any().exactOptional(),
          client: z.any().exactOptional(),
          activity_type_id: z.int().exactOptional(),
          id: z.string().exactOptional(),
          hashed_id: z.string().exactOptional(),
          notes: z.string().exactOptional(),
          created_at: z.int().exactOptional(),
          ip: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postApiV1ActivitiesNotesHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({}),
  response: z.object({ data: ActivitySchema.exactOptional() }),
})

export const postApiV1PasskeysLoginOptionsHandler = defineHandler({
  json: z.object({ email: z.string().meta({ examples: ['demo@invoiceninja.com'] }) }),
})

export const getApiV1SettingsPasskeysHandler = defineHandler({
  header: z.object({ 'x-api-token': z.string().meta({ examples: ['TOKEN'] }) }),
})

export const postApiV1SettingsPasskeysHandler = defineHandler({
  header: z.object({ 'x-api-token': z.string().meta({ examples: ['TOKEN'] }) }),
  json: z.object({
    challenge_token: z.string(),
    credential: z.any(),
    name: z.string().exactOptional(),
  }),
})

export const postApiV1SettingsPasskeysOptionsHandler = defineHandler({
  header: z.object({ 'x-api-token': z.string().meta({ examples: ['TOKEN'] }) }),
})

export const deleteApiV1SettingsPasskeysPasskeyHandler = defineHandler({
  param: z.object({ passkey: z.string() }),
  header: z.object({ 'x-api-token': z.string().meta({ examples: ['TOKEN'] }) }),
})

export const postApiV1RefreshHandler = defineHandler({
  query: z.object({
    updated_at: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    include_static: z
      .string()
      .meta({ examples: ['include_static=true'] })
      .exactOptional(),
    clear_cache: z
      .string()
      .meta({ examples: ['clear_cache=true'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    updated_at: z
      .int()
      .meta({
        description:
          'Return only data changed since this Unix timestamp; 0 or absent returns everything',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(CompanyUserSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1YodleeRefreshHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: CreditSchema,
})

export const getApiV1BankIntegrationsHandler = defineHandler({
  query: z.object({
    include: z.string().exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    rows: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['id|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(BankIntegrationSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1BankIntegrationsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: BankIntegrationSchema,
  response: z.object({ data: BankIntegrationSchema.exactOptional() }),
})

export const getApiV1BankIntegrationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankIntegrationSchema.exactOptional() }),
})

export const putApiV1BankIntegrationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: BankIntegrationSchema,
  response: z.object({ data: BankIntegrationSchema.exactOptional() }),
})

export const deleteApiV1BankIntegrationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankIntegrationSchema.exactOptional() }),
})

export const getApiV1BankIntegrationsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankIntegrationSchema.exactOptional() }),
})

export const getApiV1BankIntegrationsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankIntegrationSchema.exactOptional() }),
})

export const postApiV1BankIntegrationsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(BankIntegrationSchema).exactOptional() }),
})

export const postApiV1BankIntegrationsRefreshAccountsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: BankIntegrationSchema,
})

export const postApiV1BankIntegrationsRemoveAccountAccIdHandler = defineHandler({
  param: z.object({ acc_id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: BankIntegrationSchema,
})

export const postApiV1BankIntegrationsGetTransactionsAccIdHandler = defineHandler({
  param: z.object({ acc_id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: BankIntegrationSchema,
})

export const getApiV1BankTransactionsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    rows: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['date|desc', 'amount|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(BankTransactionSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1BankTransactionsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: BankTransactionSchema,
  response: z.object({ data: BankTransactionSchema.exactOptional() }),
})

export const getApiV1BankTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankTransactionSchema.exactOptional() }),
})

export const putApiV1BankTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: BankTransactionSchema,
  response: z.object({ data: BankTransactionSchema.exactOptional() }),
})

export const deleteApiV1BankTransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankTransactionSchema.exactOptional() }),
})

export const getApiV1BankTransactionsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankTransactionSchema.exactOptional() }),
})

export const getApiV1BankTransactionsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankTransactionSchema.exactOptional() }),
})

export const postApiV1BankTransactionsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(BankTransactionSchema).exactOptional() }),
})

export const postApiV1BankTransactionsMatchHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    transactions: z.array(
      z.object({
        id: z.string().meta({ description: 'The hashed id of the bank transaction' }),
        invoice_ids: z
          .string()
          .nullable()
          .meta({
            description: 'Comma separated hashed invoice ids to pay with a credit transaction',
          })
          .exactOptional(),
        payment_id: z
          .string()
          .nullable()
          .meta({ description: 'The hashed id of an existing payment to link' })
          .exactOptional(),
        expense_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Comma separated hashed ids of existing expenses to link to a debit transaction',
          })
          .exactOptional(),
        vendor_id: z
          .string()
          .nullable()
          .meta({
            description: 'The hashed vendor id for the expense created from a debit transaction',
          })
          .exactOptional(),
        ninja_category_id: z
          .string()
          .nullable()
          .meta({ description: 'The hashed expense category id for the created expense' })
          .exactOptional(),
        client_id: z
          .string()
          .nullable()
          .meta({ description: 'The hashed client id for the created expense' })
          .exactOptional(),
        project_id: z
          .string()
          .nullable()
          .meta({ description: 'The hashed project id for the created expense' })
          .exactOptional(),
        should_be_invoiced: z
          .boolean()
          .meta({ description: 'Whether the created expense should be invoiced' })
          .exactOptional(),
      }),
    ),
  }),
  response: z.object({
    data: z.array(BankTransactionSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const getApiV1BankTransactionRulesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    rows: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['id|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(BankTransactionRuleSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1BankTransactionRulesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: BankTransactionRuleSchema,
  response: z.object({ data: BankTransactionRuleSchema.exactOptional() }),
})

export const getApiV1BankTransactionRulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankTransactionRuleSchema.exactOptional() }),
})

export const putApiV1BankTransactionRulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: BankTransactionRuleSchema,
  response: z.object({ data: BankTransactionRuleSchema.exactOptional() }),
})

export const deleteApiV1BankTransactionRulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankTransactionRuleSchema.exactOptional() }),
})

export const getApiV1BankTransactionRulesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankTransactionRuleSchema.exactOptional() }),
})

export const getApiV1BankTransactionRulesCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: BankTransactionRuleSchema.exactOptional() }),
})

export const postApiV1BankTransactionRulesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(BankTransactionRuleSchema).exactOptional() }),
})

export const postApiV1ChartsTotalsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    rows: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    date_range: z
      .enum([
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
      ])
      .meta({
        description:
          'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
      })
      .exactOptional(),
    start_date: z.iso
      .date()
      .meta({ examples: ['2026-01-01'] })
      .exactOptional(),
    end_date: z.iso
      .date()
      .meta({ examples: ['2026-12-31'] })
      .exactOptional(),
  }),
  response: z
    .looseObject({
      currencies: z.record(z.string(), z.string()).exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) ||
          z.object({}).safeParse(value).success,
      ),
    ),
})

export const postApiV1ChartsTotalsV2Handler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({}),
  response: z
    .looseObject({
      currencies: z.record(z.string(), z.string()).exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) ||
          z.object({}).safeParse(value).success,
      ),
    ),
})

export const postApiV1ChartsChartSummaryV2Handler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({}),
  response: z
    .looseObject({ start_date: z.string().exactOptional(), end_date: z.string().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['start_date', 'end_date'].includes(key) || z.object({}).safeParse(value).success,
      ),
    ),
})

export const postApiV1ChartsCalculatedFieldsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({}),
  response: z.number(),
})

export const getApiV1ClientGatewayTokensHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(ClientGatewayTokenSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1ClientGatewayTokensHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ClientGatewayTokenRequestSchema,
  response: z.object({ data: ClientGatewayTokenSchema.exactOptional() }),
})

export const getApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ClientGatewayTokenSchema.exactOptional() }),
})

export const putApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ClientGatewayTokenRequestSchema,
  response: z.object({ data: ClientGatewayTokenSchema.exactOptional() }),
})

export const deleteApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ClientGatewayTokenSchema.exactOptional() }),
})

export const getApiV1ClientGatewayTokensIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ClientGatewayTokenSchema.exactOptional() }),
})

export const getApiV1ClientGatewayTokensCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ClientGatewayTokenSchema.exactOptional() }),
})

export const getApiV1CompaniesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(CompanySchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1CompaniesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: z.array(CompanyUserSchema).exactOptional() }),
})

export const getApiV1CompaniesCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanySchema.exactOptional() }),
})

export const getApiV1CompaniesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanySchema.exactOptional() }),
})

export const putApiV1CompaniesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: CompanyRequestSchema,
  response: z.object({ data: CompanySchema.exactOptional() }),
})

export const deleteApiV1CompaniesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanySchema.exactOptional() }),
})

export const getApiV1CompaniesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanySchema.exactOptional() }),
})

export const postApiV1CompaniesIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: CompanySchema.exactOptional() }),
})

export const postApiV1CompaniesCompanyDefaultHandler = defineHandler({
  param: z.object({ company: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanySchema.exactOptional() }),
})

export const postApiV1CompaniesCurrentHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanySchema.exactOptional() }),
})

export const getApiV1CompanyGatewaysHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['label|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(CompanyGatewaySchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1CompanyGatewaysHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: CompanyGatewaySchema,
  response: z.object({ data: CompanyGatewaySchema.exactOptional() }),
})

export const getApiV1CompanyGatewaysCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanyGatewaySchema.exactOptional() }),
})

export const getApiV1CompanyGatewaysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanyGatewaySchema.exactOptional() }),
})

export const putApiV1CompanyGatewaysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: CompanyGatewaySchema,
  response: z.object({ data: CompanyGatewaySchema.exactOptional() }),
})

export const deleteApiV1CompanyGatewaysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanyGatewaySchema.exactOptional() }),
})

export const getApiV1CompanyGatewaysIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanyGatewaySchema.exactOptional() }),
})

export const postApiV1CompanyGatewaysBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(CompanyGatewaySchema).exactOptional() }),
})

export const getApiV1CompanyLedgerHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(CompanyLedgerSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1ConnectedAccountHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    include_static: z
      .string()
      .meta({ examples: ['include_static=true'] })
      .exactOptional(),
    clear_cache: z
      .string()
      .meta({ examples: ['clear_cache=true'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: UserSchema,
})

export const getApiV1DesignsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['name|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(DesignSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1DesignsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: DesignSchema,
  response: z.object({ data: DesignSchema.exactOptional() }),
})

export const getApiV1DesignsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: DesignSchema.exactOptional() }),
})

export const putApiV1DesignsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: DesignSchema,
  response: z.object({ data: DesignSchema.exactOptional() }),
})

export const deleteApiV1DesignsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: DesignSchema.exactOptional() }),
})

export const getApiV1DesignsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: DesignSchema.exactOptional() }),
})

export const getApiV1DesignsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: DesignSchema.exactOptional() }),
})

export const postApiV1DesignsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(DesignSchema).exactOptional() }),
})

export const getApiV1DocumentsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['created_at|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(DocumentSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1EmailsHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: z.object({
    subject: z.string().meta({ description: 'The email subject' }).exactOptional(),
    body: z.string().meta({ description: 'The email body' }).exactOptional(),
    entity: z.string().meta({ description: 'The entity name' }),
    entity_id: z.string().meta({ description: 'The entity_id' }),
    cc_email: z
      .string()
      .meta({ description: "The email address of a user to be CC'd on the email" })
      .exactOptional(),
    template: z
      .enum([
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
      ])
      .meta({ description: 'The template required', examples: ['email_template_invoice'] }),
  }),
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const getApiV1ExpenseCategoriesHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['name|asc']] })
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(ExpenseCategorySchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1ExpenseCategoriesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ExpenseCategorySchema,
  response: z.object({ data: ExpenseCategorySchema.exactOptional() }),
})

export const getApiV1ExpenseCategoriesCreateHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ExpenseCategorySchema.exactOptional() }),
})

export const getApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ExpenseCategorySchema.exactOptional() }),
})

export const putApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ExpenseCategorySchema,
  response: z.object({ data: ExpenseCategorySchema.exactOptional() }),
})

export const deleteApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ExpenseCategorySchema.exactOptional() }),
})

export const getApiV1ExpenseCategoriesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ExpenseCategorySchema.exactOptional() }),
})

export const postApiV1ExpenseCategoriesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(ExpenseCategorySchema).exactOptional() }),
})

export const getApiV1ExpensesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['date|desc', 'amount|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(ExpenseSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1ExpensesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ExpenseRequestSchema,
  response: z.object({ data: ExpenseSchema.exactOptional() }),
})

export const getApiV1ExpensesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ExpenseSchema.exactOptional() }),
})

export const putApiV1ExpensesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ExpenseRequestSchema,
  response: z.object({ data: ExpenseSchema.exactOptional() }),
})

export const deleteApiV1ExpensesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ExpenseSchema.exactOptional() }),
})

export const getApiV1ExpensesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ExpenseSchema.exactOptional() }),
})

export const getApiV1ExpensesCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ExpenseSchema.exactOptional() }),
})

export const postApiV1ExpensesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(ExpenseSchema).exactOptional() }),
})

export const postApiV1ExpensesIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: ExpenseSchema.exactOptional() }),
})

export const postApiV1ExportHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  response: z.object({ message: z.string().exactOptional(), url: z.string().exactOptional() }),
})

export const getApiV1GroupSettingsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['id|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(GroupSettingSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1GroupSettingsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GroupSettingSchema,
  response: z.object({ data: GroupSettingSchema.exactOptional() }),
})

export const getApiV1GroupSettingsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: GroupSettingSchema.exactOptional() }),
})

export const getApiV1GroupSettingsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: GroupSettingSchema.exactOptional() }),
})

export const putApiV1GroupSettingsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GroupSettingSchema,
  response: z.object({ data: GroupSettingSchema.exactOptional() }),
})

export const deleteApiV1GroupSettingsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: GroupSettingSchema.exactOptional() }),
})

export const getApiV1GroupSettingsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: GroupSettingSchema.exactOptional() }),
})

export const postApiV1GroupSettingsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(GroupSettingSchema).exactOptional() }),
})

export const postApiV1GroupSettingsIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: GroupSettingSchema.exactOptional() }),
})

export const postApiV1PreimportHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    import_type: z
      .string()
      .meta({ description: 'The type of import being performed', examples: ['invoice'] }),
    'files[invoice]': z.file().meta({ description: 'CSV file for invoices' }).exactOptional(),
    'files[client]': z.file().meta({ description: 'CSV file for clients' }).exactOptional(),
    'files[product]': z.file().meta({ description: 'CSV file for products' }).exactOptional(),
    'files[payment]': z.file().meta({ description: 'CSV file for payments' }).exactOptional(),
    'files[vendor]': z.file().meta({ description: 'CSV file for vendors' }).exactOptional(),
    'files[expense]': z.file().meta({ description: 'CSV file for expenses' }).exactOptional(),
  }),
  response: z.object({
    hash: z
      .string()
      .meta({
        description:
          'Unique reference to the uploaded file(s), required for the subsequent import call.',
        examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
      })
      .exactOptional(),
    mappings: z
      .record(
        z.string(),
        z.object({
          available: z
            .array(z.string())
            .meta({
              description: 'System fields available for mapping.',
              examples: [
                ['invoice.number', 'invoice.amount', 'client.name', 'item.quantity', 'item.cost'],
              ],
            })
            .exactOptional(),
          headers: z
            .array(z.array(z.string()))
            .meta({
              description:
                'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
              examples: [
                [
                  ['Client Name', 'Invoice Number', 'Amount'],
                  ['Acme Corp', 'INV-001', '1500.00'],
                ],
              ],
            })
            .exactOptional(),
          hints: z
            .array(z.int().nullable())
            .meta({
              description:
                'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
              examples: [[4, 0, 2]],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'An object keyed by entity type containing field mapping data for each uploaded CSV.',
      })
      .exactOptional(),
  }),
})

export const postApiV1ImportHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    hash: z
      .string()
      .meta({
        description: 'The unique file reference returned by the preimport endpoint.',
        examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
      }),
    import_type: z
      .string()
      .meta({ description: 'The source format of the import.', examples: ['csv'] }),
    skip_header: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When true, the first row of the CSV is treated as a header row and skipped during import.',
        examples: [true],
      })
      .exactOptional(),
    column_map: z
      .record(
        z.string(),
        z.object({
          mapping: z
            .record(z.string(), z.string())
            .meta({
              description:
                'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
              examples: [
                {
                  '0': 'client.name',
                  '1': 'client.email',
                  '2': '',
                  '3': 'invoice.number',
                  '4': 'invoice.amount',
                },
              ],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
      }),
  }),
  response: z.object({
    message: z
      .string()
      .meta({ examples: ["Your import has started, we'll send you an email once it completes."] })
      .exactOptional(),
  }),
})

export const postApiV1ImportJsonHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
})

export const postApiV1ConfirmPurchaseHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1ProcessWebhookHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1ClaimLicenseHandler = defineHandler({
  query: z.object({ license_key: z.string(), product_id: z.string() }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
})

export const postApiV1LogoutHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1CompaniesPurgeCompanyHandler = defineHandler({
  param: z.object({ company: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1CompaniesPurgeSaveSettingsCompanyHandler = defineHandler({
  param: z.object({ company: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1OneTimeTokenHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: z.object({
    context: z
      .string()
      .meta({
        description: 'What the token is for, stored with it and returned when it is redeemed',
      }),
    platform: z
      .enum(['flutter_native', 'flutter_web', 'react'])
      .nullable()
      .meta({ description: 'The client app requesting the token' })
      .exactOptional(),
    institution_id: z
      .string()
      .meta({ description: 'Bank institution id, for bank integration tokens' })
      .exactOptional(),
  }),
  response: z.object({ hash: z.string().exactOptional() }),
})

export const getApiV1PaymentTermsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['number_of_days|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(PaymentTermSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1PaymentTermsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: PaymentTermSchema,
  response: z.object({ data: PaymentTermSchema.exactOptional() }),
})

export const getApiV1PaymentTermsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PaymentTermSchema.exactOptional() }),
})

export const getApiV1PaymentTermsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PaymentTermSchema.exactOptional() }),
})

export const putApiV1PaymentTermsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: PaymentTermSchema,
  response: z.object({ data: PaymentTermSchema.exactOptional() }),
})

export const deleteApiV1PaymentTermsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PaymentTermSchema.exactOptional() }),
})

export const getApiV1PaymentTermsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PaymentTermSchema.exactOptional() }),
})

export const postApiV1PaymentTermsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(PaymentTermSchema).exactOptional() }),
})

export const getApiV1PingHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  response: z.object({
    company_name: z.string().exactOptional(),
    user_name: z.string().exactOptional(),
  }),
})

export const getApiV1HealthCheckHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  response: z.object({
    system_health: z.boolean().exactOptional(),
    extensions: z.array(z.any()).exactOptional(),
    php_version: z
      .object({
        minimum_php_version: z.string().exactOptional(),
        current_php_version: z.string().exactOptional(),
        current_php_cli_version: z.string().exactOptional(),
        is_okay: z.boolean().exactOptional(),
        memory_limit: z.string().exactOptional(),
      })
      .exactOptional(),
    env_writable: z.boolean().exactOptional(),
    simple_db_check: z.boolean().exactOptional(),
    cache_enabled: z.boolean().exactOptional(),
    phantom_enabled: z.boolean().exactOptional(),
    exec: z.boolean().exactOptional(),
    open_basedir: z.boolean().exactOptional(),
    mail_mailer: z.string().exactOptional(),
    flutter_renderer: z.string().exactOptional(),
    pdf_engine: z.string().exactOptional(),
    queue: z.string().exactOptional(),
    queue_data: z
      .object({
        failed: z.int().exactOptional(),
        pending: z.int().exactOptional(),
        last_error: z.string().exactOptional(),
      })
      .exactOptional(),
    jobs_pending: z.int().exactOptional(),
    trailing_slash: z.boolean().exactOptional(),
    file_permissions: z.string().exactOptional(),
    exchange_rate_api_not_configured: z.boolean().exactOptional(),
    api_version: z.string().exactOptional(),
    is_docker: z.boolean().exactOptional(),
    pending_migrations: z.boolean().exactOptional(),
  }),
})

export const getApiV1LastErrorHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ last_error: z.string().exactOptional() }),
})

export const postApiV1PostmarkWebhookHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: CreditSchema,
})

export const postApiV1PreviewHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: z.object({
    entity: z
      .enum(['invoice', 'quote', 'credit', 'recurring_invoice'])
      .meta({ description: 'The entity type to render' })
      .exactOptional(),
    entity_id: z
      .string()
      .meta({
        description: 'The hashed id of the entity to render; -1 or absent renders a blank entity',
      })
      .exactOptional(),
    design: z
      .object({})
      .meta({
        description:
          'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
      })
      .exactOptional(),
  }),
})

export const postApiV1PreviewPurchaseOrderHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: z.object({
    entity: z
      .literal('purchase_order')
      .meta({ description: 'The entity type to render' })
      .exactOptional(),
    entity_id: z
      .string()
      .meta({
        description:
          'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
      })
      .exactOptional(),
    design: z
      .object({})
      .meta({
        description:
          'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
      })
      .exactOptional(),
  }),
})

export const getApiV1RecurringExpensesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['next_send_date|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(RecurringExpenseSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1RecurringExpensesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: RecurringExpenseRequestSchema,
  response: z.object({ data: RecurringExpenseSchema.exactOptional() }),
})

export const getApiV1RecurringExpensesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringExpenseSchema.exactOptional() }),
})

export const putApiV1RecurringExpensesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: RecurringExpenseRequestSchema,
  response: z.object({ data: RecurringExpenseSchema.exactOptional() }),
})

export const deleteApiV1RecurringExpensesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringExpenseSchema.exactOptional() }),
})

export const getApiV1RecurringExpensesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringExpenseSchema.exactOptional() }),
})

export const getApiV1RecurringExpensesCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringExpenseSchema.exactOptional() }),
})

export const postApiV1RecurringExpensesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(RecurringExpenseSchema).exactOptional() }),
})

export const postApiV1RecurringExpensesIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: RecurringExpenseSchema.exactOptional() }),
})

export const getApiV1RecurringQuotesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['number|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(RecurringQuoteSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1RecurringQuotesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: RecurringQuoteSchema,
  response: z.object({ data: RecurringQuoteSchema.exactOptional() }),
})

export const getApiV1RecurringQuotesCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringQuoteSchema.exactOptional() }),
})

export const getApiV1RecurringQuotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringQuoteSchema.exactOptional() }),
})

export const putApiV1RecurringQuotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: RecurringQuoteSchema,
  response: z.object({ data: RecurringQuoteSchema.exactOptional() }),
})

export const deleteApiV1RecurringQuotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringQuoteSchema.exactOptional() }),
})

export const getApiV1RecurringQuotesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringQuoteSchema.exactOptional() }),
})

export const postApiV1RecurringQuotesIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: RecurringQuoteSchema.exactOptional() }),
})

export const postApiV1RecurringQuotesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(RecurringQuoteSchema).exactOptional() }),
})

export const postApiV1ReportsContactsHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsClientsHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsCreditsHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsDocumentsHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsExpensesHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsInvoiceItemsHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsInvoicesHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsPaymentsHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsProductsHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsProductSalesHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsProfitlossHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsQuoteItemsHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsQuotesHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsRecurringInvoicesHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsTasksHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsActivitiesHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsClientContactsHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsArDetailReportHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsArSummaryReportHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsClientBalanceReportHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsClientSalesReportHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsTaxSummaryReportHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsTaxPeriodReportHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsUserSalesReportHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsProjectsHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: GenericReportSchemaSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsPreviewHashHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({}),
})

export const postApiV1ExportsPreviewHashHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({}),
})

export const postApiV1SelfUpdateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-api-password': z.string().meta({ examples: ['supersecretpassword'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1SelfUpdateCheckVersionHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const getApiV1StaticsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    industries: z.array(TagAssignmentSchema).exactOptional(),
    countries: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          capital: z.string().nullable().exactOptional(),
          citizenship: z.string().exactOptional(),
          country_code: z.string().exactOptional(),
          currency: z.string().nullable().exactOptional(),
          currency_code: z.string().nullable().exactOptional(),
          currency_sub_unit: z.string().nullable().exactOptional(),
          full_name: z.string().nullable().exactOptional(),
          iso_3166_2: z.string().exactOptional(),
          iso_3166_3: z.string().exactOptional(),
          name: z.string().exactOptional(),
          region_code: z.string().exactOptional(),
          sub_region_code: z.string().exactOptional(),
          eea: z.boolean().exactOptional(),
          swap_postal_code: z.boolean().exactOptional(),
          swap_currency_symbol: z.boolean().exactOptional(),
          thousand_separator: z.string().exactOptional(),
          decimal_separator: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    payment_types: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          gateway_type_id: z.int().nullable().exactOptional(),
        }),
      )
      .exactOptional(),
    languages: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          locale: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    currencies: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          symbol: z.string().exactOptional(),
          precision: z.int().exactOptional(),
          thousand_separator: z.string().exactOptional(),
          decimal_separator: z.string().exactOptional(),
          code: z.string().exactOptional(),
          swap_currency_symbol: z.boolean().exactOptional(),
          exchange_rate: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    sizes: z.array(TagAssignmentSchema).exactOptional(),
    datetime_formats: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          format: z.string().exactOptional(),
          format_moment: z.string().exactOptional(),
          format_dart: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    gateways: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          key: z.string().exactOptional(),
          provider: z.string().exactOptional(),
          visible: z.boolean().exactOptional(),
          sort_order: z.int().exactOptional(),
          site_url: z.string().nullable().exactOptional(),
          is_offsite: z.boolean().exactOptional(),
          is_secure: z.boolean().exactOptional(),
          fields: z.string().exactOptional(),
          default_gateway_type_id: z.string().exactOptional(),
          created_at: z.int().exactOptional(),
          updated_at: z.int().exactOptional(),
          options: z.any().exactOptional(),
        }),
      )
      .exactOptional(),
    timezones: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          location: z.string().exactOptional(),
          utc_offset: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    date_formats: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          format: z.string().exactOptional(),
          format_moment: z.string().exactOptional(),
          format_dart: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    templates: z
      .object({
        invoice: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        quote: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        payment: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        payment_failed: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        quote_reminder1: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        reminder1: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        reminder2: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        reminder3: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        reminder_endless: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        statement: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        purchase_order: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
        partial_payment: z
          .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    bulk_updates: z
      .object({
        client: z.array(z.string()).exactOptional(),
        expense: z.array(z.string()).exactOptional(),
        recurring_invoice: z.array(z.string()).exactOptional(),
        task: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    license_key: z
      .xor([z.string(), z.literal(false)])
      .meta({
        description: 'Self-hosted only: the configured license key, or false when none is set',
      })
      .exactOptional(),
  }),
})

export const getApiV1SubscriptionsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['created_at|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(SubscriptionSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1SubscriptionsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: SubscriptionSchema,
  response: z.object({ data: SubscriptionSchema.exactOptional() }),
})

export const getApiV1SubscriptionsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: SubscriptionSchema.exactOptional() }),
})

export const getApiV1SubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: SubscriptionSchema.exactOptional() }),
})

export const putApiV1SubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: SubscriptionSchema,
  response: z.object({ data: SubscriptionSchema.exactOptional() }),
})

export const deleteApiV1SubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: SubscriptionSchema.exactOptional() }),
})

export const getApiV1SubscriptionsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: SubscriptionSchema.exactOptional() }),
})

export const postApiV1SubscriptionsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(SubscriptionSchema).exactOptional() }),
})

export const getApiV1SchedulerHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1SupportMessagesSendHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    message: z.string().meta({ description: 'The support message' }).exactOptional(),
  }),
  response: z.array(z.string().meta({ description: 'Server response', examples: ['success'] })),
})

export const getApiV1SystemLogsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['created_at|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(SystemLogSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const getApiV1SystemLogsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: SystemLogSchema,
})

export const getApiV1TaskSchedulersHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  response: z.object({ data: z.array(TaskSchedulerSchema).exactOptional() }),
})

export const postApiV1TaskSchedulersHandler = defineHandler({
  header: z.object({
    'x-api-secret': z
      .string()
      .meta({ examples: ['password'] })
      .exactOptional(),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TaskSchedulerSchemaSchema,
  response: z.object({ data: TaskSchedulerSchema.exactOptional() }),
})

export const getApiV1TaskSchedulersCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaskSchedulerSchema.exactOptional() }),
})

export const getApiV1TaskSchedulersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  response: z.object({ data: TaskSchedulerSchema.exactOptional() }),
})

export const putApiV1TaskSchedulersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-secret': z
      .string()
      .meta({ examples: ['password'] })
      .exactOptional(),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TaskSchedulerSchemaSchema,
  response: z.object({ data: TaskSchedulerSchema.exactOptional() }),
})

export const deleteApiV1TaskSchedulersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  response: z.object({ data: TaskSchedulerSchema.exactOptional() }),
})

export const getApiV1TaskSchedulersIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  response: z.object({ data: TaskSchedulerSchema.exactOptional() }),
})

export const postApiV1TaskSchedulersBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(TaskSchedulerSchema).exactOptional() }),
})

export const getApiV1TaskStatusesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['sort_order|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(TaskStatusSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1TaskStatusesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TaskStatusSchema,
  response: z.object({ data: TaskStatusSchema.exactOptional() }),
})

export const getApiV1TaskStatusesCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaskStatusSchema.exactOptional() }),
})

export const getApiV1TaskStatusesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaskStatusSchema.exactOptional() }),
})

export const putApiV1TaskStatusesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TaskStatusSchema,
  response: z.object({ data: TaskStatusSchema.exactOptional() }),
})

export const deleteApiV1TaskStatusesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaskStatusSchema.exactOptional() }),
})

export const getApiV1TaskStatusesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaskStatusSchema.exactOptional() }),
})

export const postApiV1TaskStatusesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(TaskStatusSchema).exactOptional() }),
})

export const getApiV1TaxRatesHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['name|asc']] })
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(TaxRateSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1TaxRatesHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TaxRateRequestSchema,
  response: z.object({ data: TaxRateSchema.exactOptional() }),
})

export const getApiV1TaxRatesCreateHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaxRateSchema.exactOptional() }),
})

export const getApiV1TaxRatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaxRateSchema.exactOptional() }),
})

export const putApiV1TaxRatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TaxRateSchema,
  response: z.object({ data: TaxRateSchema.exactOptional() }),
})

export const deleteApiV1TaxRatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaxRateSchema.exactOptional() }),
})

export const getApiV1TaxRatesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaxRateSchema.exactOptional() }),
})

export const postApiV1TaxRatesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(TaxRateSchema).exactOptional() }),
})

export const postApiV1TemplatesHandler = defineHandler({
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
  json: z.object({
    subject: z.string().meta({ description: 'The email template subject' }).exactOptional(),
    body: z.string().meta({ description: 'The email template body' }).exactOptional(),
  }),
  response: z.object({
    subject: z.string().exactOptional(),
    body: z.string().exactOptional(),
    wrapper: z.string().exactOptional(),
    raw_body: z.string().exactOptional(),
    raw_subject: z.string().exactOptional(),
  }),
})

export const postApiV1TemplatesPreviewHashHandler = defineHandler({
  param: z.object({ hash: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({}),
})

export const postApiV1SearchHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({}),
  response: z.object({
    clients: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          type: z.string().exactOptional(),
          id: z.string().exactOptional(),
          path: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    client_contacts: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          type: z.string().exactOptional(),
          id: z.string().exactOptional(),
          path: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    invoices: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          type: z.string().exactOptional(),
          id: z.string().exactOptional(),
          path: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    projects: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          type: z.string().exactOptional(),
          id: z.string().exactOptional(),
          path: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    settings: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          heading: z.string().exactOptional(),
          type: z.string().exactOptional(),
          id: z.string().exactOptional(),
          path: z.string().exactOptional(),
          keywords: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApiV1TokensHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['name|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(CompanyTokenSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1TokensHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: CompanyTokenSchema,
  response: z.object({ data: CompanyTokenSchema.exactOptional() }),
})

export const getApiV1TokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanyTokenSchema.exactOptional() }),
})

export const putApiV1TokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: CompanyTokenSchema,
  response: z.object({ data: CompanyTokenSchema.exactOptional() }),
})

export const deleteApiV1TokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanyTokenSchema.exactOptional() }),
})

export const getApiV1TokensIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanyTokenSchema.exactOptional() }),
})

export const getApiV1TokensCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanyTokenSchema.exactOptional() }),
})

export const postApiV1TokensBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(CompanyTokenSchema).exactOptional() }),
})

export const getApiV1UsersHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['first_name|asc', 'email|asc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(UserSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1UsersHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: UserRequestSchema,
  response: z.object({ data: UserSchema.exactOptional() }),
})

export const getApiV1UsersCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: UserSchema.exactOptional() }),
})

export const getApiV1UsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: UserSchema.exactOptional() }),
})

export const putApiV1UsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: UserRequestSchema,
  response: z.object({ data: UserSchema.exactOptional() }),
})

export const postApiV1UsersBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(UserSchema).exactOptional() }),
})

export const deleteApiV1UsersUserDetachFromCompanyHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1UsersUserInviteHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1UserUserReconfirmHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1WebhooksHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['created_at|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(WebhookSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1WebhooksHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: WebhookSchema,
  response: z.object({ data: WebhookSchema.exactOptional() }),
})

export const getApiV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: WebhookSchema.exactOptional() }),
})

export const putApiV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: WebhookSchema,
  response: z.object({ data: WebhookSchema.exactOptional() }),
})

export const deleteApiV1WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: WebhookSchema.exactOptional() }),
})

export const getApiV1WebhooksIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: WebhookSchema.exactOptional() }),
})

export const getApiV1WebhooksCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: WebhookSchema.exactOptional() }),
})

export const postApiV1WebhooksBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(WebhookSchema).exactOptional() }),
})

export const postApiV1ReportsVendorsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    date_range: z.string().exactOptional(),
    report_keys: z.array(z.object({})).exactOptional(),
    send_email: z.boolean().exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsPurchaseOrdersHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    date_range: z.string().exactOptional(),
    report_keys: z.array(z.object({})).exactOptional(),
    send_email: z.boolean().exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsPurchaseOrderItemsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    date_range: z.string().exactOptional(),
    report_keys: z.array(z.object({})).exactOptional(),
    send_email: z.boolean().exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsRecurringInvoiceItemsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    date_range: z.string().exactOptional(),
    report_keys: z.array(z.object({})).exactOptional(),
    send_email: z.boolean().exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsLocationsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    date_range: z.string().exactOptional(),
    report_keys: z.array(z.object({})).exactOptional(),
    send_email: z.boolean().exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ReportsClientLocationsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    date_range: z.string().exactOptional(),
    report_keys: z.array(z.object({})).exactOptional(),
    send_email: z.boolean().exactOptional(),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1SubscriptionsStepsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    'App\\Livewire\\BillingPortal\\Authentication\\Login': z
      .object({
        id: z.string().exactOptional(),
        dependencies: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
    'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin': z
      .object({
        id: z.string().exactOptional(),
        dependencies: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
    'App\\Livewire\\BillingPortal\\Authentication\\Register': z
      .object({
        id: z.string().exactOptional(),
        dependencies: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
    'App\\Livewire\\BillingPortal\\Cart\\Cart': z
      .object({
        id: z.string().exactOptional(),
        dependencies: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1RefreshReactHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({ created_at: z.int().exactOptional(), updated_at: z.int().exactOptional() }),
  response: z.object({
    data: z.array(CompanyUserSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1LoginPrecheckHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({ email: z.string().exactOptional() }),
  response: z.object({
    methods: z.array(z.string()).exactOptional(),
    secret_required: z.boolean().exactOptional(),
  }),
})

export const postApiV1CompanyGatewaysCompanyGatewayCloneHandler = defineHandler({
  param: z.object({ company_gateway: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CompanyGatewaySchema.exactOptional() }),
})

export const postApiV1WebhooksWebhookRetryHandler = defineHandler({
  param: z.object({ webhook: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({ entity: z.string().exactOptional(), entity_id: z.string().exactOptional() }),
  response: z.object({ data: WebhookSchema.exactOptional() }),
})

export const postApiV1FiltersEntityHandler = defineHandler({
  param: z.object({ entity: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.array(z.string()),
})

export const postApiV1LivePreviewHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    entity: z.string().exactOptional(),
    entity_id: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    line_items: z
      .array(
        z.object({
          product_key: z.string().exactOptional(),
          notes: z.string().exactOptional(),
          cost: z.int().exactOptional(),
          quantity: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApiV1CompaniesCompanyLogoHandler = defineHandler({
  param: z.object({ company: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const getApiV1DocumentsDocumentDownloadHandler = defineHandler({
  param: z.object({ document: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const putApiV1CompanyUsersUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    company_user: z
      .object({
        notifications: z.object({ email: z.array(z.string()).exactOptional() }).exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({ data: CompanyUserRefSchema.exactOptional() }),
})

export const putApiV1CompanyUsersUserFlutterSettingsHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    flutter_settings: z
      .any()
      .meta({
        examples: [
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
  response: z.object({ data: UserSchema.exactOptional() }),
})

export const getApiV1CreditsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['number|asc', 'balance|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(CreditSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1CreditsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: CreditRequestSchema,
  response: z.object({ data: CreditSchema.exactOptional() }),
})

export const getApiV1CreditsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CreditSchema.exactOptional() }),
})

export const putApiV1CreditsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: CreditRequestSchema,
  response: z.object({ data: CreditSchema.exactOptional() }),
})

export const deleteApiV1CreditsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CreditSchema.exactOptional() }),
})

export const getApiV1CreditsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CreditSchema.exactOptional() }),
})

export const getApiV1CreditsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CreditSchema.exactOptional() }),
})

export const postApiV1CreditsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(CreditSchema).exactOptional() }),
})

export const getApiV1CreditInvitationKeyDownloadHandler = defineHandler({
  param: z.object({ invitation_key: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1CreditsIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: CreditSchema.exactOptional() }),
})

export const getApiV1CreditsCreditActionHandler = defineHandler({
  param: z.object({
    credit: z.string(),
    action: z.enum([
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
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: CreditSchema.exactOptional() }),
})

export const getApiV1DocumentsDocumentHandler = defineHandler({
  param: z.object({ document: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: DocumentSchema.exactOptional() }),
})

export const putApiV1DocumentsDocumentHandler = defineHandler({
  param: z.object({ document: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: DocumentUpdateRequestSchema,
  response: z.object({ data: DocumentSchema.exactOptional() }),
})

export const deleteApiV1DocumentsDocumentHandler = defineHandler({
  param: z.object({ document: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1DocumentsDocumentEditHandler = defineHandler({
  param: z.object({ document: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: DocumentSchema.exactOptional() }),
})

export const postApiV1DocumentsBulkHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: DocumentBulkRequestSchema,
  response: z.xor([
    z.object({ data: z.array(DocumentSchema), meta: MetaSchema.exactOptional() }),
    z.object({ message: z.string() }),
  ]),
})

export const getApiV1TagsHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    entity_type: z.enum(['task', 'project']),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(TagSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1TagsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TagRequestSchema,
  response: z.object({ data: TagSchema.exactOptional() }),
})

export const getApiV1TagsCreateHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TagSchema.exactOptional() }),
})

export const getApiV1TagsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TagSchema.exactOptional() }),
})

export const putApiV1TagsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    name: z
      .string()
      .max(191)
      .meta({ examples: ['High priority'] })
      .exactOptional(),
    color: z
      .string()
      .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/)
      .nullable()
      .meta({ examples: ['#FF5500'] })
      .exactOptional(),
  }),
  response: z.object({ data: TagSchema.exactOptional() }),
})

export const deleteApiV1TagsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TagSchema.exactOptional() }),
})

export const getApiV1TagsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TagSchema.exactOptional() }),
})

export const postApiV1TagsBulkHandler = defineHandler({
  query: z.object({ action: z.enum(['archive', 'restore', 'delete']) }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TagBulkActionSchema,
  response: z.object({ data: z.array(TagSchema).exactOptional() }),
})

export const getApiV1LocationsHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['name|desc']] })
      .exactOptional(),
    name: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: z.array(LocationSchema).exactOptional() }),
})

export const postApiV1LocationsHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: LocationRequestSchema,
  response: z.object({ data: LocationSchema.exactOptional() }),
})

export const getApiV1LocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: LocationSchema.exactOptional() }),
})

export const putApiV1LocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: LocationRequestSchema,
  response: z.object({ data: LocationSchema.exactOptional() }),
})

export const deleteApiV1LocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: LocationSchema.exactOptional() }),
})

export const getApiV1LocationsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: LocationSchema.exactOptional() }),
})

export const getApiV1LocationsCreateHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: LocationSchema.exactOptional() }),
})

export const postApiV1LocationsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(LocationSchema).exactOptional() }),
})

export const getApiV1RecurringInvoicesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['number|asc', 'next_send_date|desc']] })
      .exactOptional(),
    client_id: z.string().exactOptional(),
    created_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_deleted: z.stringbool().exactOptional(),
    filter_deleted_clients: z.string().exactOptional(),
    vendor_id: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    client_status: z.string().exactOptional(),
    number: z.string().exactOptional(),
    product_key: z.string().exactOptional(),
    next_send_between: z.string().exactOptional(),
    frequency_id: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(RecurringInvoiceSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1RecurringInvoicesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: RecurringInvoiceRequestSchema,
  response: z.object({ data: RecurringInvoiceSchema.exactOptional() }),
})

export const getApiV1RecurringInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringInvoiceSchema.exactOptional() }),
})

export const putApiV1RecurringInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: RecurringInvoiceRequestSchema,
  response: z.object({ data: RecurringInvoiceSchema.exactOptional() }),
})

export const deleteApiV1RecurringInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringInvoiceSchema.exactOptional() }),
})

export const getApiV1RecurringInvoicesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringInvoiceSchema.exactOptional() }),
})

export const getApiV1RecurringInvoicesCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: RecurringInvoiceSchema.exactOptional() }),
})

export const postApiV1RecurringInvoicesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z
    .object({
      action: z
        .string()
        .meta({
          description:
            'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description:
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
            }),
        )
        .exactOptional(),
    })
    .meta({ examples: [{ action: 'start', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }] }),
  response: z.object({ data: z.array(RecurringInvoiceSchema).exactOptional() }),
})

export const postApiV1RecurringInvoicesIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: RecurringInvoiceSchema.exactOptional() }),
})

export const getApiV1TasksHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['due_date|asc', 'id|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(TaskSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1TasksHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TaskRequestSchema,
  response: z.object({ data: TaskSchema.exactOptional() }),
})

export const getApiV1TasksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaskSchema.exactOptional() }),
})

export const putApiV1TasksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TaskRequestSchema,
  response: z.object({ data: TaskSchema.exactOptional() }),
})

export const deleteApiV1TasksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaskSchema.exactOptional() }),
})

export const getApiV1TasksIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaskSchema.exactOptional() }),
})

export const getApiV1TasksCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: TaskSchema.exactOptional() }),
})

export const postApiV1TasksBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(TaskSchema).exactOptional() }),
})

export const postApiV1TasksIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: TaskSchema.exactOptional() }),
})

export const postApiV1TasksSortHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: TaskSortRequestSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1DesignsSetDefaultHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: DesignDefaultRequestSchema,
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1QuotesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['number|asc', 'id|desc']] })
      .exactOptional(),
    status: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    created_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_deleted: z.stringbool().exactOptional(),
    filter_deleted_clients: z.string().exactOptional(),
    vendor_id: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    client_status: z.string().exactOptional(),
    number: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(QuoteSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1QuotesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: QuoteRequestSchema,
  response: z.object({ data: QuoteSchema.exactOptional() }),
})

export const getApiV1QuotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: QuoteSchema.exactOptional() }),
})

export const putApiV1QuotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: QuoteRequestSchema,
  response: z.object({ data: QuoteSchema.exactOptional() }),
})

export const deleteApiV1QuotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: QuoteSchema.exactOptional() }),
})

export const getApiV1QuotesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: QuoteSchema.exactOptional() }),
})

export const getApiV1QuotesCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: QuoteSchema.exactOptional() }),
})

export const postApiV1QuotesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z
    .object({
      action: z
        .string()
        .meta({
          description:
            'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description:
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
            }),
        )
        .exactOptional(),
    })
    .meta({ examples: [{ action: 'convert', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }] }),
  response: z.object({ data: z.array(QuoteSchema).exactOptional() }),
})

export const getApiV1QuotesIdActionHandler = defineHandler({
  param: z.object({ id: z.string(), action: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: QuoteSchema.exactOptional() }),
})

export const getApiV1QuoteInvitationKeyDownloadHandler = defineHandler({
  param: z.object({ invitation_key: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1QuotesIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: QuoteSchema.exactOptional() }),
})

export const getApiV1InvoicesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['number|asc', 'balance|desc']] })
      .exactOptional(),
    status: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    created_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_deleted: z.stringbool().exactOptional(),
    filter_deleted_clients: z.string().exactOptional(),
    vendor_id: z.string().exactOptional(),
    client_status: z.string().exactOptional(),
    number: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    without_deleted_clients: z.string().exactOptional(),
    overdue: z.string().exactOptional(),
    payable: z.string().exactOptional(),
    private_notes: z.string().exactOptional(),
    date: z.string().exactOptional(),
    date_range: z.string().exactOptional(),
    status_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(InvoiceSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1InvoicesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: InvoiceRequestSchema,
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const getApiV1InvoicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const putApiV1InvoicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: InvoiceRequestSchema,
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const deleteApiV1InvoicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const getApiV1InvoicesIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const getApiV1InvoicesCreateHandler = defineHandler({
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const postApiV1InvoicesBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z
    .object({
      email_type: z
        .string()
        .meta({
          description:
            'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
        })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description:
            'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description:
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
            }),
        )
        .exactOptional(),
    })
    .meta({
      examples: [{ action: 'bulk_download', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
    }),
  response: z.object({ data: z.array(InvoiceSchema).exactOptional() }),
})

export const getApiV1InvoicesIdActionHandler = defineHandler({
  param: z.object({ id: z.string(), action: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const getApiV1InvoiceInvitationKeyDownloadHandler = defineHandler({
  param: z.object({ invitation_key: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const getApiV1InvoicesIdDownloadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const getApiV1InvoicesIdDeliveryNoteHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1InvoicesIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const postApiV1InvoicesInvoicePaymentScheduleHandler = defineHandler({
  param: z.object({ invoice: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: InvoicePaymentScheduleRequestSchema,
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const deleteApiV1InvoicesInvoicePaymentScheduleHandler = defineHandler({
  param: z.object({ invoice: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: InvoiceSchema.exactOptional() }),
})

export const postApiV1InvoicesUpdateRemindersHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const getApiV1ProjectsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['name|asc', 'due_date|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(ProjectSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1ProjectsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ProjectRequestSchema,
  response: z.object({ data: ProjectSchema.exactOptional() }),
})

export const getApiV1ProjectsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ProjectSchema.exactOptional() }),
})

export const putApiV1ProjectsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ProjectRequestSchema,
  response: z.object({ data: ProjectSchema.exactOptional() }),
})

export const deleteApiV1ProjectsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ProjectSchema.exactOptional() }),
})

export const getApiV1ProjectsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ProjectSchema.exactOptional() }),
})

export const getApiV1ProjectsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ProjectSchema.exactOptional() }),
})

export const postApiV1ProjectsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(ProjectSchema).exactOptional() }),
})

export const postApiV1ProjectsIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: ProjectSchema.exactOptional() }),
})

export const getApiV1VendorsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['name|asc', 'id|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(VendorSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1VendorsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: VendorRequestSchema,
  response: z.object({ data: VendorSchema.exactOptional() }),
})

export const getApiV1VendorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: VendorSchema.exactOptional() }),
})

export const putApiV1VendorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: VendorRequestSchema,
  response: z.object({ data: VendorSchema.exactOptional() }),
})

export const deleteApiV1VendorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: VendorSchema.exactOptional() }),
})

export const getApiV1VendorsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: VendorSchema.exactOptional() }),
})

export const getApiV1VendorsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: VendorSchema.exactOptional() }),
})

export const postApiV1VendorsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(VendorSchema).exactOptional() }),
})

export const postApiV1VendorsIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: VendorSchema.exactOptional() }),
})

export const getApiV1PaymentsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['date|desc', 'amount|asc']] })
      .exactOptional(),
    status: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    created_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_deleted: z.stringbool().exactOptional(),
    filter_deleted_clients: z.string().exactOptional(),
    vendor_id: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    number: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(PaymentSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1PaymentsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    email_receipt: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: PaymentRequestSchema,
  response: z.object({ data: PaymentSchema.exactOptional() }),
})

export const getApiV1PaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PaymentSchema.exactOptional() }),
})

export const putApiV1PaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: PaymentRequestSchema,
  response: z.object({ data: PaymentSchema.exactOptional() }),
})

export const deleteApiV1PaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PaymentSchema.exactOptional() }),
})

export const getApiV1PaymentsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PaymentSchema.exactOptional() }),
})

export const getApiV1PaymentsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PaymentSchema.exactOptional() }),
})

export const postApiV1PaymentsRefundHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: PaymentSchema,
  response: z.object({ data: PaymentSchema.exactOptional() }),
})

export const postApiV1PaymentsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(PaymentSchema).exactOptional() }),
})

export const postApiV1PaymentsIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: PaymentSchema.exactOptional() }),
})

export const postApiV1EmailsClientHistoryClientHandler = defineHandler({
  param: z.object({ client: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.array(z.object({})),
})

export const postApiV1EmailsEntityHistoryHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: EntityEmailHistoryRequestSchema,
  response: z.array(z.object({})),
})

export const getApiV1ClientsHandler = defineHandler({
  query: z.object({
    include: z.string().exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['name|desc', 'balance|asc']] })
      .exactOptional(),
    status: z.string().exactOptional(),
    created_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_deleted: z.stringbool().exactOptional(),
    filter_deleted_clients: z.string().exactOptional(),
    name: z.string().exactOptional(),
    balance: z.string().exactOptional(),
    between_balance: z.string().exactOptional(),
    email: z.string().exactOptional(),
    id_number: z.string().exactOptional(),
    number: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    group: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(ClientSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1ClientsHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ClientRequestSchema,
  response: z.object({ data: ClientSchema.exactOptional() }),
})

export const getApiV1ClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ClientSchema.exactOptional() }),
})

export const putApiV1ClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ClientRequestSchema,
  response: z.object({ data: ClientSchema.exactOptional() }),
})

export const deleteApiV1ClientsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ClientSchema.exactOptional() }),
})

export const getApiV1ClientsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ClientSchema.exactOptional() }),
})

export const getApiV1ClientsCreateHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ClientSchema.exactOptional() }),
})

export const postApiV1ClientsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(ClientSchema).exactOptional() }),
})

export const postApiV1ClientsIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['POST'] })
      .exactOptional(),
    'documents[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'The file contents' })),
      )
      .meta({
        description:
          "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
        examples: [['@/path/to/document.pdf']],
      })
      .exactOptional(),
  }),
  response: z.object({ data: ClientSchema.exactOptional() }),
})

export const postApiV1ClientsIdPurgeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
    'x-api-password': z.string().meta({ examples: ['supersecretpassword'] }),
  }),
  response: z.object({ message: z.string().exactOptional() }),
})

export const postApiV1ClientsIdMergeableClientHashedIdMergeHandler = defineHandler({
  param: z.object({ id: z.string(), mergeable_client_hashed_id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
    'x-api-password': z.string().meta({ examples: ['supersecretpassword'] }),
  }),
})

export const postApiV1ClientStatementHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
    send_email: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    start_date: z
      .string()
      .meta({ description: 'The start date of the statement period - format Y-m-d' })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ description: 'The start date of the statement period - format Y-m-d' })
      .exactOptional(),
    client_id: z.string().meta({ description: 'The hashed ID of the client' }).exactOptional(),
    show_payments_table: z
      .boolean()
      .meta({ description: 'Flag which determines if the payments table is shown' })
      .exactOptional(),
    show_credits_table: z
      .boolean()
      .meta({ description: 'Flag which determines if the credits table is shown' })
      .exactOptional(),
    show_aging_table: z
      .boolean()
      .meta({ description: 'Flag which determines if the aging table is shown' })
      .exactOptional(),
  }),
})

export const postApiV1ReactivateEmailBounceIdHandler = defineHandler({
  param: z.object({ bounce_id: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1ClientsClientUpdateTaxDataHandler = defineHandler({
  param: z.object({ client: z.string() }),
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1ClientsClientDocumentsHandler = defineHandler({
  param: z.object({ client: z.string() }),
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(DocumentSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1ClientsClientShowSettingsHandler = defineHandler({
  param: z.object({ client: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    group_settings: z.array(z.object({})).exactOptional(),
    client_settings: z.array(z.object({})).exactOptional(),
  }),
})

export const getApiV1ClientsClientVatStatusHandler = defineHandler({
  param: z.object({ client: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ message: z.string().nullable().exactOptional() }),
})

export const getApiV1PurchaseOrdersHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['number|asc', 'date|desc']] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(PurchaseOrderSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1PurchaseOrdersHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: PurchaseOrderRequestSchema,
  response: z.object({ data: PurchaseOrderSchema.exactOptional() }),
})

export const getApiV1PurchaseOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PurchaseOrderSchema.exactOptional() }),
})

export const putApiV1PurchaseOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: PurchaseOrderRequestSchema,
  response: z.object({ data: PurchaseOrderSchema.exactOptional() }),
})

export const deleteApiV1PurchaseOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PurchaseOrderSchema.exactOptional() }),
})

export const getApiV1PurchaseOrdersIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PurchaseOrderSchema.exactOptional() }),
})

export const getApiV1PurchaseOrdersCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PurchaseOrderSchema.exactOptional() }),
})

export const postApiV1PurchaseOrdersBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: GenericBulkActionSchema,
  response: z.object({ data: z.array(PurchaseOrderSchema).exactOptional() }),
})

export const getApiV1PurchaseOrdersIdActionHandler = defineHandler({
  param: z.object({ id: z.string(), action: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: PurchaseOrderSchema.exactOptional() }),
})

export const postApiV1PurchaseOrdersIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['PUT'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file().meta({ description: 'Array of binary documents for upload' })),
      )
      .exactOptional(),
  }),
  response: z.object({ data: PurchaseOrderSchema.exactOptional() }),
})

export const getApiV1PurchaseOrderInvitationKeyDownloadHandler = defineHandler({
  param: z.object({ invitation_key: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
})

export const postApiV1ChartsChartSummaryHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ChartDateRequestSchema,
  response: z
    .looseObject({ start_date: z.string().exactOptional(), end_date: z.string().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['start_date', 'end_date'].includes(key) || z.object({}).safeParse(value).success,
      ),
    ),
})

export const postApiV1ChartsEntityTotalsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: z.object({
    entity: z
      .enum([
        'clients',
        'invoices',
        'quotes',
        'credits',
        'payments',
        'recurring_invoices',
        'purchase_orders',
        'expenses',
        'recurring_expenses',
      ])
      .meta({
        description:
          'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
      }),
  }),
  response: z.object({
    data: z
      .record(
        z.string(),
        z.object({
          amount: z
            .string()
            .meta({ examples: ['123.45'] })
            .exactOptional(),
          count: z
            .int()
            .meta({ examples: [3] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postApiV1ChartsAnalyticsSummaryHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ChartDateRequestSchema,
  response: z
    .looseObject({ start_date: z.string().exactOptional(), end_date: z.string().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['start_date', 'end_date'].includes(key) || z.object({}).safeParse(value).success,
      ),
    ),
})

export const postApiV1ChartsAnalyticsTotalsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ChartDateRequestSchema,
  response: z
    .looseObject({
      currencies: z.record(z.string(), z.string()).exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) ||
          z.object({}).safeParse(value).success,
      ),
    ),
})

export const postApiV1ChartsCashflowForecastHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ChartForecastRequestSchema,
  response: z.object({
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    bucket_type: z.string().exactOptional(),
    buckets: z
      .array(
        z.object({
          period: z.string().exactOptional(),
          period_start: z.string().exactOptional(),
          period_end: z.string().exactOptional(),
          inflows: z.any().exactOptional(),
          outflows: z.any().exactOptional(),
          net: z.number().exactOptional(),
          weighted_net: z.number().exactOptional(),
          confidence: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    totals: z
      .object({
        total_inflows: z.number().exactOptional(),
        weighted_inflows: z.number().exactOptional(),
        total_outflows: z.number().exactOptional(),
        net: z.number().exactOptional(),
        weighted_net: z.number().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1ChartsClientPaymentAnalyticsHandler = defineHandler({
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ChartDateRequestSchema,
  response: z.object({
    company_summary: z
      .object({
        avg_payment_days: z.number().exactOptional(),
        stddev_payment_days: z.number().exactOptional(),
        total_invoices: z.number().exactOptional(),
        late_payment_ratio: z.number().exactOptional(),
      })
      .exactOptional(),
    thresholds: z
      .object({
        avg_days: z
          .object({ green: z.number().exactOptional(), yellow: z.number().exactOptional() })
          .exactOptional(),
        stddev: z
          .object({ green: z.number().exactOptional(), yellow: z.number().exactOptional() })
          .exactOptional(),
        late_rate: z
          .object({ green: z.number().exactOptional(), yellow: z.number().exactOptional() })
          .exactOptional(),
        data_points: z
          .object({ green: z.number().exactOptional(), yellow: z.number().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    clients: z.array(z.object({})).exactOptional(),
  }),
})

export const postApiV1ChartsProjectAnalyticsProjectHandler = defineHandler({
  param: z.object({ project: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ChartDateRequestSchema,
  response: z.object({
    budget_summary: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          client_id: z.string().exactOptional(),
          budgeted_hours: z.number().exactOptional(),
          current_hours: z.number().exactOptional(),
          task_rate: z.number().exactOptional(),
          due_date: z.any().nullable().exactOptional(),
          total_tasks: z.number().exactOptional(),
          invoiced_tasks: z.number().exactOptional(),
          uninvoiced_tasks: z.number().exactOptional(),
          running_tasks: z.number().exactOptional(),
          utilization: z.number().exactOptional(),
          hours_remaining: z.number().exactOptional(),
          budgeted_amount: z.number().exactOptional(),
          actual_amount: z.number().exactOptional(),
          remaining_budget: z.number().exactOptional(),
          budget_utilization: z.number().exactOptional(),
          currency_id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    budget_vs_actual: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          budgeted_amount: z.number().exactOptional(),
          actual_amount: z.number().exactOptional(),
          labor_value: z.number().exactOptional(),
          expense_amount: z.number().exactOptional(),
          remaining_budget: z.number().exactOptional(),
          budget_utilization: z.number().exactOptional(),
          currency_id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    estimated_vs_logged_hours: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          estimated_hours: z.number().exactOptional(),
          logged_hours: z.number().exactOptional(),
          billable_hours: z.number().exactOptional(),
          remaining_hours: z.number().exactOptional(),
          task_estimated_hours: z.number().exactOptional(),
          remaining_estimated_hours: z.number().exactOptional(),
          unestimated_active_task_count: z.number().exactOptional(),
          active_tasks_over_estimate_count: z.number().exactOptional(),
          utilization: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    invoice_progress: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          completion_percentage: z.number().exactOptional(),
          work_value: z.number().exactOptional(),
          invoiced_amount: z.number().exactOptional(),
          paid_amount: z.number().exactOptional(),
          outstanding_amount: z.number().exactOptional(),
          unbilled_amount: z.number().exactOptional(),
          invoice_progress: z.number().exactOptional(),
          paid_progress: z.number().exactOptional(),
          currency_id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    forecast_completion: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          average_daily_velocity: z.number().exactOptional(),
          remaining_hours: z.number().exactOptional(),
          forecast_finish_date: z.string().exactOptional(),
          due_date: z.any().nullable().exactOptional(),
          schedule_variance_days: z.any().nullable().exactOptional(),
        }),
      )
      .exactOptional(),
    project_health: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          health_score: z.number().exactOptional(),
          health_status: z.string().exactOptional(),
          indicators: z.any().exactOptional(),
        }),
      )
      .exactOptional(),
    team_contribution: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          team_contribution: z.array(z.object({})).exactOptional(),
        }),
      )
      .exactOptional(),
    time_distribution: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          time_distribution: z.array(z.object({})).exactOptional(),
        }),
      )
      .exactOptional(),
    unbilled_hours: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          unbilled_hours: z.number().exactOptional(),
          unbilled_amount: z.number().exactOptional(),
          uninvoiced_tasks: z.number().exactOptional(),
          currency_id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    velocity_trend: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          velocity_trend: z.array(z.object({})).exactOptional(),
        }),
      )
      .exactOptional(),
    timeline_variance: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          due_date: z.any().nullable().exactOptional(),
          forecast_finish_date: z.string().exactOptional(),
          completion_percentage: z.number().exactOptional(),
          ideal_progress_percentage: z.any().nullable().exactOptional(),
          schedule_variance_days: z.any().nullable().exactOptional(),
        }),
      )
      .exactOptional(),
    expense_breakdown: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          expense_breakdown: z.array(z.object({})).exactOptional(),
        }),
      )
      .exactOptional(),
    cumulative_spend: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          cumulative_spend: z.array(z.object({})).exactOptional(),
        }),
      )
      .exactOptional(),
    profitability: z
      .array(
        z.object({
          project_id: z.string().exactOptional(),
          project_name: z.string().exactOptional(),
          client_id: z.string().exactOptional(),
          invoiced_amount: z.number().exactOptional(),
          expense_amount: z.number().exactOptional(),
          net_margin: z.number().exactOptional(),
          margin_ratio: z.number().exactOptional(),
          currency_id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    metadata: z
      .object({
        project_count: z.number().exactOptional(),
        include_drafts: z.boolean().exactOptional(),
        generated_at: z.string().exactOptional(),
        can_view_financials: z.boolean().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1ChartsProjectBurnupProjectHandler = defineHandler({
  param: z.object({ project: z.string() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ProjectBurnupRequestSchema,
  response: z.object({
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    bucket_type: z.string().exactOptional(),
    project: z
      .object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        due_date: z.any().nullable().exactOptional(),
        budgeted_hours: z.number().exactOptional(),
        task_estimated_hours: z.number().exactOptional(),
        task_rate: z.number().exactOptional(),
        budgeted_amount: z.number().exactOptional(),
        currency_id: z.string().exactOptional(),
      })
      .exactOptional(),
    markers: z
      .object({
        due_date: z.any().nullable().exactOptional(),
        budgeted_hours: z.number().exactOptional(),
        task_estimated_hours: z.number().exactOptional(),
        budgeted_amount: z.number().exactOptional(),
      })
      .exactOptional(),
    series: z
      .array(
        z.object({
          period: z.string().exactOptional(),
          date: z.string().exactOptional(),
          period_start: z.string().exactOptional(),
          period_end: z.string().exactOptional(),
          logged_hours: z.number().exactOptional(),
          billable_hours: z.number().exactOptional(),
          task_value: z.number().exactOptional(),
          invoiced_amount: z.number().exactOptional(),
          paid_to_date: z.number().exactOptional(),
          outstanding_amount: z.number().exactOptional(),
          expense_amount: z.number().exactOptional(),
          net_invoiced_amount: z.number().exactOptional(),
          net_paid_amount: z.number().exactOptional(),
          task_log_count: z.number().exactOptional(),
          invoice_count: z.number().exactOptional(),
          expense_count: z.number().exactOptional(),
          cumulative_logged_hours: z.number().exactOptional(),
          cumulative_billable_hours: z.number().exactOptional(),
          cumulative_task_value: z.number().exactOptional(),
          cumulative_invoiced_amount: z.number().exactOptional(),
          cumulative_paid_to_date: z.number().exactOptional(),
          cumulative_outstanding_amount: z.number().exactOptional(),
          cumulative_expense_amount: z.number().exactOptional(),
          cumulative_net_invoiced_amount: z.number().exactOptional(),
          cumulative_net_paid_amount: z.number().exactOptional(),
          budgeted_hours: z.number().exactOptional(),
          task_estimated_hours: z.number().exactOptional(),
          budgeted_amount: z.number().exactOptional(),
          ideal_hours: z.number().exactOptional(),
          ideal_amount: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    totals: z
      .object({
        logged_hours: z.number().exactOptional(),
        billable_hours: z.number().exactOptional(),
        task_value: z.number().exactOptional(),
        invoiced_amount: z.number().exactOptional(),
        paid_to_date: z.number().exactOptional(),
        outstanding_amount: z.number().exactOptional(),
        expense_amount: z.number().exactOptional(),
        net_invoiced_amount: z.number().exactOptional(),
        net_paid_amount: z.number().exactOptional(),
      })
      .exactOptional(),
    metadata: z
      .object({
        can_view_financials: z.boolean().exactOptional(),
        unestimated_task_count: z.number().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1ProductsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['product_key|asc', 'id|desc']] })
      .exactOptional(),
    status: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    created_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_deleted: z.stringbool().exactOptional(),
    filter_deleted_clients: z.string().exactOptional(),
    vendor_id: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    product_key: z.string().exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({
    data: z.array(ProductSchema).exactOptional(),
    meta: MetaSchema.exactOptional(),
  }),
})

export const postApiV1ProductsHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ProductRequestSchema,
  response: z.object({ data: ProductSchema.exactOptional() }),
})

export const getApiV1ProductsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ProductSchema.exactOptional() }),
})

export const putApiV1ProductsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ProductRequestSchema,
  response: z.object({ data: ProductSchema.exactOptional() }),
})

export const deleteApiV1ProductsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ProductSchema.exactOptional() }),
})

export const getApiV1ProductsIdEditHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ProductSchema.exactOptional() }),
})

export const getApiV1ProductsCreateHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['first_load'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  response: z.object({ data: ProductSchema.exactOptional() }),
})

export const postApiV1ProductsBulkHandler = defineHandler({
  query: z.object({
    index: z
      .string()
      .meta({ examples: ['user'] })
      .exactOptional(),
  }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  json: ProductBulkActionSchema,
  response: z.object({ data: z.array(ProductSchema).exactOptional() }),
})

export const postApiV1ProductsIdUploadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ include: z.string().exactOptional() }),
  header: z.object({
    'x-api-token': z.string().meta({ examples: ['TOKEN'] }),
    'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }),
  }),
  form: z.object({
    _method: z
      .string()
      .meta({ examples: ['POST'] })
      .exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()),
      )
      .exactOptional(),
  }),
  response: z.object({ data: ProductSchema.exactOptional() }),
})

export const getWebcronHandler = defineHandler({
  header: z.object({ 'x-requested-with': z.string().meta({ examples: ['XMLHttpRequest'] }) }),
})
