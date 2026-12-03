import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CreditPaymentableSchema = v.partial(
  v.object({
    credit_id: v.pipe(
      v.string(),
      v.description('The credit hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    amount: v.pipe(v.string(), v.description('The credit amount'), v.metadata({ examples: ['2'] })),
  }),
)

export type CreditPaymentable = v.InferOutput<typeof CreditPaymentableSchema>

export const GenericReportSchemaSchema = v.partial(
  v.object({
    date_range: v.pipe(
      v.string(),
      v.description('The string representation of the date range of data to be returned'),
      v.metadata({ examples: ['last7'] }),
    ),
    date_key: v.pipe(
      v.string(),
      v.description('The date column to search between.'),
      v.metadata({ examples: ['created_at'] }),
    ),
    start_date: v.pipe(
      v.string(),
      v.description('The start date to search between'),
      v.metadata({ examples: ['2000-10-31'] }),
    ),
    end_date: v.pipe(
      v.string(),
      v.description('The end date to search between'),
      v.metadata({ examples: ['2'] }),
    ),
    report_keys: v.array(
      v.pipe(
        v.string(),
        v.description('Array of Keys to export'),
        v.metadata({ examples: ["['name','date']"] }),
      ),
    ),
  }),
)

export type GenericReportSchema = v.InferOutput<typeof GenericReportSchemaSchema>

export const DocumentSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The document hashed id'),
      v.metadata({ examples: ['AS3df3A'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: [''] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: [''] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The project associated with this document'),
      v.metadata({ examples: [''] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The vendor associated with this documents'),
      v.metadata({ examples: [''] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The document name'),
      v.metadata({ examples: ['Beauty'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The document url'),
      v.metadata({ examples: ['Beauty'] }),
    ),
    preview: v.pipe(
      v.string(),
      v.description('The document preview url'),
      v.metadata({ examples: ['Beauty'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The document type'),
      v.metadata({ examples: ['Beauty'] }),
    ),
    disk: v.pipe(
      v.string(),
      v.description('The document disk'),
      v.metadata({ examples: ['Beauty'] }),
    ),
    hash: v.pipe(
      v.string(),
      v.description('The document hashed'),
      v.metadata({ examples: ['Beauty'] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Flag to determine if the document is deleted'),
      v.metadata({ examples: [true] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Flag to determine if the document is a default doc'),
      v.metadata({ examples: [true] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the document was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The image height in pixels, 0 for other files'),
    ),
    is_public: v.pipe(
      v.boolean(),
      v.description(
        'Whether the document is shared with the client in the client portal and on the PDF. Defaults to the documents_public_by_default setting',
      ),
    ),
    link: v.pipe(v.string(), v.description('The URL to download the document')),
    size: v.pipe(v.pipe(v.number(), v.integer()), v.description('The file size in bytes')),
    width: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The image width in pixels, 0 for other files'),
    ),
    documentable_id: v.pipe(
      v.string(),
      v.description('The hashed id of the record the document is attached to'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    documentable_type: v.pipe(
      v.string(),
      v.description('The type of the record the document is attached to, in snake case'),
      v.metadata({ examples: ['invoice'] }),
    ),
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const GroupSettingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The group setting hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the group'),
      v.metadata({ examples: ['A groupies group'] }),
    ),
    settings: v.pipe(
      v.object({}),
      v.description('The settings object'),
      v.metadata({ examples: [{}] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the group setting was created, as a Unix timestamp in seconds'),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the group setting'),
    ),
    is_deleted: v.pipe(v.boolean(), v.description('Whether the group setting has been deleted')),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the group setting was last changed, as a Unix timestamp in seconds'),
    ),
  }),
)

export type GroupSetting = v.InferOutput<typeof GroupSettingSchema>

export const InvoicePaymentableSchema = v.partial(
  v.object({
    invoice_id: v.pipe(
      v.string(),
      v.description('______'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    amount: v.pipe(v.string(), v.description('______'), v.metadata({ examples: ['2'] })),
  }),
)

export type InvoicePaymentable = v.InferOutput<typeof InvoicePaymentableSchema>

export const TaskSchedulerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The scheduled task hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name the user gave the scheduled task'),
      v.metadata({ examples: ['Monthly statements'] }),
    ),
    frequency_id: v.pipe(
      v.string(),
      v.description(
        'How often the task runs, as a frequency id string: 1 daily, 2 weekly, 3 every two weeks, 4 every four weeks, 5 monthly, 6 every two months, 7 every three months, 8 every four months, 9 every six months, 10 yearly, 11 every two years, 12 every three years',
      ),
      v.metadata({ examples: ['5'] }),
    ),
    next_run: v.pipe(
      v.string(),
      v.description('The next date the task runs (YYYY-MM-DD), in the company time zone'),
      v.metadata({ examples: ['2030-01-01'] }),
    ),
    template: v.pipe(
      v.string(),
      v.description(
        'What the task does: email_statement, email_record, email_report, invoice_outstanding_tasks or payment_schedule',
      ),
      v.metadata({ examples: ['client_statement'] }),
    ),
    is_paused: v.pipe(
      v.boolean(),
      v.description('Whether the task is paused and skipped until it is resumed'),
      v.metadata({ examples: [false] }),
    ),
    parameters: v.pipe(
      v.any(),
      v.description(
        'The options for the template, for example clients, date_range and entity for email_statement, or report_name for email_report',
      ),
    ),
    remaining_cycles: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of runs left, -1 for endless'),
      v.metadata({ examples: [-1] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Whether the scheduled task has been deleted'),
      v.metadata({ examples: [false], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the scheduled task was last changed, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the scheduled task was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the scheduled task was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
  }),
)

export type TaskScheduler = v.InferOutput<typeof TaskSchedulerSchema>

export const TaskSchedulerSchemaSchema = v.partial(
  v.object({
    paused: v.pipe(
      v.boolean(),
      v.description('The scheduler paused state'),
      v.metadata({ examples: [false] }),
    ),
    repeat_every: v.pipe(
      v.string(),
      v.description('Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)'),
      v.metadata({ examples: ['DAY'] }),
    ),
    start_from: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when we should start the scheduler, default is today'),
      v.metadata({ examples: [1652898504] }),
    ),
    job: v.pipe(
      v.string(),
      v.description('Job, we can find list of available jobs in Scheduler model'),
      v.metadata({ examples: ['create_credit_report'] }),
    ),
    date_range: v.pipe(
      v.string(),
      v.description('The string representation of the date range of data to be returned'),
      v.metadata({ examples: ['last7'] }),
    ),
    date_key: v.pipe(
      v.string(),
      v.description('The date column to search between.'),
      v.metadata({ examples: ['created_at'] }),
    ),
    start_date: v.pipe(
      v.string(),
      v.description('The start date to search between'),
      v.metadata({ examples: ['2022-10-31'] }),
    ),
    end_date: v.pipe(
      v.string(),
      v.description('The end date to search between'),
      v.metadata({ examples: ['2022-10-31'] }),
    ),
    report_keys: v.array(
      v.pipe(
        v.string(),
        v.description('Array of Keys to export'),
        v.metadata({ examples: ["['name','date']"] }),
      ),
    ),
  }),
)

export type TaskSchedulerSchema = v.InferOutput<typeof TaskSchedulerSchemaSchema>

export const UpdateTaskSchedulerSchemaSchema = v.partial(
  v.object({
    paused: v.pipe(
      v.boolean(),
      v.description('The scheduler paused state'),
      v.metadata({ examples: [false] }),
    ),
    repeat_every: v.pipe(
      v.string(),
      v.description('Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)'),
      v.metadata({ examples: ['DAY'] }),
    ),
    start_from: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when we should start the scheduler, default is today'),
      v.metadata({ examples: [1652898504] }),
    ),
    job: v.pipe(
      v.string(),
      v.description('Job, we can find list of available jobs in Scheduler model'),
      v.metadata({ examples: ['create_credit_report'] }),
    ),
    date_range: v.pipe(
      v.string(),
      v.description('The string representation of the date range of data to be returned'),
      v.metadata({ examples: ['last7'] }),
    ),
    date_key: v.pipe(
      v.string(),
      v.description('The date column to search between.'),
      v.metadata({ examples: ['created_at'] }),
    ),
    start_date: v.pipe(
      v.string(),
      v.description('The start date to search between'),
      v.metadata({ examples: ['2022-10-31'] }),
    ),
    end_date: v.pipe(
      v.string(),
      v.description('The end date to search between'),
      v.metadata({ examples: ['2022-10-31'] }),
    ),
  }),
)

export type UpdateTaskSchedulerSchema = v.InferOutput<typeof UpdateTaskSchedulerSchemaSchema>

export const UpdateJobForASchedulerSchemaSchema = v.partial(
  v.object({
    job: v.pipe(
      v.string(),
      v.description('Set action name, action names can be found in Scheduler Model'),
      v.metadata({ examples: ['create_client_report'] }),
    ),
  }),
)

export type UpdateJobForASchedulerSchema = v.InferOutput<typeof UpdateJobForASchedulerSchemaSchema>

export const TaskStatusSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The task status hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The task status name'),
      v.metadata({ examples: ['Backlog'] }),
    ),
    color: v.pipe(
      v.string(),
      v.description('The task status color - hex value'),
      v.metadata({ examples: ['#000000'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('A boolean flag determining if the task status has been deleted'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    status_order: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The sort order of the status, null when the statuses have not been sorted'),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const TaxRateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Thie hashed id of the tax'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
    rate: v.pipe(v.number(), v.description('The tax rate'), v.metadata({ examples: [10] })),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the tax has been deleted'),
      v.metadata({ examples: [true] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the tax rate was created, as a Unix timestamp in seconds'),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the tax rate was last changed, as a Unix timestamp in seconds'),
    ),
  }),
)

export type TaxRate = v.InferOutput<typeof TaxRateSchema>

export const TemplateSchema = v.partial(
  v.object({
    html: v.pipe(
      v.string(),
      v.description('The template HTML'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const AuthenticationErrorSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('These credentials do not match our records / Invalid Token'),
      v.metadata({ examples: ['These credentials do not match our records / Invalid Token'] }),
    ),
  }),
)

export type AuthenticationError = v.InferOutput<typeof AuthenticationErrorSchema>

export const ValidationErrorSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('The error message'),
      v.metadata({ examples: ['The given data was invalid.'] }),
    ),
    errors: v.partial(v.object({ value: v.array(v.string()) })),
  }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const AuthorizationErrorSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Insufficient permissions for this resource.'),
      v.metadata({ examples: ['Insufficient permissions for this resource.'] }),
    ),
    errors: v.partial(v.object({ value: v.array(v.string()) })),
  }),
)

export type AuthorizationError = v.InferOutput<typeof AuthorizationErrorSchema>

export const RateLimiterErrorSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Rate limit exceeded.'),
      v.metadata({ examples: ['Rate limit exceeded.'] }),
    ),
    errors: v.partial(v.object({ value: v.array(v.string()) })),
  }),
)

export type RateLimiterError = v.InferOutput<typeof RateLimiterErrorSchema>

export const InvalidInputErrorSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Invalid input'),
      v.metadata({ examples: ['Invalid input'] }),
    ),
    errors: v.partial(v.object({ value: v.array(v.string()) })),
  }),
)

export type InvalidInputError = v.InferOutput<typeof InvalidInputErrorSchema>

export const WebhookSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The subscription hashed id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    event_id: v.pipe(
      v.string(),
      v.description('The subscription event id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    target_url: v.pipe(
      v.string(),
      v.description('The api endpoint'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    format: v.pipe(v.string(), v.description('JSON or UBL'), v.metadata({ examples: ['JSON'] })),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    company_id: v.pipe(
      v.string(),
      v.description('The hashed id of the company the webhook belongs to'),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the webhook was created, as a Unix timestamp in seconds'),
    ),
    headers: v.pipe(
      v.union([v.record(v.string(), v.string()), v.pipe(v.array(v.any()), v.maxLength(0))]),
      v.description(
        'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
      ),
      v.metadata({ examples: [{ 'X-Custom-Header': 'value' }] }),
    ),
    is_deleted: v.pipe(v.boolean(), v.description('Whether the webhook has been deleted')),
    rest_method: v.pipe(
      v.string(),
      v.description('The HTTP method used to call the target URL, post or put'),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the webhook was last changed, as a Unix timestamp in seconds'),
    ),
    user_id: v.pipe(v.string(), v.description('The hashed id of the user who created the webhook')),
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const PaymentTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The payment type used to complete this payment'),
  v.metadata({ examples: ['1'] }),
)

export type PaymentType = v.InferOutput<typeof PaymentTypeSchema>

export const CurrencyTypeSchema = v.union([
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Available currency types:\n- 1: US Dollar\n- 2: British Pound\n- 3: Euro\n- 4: South African Rand\n- 5: Danish Krone\n- 6: Israeli Shekel\n- 7: Swedish Krona\n- 8: Kenyan Shilling\n- 9: Canadian Dollar\n- 10: Philippine Peso\n- 11: Indian Rupee\n- 12: Australian Dollar\n- 13: Singapore Dollar\n- 14: Norske Kroner\n- 15: New Zealand Dollar\n- 16: Vietnamese Dong\n- 17: Swiss Franc\n- 18: Guatemalan Quetzal\n- 19: Malaysian Ringgit\n- 20: Brazilian Real\n- 21: Thai Baht\n- 22: Nigerian Naira\n- 23: Argentine Peso\n- 24: Bangladeshi Taka\n- 25: United Arab Emirates Dirham\n- 26: Hong Kong Dollar\n- 27: Indonesian Rupiah\n- 28: Mexican Peso\n- 29: Egyptian Pound\n- 30: Colombian Peso\n- 31: West African Franc\n- 32: Chinese Renminbi\n- 33: Rwandan Franc\n- 34: Tanzanian Shilling\n- 35: Netherlands Antillean Guilder\n- 36: Trinidad and Tobago Dollar\n- 37: East Caribbean Dollar\n- 38: Ghanaian Cedi\n- 39: Bulgarian Lev\n- 40: Aruban Florin\n- 41: Turkish Lira\n- 42: Romanian New Leu\n- 43: Croatian Kuna\n- 44: Saudi Riyal\n- 45: Japanese Yen\n- 46: Maldivian Rufiyaa\n- 47: Costa Rican Colón\n- 48: Pakistani Rupee\n- 49: Polish Zloty\n- 50: Sri Lankan Rupee\n- 51: Czech Koruna\n- 52: Uruguayan Peso\n- 53: Namibian Dollar\n- 54: Tunisian Dinar\n- 55: Russian Ruble\n- 56: Mozambican Metical\n- 57: Omani Rial\n- 58: Ukrainian Hryvnia\n- 59: Macanese Pataca\n- 60: Taiwan New Dollar\n- 61: Dominican Peso\n- 62: Chilean Peso\n- 63: Icelandic Króna\n- 64: Papua New Guinean Kina\n- 65: Jordanian Dinar\n- 66: Myanmar Kyat\n- 67: Peruvian Sol\n- 68: Botswana Pula\n- 69: Hungarian Forint\n- 70: Ugandan Shilling\n- 71: Barbadian Dollar\n- 72: Brunei Dollar\n- 73: Georgian Lari\n- 74: Qatari Riyal\n- 75: Honduran Lempira\n- 76: Surinamese Dollar\n- 77: Bahraini Dinar\n- 78: Venezuelan Bolivars\n- 79: South Korean Won\n- 80: Moroccan Dirham\n- 81: Jamaican Dollar\n- 82: Angolan Kwanza\n- 83: Haitian Gourde\n- 84: Zambian Kwacha\n- 85: Nepalese Rupee\n- 86: CFP Franc\n- 87: Mauritian Rupee\n- 88: Cape Verdean Escudo\n- 89: Kuwaiti Dinar\n- 90: Algerian Dinar\n- 91: Macedonian Denar\n- 92: Fijian Dollar\n- 93: Bolivian Boliviano\n- 94: Albanian Lek\n- 95: Serbian Dinar\n- 96: Lebanese Pound\n- 97: Armenian Dram\n- 98: Azerbaijan Manat\n- 99: Bosnia and Herzegovina Convertible Mark\n- 100: Belarusian Ruble\n- 101: Gibraltar Pound\n- 102: Moldovan Leu\n- 103: Kazakhstani Tenge\n- 104: Ethiopian Birr\n- 105: Gambia Dalasi\n- 106: Paraguayan Guarani\n- 107: Malawi Kwacha\n- 108: Zimbabwean Dollar\n- 109: Cambodian Riel\n- 110: Vanuatu Vatu\n- 111: Cuban Peso\n- 112: Cayman Island Dollar\n- 113: Swazi lilangeni\n- 114: BZ Dollar\n- 115: Libyan Dinar\n- 116: Silver Troy Ounce\n- 117: Gold Troy Ounce\n- 118: Nicaraguan Córdoba\n- 119: Malagasy ariary\n- 120: Tongan Pa anga\n- 121: Lao kip\n- 122: Bhutan Ngultrum\n- 123: Mauritanian Ouguiya\n- 124: Bermudian Dollar\n- 125: Central African CFA Franc\n- 126: Congolese Franc\n- 127: Djiboutian Franc\n- 128: Eritrean Nakfa\n- 129: Falkland Islands Pound\n- 130: Guinean Franc\n- 131: Iraqi Dinar\n- 132: Lesotho Loti\n- 133: Mongolian Tugrik\n- 134: Seychellois Rupee\n- 135: Solomon Islands Dollar\n- 136: Somali Shilling\n- 137: South Sudanese Pound\n- 138: Sudanese Pound\n- 139: Tajikistani Somoni\n- 140: Turkmenistani Manat\n- 141: Uzbekistani Som\n- 142: Samoan Tala\n',
    ),
  ),
])

export type CurrencyType = v.InferOutput<typeof CurrencyTypeSchema>

export const LanguageTypeSchema = v.union([
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Available language types:\n- 1: English - United States\n- 2: Italian\n- 3: German\n- 4: French\n- 5: Portuguese - Brazilian\n- 6: Dutch\n- 7: Spanish\n- 8: Norwegian\n- 9: Danish\n- 10: Japanese\n- 11: Swedish\n- 12: Spanish - Spain\n- 13: French - Canada\n- 14: Lithuanian\n- 15: Polish\n- 16: Czech\n- 17: Croatian\n- 18: Albanian\n- 19: Greek\n- 20: English - United Kingdom\n- 21: Portuguese - Portugal\n- 22: Slovenian\n- 23: Finnish\n- 24: Romanian\n- 25: Turkish - Turkey\n- 26: Thai\n- 27: Macedonian\n- 28: Chinese - Taiwan\n- 29: Russian (Russia)\n- 30: Arabic\n- 31: Persian\n- 32: Latvian\n- 33: Serbian\n- 34: Slovak\n- 35: Estonian\n- 36: Bulgarian\n- 37: Hebrew\n- 38: Khmer\n- 39: Hungarian\n- 40: French - Swiss\n- 41: Lao\n- 42: Vietnamese\n',
    ),
  ),
])

export type LanguageType = v.InferOutput<typeof LanguageTypeSchema>

export const TimezoneTypeSchema = v.union([
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Available timezone types:\n- 1: Pacific/Midway\n- 2: Pacific/Pago_Pago\n- 3: Pacific/Honolulu\n- 4: America/Anchorage\n- 5: America/Los_Angeles\n- 6: America/Tijuana\n- 7: America/Phoenix\n- 8: America/Denver\n- 9: America/Chihuahua\n- 10: America/Mazatlan\n- 11: America/Mexico_City\n- 12: America/Monterrey\n- 13: America/Regina\n- 14: America/Chicago\n- 15: America/New_York\n- 16: America/Indiana/Indianapolis\n- 17: America/Bogota\n- 18: America/Lima\n- 19: America/Caracas\n- 20: America/Halifax\n- 21: America/La_Paz\n- 22: America/Santiago\n- 23: America/St_Johns\n- 24: America/Argentina/Buenos_Aires\n- 25: America/Godthab\n- 26: America/Sao_Paulo\n- 27: Atlantic/Stanley\n- 28: Atlantic/Azores\n- 29: Atlantic/Cape_Verde\n- 30: Africa/Casablanca\n- 31: Europe/Dublin\n- 32: Europe/Lisbon\n- 33: Europe/London\n- 34: Africa/Monrovia\n- 35: Europe/Amsterdam\n- 36: Europe/Belgrade\n- 37: Europe/Berlin\n- 38: Europe/Bratislava\n- 39: Europe/Brussels\n- 40: Europe/Budapest\n- 41: Europe/Copenhagen\n- 42: Europe/Ljubljana\n- 43: Europe/Madrid\n- 44: Europe/Paris\n- 45: Europe/Prague\n- 46: Europe/Rome\n- 47: Europe/Sarajevo\n- 48: Europe/Skopje\n- 49: Europe/Stockholm\n- 50: Europe/Vienna\n- 51: Europe/Warsaw\n- 52: Europe/Zagreb\n- 53: Europe/Athens\n- 54: Europe/Bucharest\n- 55: Africa/Cairo\n- 56: Africa/Harare\n- 57: Europe/Helsinki\n- 58: Asia/Jerusalem\n- 59: Europe/Kyiv\n- 60: Europe/Minsk\n- 61: Europe/Riga\n- 62: Europe/Sofia\n- 63: Europe/Tallinn\n- 64: Europe/Vilnius\n- 65: Europe/Istanbul\n- 66: Asia/Baghdad\n- 67: Asia/Kuwait\n- 68: Africa/Nairobi\n- 69: Asia/Riyadh\n- 70: Asia/Tehran\n- 71: Europe/Moscow\n- 72: Asia/Baku\n- 73: Europe/Volgograd\n- 74: Asia/Muscat\n- 75: Asia/Tbilisi\n- 76: Asia/Yerevan\n- 77: Asia/Kabul\n- 78: Asia/Karachi\n- 79: Asia/Tashkent\n- 80: Asia/Kolkata\n- 81: Asia/Kathmandu\n- 82: Asia/Yekaterinburg\n- 83: Asia/Almaty\n- 84: Asia/Dhaka\n- 85: Asia/Novosibirsk\n- 86: Asia/Bangkok\n- 87: Asia/Ho_Chi_Minh\n- 88: Asia/Jakarta\n- 89: Asia/Krasnoyarsk\n- 90: Asia/Chongqing\n- 91: Asia/Hong_Kong\n- 92: Asia/Kuala_Lumpur\n- 93: Australia/Perth\n- 94: Asia/Singapore\n- 95: Asia/Taipei\n- 96: Asia/Ulaanbaatar\n- 97: Asia/Urumqi\n- 98: Asia/Irkutsk\n- 99: Asia/Seoul\n- 100: Asia/Tokyo\n- 101: Australia/Adelaide\n- 102: Australia/Darwin\n- 103: Asia/Yakutsk\n- 104: Australia/Brisbane\n- 110: Australia/Sydney\n- 106: Pacific/Guam\n- 107: Australia/Hobart\n- 108: Australia/Melbourne\n- 109: Pacific/Port_Moresby\n- 111: Asia/Vladivostok\n- 112: Asia/Magadan\n- 113: Pacific/Auckland\n- 114: Pacific/Fiji\n- 115: Asia/Dubai\n',
    ),
  ),
])

export type TimezoneType = v.InferOutput<typeof TimezoneTypeSchema>

export const CountryTypeSchema = v.union([
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Available country types:\n- 4: Afghanistan (AF/AFG)\n- 8: Albania (AL/ALB)\n- 10: Antarctica (AQ/ATA)\n- 12: Algeria (DZ/DZA)\n- 16: American Samoa (AS/ASM)\n- 20: Andorra (AD/AND)\n- 24: Angola (AO/AGO)\n- 28: Antigua and Barbuda (AG/ATG)\n- 31: Azerbaijan (AZ/AZE)\n- 32: Argentina (AR/ARG)\n- 36: Australia (AU/AUS)\n- 40: Austria (AT/AUT)\n- 44: Bahamas (BS/BHS)\n- 48: Bahrain (BH/BHR)\n- 50: Bangladesh (BD/BGD)\n- 51: Armenia (AM/ARM)\n- 52: Barbados (BB/BRB)\n- 56: Belgium (BE/BEL)\n- 60: Bermuda (BM/BMU)\n- 64: Bhutan (BT/BTN)\n- 68: Bolivia, Plurinational State of (BO/BOL)\n- 70: Bosnia and Herzegovina (BA/BIH)\n- 72: Botswana (BW/BWA)\n- 74: Bouvet Island (BV/BVT)\n- 76: Brazil (BR/BRA)\n- 84: Belize (BZ/BLZ)\n- 86: British Indian Ocean Territory (IO/IOT)\n- 90: Solomon Islands (SB/SLB)\n- 92: Virgin Islands, British (VG/VGB)\n- 96: Brunei Darussalam (BN/BRN)\n- 100: Bulgaria (BG/BGR)\n- 104: Myanmar (MM/MMR)\n- 108: Burundi (BI/BDI)\n- 112: Belarus (BY/BLR)\n- 116: Cambodia (KH/KHM)\n- 120: Cameroon (CM/CMR)\n- 124: Canada (CA/CAN)\n- 132: Cape Verde (CV/CPV)\n- 136: Cayman Islands (KY/CYM)\n- 140: Central African Republic (CF/CAF)\n- 144: Sri Lanka (LK/LKA)\n- 148: Chad (TD/TCD)\n- 152: Chile (CL/CHL)\n- 156: China (CN/CHN)\n- 158: Taiwan (TW/TWN)\n- 162: Christmas Island (CX/CXR)\n- 166: Cocos (Keeling) Islands (CC/CCK)\n- 170: Colombia (CO/COL)\n- 174: Comoros (KM/COM)\n- 175: Mayotte (YT/MYT)\n- 178: Congo (CG/COG)\n- 180: Congo, the Democratic Republic of the (CD/COD)\n- 184: Cook Islands (CK/COK)\n- 188: Costa Rica (CR/CRI)\n- 191: Croatia (HR/HRV)\n- 192: Cuba (CU/CUB)\n- 196: Cyprus (CY/CYP)\n- 203: Czech Republic (CZ/CZE)\n- 204: Benin (BJ/BEN)\n- 208: Denmark (DK/DNK)\n- 212: Dominica (DM/DMA)\n- 214: Dominican Republic (DO/DOM)\n- 218: Ecuador (EC/ECU)\n- 222: El Salvador (SV/SLV)\n- 226: Equatorial Guinea (GQ/GNQ)\n- 231: Ethiopia (ET/ETH)\n- 232: Eritrea (ER/ERI)\n- 233: Estonia (EE/EST)\n- 234: Faroe Islands (FO/FRO)\n- 238: Falkland Islands (Malvinas) (FK/FLK)\n- 239: South Georgia and the South Sandwich Islands (GS/SGS)\n- 242: Fiji (FJ/FJI)\n- 246: Finland (FI/FIN)\n- 248: Åland Islands (AX/ALA)\n- 250: France (FR/FRA)\n- 254: French Guiana (GF/GUF)\n- 258: French Polynesia (PF/PYF)\n- 260: French Southern Territories (TF/ATF)\n- 262: Djibouti (DJ/DJI)\n- 266: Gabon (GA/GAB)\n- 268: Georgia (GE/GEO)\n- 270: Gambia (GM/GMB)\n- 275: Palestine (PS/PSE)\n- 276: Germany (DE/DEU)\n- 288: Ghana (GH/GHA)\n- 292: Gibraltar (GI/GIB)\n- 296: Kiribati (KI/KIR)\n- 300: Greece (GR/GRC)\n- 304: Greenland (GL/GRL)\n- 308: Grenada (GD/GRD)\n- 312: Guadeloupe (GP/GLP)\n- 316: Guam (GU/GUM)\n- 320: Guatemala (GT/GTM)\n- 324: Guinea (GN/GIN)\n- 328: Guyana (GY/GUY)\n- 332: Haiti (HT/HTI)\n- 334: Heard Island and McDonald Islands (HM/HMD)\n- 336: Holy See (Vatican City State) (VA/VAT)\n- 340: Honduras (HN/HND)\n- 344: Hong Kong (HK/HKG)\n- 348: Hungary (HU/HUN)\n- 352: Iceland (IS/ISL)\n- 356: India (IN/IND)\n- 360: Indonesia (ID/IDN)\n- 364: Iran, Islamic Republic of (IR/IRN)\n- 368: Iraq (IQ/IRQ)\n- 372: Ireland (IE/IRL)\n- 376: Israel (IL/ISR)\n- 380: Italy (IT/ITA)\n- 384: Côte d'Ivoire (CI/CIV)\n- 388: Jamaica (JM/JAM)\n- 392: Japan (JP/JPN)\n- 398: Kazakhstan (KZ/KAZ)\n- 400: Jordan (JO/JOR)\n- 404: Kenya (KE/KEN)\n- 408: Korea, Democratic People's Republic of (KP/PRK)\n- 410: Korea, Republic of (KR/KOR)\n- 414: Kuwait (KW/KWT)\n- 417: Kyrgyzstan (KG/KGZ)\n- 418: Lao People's Democratic Republic (LA/LAO)\n- 422: Lebanon (LB/LBN)\n- 426: Lesotho (LS/LSO)\n- 428: Latvia (LV/LVA)\n- 430: Liberia (LR/LBR)\n- 434: Libya (LY/LBY)\n- 438: Liechtenstein (LI/LIE)\n- 440: Lithuania (LT/LTU)\n- 442: Luxembourg (LU/LUX)\n- 446: Macao (MO/MAC)\n- 450: Madagascar (MG/MDG)\n- 454: Malawi (MW/MWI)\n- 458: Malaysia (MY/MYS)\n- 462: Maldives (MV/MDV)\n- 466: Mali (ML/MLI)\n- 470: Malta (MT/MLT)\n- 474: Martinique (MQ/MTQ)\n- 478: Mauritania (MR/MRT)\n- 480: Mauritius (MU/MUS)\n- 484: Mexico (MX/MEX)\n- 492: Monaco (MC/MCO)\n- 496: Mongolia (MN/MNG)\n- 498: Moldova, Republic of (MD/MDA)\n- 499: Montenegro (ME/MNE)\n- 500: Montserrat (MS/MSR)\n- 504: Morocco (MA/MAR)\n- 508: Mozambique (MZ/MOZ)\n- 512: Oman (OM/OMN)\n- 516: Namibia (NA/NAM)\n- 520: Nauru (NR/NRU)\n- 524: Nepal (NP/NPL)\n- 528: Netherlands (NL/NLD)\n- 531: Curaçao (CW/CUW)\n- 533: Aruba (AW/ABW)\n- 534: Sint Maarten (Dutch part) (SX/SXM)\n- 535: Bonaire, Sint Eustatius and Saba (BQ/BES)\n- 540: New Caledonia (NC/NCL)\n- 548: Vanuatu (VU/VUT)\n- 554: New Zealand (NZ/NZL)\n- 558: Nicaragua (NI/NIC)\n- 562: Niger (NE/NER)\n- 566: Nigeria (NG/NGA)\n- 570: Niue (NU/NIU)\n- 574: Norfolk Island (NF/NFK)\n- 578: Norway (NO/NOR)\n- 580: Northern Mariana Islands (MP/MNP)\n- 581: United States Minor Outlying Islands (UM/UMI)\n- 583: Micronesia, Federated States of (FM/FSM)\n- 584: Marshall Islands (MH/MHL)\n- 585: Palau (PW/PLW)\n- 586: Pakistan (PK/PAK)\n- 591: Panama (PA/PAN)\n- 598: Papua New Guinea (PG/PNG)\n- 600: Paraguay (PY/PRY)\n- 604: Peru (PE/PER)\n- 608: Philippines (PH/PHL)\n- 612: Pitcairn (PN/PCN)\n- 616: Poland (PL/POL)\n- 620: Portugal (PT/PRT)\n- 624: Guinea-Bissau (GW/GNB)\n- 626: Timor-Leste (TL/TLS)\n- 630: Puerto Rico (PR/PRI)\n- 634: Qatar (QA/QAT)\n- 638: Réunion (RE/REU)\n- 642: Romania (RO/ROU)\n- 643: Russian Federation (RU/RUS)\n- 646: Rwanda (RW/RWA)\n- 652: Saint Barthélemy (BL/BLM)\n- 654: Saint Helena, Ascension and Tristan da Cunha (SH/SHN)\n- 659: Saint Kitts and Nevis (KN/KNA)\n- 660: Anguilla (AI/AIA)\n- 662: Saint Lucia (LC/LCA)\n- 663: Saint Martin (French part) (MF/MAF)\n- 666: Saint Pierre and Miquelon (PM/SPM)\n- 670: Saint Vincent and the Grenadines (VC/VCT)\n- 674: San Marino (SM/SMR)\n- 678: Sao Tome and Principe (ST/STP)\n- 682: Saudi Arabia (SA/SAU)\n- 686: Senegal (SN/SEN)\n- 688: Serbia (RS/SRB)\n- 690: Seychelles (SC/SYC)\n- 694: Sierra Leone (SL/SLE)\n- 702: Singapore (SG/SGP)\n- 703: Slovakia (SK/SVK)\n- 704: Viet Nam (VN/VNM)\n- 705: Slovenia (SI/SVN)\n- 706: Somalia (SO/SOM)\n- 710: South Africa (ZA/ZAF)\n- 716: Zimbabwe (ZW/ZWE)\n- 724: Spain (ES/ESP)\n- 728: South Sudan (SS/SSD)\n- 729: Sudan (SD/SDN)\n- 732: Western Sahara (EH/ESH)\n- 740: Suriname (SR/SUR)\n- 744: Svalbard and Jan Mayen (SJ/SJM)\n- 748: Swaziland (SZ/SWZ)\n- 752: Sweden (SE/SWE)\n- 756: Switzerland (CH/CHE)\n- 760: Syrian Arab Republic (SY/SYR)\n- 762: Tajikistan (TJ/TJK)\n- 764: Thailand (TH/THA)\n- 768: Togo (TG/TGO)\n- 772: Tokelau (TK/TKL)\n- 776: Tonga (TO/TON)\n- 780: Trinidad and Tobago (TT/TTO)\n- 784: United Arab Emirates (AE/ARE)\n- 788: Tunisia (TN/TUN)\n- 792: Turkey (TR/TUR)\n- 795: Turkmenistan (TM/TKM)\n- 796: Turks and Caicos Islands (TC/TCA)\n- 798: Tuvalu (TV/TUV)\n- 800: Uganda (UG/UGA)\n- 804: Ukraine (UA/UKR)\n- 807: Macedonia, the former Yugoslav Republic of (MK/MKD)\n- 818: Egypt (EG/EGY)\n- 826: United Kingdom (GB/GBR)\n- 831: Guernsey (GG/GGY)\n- 832: Jersey (JE/JEY)\n- 833: Isle of Man (IM/IMN)\n- 834: Tanzania, United Republic of (TZ/TZA)\n- 840: United States (US/USA)\n- 850: Virgin Islands, U.S. (VI/VIR)\n- 854: Burkina Faso (BF/BFA)\n- 858: Uruguay (UY/URY)\n- 860: Uzbekistan (UZ/UZB)\n- 862: Venezuela, Bolivarian Republic of (VE/VEN)\n- 876: Wallis and Futuna (WF/WLF)\n- 882: Samoa (WS/WSM)\n- 887: Yemen (YE/YEM)\n- 894: Zambia (ZM/ZMB)\n",
    ),
  ),
])

export type CountryType = v.InferOutput<typeof CountryTypeSchema>

export const PaginationSchema = v.partial(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of items'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of items per page'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    per_page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of items per page'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    current_page: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The current page number'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    total_pages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of pages'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
    links: v.pipe(
      v.object({}),
      v.description('The pagination links'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const MetaSchema = v.partial(v.object({ pagination: PaginationSchema }))

export type Meta = v.InferOutput<typeof MetaSchema>

export const TaskRequestSchema = v.object({
  description: v.pipe(
    v.string(),
    v.description('Task description'),
    v.metadata({ examples: ['Complete project documentation'] }),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed ID of the client'),
      v.metadata({ examples: ['D2J234DFA'] }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed ID of the project'),
      v.metadata({ examples: ['P2J234DFA'] }),
    ),
  ),
  time_log: v.optional(
    v.pipe(
      v.string(),
      v.description('Time logged for the task'),
      v.metadata({ examples: ['2.5'] }),
    ),
  ),
  status_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Status ID of the task'),
      v.metadata({ examples: [1] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 1'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 2'),
      v.metadata({ examples: ['Custom value 2'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 3'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 4'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
  ),
  is_deleted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the task is deleted'),
      v.metadata({ examples: [false] }),
    ),
  ),
  archived_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when task was archived'),
      v.metadata({ examples: [1640995200] }),
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Due date for the task'),
      v.metadata({ examples: ['2024-01-31'] }),
    ),
  ),
  estimated_duration: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Estimated duration for the task in seconds'),
      v.metadata({ examples: [7200] }),
    ),
  ),
  priority: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Priority level of the task'),
      v.metadata({ examples: [1] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  ),
})

export type TaskRequest = v.InferOutput<typeof TaskRequestSchema>

export const LocationRequestSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The location name'),
      v.metadata({ examples: ['Warehouse A'] }),
    ),
    address1: v.pipe(
      v.string(),
      v.description('The first line of the address'),
      v.metadata({ examples: ['123 Business Street'] }),
    ),
    address2: v.pipe(
      v.string(),
      v.description('The second line of the address'),
      v.metadata({ examples: ['Suite 100'] }),
    ),
    city: v.pipe(
      v.string(),
      v.description('The city name'),
      v.metadata({ examples: ['San Francisco'] }),
    ),
    state: v.pipe(
      v.string(),
      v.description('The state or region'),
      v.metadata({ examples: ['CA'] }),
    ),
    postal_code: v.pipe(
      v.string(),
      v.description('The postal or zip code'),
      v.metadata({ examples: ['94107'] }),
    ),
    country_id: v.pipe(
      v.string(),
      v.description('The ID of the associated country'),
      v.metadata({ examples: ['840'] }),
    ),
    custom_value1: v.pipe(v.nullable(v.string()), v.description('Custom field value 1')),
    custom_value2: v.pipe(v.nullable(v.string()), v.description('Custom field value 2')),
    custom_value3: v.pipe(v.nullable(v.string()), v.description('Custom field value 3')),
    custom_value4: v.pipe(v.nullable(v.string()), v.description('Custom field value 4')),
    is_shipping_location: v.pipe(
      v.boolean(),
      v.description('Indicates if this is a shipping location'),
      v.metadata({ examples: [true] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The vendor hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
  }),
)

export type LocationRequest = v.InferOutput<typeof LocationRequestSchema>

export const InvoiceItemSchema = v.object({
  quantity: v.optional(
    v.pipe(
      v.number(),
      v.description('The quantity of the product offered for this line item'),
      v.metadata({ examples: [1] }),
    ),
  ),
  cost: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The cost of the product offered for this line item'),
      v.metadata({ examples: [10] }),
    ),
  ),
  product_key: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The product key of the product offered for this line item (Referred to as Product in the product tab)',
      ),
      v.metadata({ examples: ['Product key'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.string(),
      v.description('A comma-separated snapshot of the product tag names for this line item'),
      v.metadata({ examples: ['Retail,Priority Customer'] }),
    ),
  ),
  product_cost: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'The cost of the product offered for this line item (Referred to as Cost in the product tab)',
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
  notes: v.optional(
    v.pipe(
      v.string(),
      v.description('The notes/description for the product offered for this line item'),
      v.metadata({ examples: ['Item notes'] }),
    ),
  ),
  discount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The discount applied to the product offered for this line item'),
      v.metadata({ examples: [5] }),
    ),
  ),
  is_amount_discount: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the discount applied to the product offered for this line item is a fixed amount or a percentage',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  is_optional: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether this line item is an optional quote item that the client may select or decline',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  tax_name1: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the first tax applied to the product offered for this line item'),
      v.metadata({ examples: ['GST'] }),
    ),
  ),
  tax_rate1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the first tax applied to the product offered for this line item'),
      v.metadata({ examples: [10] }),
    ),
  ),
  tax_name2: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the second tax applied to the product offered for this line item'),
      v.metadata({ examples: ['VAT'] }),
    ),
  ),
  tax_rate2: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the second tax applied to the product offered for this line item'),
      v.metadata({ examples: [5] }),
    ),
  ),
  tax_name3: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the third tax applied to the product offered for this line item'),
      v.metadata({ examples: ['CA Sales Tax'] }),
    ),
  ),
  tax_rate3: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the third tax applied to the product offered for this line item'),
      v.metadata({ examples: [3] }),
    ),
  ),
  sort_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Deprecated'),
      v.metadata({ examples: ['0'], deprecated: true }),
    ),
  ),
  line_total: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of the product offered for this line item'),
      v.metadata({ examples: [10], readOnly: true }),
    ),
  ),
  gross_line_total: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of the product offered for this line item before discounts'),
      v.metadata({ examples: [15], readOnly: true }),
    ),
  ),
  tax_amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of tax applied to the product offered for this line item'),
      v.metadata({ examples: [1], readOnly: true }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('The first custom value of the product offered for this line item'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('The second custom value of the product offered for this line item'),
      v.metadata({ examples: ['Custom value 2'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('The third custom value of the product offered for this line item'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('The fourth custom value of the product offered for this line item'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
  ),
  type_id: v.pipe(
    v.optional(v.string(), '1'),
    v.description(
      '1 = product, 2 = service, 3 unpaid gateway fee, 4 paid gateway fee, 5 late fee, 6 expense',
    ),
    v.metadata({ examples: ['1'] }),
  ),
  tax_id: v.pipe(
    v.optional(v.string(), '1'),
    v.description(
      'The tax ID of the product: 1 product, 2 service, 3 digital, 4 shipping, 5 exempt, 5 reduced tax, 7 override, 8 zero rate, 9 reverse tax',
    ),
    v.metadata({ examples: ['1'] }),
  ),
  net_cost: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The cost of the line item net of inclusive taxes'),
      v.metadata({ examples: [10], readOnly: true }),
    ),
  ),
  date: v.optional(
    v.pipe(
      v.string(),
      v.description('The date of the line item, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
  ),
  task_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hashed id of the task this line item was created from, an empty string when there is none',
      ),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
  ),
  expense_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hashed id of the expense this line item was created from, an empty string when there is none',
      ),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
  ),
  unit_code: v.pipe(
    v.optional(v.string(), 'C62'),
    v.description('The UN/ECE Recommendation 20 unit code used in e-invoices'),
    v.metadata({ examples: ['C62'] }),
  ),
  income_account_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The id of the income account this line item is booked to in a connected accounting system such as QuickBooks, an empty string when not set',
      ),
      v.metadata({ examples: [''] }),
    ),
  ),
})

export type InvoiceItem = v.InferOutput<typeof InvoiceItemSchema>

export const QuoteRequestSchema = v.object({
  client_id: v.pipe(
    v.string(),
    v.description('The hashed ID of the client'),
    v.metadata({ examples: ['D2J234DFA'] }),
  ),
  date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Quote date'),
      v.metadata({ examples: ['2024-01-01'] }),
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Due date for the quote'),
      v.metadata({ examples: ['2024-01-31'] }),
    ),
  ),
  private_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Private notes for the quote'),
      v.metadata({ examples: ['Internal notes about this quote'] }),
    ),
  ),
  public_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Public notes for the quote'),
      v.metadata({ examples: ['Thank you for your business!'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 1'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 2'),
      v.metadata({ examples: ['Custom value 2'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 3'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 4'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
  ),
  line_items: v.optional(
    v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the quote'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  ),
})

export type QuoteRequest = v.InferOutput<typeof QuoteRequestSchema>

export const ErrorSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Something terrible went wrong'),
      v.metadata({ examples: ['Unexpected error'] }),
    ),
    code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The HTTP error code, ie 5xx 4xx'),
      v.metadata({ examples: [500] }),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ClientGatewayTokenSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the client gateway token'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    token: v.pipe(v.string(), v.description('The payment token'), v.metadata({ examples: ['2'] })),
    company_gateway_id: v.pipe(
      v.string(),
      v.description('The hashed id of the company gateway'),
      v.metadata({ examples: ['2'] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description('Flag determining if the token is the default payment method'),
      v.metadata({ examples: [true] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the client gateway token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the client gateway token was created, as a Unix timestamp in seconds'),
    ),
    gateway_customer_reference: v.pipe(
      v.string(),
      v.description(
        'The id of the customer at the payment gateway, for example a Stripe customer id (cus_...)',
      ),
    ),
    gateway_type_id: v.pipe(
      v.string(),
      v.description('The gateway type id, for example 1 for credit card'),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Whether the client gateway token has been deleted'),
    ),
    meta: v.pipe(
      v.any(),
      v.description(
        'Details of the payment method, such as the card brand, last 4 digits and expiry',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the client gateway token was last changed, as a Unix timestamp in seconds',
      ),
    ),
  }),
)

export type ClientGatewayToken = v.InferOutput<typeof ClientGatewayTokenSchema>

export const ClientGatewayTokenRequestSchema = v.pipe(
  v.intersect([
    ClientGatewayTokenSchema,
    v.partial(
      v.object({
        client_id: v.pipe(
          v.string(),
          v.description('The hashed_id of the client'),
          v.metadata({ examples: ['2'] }),
        ),
        routing_number: v.pipe(
          v.string(),
          v.description('THe bank account routing number'),
          v.metadata({ examples: ['2'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'The client gateway token fields a request can send: the ClientGatewayToken fields, plus inputs the API accepts but does not return',
  ),
)

export type ClientGatewayTokenRequest = v.InferOutput<typeof ClientGatewayTokenRequestSchema>

export const ExpenseCategorySchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The expense hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The expense category name'),
      v.metadata({ examples: ['Accounting'] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['XS987sD'] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Flag determining whether the expense category has been deleted'),
      v.metadata({ examples: [true] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The updated at timestamp'),
      v.metadata({ examples: [2] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The created at timestamp'),
      v.metadata({ examples: [2] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    color: v.pipe(v.string(), v.description('The colour of the category as a hex code')),
  }),
)

export type ExpenseCategory = v.InferOutput<typeof ExpenseCategorySchema>

export const ClientContactSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed if of the contact'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    first_name: v.pipe(
      v.string(),
      v.description('The first name of the contact'),
      v.metadata({ examples: ['John'] }),
    ),
    last_name: v.pipe(
      v.string(),
      v.description('The last name of the contact'),
      v.metadata({ examples: ['Doe'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description('The phone number of the contact'),
      v.metadata({ examples: ['555-152-4524'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A Custom field value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A Custom field value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A Custom field value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A Custom field value'),
      v.metadata({ examples: [''] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('The email of the contact'),
      v.metadata({ examples: [''] }),
    ),
    password: v.pipe(
      v.string(),
      v.description('The hashed password of the contact'),
      v.metadata({ examples: ['*****'] }),
    ),
    contact_key: v.pipe(
      v.string(),
      v.description('A unique identifier for the contact'),
      v.metadata({ examples: ['JD0X52bkfZlJRiroCJ0tcSiAjsJTntZ5uqKdiZ0a'], readOnly: true }),
    ),
    is_primary: v.pipe(
      v.boolean(),
      v.description('Defines is this contact is the primary contact for the client'),
      v.metadata({ examples: [true] }),
    ),
    is_locked: v.pipe(
      v.boolean(),
      v.description('Boolean value defines if the contact has been locked out.'),
      v.metadata({ examples: [true] }),
    ),
    send_email: v.pipe(
      v.boolean(),
      v.description('Boolean value determines is this contact should receive emails'),
      v.metadata({ examples: [true] }),
    ),
    cc_only: v.pipe(
      v.boolean(),
      v.description(
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
      ),
      v.metadata({ examples: [false] }),
    ),
    can_sign: v.pipe(
      v.boolean(),
      v.description(
        'When true this contact is permitted to electronically sign invitations (invoices, quotes, credits, purchase orders, recurring invoices).',
      ),
      v.metadata({ examples: [false] }),
    ),
    last_login: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    link: v.pipe(v.string(), v.description('The client portal login link of the contact')),
  }),
)

export type ClientContact = v.InferOutput<typeof ClientContactSchema>

export const ClientSettingsSchema = v.object({
  currency_id: v.pipe(
    v.string(),
    v.description('The default currency id'),
    v.metadata({ examples: ['1'] }),
  ),
  timezone_id: v.optional(
    v.pipe(v.string(), v.description('The timezone id'), v.metadata({ examples: ['15'] })),
  ),
  date_format_id: v.optional(
    v.pipe(v.string(), v.description('The date format id'), v.metadata({ examples: ['15'] })),
  ),
  military_time: v.optional(
    v.pipe(v.boolean(), v.description('Toggles 12/24 hour time'), v.metadata({ examples: [true] })),
  ),
  language_id: v.optional(
    v.pipe(v.string(), v.description('The language id'), v.metadata({ examples: ['1'] })),
  ),
  show_currency_code: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the currency symbol or code is shown'),
      v.metadata({ examples: [true] }),
    ),
  ),
  payment_terms: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        '-1 sets no payment term, 0 sets payment due immediately, positive integers indicates payment terms in days',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  company_gateway_ids: v.optional(
    v.pipe(
      v.string(),
      v.description('A commad separate list of available gateways'),
      v.metadata({ examples: ['1,2,3,4'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(v.string(), v.description('A Custom Label'), v.metadata({ examples: ['Custom Label'] })),
  ),
  custom_value2: v.optional(
    v.pipe(v.string(), v.description('A Custom Label'), v.metadata({ examples: ['Custom Label'] })),
  ),
  custom_value3: v.optional(
    v.pipe(v.string(), v.description('A Custom Label'), v.metadata({ examples: ['Custom Label'] })),
  ),
  custom_value4: v.optional(
    v.pipe(v.string(), v.description('A Custom Label'), v.metadata({ examples: ['Custom Label'] })),
  ),
  default_task_rate: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The default task rate'),
      v.metadata({ examples: [10] }),
    ),
  ),
  send_reminders: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether reminders are sent'),
      v.metadata({ examples: [true] }),
    ),
  ),
  enable_client_portal_tasks: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Show/hide the tasks panel in the client portal'),
      v.metadata({ examples: [true] }),
    ),
  ),
  email_style: v.optional(
    v.pipe(
      v.string(),
      v.description('options include plain,light,dark,custom'),
      v.metadata({ examples: ['light'] }),
    ),
  ),
  reply_to_email: v.optional(
    v.pipe(
      v.string(),
      v.description('The reply to email address'),
      v.metadata({ examples: ['email@gmail.com'] }),
    ),
  ),
  bcc_email: v.optional(
    v.pipe(
      v.string(),
      v.description('A comma separate list of BCC emails'),
      v.metadata({ examples: ['email@gmail.com, contact@gmail.com'] }),
    ),
  ),
  pdf_email_attachment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether to attach PDF as attachment'),
      v.metadata({ examples: [true] }),
    ),
  ),
  ubl_email_attachment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether to attach UBL as attachment'),
      v.metadata({ examples: [true] }),
    ),
  ),
  email_style_custom: v.optional(
    v.pipe(
      v.string(),
      v.description('The custom template'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  counter_number_applied: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'enum when the invoice number counter is set, ie when_saved, when_sent, when_paid',
      ),
      v.metadata({ examples: ['when_sent'] }),
    ),
  ),
  quote_number_applied: v.optional(
    v.pipe(
      v.string(),
      v.description('enum when the quote number counter is set, ie when_saved, when_sent'),
      v.metadata({ examples: ['when_sent'] }),
    ),
  ),
  custom_message_dashboard: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom message which is displayed on the dashboard'),
      v.metadata({ examples: ['Please pay invoices immediately'] }),
    ),
  ),
  custom_message_unpaid_invoice: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
      ),
      v.metadata({ examples: ['Please pay invoices immediately'] }),
    ),
  ),
  custom_message_paid_invoice: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
      ),
      v.metadata({ examples: ['Thanks for paying this invoice!'] }),
    ),
  ),
  custom_message_unapproved_quote: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
      ),
      v.metadata({ examples: ['Please approve quote'] }),
    ),
  ),
  lock_invoices: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether invoices are locked once sent and cannot be modified further'),
      v.metadata({ examples: [true] }),
    ),
  ),
  auto_archive_invoice: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a invoice is archived immediately following payment'),
      v.metadata({ examples: [true] }),
    ),
  ),
  auto_archive_quote: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a quote is archived after being converted to a invoice'),
      v.metadata({ examples: [true] }),
    ),
  ),
  auto_convert_quote: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a quote is converted to a invoice when approved'),
      v.metadata({ examples: [true] }),
    ),
  ),
  inclusive_taxes: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Boolean flag determining whether inclusive or exclusive taxes are used'),
      v.metadata({ examples: [true] }),
    ),
  ),
  task_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the task number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  task_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for tasks'),
      v.metadata({ examples: [1] }),
    ),
  ),
  reminder_send_time: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Time from UTC +0 when the email will be sent to the client'),
      v.metadata({ examples: [32400] }),
    ),
  ),
  expense_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the expense number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  expense_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for expenses'),
      v.metadata({ examples: [1] }),
    ),
  ),
  vendor_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the vendor number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  vendor_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for vendors'),
      v.metadata({ examples: [1] }),
    ),
  ),
  ticket_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the ticket number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  ticket_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for tickets'),
      v.metadata({ examples: [1] }),
    ),
  ),
  payment_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the payment number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  payment_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for payments'),
      v.metadata({ examples: [1] }),
    ),
  ),
  invoice_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the invoice number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  invoice_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for invoices'),
      v.metadata({ examples: [1] }),
    ),
  ),
  quote_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the quote number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  quote_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for quotes'),
      v.metadata({ examples: [1] }),
    ),
  ),
  client_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the client number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  client_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for clients'),
      v.metadata({ examples: [1] }),
    ),
  ),
  credit_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the credit number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  credit_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for credits'),
      v.metadata({ examples: [1] }),
    ),
  ),
  reset_counter_frequency_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('CONSTANT which is used to apply the frequency which the counters are reset'),
      v.metadata({ examples: [1] }),
    ),
  ),
  reset_counter_date: v.optional(
    v.pipe(
      v.string(),
      v.description('The explicit date which is used to reset counters'),
      v.metadata({ examples: ['2019-01-01'] }),
    ),
  ),
  counter_padding: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Pads the counter with leading zeros'),
      v.metadata({ examples: [1] }),
    ),
  ),
  shared_invoice_quote_counter: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Flags whether to share the counter for invoices and quotes'),
      v.metadata({ examples: [true] }),
    ),
  ),
  invoice_terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The default invoice terms'),
      v.metadata({ examples: ['Invoice Terms are...'] }),
    ),
  ),
  quote_terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The default quote terms'),
      v.metadata({ examples: ['Quote Terms are...'] }),
    ),
  ),
  invoice_taxes: v.optional(
    v.pipe(
      v.number(),
      v.description('Taxes can be applied to the invoice'),
      v.metadata({ examples: [1] }),
    ),
  ),
  invoice_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The default design id (invoice, quote etc)'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  quote_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The default design id (invoice, quote etc)'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  invoice_footer: v.optional(
    v.pipe(
      v.string(),
      v.description('The default invoice footer'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  invoice_labels: v.optional(
    v.pipe(
      v.string(),
      v.description('JSON string of invoice labels'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  tax_rate1: v.optional(
    v.pipe(v.number(), v.description('The tax rate (float)'), v.metadata({ examples: [10] })),
  ),
  tax_name1: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
  ),
  tax_rate2: v.optional(
    v.pipe(v.number(), v.description('The tax rate (float)'), v.metadata({ examples: [10] })),
  ),
  tax_name2: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
  ),
  tax_rate3: v.optional(
    v.pipe(v.number(), v.description('The tax rate (float)'), v.metadata({ examples: [10] })),
  ),
  tax_name3: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
  ),
  payment_type_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The default payment type id'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  email_sending_method: v.optional(
    v.pipe(
      v.string(),
      v.description('The email driver to use to send email, options include default, gmail'),
      v.metadata({ examples: ['default'] }),
    ),
  ),
  gmail_sending_user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed_id of the user account to send email from'),
      v.metadata({ examples: ['F76sd34D'] }),
    ),
  ),
  email_subject_invoice: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ examples: ['Your Invoice Subject'] })),
  ),
  email_subject_quote: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ examples: ['Your Quote Subject'] })),
  ),
  email_subject_payment: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ examples: ['Your Payment Subject'] })),
  ),
  email_template_invoice: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for invoice emails'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_quote: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for quote emails'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_payment: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for payment emails'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_subject_reminder1: v.optional(
    v.pipe(
      v.string(),
      v.description('Email subject for Reminder'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_subject_reminder2: v.optional(
    v.pipe(
      v.string(),
      v.description('Email subject for Reminder'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_subject_reminder3: v.optional(
    v.pipe(
      v.string(),
      v.description('Email subject for Reminder'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_subject_reminder_endless: v.optional(
    v.pipe(
      v.string(),
      v.description('Email subject for endless reminders'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_reminder1: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for Reminder 1'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_reminder2: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for Reminder 2'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_reminder3: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for Reminder 3'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_reminder_endless: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for enless reminders'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  show_accept_invoice_terms: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the terms dialogue is shown to the client'),
      v.metadata({ examples: [true] }),
    ),
  ),
  show_accept_quote_terms: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the terms dialogue is shown to the client'),
      v.metadata({ examples: [true] }),
    ),
  ),
  require_invoice_signature: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a invoice signature is required'),
      v.metadata({ examples: [true] }),
    ),
  ),
  require_quote_signature: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a quote signature is required'),
      v.metadata({ examples: [true] }),
    ),
  ),
  name: v.optional(
    v.pipe(v.string(), v.description('The company name'), v.metadata({ examples: ['Acme Co'] })),
  ),
  company_logo: v.optional(
    v.pipe(v.object({}), v.description('The company logo file'), v.metadata({ examples: [{}] })),
  ),
  website: v.optional(
    v.pipe(
      v.string(),
      v.description('The company website URL'),
      v.metadata({ examples: ['https://www.acme.com'] }),
    ),
  ),
  address1: v.optional(
    v.pipe(
      v.string(),
      v.description('The company address line 1'),
      v.metadata({ examples: ['Suite 888'] }),
    ),
  ),
  address2: v.optional(
    v.pipe(
      v.string(),
      v.description('The company address line 2'),
      v.metadata({ examples: ['5 Jimbo Way'] }),
    ),
  ),
  city: v.optional(
    v.pipe(v.string(), v.description('The company city'), v.metadata({ examples: ['Sydney'] })),
  ),
  state: v.optional(
    v.pipe(v.string(), v.description('The company state'), v.metadata({ examples: ['Florisa'] })),
  ),
  postal_code: v.optional(
    v.pipe(
      v.string(),
      v.description('The company zip/postal code'),
      v.metadata({ examples: ['90210'] }),
    ),
  ),
  phone: v.optional(
    v.pipe(
      v.string(),
      v.description('The company phone'),
      v.metadata({ examples: ['555-213-3948'] }),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.string(),
      v.description('The company email'),
      v.metadata({ examples: ['joe@acme.co'] }),
    ),
  ),
  country_id: v.optional(
    v.pipe(v.string(), v.description('The country ID'), v.metadata({ examples: ['1'] })),
  ),
  vat_number: v.optional(
    v.pipe(
      v.string(),
      v.description('The company VAT/TAX ID number'),
      v.metadata({ examples: ['32 120 377 720'] }),
    ),
  ),
  page_size: v.optional(
    v.pipe(v.string(), v.description('The default page size'), v.metadata({ examples: ['A4'] })),
  ),
  font_size: v.optional(
    v.pipe(v.number(), v.description('The font size'), v.metadata({ examples: [9] })),
  ),
  primary_font: v.optional(
    v.pipe(v.string(), v.description('The primary font'), v.metadata({ examples: ['roboto'] })),
  ),
  secondary_font: v.optional(
    v.pipe(v.string(), v.description('The secondary font'), v.metadata({ examples: ['roboto'] })),
  ),
  hide_paid_to_date: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Flags whether to hide the paid to date field'),
      v.metadata({ examples: [false] }),
    ),
  ),
  embed_documents: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggled whether to embed documents in the PDF'),
      v.metadata({ examples: [false] }),
    ),
  ),
  all_pages_header: v.optional(
    v.pipe(v.boolean(), v.description('The header for the PDF'), v.metadata({ examples: [false] })),
  ),
  all_pages_footer: v.optional(
    v.pipe(v.boolean(), v.description('The footer for the PDF'), v.metadata({ examples: [false] })),
  ),
  document_email_attachment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether to attach documents in the email'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_client_portal_password: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles password protection of the client portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_email_markup: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles the use of markdown in emails'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_client_portal_dashboard: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the client dashboard is shown in the client portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_client_portal: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Toggles whether the entire client portal is displayed to the client, or only the context',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  email_template_statement: v.optional(
    v.pipe(
      v.string(),
      v.description('The body of the email for statements'),
      v.metadata({ examples: ['template matter'] }),
    ),
  ),
  email_subject_statement: v.optional(
    v.pipe(
      v.string(),
      v.description('The subject of the email for statements'),
      v.metadata({ examples: ['subject matter'] }),
    ),
  ),
  signature_on_pdf: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the signature (if available) is displayed on the PDF'),
      v.metadata({ examples: [false] }),
    ),
  ),
  quote_footer: v.optional(
    v.pipe(
      v.string(),
      v.description('The default quote footer'),
      v.metadata({ examples: ['the quote footer'] }),
    ),
  ),
  email_subject_custom1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template subject'),
      v.metadata({ examples: ['Custom Subject 1'] }),
    ),
  ),
  email_subject_custom2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template subject'),
      v.metadata({ examples: ['Custom Subject 2'] }),
    ),
  ),
  email_subject_custom3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template subject'),
      v.metadata({ examples: ['Custom Subject 3'] }),
    ),
  ),
  email_template_custom1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template body'),
      v.metadata({ examples: ['<HTML>'] }),
    ),
  ),
  email_template_custom2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template body'),
      v.metadata({ examples: ['<HTML>'] }),
    ),
  ),
  email_template_custom3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template body'),
      v.metadata({ examples: ['<HTML>'] }),
    ),
  ),
  enable_reminder1: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether this reminder is enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_reminder2: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether this reminder is enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_reminder3: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether this reminder is enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  num_days_reminder1: v.optional(
    v.pipe(v.number(), v.description('The Reminder interval'), v.metadata({ examples: [9] })),
  ),
  num_days_reminder2: v.optional(
    v.pipe(v.number(), v.description('The Reminder interval'), v.metadata({ examples: [9] })),
  ),
  num_days_reminder3: v.optional(
    v.pipe(v.number(), v.description('The Reminder interval'), v.metadata({ examples: [9] })),
  ),
  schedule_reminder1: v.optional(
    v.pipe(
      v.string(),
      v.description('(enum: after_invoice_date, before_due_date, after_due_date)'),
      v.metadata({ examples: ['after_invoice_date'] }),
    ),
  ),
  schedule_reminder2: v.optional(
    v.pipe(
      v.string(),
      v.description('(enum: after_invoice_date, before_due_date, after_due_date)'),
      v.metadata({ examples: ['after_invoice_date'] }),
    ),
  ),
  schedule_reminder3: v.optional(
    v.pipe(
      v.string(),
      v.description('(enum: after_invoice_date, before_due_date, after_due_date)'),
      v.metadata({ examples: ['after_invoice_date'] }),
    ),
  ),
  late_fee_amount1: v.optional(
    v.pipe(
      v.number(),
      v.description('The late fee amount for reminder 1'),
      v.metadata({ examples: [10] }),
    ),
  ),
  late_fee_amount2: v.optional(
    v.pipe(
      v.number(),
      v.description('The late fee amount for reminder 2'),
      v.metadata({ examples: [20] }),
    ),
  ),
  late_fee_amount3: v.optional(
    v.pipe(
      v.number(),
      v.description('The late fee amount for reminder 2'),
      v.metadata({ examples: [100] }),
    ),
  ),
  endless_reminder_frequency_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The frequency id of the endless reminder'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  client_online_payment_notification: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if a client should receive the notification for a online payment'),
      v.metadata({ examples: [false] }),
    ),
  ),
  client_manual_payment_notification: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Determines if a client should receive the notification for a manually entered payment',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_e_invoice: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if e-invoicing is enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  default_expense_payment_type_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The default payment type for expenses'),
      v.metadata({ examples: ['0'] }),
    ),
  ),
  e_invoice_type: v.optional(
    v.pipe(v.string(), v.description('The e-invoice type'), v.metadata({ examples: ['EN16931'] })),
  ),
  mailgun_endpoint: v.optional(
    v.pipe(
      v.string(),
      v.description('The mailgun endpoint - used to determine whether US or EU endpoints are used'),
      v.metadata({ examples: ['api.mailgun.net or api.eu.mailgun.net'] }),
    ),
  ),
  client_initiated_payments: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if clients can initiate payments directly from the client portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  client_initiated_payments_minimum: v.optional(
    v.pipe(
      v.number(),
      v.description('The minimum amount a client can pay'),
      v.metadata({ examples: [10] }),
    ),
  ),
  sync_invoice_quote_columns: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  show_task_item_description: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the task item description is shown on the invoice'),
      v.metadata({ examples: [false] }),
    ),
  ),
  allow_billable_task_items: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if task items can be marked as billable'),
      v.metadata({ examples: [false] }),
    ),
  ),
  accept_client_input_quote_approval: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Determines if clients can approve quotes and also pass through a PO Number reference',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  custom_sending_email: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When using Mailgun or Postmark, the FROM email address can be customized using this setting.',
      ),
      v.metadata({ examples: ['bob@gmail.com'] }),
    ),
  ),
  show_paid_stamp: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the PAID stamp is shown on the invoice'),
      v.metadata({ examples: [false] }),
    ),
  ),
  show_shipping_address: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the shipping address is shown on the invoice'),
      v.metadata({ examples: [false] }),
    ),
  ),
  company_logo_size: v.optional(
    v.pipe(
      v.number(),
      v.description('The size of the company logo on the PDF - percentage value between 0 and 100'),
      v.metadata({ examples: [100] }),
    ),
  ),
  show_email_footer: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the email footer is shown on emails'),
      v.metadata({ examples: [false] }),
    ),
  ),
  email_alignment: v.optional(
    v.pipe(
      v.string(),
      v.description('The alignment of the email body text, options include left / center / right'),
      v.metadata({ examples: ['left'] }),
    ),
  ),
  auto_bill_standard_invoices: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Determines if standard invoices are automatically billed when they are created or due',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  postmark_secret: v.optional(
    v.pipe(
      v.string(),
      v.description('The Postmark secret API key'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  mailgun_secret: v.optional(
    v.pipe(
      v.string(),
      v.description('The Mailgun secret API key'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  mailgun_domain: v.optional(
    v.pipe(
      v.string(),
      v.description('The Mailgun domain'),
      v.metadata({ examples: ['sandbox123456.mailgun.org'] }),
    ),
  ),
  send_email_on_mark_paid: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if an email is sent when an invoice is marked as paid'),
      v.metadata({ examples: [false] }),
    ),
  ),
  vendor_portal_enable_uploads: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if vendors can upload files to the portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  besr_id: v.optional(
    v.pipe(v.string(), v.description('The BESR ID'), v.metadata({ examples: ['123456'] })),
  ),
  qr_iban: v.optional(
    v.pipe(
      v.string(),
      v.description('The IBAN for the QR code'),
      v.metadata({ examples: ['CH123456'] }),
    ),
  ),
  email_subject_purchase_order: v.optional(
    v.pipe(
      v.string(),
      v.description('The email subject for purchase orders'),
      v.metadata({ examples: ['Purchase Order'] }),
    ),
  ),
  email_template_purchase_order: v.optional(
    v.pipe(
      v.string(),
      v.description('The email template for purchase orders'),
      v.metadata({ examples: ['Please see attached your purchase order.'] }),
    ),
  ),
  require_purchase_order_signature: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if a signature is required on purchase orders'),
      v.metadata({ examples: [false] }),
    ),
  ),
  purchase_order_public_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('The public notes for purchase orders'),
      v.metadata({ examples: ['Please see attached your purchase order.'] }),
    ),
  ),
  purchase_order_terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The terms for purchase orders'),
      v.metadata({ examples: ['Please see attached your purchase order.'] }),
    ),
  ),
  purchase_order_footer: v.optional(
    v.pipe(
      v.string(),
      v.description('The footer for purchase orders'),
      v.metadata({ examples: ['Please see attached your purchase order.'] }),
    ),
  ),
  purchase_order_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The design id for purchase orders'),
      v.metadata({ examples: ['hd677df'] }),
    ),
  ),
  purchase_order_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('The pattern for purchase order numbers'),
      v.metadata({ examples: ['PO-000000'] }),
    ),
  ),
  purchase_order_number_counter: v.optional(
    v.pipe(
      v.number(),
      v.description('The counter for purchase order numbers'),
      v.metadata({ examples: [1] }),
    ),
  ),
  page_numbering_alignment: v.optional(
    v.pipe(
      v.string(),
      v.description('The alignment for page numbering: options include left / center / right'),
      v.metadata({ examples: ['left'] }),
    ),
  ),
  page_numbering: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if page numbering is enabled on Document PDFs'),
      v.metadata({ examples: [false] }),
    ),
  ),
  auto_archive_invoice_cancelled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if invoices are automatically archived when they are cancelled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  email_from_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The FROM name for emails when using Custom emailers'),
      v.metadata({ examples: ['Bob Smith'] }),
    ),
  ),
  show_all_tasks_client_portal: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if all tasks are shown on the client portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  entity_send_time: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The time that emails are sent. The time is localized to the clients locale, integer values from 1 - 24',
      ),
      v.metadata({ examples: [9] }),
    ),
  ),
  shared_invoice_credit_counter: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the invoice and credit counter are shared'),
      v.metadata({ examples: [false] }),
    ),
  ),
  reply_to_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The reply to name for emails'),
      v.metadata({ examples: ['Bob Smith'] }),
    ),
  ),
  hide_empty_columns_on_pdf: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if empty columns are hidden on PDFs'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_reminder_endless: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if endless reminders are enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  use_credits_payment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if credits can be used as a payment method'),
      v.metadata({ examples: [false] }),
    ),
  ),
  recurring_invoice_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('The pattern for recurring invoice numbers'),
      v.metadata({ examples: ['R-000000'] }),
    ),
  ),
  recurring_invoice_number_counter: v.optional(
    v.pipe(
      v.number(),
      v.description('The counter for recurring invoice numbers'),
      v.metadata({ examples: [1] }),
    ),
  ),
  client_portal_under_payment_minimum: v.optional(
    v.pipe(
      v.number(),
      v.description('The minimum payment payment'),
      v.metadata({ examples: [10] }),
    ),
  ),
  auto_bill_date: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Determines when the invoices are auto billed, options are on_send_date (when the invoice is sent) or on_due_date (when the invoice is due))',
      ),
      v.metadata({ examples: ['on_send_date'] }),
    ),
  ),
  primary_color: v.optional(
    v.pipe(
      v.string(),
      v.description('The primary color for the client portal / document highlights'),
      v.metadata({ examples: ['#ffffff'] }),
    ),
  ),
  secondary_color: v.optional(
    v.pipe(
      v.string(),
      v.description('The secondary color for the client portal / document highlights'),
      v.metadata({ examples: ['#ffffff'] }),
    ),
  ),
  client_portal_allow_under_payment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if clients can pay invoices under the invoice amount due'),
      v.metadata({ examples: [false] }),
    ),
  ),
  client_portal_allow_over_payment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if clients can pay invoices over the invoice amount'),
      v.metadata({ examples: [false] }),
    ),
  ),
  auto_bill: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Determines how autobilling is applied for recurring invoices. off (no auto billed), always (always auto bill), optin (The user must opt in to auto billing), optout (The user must opt out of auto billing',
      ),
      v.metadata({ examples: ['off'] }),
    ),
  ),
  client_portal_terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The terms which are displayed on the client portal'),
      v.metadata({ examples: ['Please see attached your invoice.'] }),
    ),
  ),
  client_portal_privacy_policy: v.optional(
    v.pipe(
      v.string(),
      v.description('The privacy policy which is displayed on the client portal'),
      v.metadata({ examples: ['These are the terms of use for using the client portal.'] }),
    ),
  ),
  client_can_register: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if clients can register on the client portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  portal_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The design id for the client portal'),
      v.metadata({ examples: ['hd677df'] }),
    ),
  ),
  late_fee_endless_percent: v.optional(
    v.pipe(
      v.number(),
      v.description('The late fee percentage for endless late fees'),
      v.metadata({ examples: [10] }),
    ),
  ),
  late_fee_endless_amount: v.optional(
    v.pipe(
      v.number(),
      v.description('The late fee amount for endless late fees'),
      v.metadata({ examples: [10] }),
    ),
  ),
  auto_email_invoice: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if invoices are automatically emailed when they are created'),
      v.metadata({ examples: [false] }),
    ),
  ),
  email_signature: v.optional(
    v.pipe(
      v.string(),
      v.description('The email signature for emails'),
      v.metadata({ examples: ['Bob Smith'] }),
    ),
  ),
  global_tag_inheritance: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, newly created records inherit matching global tags from related records',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  documents_public_by_default: v.optional(
    v.pipe(
      v.boolean(),
      v.description('When true, newly uploaded documents are public by default'),
      v.metadata({ examples: [true] }),
    ),
  ),
  hidden_payment_types: v.optional(
    v.pipe(
      v.string(),
      v.description('Comma separated payment type ids hidden from the manual payment type pickers'),
      v.metadata({ examples: ['3,25'] }),
    ),
  ),
  france_reporting_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('When true, French tax reporting extras are enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  france_reporting_schedule: v.optional(
    v.pipe(
      v.string(),
      v.description('The French reporting schedule. ten_day or monthly'),
      v.metadata({ examples: ['ten_day'] }),
    ),
  ),
  entity: v.optional(
    v.pipe(
      v.string(),
      v.description('The class of the entity the settings belong to, App\\Models\\Client'),
    ),
  ),
  industry_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Not used: a client's industry is stored in the client's own industry_id field. Kept in the settings for compatibility and usually empty",
      ),
    ),
  ),
  size_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Not used: a client's size is stored in the client's own size_id field. Kept in the settings for compatibility and usually empty",
      ),
    ),
  ),
})

export type ClientSettings = v.InferOutput<typeof ClientSettingsSchema>

export const TagAssignmentSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed tag id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    name: v.pipe(v.string(), v.description('The tag name'), v.metadata({ examples: ['Urgent'] })),
    color: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The tag color as a hex value, or null when unset'),
        v.metadata({ examples: ['#FF0000'] }),
      ),
    ),
  }),
  v.description('A tag assigned to an entity.'),
)

export type TagAssignment = v.InferOutput<typeof TagAssignmentSchema>

export const ClientSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the client'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    contacts: v.array(ClientContactSchema),
    user_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the user who created the client'),
      v.metadata({ examples: ['Ua6Rw4pVbS'], readOnly: true }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the user who has been assigned the client'),
      v.metadata({ examples: ['Ua6Rw4pVbS'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the client company or organization'),
      v.metadata({ examples: ["Jim's Housekeeping"] }),
    ),
    website: v.pipe(
      v.string(),
      v.description('The website URL of the client company or organization'),
      v.metadata({ examples: ['https://www.jims-housekeeping.com'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('Notes that are only visible to the user who created the client'),
      v.metadata({ examples: ['Client prefers email communication over phone calls'] }),
    ),
    client_hash: v.pipe(
      v.string(),
      v.description('A unique hash value for the client'),
      v.metadata({ examples: ['asdfkjhk342hjhbfdvmnfb1'], readOnly: true }),
    ),
    industry_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the industry the client operates in'),
      v.metadata({ examples: ['5'] }),
    ),
    size_id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the size category of the client company or organization',
      ),
      v.metadata({ examples: ['2'] }),
    ),
    address1: v.pipe(
      v.string(),
      v.description("First line of the client's address"),
      v.metadata({ examples: ['123 Main St'] }),
    ),
    address2: v.pipe(
      v.string(),
      v.description("Second line of the client's address, if needed"),
      v.metadata({ examples: ['Apt 4B'] }),
    ),
    city: v.pipe(
      v.string(),
      v.description('The city the client is located in'),
      v.metadata({ examples: ['Beverly Hills'] }),
    ),
    state: v.pipe(
      v.string(),
      v.description('The state, province, or locality the client is located in'),
      v.metadata({ examples: ['California'] }),
    ),
    postal_code: v.pipe(
      v.string(),
      v.description('The postal code or ZIP code of the client'),
      v.metadata({ examples: ['90210'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description("The client's phone number"),
      v.metadata({ examples: ['555-3434-3434'] }),
    ),
    country_id: v.pipe(
      v.string(),
      v.description(
        "The unique identifier of the client's country, as a string (see CountryType for the values)",
      ),
      v.metadata({ examples: ['1'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom field for storing additional information'),
      v.metadata({ examples: ['Preferred contact: Email'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom field for storing additional information'),
      v.metadata({ examples: ['Account manager: John Doe'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom field for storing additional information'),
      v.metadata({ examples: ['VIP client: Yes'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom field for storing additional information'),
      v.metadata({ examples: ['Annual contract value: $50,000'] }),
    ),
    vat_number: v.pipe(
      v.string(),
      v.description("The client's VAT (Value Added Tax) number, if applicable"),
      v.metadata({ examples: ['VAT123456'] }),
    ),
    id_number: v.pipe(
      v.string(),
      v.description(
        'A unique identification number for the client, such as a tax ID or business registration number',
      ),
    ),
    number: v.pipe(
      v.string(),
      v.description(
        'A system-assigned unique number for the client, typically used for invoicing purposes',
      ),
      v.metadata({ examples: ['CL-0001'] }),
    ),
    shipping_address1: v.pipe(
      v.string(),
      v.description("First line of the client's shipping address"),
      v.metadata({ examples: ['5 Wallaby Way'] }),
    ),
    shipping_address2: v.pipe(
      v.string(),
      v.description("Second line of the client's shipping address, if needed"),
      v.metadata({ examples: ['Suite 5'] }),
    ),
    shipping_city: v.pipe(
      v.string(),
      v.description("The city of the client's shipping address"),
      v.metadata({ examples: ['Perth'] }),
    ),
    shipping_state: v.pipe(
      v.string(),
      v.description("The state, province, or locality of the client's shipping address"),
      v.metadata({ examples: ['Western Australia'] }),
    ),
    shipping_postal_code: v.pipe(
      v.string(),
      v.description("The postal code or ZIP code of the client's shipping address"),
      v.metadata({ examples: ['6110'] }),
    ),
    shipping_country_id: v.pipe(
      v.string(),
      v.description("The unique identifier of the country for the client's shipping address"),
      v.metadata({ examples: ['4'] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('A boolean value indicating whether the client has been deleted or not'),
      v.metadata({ examples: [false], readOnly: true }),
    ),
    balance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The outstanding balance the client owes'),
      v.metadata({ examples: [500], readOnly: true }),
    ),
    paid_to_date: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount the client has paid to date'),
      v.metadata({ examples: [2000], readOnly: true }),
    ),
    credit_balance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The available credit balance for the client to use on future purchases'),
      v.metadata({ examples: [100], readOnly: true }),
    ),
    last_login: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The timestamp of the client's last login"),
      v.metadata({ examples: [1628686031], readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp when the client was created'),
      v.metadata({ examples: [1617629031], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp when the client was last updated'),
      v.metadata({ examples: [1628445631], readOnly: true }),
    ),
    group_settings_id: v.pipe(
      v.string(),
      v.description('The group settings assigned to the client'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    routing_id: v.pipe(
      v.string(),
      v.description('The routing address id for e-invoicing for this client'),
      v.metadata({ examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'] }),
    ),
    is_tax_exempt: v.pipe(
      v.boolean(),
      v.description('Flag which defines if the client is exempt from taxes'),
      v.metadata({ examples: [false] }),
    ),
    has_valid_vat_number: v.pipe(
      v.boolean(),
      v.description('Flag which defines if the client has a valid VAT number'),
      v.metadata({ examples: [false], readOnly: true }),
    ),
    payment_balance: v.pipe(
      v.number(),
      v.description(
        'Defines the payment balance the client has on file (pre payments / over payments / unapplied amounts)',
      ),
      v.metadata({ examples: [100], readOnly: true }),
    ),
    settings: ClientSettingsSchema,
    classification: v.pipe(
      v.string(),
      v.description('Classification or category label for organizational purposes'),
      v.metadata({ examples: ['VIP'] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('Notes that are visible to the client'),
      v.metadata({ examples: ['These are public notes visible to clients'] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the client was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The calculated display name of the client'),
      v.metadata({ examples: ['Acme Inc'], readOnly: true }),
    ),
    tax_info: v.pipe(v.any(), v.description('Calculated tax data for this entity')),
    e_invoice: v.pipe(v.any(), v.description('E-invoice configuration and data')),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the client'),
    ),
    gateway_tokens: v.pipe(
      v.array(v.object({})),
      v.description('The saved payment methods of the client'),
    ),
    locations: v.pipe(
      v.array(v.object({})),
      v.description('The additional addresses of the client'),
    ),
  }),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const QuoteSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique hashed identifier for the quote'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The unique hashed identifier for the user who created the quote'),
      v.metadata({ examples: [''] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The unique hashed identifier for the user assigned to the quote'),
      v.metadata({ examples: [''] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The unique hashed identifier for the client associated with the quote'),
      v.metadata({ examples: [''] }),
    ),
    status_id: v.pipe(
      v.string(),
      v.description('The status of the quote represented by a unique identifier'),
      v.metadata({ examples: [''] }),
    ),
    number: v.pipe(
      v.string(),
      v.description('The unique alpha-numeric quote number for the quote per company'),
      v.metadata({ examples: ['QUOTE_101'] }),
    ),
    po_number: v.pipe(
      v.string(),
      v.description('The purchase order number associated with the quote'),
      v.metadata({ examples: ['PO-1234'] }),
    ),
    terms: v.pipe(
      v.string(),
      v.description('The terms and conditions for the quote'),
      v.metadata({ examples: ['These are some quote terms. Valid for 14 days.'] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('Publicly visible notes associated with the quote'),
      v.metadata({ examples: ['These are public notes which the client may see'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description(
        'Privately visible notes associated with the quote, not disclosed to the client',
      ),
      v.metadata({ examples: ['These are private notes, not to be disclosed to the client'] }),
    ),
    footer: v.pipe(
      v.string(),
      v.description('The footer text of the quote'),
      v.metadata({ examples: ['The text goes in the footer of the quote'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('First custom value field for additional information'),
      v.metadata({ examples: ['A custom value'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('Second custom value field for additional information'),
      v.metadata({ examples: ['A custom value'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('Third custom value field for additional information'),
      v.metadata({ examples: ['A custom value'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('Fourth custom value field for additional information'),
      v.metadata({ examples: ['A custom value'] }),
    ),
    tax_name1: v.pipe(
      v.string(),
      v.description('The name of the first tax applied to the quote'),
      v.metadata({ examples: ['GST'] }),
    ),
    tax_name2: v.pipe(
      v.string(),
      v.description('The name of the second tax applied to the quote'),
      v.metadata({ examples: ['VAT'] }),
    ),
    tax_rate1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the first tax applied to the quote'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the second tax applied to the quote'),
      v.metadata({ examples: [10] }),
    ),
    tax_name3: v.pipe(
      v.string(),
      v.description('The name of the third tax applied to the quote'),
      v.metadata({ examples: [''] }),
    ),
    tax_rate3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the third tax applied to the quote'),
      v.metadata({ examples: [10] }),
    ),
    total_taxes: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of taxes for the quote'),
      v.metadata({ examples: [10] }),
    ),
    line_items: v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the quote'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of the quote before taxes and discounts'),
      v.metadata({ examples: [10] }),
    ),
    balance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The balance due for the quote after accounting for payments'),
      v.metadata({ examples: [10] }),
    ),
    paid_to_date: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount paid on the quote so far'),
      v.metadata({ examples: [10] }),
    ),
    discount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The discount amount or percentage applied to the quote'),
      v.metadata({ examples: [10] }),
    ),
    partial: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The partial or deposit amount for the quote'),
      v.metadata({ examples: [10] }),
    ),
    is_amount_discount: v.pipe(
      v.boolean(),
      v.description('Boolean flag indicating if the discount is a fixed amount or a percentage'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Boolean flag indicating if the quote has been deleted'),
      v.metadata({ examples: [false] }),
    ),
    uses_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description('Boolean flag indicating if the taxes used are inclusive or exclusive'),
      v.metadata({ examples: [true] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date the quote was created'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    last_sent_date: v.pipe(
      v.string(),
      v.description('The last date the quote was sent to the client, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    next_send_date: v.pipe(
      v.string(),
      v.description(
        'The next scheduled date for sending a reminder for the quote, an empty string when not set',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    partial_due_date: v.pipe(
      v.string(),
      v.description('The due date for the partial or deposit amount, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    due_date: v.pipe(
      v.string(),
      v.description('The due date for the total amount of the quote, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp of the last update to the quote'),
      v.metadata({ examples: [1434342123] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp of when the quote was archived'),
      v.metadata({ examples: [1434342123] }),
    ),
    custom_surcharge1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('First custom surcharge amount for the quote'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Second custom surcharge amount for the quote'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Third custom surcharge amount for the quote'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge4: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Fourth custom surcharge amount for the quote'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge_tax1: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax2: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax3: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax4: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
      ),
      v.metadata({ examples: [true] }),
    ),
    location_id: v.pipe(
      v.string(),
      v.description('The client location id that this invoice relates to'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    design_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the design template used for this quote'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    exchange_rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The exchange rate used for currency conversion'),
      v.metadata({ examples: [1] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the project associated with this quote'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    subscription_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the subscription associated with this quote'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the vendor associated with this quote'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    tax_info: v.pipe(v.any(), v.description('Calculated tax data for this entity')),
    sync: v.pipe(
      v.nullable(v.any()),
      v.description('External accounting sync metadata for this entity'),
    ),
    entity_type: v.pipe(
      v.string(),
      v.description('The entity type identifier returned by the API'),
    ),
    has_tasks: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    has_expenses: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    e_invoice: v.pipe(v.any(), v.description('E-invoice configuration and data')),
    invoice_id: v.pipe(
      v.string(),
      v.description('The hashed id of the invoice created from this quote'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the quote was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    reminder1_sent: v.pipe(
      v.string(),
      v.description('Date the first reminder was sent'),
      v.metadata({ examples: ['2024-01-15'] }),
    ),
    reminder2_sent: v.pipe(
      v.string(),
      v.description('Date the second reminder was sent'),
      v.metadata({ examples: ['2024-01-22'] }),
    ),
    reminder3_sent: v.pipe(
      v.string(),
      v.description('Date the third reminder was sent'),
      v.metadata({ examples: ['2024-01-29'] }),
    ),
    reminder_last_sent: v.pipe(
      v.string(),
      v.description('Date the last reminder was sent'),
      v.metadata({ examples: ['2024-01-29'] }),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the quote'),
    ),
    invitations: v.pipe(v.array(v.object({})), v.description('The invitations of the quote')),
  }),
)

export type Quote = v.InferOutput<typeof QuoteSchema>

export const ChartForecastRequestSchema = v.object({
  date_range: v.optional(v.unknown()),
  start_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  end_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  include_drafts: v.optional(v.boolean()),
  bucket_type: v.optional(v.picklist(['daily', 'weekly', 'monthly']), 'monthly'),
})

export type ChartForecastRequest = v.InferOutput<typeof ChartForecastRequestSchema>

export const DesignDefaultRequestSchema = v.object({
  entity: v.picklist(['invoice', 'quote', 'credit', 'purchase_order', 'recurring_invoice']),
  design_id: v.pipe(v.string(), v.description('Design hashed ID.')),
  settings_level: v.optional(v.picklist(['company', 'client', 'group_settings']), 'company'),
  client_id: v.optional(
    v.pipe(v.string(), v.description('Client hashed ID. Required when settings_level is client.')),
  ),
  group_settings_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Group settings hashed ID. Required when settings_level is group_settings.'),
    ),
  ),
})

export type DesignDefaultRequest = v.InferOutput<typeof DesignDefaultRequestSchema>

export const InvoiceInvitationRequestSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The entity invitation hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
  ),
  client_contact_id: v.pipe(
    v.string(),
    v.description('The client contact hashed id'),
    v.metadata({ examples: ['Opnel5aKBz'] }),
  ),
  key: v.optional(
    v.pipe(
      v.string(),
      v.description('The invitation key'),
      v.metadata({ examples: ['Opnel5aKBz4343343566236gvbb'], readOnly: true }),
    ),
  ),
  link: v.optional(
    v.pipe(
      v.string(),
      v.description('The invitation link'),
      v.metadata({
        examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
  ),
  sent_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The invitation sent date'),
      v.metadata({ readOnly: true }),
    ),
  ),
  viewed_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The invitation viewed date'),
      v.metadata({ readOnly: true }),
    ),
  ),
  opened_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The invitation opened date'),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
  ),
  archived_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
  ),
  email_error: v.optional(
    v.pipe(
      v.string(),
      v.description('The email error'),
      v.metadata({ examples: ['The email error'], readOnly: true }),
    ),
  ),
  email_status: v.optional(
    v.pipe(v.string(), v.description('The email status'), v.metadata({ readOnly: true })),
  ),
})

export type InvoiceInvitationRequest = v.InferOutput<typeof InvoiceInvitationRequestSchema>

export const InvoiceRequestSchema = v.object({
  user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['AxP7K9nY5z'] }),
    ),
  ),
  assigned_user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: ['Bw2M8vR4qL'] }),
    ),
  ),
  client_id: v.pipe(
    v.string(),
    v.description('The client hashed id'),
    v.metadata({ examples: ['Ht5N9cX3jK'] }),
  ),
  location_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The location id of the client this request related to'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
  ),
  number: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The invoice number - is a unique alpha numeric number per invoice per company',
      ),
      v.metadata({ examples: ['INV-2024-0001'] }),
    ),
  ),
  po_number: v.optional(
    v.pipe(
      v.string(),
      v.description('The purchase order associated with this invoice'),
      v.metadata({ examples: ['PO-2024-0123'] }),
    ),
  ),
  terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The invoice terms'),
      v.metadata({ examples: ['Net 30 - Payment is due within 30 days of invoice date'] }),
    ),
  ),
  public_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('The public notes of the invoice'),
      v.metadata({
        examples: ['Thank you for your business. Please include invoice number with payment.'],
      }),
    ),
  ),
  private_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('The private notes of the invoice'),
      v.metadata({ examples: ['Client requested expedited delivery - premium rates apply'] }),
    ),
  ),
  footer: v.optional(
    v.pipe(
      v.string(),
      v.description('The invoice footer notes'),
      v.metadata({ examples: ['Payment accepted via bank transfer or credit card'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Department: Sales'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Region: North America'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Contract: C-2024-156'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Priority: High'] }),
    ),
  ),
  tax_name1: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['VAT'] })),
  ),
  tax_name2: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
  ),
  tax_rate1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [20] }),
    ),
  ),
  tax_rate2: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [5] }),
    ),
  ),
  tax_name3: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['State Tax'] })),
  ),
  tax_rate3: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [8.5] }),
    ),
  ),
  line_items: v.optional(
    v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the invoice'),
    ),
  ),
  invitations: v.optional(
    v.pipe(
      v.array(InvoiceInvitationRequestSchema),
      v.description('An array of objects which define the invitations of the invoice'),
    ),
  ),
  discount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The invoice discount, can be an amount or a percentage'),
      v.metadata({ examples: [15] }),
    ),
  ),
  partial: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The deposit/partial amount'),
      v.metadata({ examples: [250] }),
    ),
  ),
  is_amount_discount: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Flag determining if the discount is an amount or a percentage'),
      v.metadata({ examples: [true] }),
    ),
  ),
  uses_inclusive_taxes: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Defines the type of taxes used as either inclusive or exclusive'),
      v.metadata({ examples: [true] }),
    ),
  ),
  date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The Invoice Date'),
      v.metadata({ examples: ['2024-03-15'] }),
    ),
  ),
  partial_due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The due date for the deposit/partial amount'),
      v.metadata({ examples: ['2024-03-29'] }),
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The due date of the invoice'),
      v.metadata({ examples: ['2024-04-14'] }),
    ),
  ),
  custom_surcharge1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('First Custom Surcharge'),
      v.metadata({ examples: [25] }),
    ),
  ),
  custom_surcharge2: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Second Custom Surcharge'),
      v.metadata({ examples: [35] }),
    ),
  ),
  custom_surcharge3: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Third Custom Surcharge'),
      v.metadata({ examples: [45] }),
    ),
  ),
  custom_surcharge4: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Fourth Custom Surcharge'),
      v.metadata({ examples: [55] }),
    ),
  ),
  custom_surcharge_tax1: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
  ),
  custom_surcharge_tax2: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
  ),
  custom_surcharge_tax3: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
  ),
  custom_surcharge_tax4: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The project associated with this invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  ),
})

export type InvoiceRequest = v.InferOutput<typeof InvoiceRequestSchema>

export const ProductRequestSchema = v.object({
  assigned_user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed ID of the user assigned to this product.'),
      v.metadata({ examples: ['pR0j3'] }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed ID of the project that this product is associated with.'),
      v.metadata({ examples: ['pR0j3'] }),
    ),
  ),
  vendor_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed ID of the vendor that this product is associated with.'),
      v.metadata({ examples: ['pR0j3'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom value field 1.'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom value field 2.'),
      v.metadata({ examples: ['Custom value 2'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom value field 3.'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom value field 4.'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
  ),
  product_key: v.optional(
    v.pipe(v.string(), v.description('The product key.'), v.metadata({ examples: ['1234'] })),
  ),
  notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Notes about the product.'),
      v.metadata({ examples: ['These are some notes about the product.'] }),
    ),
  ),
  cost: v.optional(
    v.pipe(v.number(), v.description('The cost of the product.'), v.metadata({ examples: [10] })),
  ),
  price: v.optional(
    v.pipe(v.number(), v.description('The price of the product.'), v.metadata({ examples: [20] })),
  ),
  quantity: v.pipe(
    v.optional(v.number(), 1),
    v.description('The quantity of the product.'),
    v.metadata({ examples: [5] }),
  ),
  tax_name1: v.optional(
    v.pipe(
      v.string(),
      v.description('The default tax name associated with this product'),
      v.metadata({ examples: ['Tax 1'] }),
    ),
  ),
  tax_rate1: v.optional(
    v.pipe(
      v.number(),
      v.description('The default tax rate for this product'),
      v.metadata({ examples: [10] }),
    ),
  ),
  tax_name2: v.optional(
    v.pipe(
      v.string(),
      v.description('The default tax name associated with this product'),
      v.metadata({ examples: ['Tax 2'] }),
    ),
  ),
  tax_rate2: v.optional(
    v.pipe(
      v.number(),
      v.description('The default tax rate for this product'),
      v.metadata({ examples: [5] }),
    ),
  ),
  tax_name3: v.optional(
    v.pipe(
      v.string(),
      v.description('The default tax name associated with this product'),
      v.metadata({ examples: ['Tax 3'] }),
    ),
  ),
  tax_rate3: v.optional(
    v.pipe(
      v.number(),
      v.description('The default tax rate for this product'),
      v.metadata({ examples: [0] }),
    ),
  ),
  in_stock_quantity: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 0),
    v.description(
      'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
    ),
  ),
  stock_notification: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Indicates whether stock notifications are enabled for this product'),
  ),
  stock_notification_threshold: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 0),
    v.description('The minimum quantity threshold for which stock notifications will be triggered'),
  ),
  max_quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximum quantity that can be ordered for this product'),
    ),
  ),
  product_image: v.optional(v.pipe(v.string(), v.description('The URL of the product image'))),
  tax_id: v.pipe(
    v.optional(v.string(), '1'),
    v.description(
      "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
    ),
    v.metadata({ examples: ['1'] }),
  ),
  income_account_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
      ),
      v.metadata({ examples: ['42'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  ),
})

export type ProductRequest = v.InferOutput<typeof ProductRequestSchema>

export const BankIntegrationSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The bank integration hashed id'),
      v.metadata({ examples: ['AS3df3A'], readOnly: true }),
    ),
    bank_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The bank account id'),
      v.metadata({ examples: [1233434] }),
    ),
    bank_account_name: v.pipe(
      v.string(),
      v.description('The name of the account'),
      v.metadata({ examples: ['My Checking Acc'] }),
    ),
    bank_account_number: v.pipe(
      v.string(),
      v.description('The account number'),
      v.metadata({ examples: ['111 234 2332'] }),
    ),
    bank_account_status: v.pipe(
      v.string(),
      v.description('The status of the bank account'),
      v.metadata({ examples: ['ACTIVE'] }),
    ),
    bank_account_type: v.pipe(
      v.string(),
      v.description('The type of account'),
      v.metadata({ examples: ['CREDITCARD'] }),
    ),
    balance: v.pipe(
      v.number(),
      v.description('The current bank balance if available'),
      v.metadata({ examples: [1000000] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('iso_3166_3 code'),
      v.metadata({ examples: ['USD'] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    auto_sync: v.pipe(
      v.boolean(),
      v.description(
        'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the bank integration was created, as a Unix timestamp in seconds'),
    ),
    disabled_upstream: v.pipe(
      v.boolean(),
      v.description(
        'Whether the bank connection was disabled by the provider and needs to be reconnected',
      ),
    ),
    from_date: v.pipe(
      v.string(),
      v.description(
        'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
      ),
    ),
    integration_type: v.pipe(
      v.string(),
      v.description('The integration provider, YODLEE or NORDIGEN'),
    ),
    is_deleted: v.pipe(v.boolean(), v.description('Whether the bank integration has been deleted')),
    nickname: v.pipe(
      v.string(),
      v.description(
        'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
      ),
    ),
    nordigen_institution_id: v.pipe(
      v.string(),
      v.description(
        'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
      ),
    ),
    provider_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The Yodlee provider account id the integration was created from, 0 when not set',
      ),
    ),
    provider_name: v.pipe(
      v.string(),
      v.description(
        'The name of the bank as reported by the bank data provider, an empty string when not set',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the bank integration was last changed, as a Unix timestamp in seconds'),
    ),
  }),
)

export type BankIntegration = v.InferOutput<typeof BankIntegrationSchema>

export const CompanyTokenSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The token name'),
      v.metadata({ examples: ['Token Name'] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('The token value'),
      v.metadata({ examples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'] }),
    ),
    is_system: v.pipe(
      v.boolean(),
      v.description('Determines whether the token is created by the system rather than a user'),
      v.metadata({ examples: [true] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the API token was created, as a Unix timestamp in seconds'),
    ),
    id: v.pipe(v.string(), v.description('The company token hashed id')),
    is_deleted: v.pipe(v.boolean(), v.description('Whether the company token has been deleted')),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the API token was last changed, as a Unix timestamp in seconds'),
    ),
    user_id: v.pipe(v.string(), v.description('The hashed id of the user the token belongs to')),
  }),
)

export type CompanyToken = v.InferOutput<typeof CompanyTokenSchema>

export const PurchaseOrderSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique hashed identifier for the purchase order'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The unique hashed identifier for the user who created the purchase order'),
      v.metadata({ examples: [''] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The unique hashed identifier for the user assigned to the purchase order'),
      v.metadata({ examples: [''] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description(
        'The unique hashed identifier for the vendor associated with the purchase order',
      ),
      v.metadata({ examples: [''] }),
    ),
    status_id: v.pipe(
      v.string(),
      v.description('The status of the purchase order represented by a unique identifier'),
      v.metadata({ examples: [''] }),
    ),
    number: v.pipe(
      v.string(),
      v.description('The unique alpha-numeric purchase order number per company'),
      v.metadata({ examples: ['PO_101'] }),
    ),
    terms: v.pipe(
      v.string(),
      v.description('The terms and conditions for the purchase order'),
      v.metadata({ examples: ['These are some purchase order terms. Valid for 14 days.'] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('Publicly visible notes associated with the purchase order'),
      v.metadata({ examples: ['These are public notes which the vendor may see'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description(
        'Privately visible notes associated with the purchase order, not disclosed to the vendor',
      ),
      v.metadata({ examples: ['These are private notes, not to be disclosed to the vendor'] }),
    ),
    footer: v.pipe(
      v.string(),
      v.description('The footer text of the purchase order'),
      v.metadata({ examples: ['The text goes in the footer of the purchase order'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('First custom value field for additional information'),
      v.metadata({ examples: ['A custom value'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('Second custom value field for additional information'),
      v.metadata({ examples: ['A custom value'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('Third custom value field for additional information'),
      v.metadata({ examples: ['A custom value'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('Fourth custom value field for additional information'),
      v.metadata({ examples: ['A custom value'] }),
    ),
    tax_name1: v.pipe(
      v.string(),
      v.description('The name of the first tax applied to the purchase order'),
      v.metadata({ examples: ['GST'] }),
    ),
    tax_name2: v.pipe(
      v.string(),
      v.description('The name of the second tax applied to the purchase order'),
      v.metadata({ examples: ['VAT'] }),
    ),
    tax_rate1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the first tax applied to the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the second tax applied to the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    tax_name3: v.pipe(
      v.string(),
      v.description('The name of the third tax applied to the purchase order'),
      v.metadata({ examples: [''] }),
    ),
    tax_rate3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the third tax applied to the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    total_taxes: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of taxes applied to the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    line_items: v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the purchase order'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of the purchase order before taxes and discounts'),
      v.metadata({ examples: [10] }),
    ),
    balance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The balance due for the purchase order after accounting for payments'),
      v.metadata({ examples: [10] }),
    ),
    paid_to_date: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount paid on the purchase order so far'),
      v.metadata({ examples: [10] }),
    ),
    discount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The discount amount or percentage applied to the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    partial: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The partial or deposit amount for the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    is_amount_discount: v.pipe(
      v.boolean(),
      v.description('Boolean flag indicating if the discount is a fixed amount or a percentage'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Boolean flag indicating if the purchase order has been deleted'),
      v.metadata({ examples: [false] }),
    ),
    uses_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description('Boolean flag indicating if the taxes used are inclusive or exclusive'),
      v.metadata({ examples: [true] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date the purchase order was created'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    last_sent_date: v.pipe(
      v.string(),
      v.description(
        'The last date the purchase order was sent to the vendor, an empty string when not set',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    next_send_date: v.pipe(
      v.string(),
      v.description(
        'Not used: no reminders are sent for purchase orders, so this is normally an empty string',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    partial_due_date: v.pipe(
      v.string(),
      v.description('The due date for the partial or deposit amount, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    due_date: v.pipe(
      v.string(),
      v.description(
        'The due date for the total amount of the purchase order, an empty string when not set',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    custom_surcharge1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('First custom surcharge amount for the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Second custom surcharge amount for the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Third custom surcharge amount for the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge4: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Fourth custom surcharge amount for the purchase order'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge_tax1: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax2: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax3: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax4: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
      ),
      v.metadata({ examples: [true] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the client associated with this purchase order'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    currency_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the currency'),
      v.metadata({ examples: ['1'] }),
    ),
    design_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the design template used for this purchase order'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    exchange_rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The exchange rate used for currency conversion'),
      v.metadata({ examples: [1] }),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the related invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    quote_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the related quote'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    location_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the location'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    po_number: v.pipe(
      v.string(),
      v.description('The purchase order number'),
      v.metadata({ examples: ['PO-2024-001'] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the project associated with this purchase order'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    reminder1_sent: v.pipe(
      v.string(),
      v.description(
        'The date the first reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    reminder2_sent: v.pipe(
      v.string(),
      v.description(
        'The date the second reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    reminder3_sent: v.pipe(
      v.string(),
      v.description(
        'The date the third reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    reminder_last_sent: v.pipe(
      v.string(),
      v.description(
        'The date the most recent reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    tax_info: v.pipe(v.any(), v.description('Calculated tax data for this entity')),
    sync: v.pipe(
      v.nullable(v.any()),
      v.description('External accounting sync metadata for this entity'),
    ),
    entity_type: v.pipe(
      v.string(),
      v.description('The entity type identifier returned by the API'),
    ),
    has_tasks: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    has_expenses: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    e_invoice: v.pipe(v.any(), v.description('E-invoice configuration and data')),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the purchase order was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    subscription_id: v.pipe(
      v.string(),
      v.description('The subscription associated with this purchase order'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    expense_id: v.pipe(
      v.string(),
      v.description('The expense created from this purchase order'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the purchase order'),
    ),
    invitations: v.pipe(
      v.array(v.object({})),
      v.description('The invitations of the purchase order'),
    ),
  }),
)

export type PurchaseOrder = v.InferOutput<typeof PurchaseOrderSchema>

export const DocumentBulkRequestSchema = v.object({
  ids: v.pipe(v.array(v.pipe(v.string(), v.description('Document hashed ID.'))), v.minLength(1)),
  action: v.picklist(['archive', 'restore', 'delete', 'download']),
})

export type DocumentBulkRequest = v.InferOutput<typeof DocumentBulkRequestSchema>

export const InvoiceInvitationSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The entity invitation hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    client_contact_id: v.pipe(
      v.string(),
      v.description('The client contact hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    key: v.pipe(
      v.string(),
      v.description('The invitation key'),
      v.metadata({ examples: ['Opnel5aKBz4343343566236gvbb'], readOnly: true }),
    ),
    link: v.pipe(
      v.string(),
      v.description('The invitation link'),
      v.metadata({
        examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    sent_date: v.pipe(
      v.string(),
      v.description('The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set'),
      v.metadata({ readOnly: true }),
    ),
    viewed_date: v.pipe(
      v.string(),
      v.description(
        'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      ),
      v.metadata({ readOnly: true }),
    ),
    opened_date: v.pipe(
      v.string(),
      v.description(
        'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      ),
      v.metadata({ readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the invitation was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    message_id: v.pipe(
      v.string(),
      v.description(
        'The message id the mail provider returned for the last email sent for this invitation',
      ),
      v.metadata({ readOnly: true }),
    ),
    email_error: v.pipe(
      v.string(),
      v.description('The email error'),
      v.metadata({ examples: ['The email error'], readOnly: true }),
    ),
    email_status: v.pipe(
      v.string(),
      v.description('The email status'),
      v.metadata({ readOnly: true }),
    ),
    can_sign: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
      ),
      v.metadata({ examples: [false], readOnly: true }),
    ),
  }),
)

export type InvoiceInvitation = v.InferOutput<typeof InvoiceInvitationSchema>

export const VendorContactSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the vendor contact'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    first_name: v.pipe(
      v.string(),
      v.description('The first name of the contact'),
      v.metadata({ examples: ['Harry'] }),
    ),
    last_name: v.pipe(
      v.string(),
      v.description('The last name of the contact'),
      v.metadata({ examples: ['Windsor'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description('The contacts phone number'),
      v.metadata({ examples: ['555-123-1234'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['2022-10-10'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['$1000'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: [''] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('The contact email address'),
      v.metadata({ examples: ['harry@windsor.com'] }),
    ),
    password: v.pipe(
      v.string(),
      v.description('The hashed password of the contact'),
      v.metadata({ examples: ['*****'] }),
    ),
    is_primary: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag determining if the contact is the primary contact for the vendor',
      ),
      v.metadata({ examples: [true] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    send_email: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether to send emails to this contact'),
      v.metadata({ examples: [true] }),
    ),
    cc_only: v.pipe(
      v.boolean(),
      v.description(
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
      ),
      v.metadata({ examples: [false] }),
    ),
    can_sign: v.pipe(
      v.boolean(),
      v.description(
        'When true this contact is permitted to electronically sign purchase order invitations.',
      ),
      v.metadata({ examples: [false] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    last_login: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the contact last logged in to the vendor portal, as a Unix timestamp in seconds; 0 when never',
      ),
    ),
    link: v.pipe(v.string(), v.description('The vendor portal login link of the contact')),
  }),
)

export type VendorContact = v.InferOutput<typeof VendorContactSchema>

export const VendorRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Vendor name'),
    v.metadata({ examples: ['ABC Supply Company'] }),
  ),
  address1: v.optional(
    v.pipe(
      v.string(),
      v.description('Primary address line'),
      v.metadata({ examples: ['123 Main Street'] }),
    ),
  ),
  address2: v.optional(
    v.pipe(
      v.string(),
      v.description('Secondary address line'),
      v.metadata({ examples: ['Suite 100'] }),
    ),
  ),
  city: v.optional(
    v.pipe(v.string(), v.description('City'), v.metadata({ examples: ['New York'] })),
  ),
  state: v.optional(
    v.pipe(v.string(), v.description('State or province'), v.metadata({ examples: ['NY'] })),
  ),
  postal_code: v.optional(
    v.pipe(v.string(), v.description('Postal code'), v.metadata({ examples: ['10001'] })),
  ),
  country_id: v.optional(
    v.pipe(v.string(), v.description('Country ID'), v.metadata({ examples: ['1'] })),
  ),
  phone: v.optional(
    v.pipe(
      v.string(),
      v.description('Phone number'),
      v.metadata({ examples: ['+1-555-123-4567'] }),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('Email address'),
      v.metadata({ examples: ['contact@abcsupply.com'] }),
    ),
  ),
  website: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Website URL'),
      v.metadata({ examples: ['https://www.abcsupply.com'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 1'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 2'),
      v.metadata({ examples: ['Custom value 2'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 3'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 4'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
  ),
  is_deleted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the vendor is deleted'),
      v.metadata({ examples: [false] }),
    ),
  ),
  archived_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when vendor was archived'),
      v.metadata({ examples: [1640995200] }),
    ),
  ),
  contacts: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            first_name: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
            last_name: v.pipe(v.string(), v.metadata({ examples: ['Doe'] })),
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.metadata({ examples: ['john.doe@abcsupply.com'] }),
            ),
            phone: v.pipe(v.string(), v.metadata({ examples: ['+1-555-123-4567'] })),
            send_email: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
      ),
      v.description('Array of vendor contacts'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  ),
})

export type VendorRequest = v.InferOutput<typeof VendorRequestSchema>

export const CompanySettingsSchema = v.object({
  currency_id: v.pipe(
    v.string(),
    v.description('The default currency id'),
    v.metadata({ examples: ['1'] }),
  ),
  timezone_id: v.optional(
    v.pipe(v.string(), v.description('The timezone id'), v.metadata({ examples: ['15'] })),
  ),
  date_format_id: v.optional(
    v.pipe(v.string(), v.description('The date format id'), v.metadata({ examples: ['15'] })),
  ),
  military_time: v.optional(
    v.pipe(v.boolean(), v.description('Toggles 12/24 hour time'), v.metadata({ examples: [true] })),
  ),
  language_id: v.optional(
    v.pipe(v.string(), v.description('The language id'), v.metadata({ examples: ['1'] })),
  ),
  show_currency_code: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the currency symbol or code is shown'),
      v.metadata({ examples: [true] }),
    ),
  ),
  payment_terms: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The payment terms in days as a string: -1 sets no payment term, 0 sets payment due immediately. An empty string when not set',
      ),
      v.metadata({ examples: ['30'] }),
    ),
  ),
  company_gateway_ids: v.optional(
    v.pipe(
      v.string(),
      v.description('A commad separate list of available gateways'),
      v.metadata({ examples: ['1,2,3,4'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(v.string(), v.description('A Custom Label'), v.metadata({ examples: ['Custom Label'] })),
  ),
  custom_value2: v.optional(
    v.pipe(v.string(), v.description('A Custom Label'), v.metadata({ examples: ['Custom Label'] })),
  ),
  custom_value3: v.optional(
    v.pipe(v.string(), v.description('A Custom Label'), v.metadata({ examples: ['Custom Label'] })),
  ),
  custom_value4: v.optional(
    v.pipe(v.string(), v.description('A Custom Label'), v.metadata({ examples: ['Custom Label'] })),
  ),
  default_task_rate: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The default task rate'),
      v.metadata({ examples: [10] }),
    ),
  ),
  send_reminders: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether reminders are sent'),
      v.metadata({ examples: [true] }),
    ),
  ),
  enable_client_portal_tasks: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Show/hide the tasks panel in the client portal'),
      v.metadata({ examples: [true] }),
    ),
  ),
  email_style: v.optional(
    v.pipe(
      v.picklist(['plain', 'light', 'dark', 'custom']),
      v.description('options include plain,light,dark,custom'),
      v.metadata({ examples: ['light'] }),
    ),
  ),
  reply_to_email: v.optional(
    v.pipe(
      v.string(),
      v.description('The reply to email address, an empty string when not set'),
      v.metadata({ examples: ['email@gmail.com'] }),
    ),
  ),
  bcc_email: v.optional(
    v.pipe(
      v.string(),
      v.description('A comma separate list of BCC emails'),
      v.metadata({ examples: ['email@gmail.com, contact@gmail.com'] }),
    ),
  ),
  disposition_notification_to: v.optional(
    v.pipe(
      v.union([v.literal(''), v.pipe(v.string(), v.email())]),
      v.description(
        'Address for read receipts. Sent as both the Disposition-Notification-To and Return-Receipt-To (Outlook) headers',
      ),
      v.metadata({ examples: ['email@gmail.com'] }),
    ),
  ),
  pdf_email_attachment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether to attach PDF as attachment'),
      v.metadata({ examples: [true] }),
    ),
  ),
  ubl_email_attachment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether to attach UBL as attachment'),
      v.metadata({ examples: [true] }),
    ),
  ),
  email_style_custom: v.optional(
    v.pipe(
      v.string(),
      v.description('The custom template'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  counter_number_applied: v.optional(
    v.pipe(
      v.picklist(['when_saved', 'when_sent', 'when_paid']),
      v.description('enum when the invoice number counter is set'),
      v.metadata({ examples: ['when_sent'] }),
    ),
  ),
  quote_number_applied: v.optional(
    v.pipe(
      v.picklist(['when_saved', 'when_sent']),
      v.description('enum when the quote number counter is set'),
      v.metadata({ examples: ['when_sent'] }),
    ),
  ),
  custom_message_dashboard: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom message which is displayed on the dashboard'),
      v.metadata({ examples: ['Please pay invoices immediately'] }),
    ),
  ),
  custom_message_unpaid_invoice: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
      ),
      v.metadata({ examples: ['Please pay invoices immediately'] }),
    ),
  ),
  custom_message_paid_invoice: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
      ),
      v.metadata({ examples: ['Thanks for paying this invoice!'] }),
    ),
  ),
  custom_message_unapproved_quote: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
      ),
      v.metadata({ examples: ['Please approve quote'] }),
    ),
  ),
  lock_invoices: v.optional(
    v.pipe(
      v.picklist(['off', 'when_sent', 'when_paid', 'end_of_month']),
      v.description('Toggles whether invoices are locked once sent and cannot be modified further'),
      v.metadata({ examples: ['off'] }),
    ),
  ),
  auto_archive_invoice: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a invoice is archived immediately following payment'),
      v.metadata({ examples: [true] }),
    ),
  ),
  auto_archive_quote: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a quote is archived after being converted to a invoice'),
      v.metadata({ examples: [true] }),
    ),
  ),
  auto_convert_quote: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a quote is converted to a invoice when approved'),
      v.metadata({ examples: [true] }),
    ),
  ),
  inclusive_taxes: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Boolean flag determining whether inclusive or exclusive taxes are used'),
      v.metadata({ examples: [true] }),
    ),
  ),
  translations: v.optional(
    v.pipe(
      v.object({}),
      v.description('JSON payload of customized translations'),
      v.metadata({ examples: [{}] }),
    ),
  ),
  task_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the task number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  task_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for tasks'),
      v.metadata({ examples: [1] }),
    ),
  ),
  reminder_send_time: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Time from UTC +0 when the email will be sent to the client'),
      v.metadata({ examples: [32400] }),
    ),
  ),
  expense_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the expense number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  expense_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for expenses'),
      v.metadata({ examples: [1] }),
    ),
  ),
  vendor_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the vendor number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  vendor_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for vendors'),
      v.metadata({ examples: [1] }),
    ),
  ),
  ticket_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the ticket number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  ticket_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for tickets'),
      v.metadata({ examples: [1] }),
    ),
  ),
  payment_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the payment number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  payment_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for payments'),
      v.metadata({ examples: [1] }),
    ),
  ),
  invoice_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the invoice number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  invoice_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for invoices'),
      v.metadata({ examples: [1] }),
    ),
  ),
  quote_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the quote number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  quote_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for quotes'),
      v.metadata({ examples: [1] }),
    ),
  ),
  client_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the client number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  client_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for clients'),
      v.metadata({ examples: [1] }),
    ),
  ),
  credit_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the credit number pattern'),
      v.metadata({ examples: ['{$year}-{$counter}'] }),
    ),
  ),
  credit_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for credits'),
      v.metadata({ examples: [1] }),
    ),
  ),
  reset_counter_frequency_id: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.string()]),
      v.description(
        'How often the number counters are reset, as a frequency id string (see RecurringInvoice frequency_id). 0, the default, never resets them',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  reset_counter_date: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The explicit date which is used to reset counters, an empty string when not set',
      ),
      v.metadata({ examples: ['2019-01-01'] }),
    ),
  ),
  counter_padding: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Pads the counter with leading zeros'),
      v.metadata({ examples: [1] }),
    ),
  ),
  shared_invoice_quote_counter: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Flags whether to share the counter for invoices and quotes'),
      v.metadata({ examples: [true] }),
    ),
  ),
  invoice_terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The default invoice terms'),
      v.metadata({ examples: ['Invoice Terms are...'] }),
    ),
  ),
  quote_terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The default quote terms'),
      v.metadata({ examples: ['Quote Terms are...'] }),
    ),
  ),
  invoice_taxes: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of Taxes that can be applied to the invoice'),
      v.metadata({ examples: [1] }),
    ),
  ),
  invoice_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The default design id (invoice, quote etc)'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  quote_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The default design id (invoice, quote etc)'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  invoice_footer: v.optional(
    v.pipe(
      v.string(),
      v.description('The default invoice footer'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  invoice_labels: v.optional(
    v.pipe(
      v.string(),
      v.description('JSON string of invoice labels'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  tax_rate1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate (float)'),
      v.metadata({ examples: [10] }),
    ),
  ),
  tax_name1: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
  ),
  tax_rate2: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate (float)'),
      v.metadata({ examples: [10] }),
    ),
  ),
  tax_name2: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
  ),
  tax_rate3: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate (float)'),
      v.metadata({ examples: [10] }),
    ),
  ),
  tax_name3: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
  ),
  payment_type_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The default payment type id'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  email_sending_method: v.optional(
    v.pipe(
      v.picklist([
        'default',
        'gmail',
        'office365',
        'client_postmark',
        'client_mailgun',
        'mailgun',
        'client_brevo',
      ]),
      v.description('The email driver to use to send email'),
      v.metadata({ examples: ['default'] }),
    ),
  ),
  gmail_sending_user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed_id of the user account to send email from'),
      v.metadata({ examples: ['F76sd34D'] }),
    ),
  ),
  email_subject_invoice: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ examples: ['Your Invoice Subject'] })),
  ),
  email_subject_quote: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ examples: ['Your Quote Subject'] })),
  ),
  email_subject_payment: v.optional(
    v.pipe(v.string(), v.description(''), v.metadata({ examples: ['Your Payment Subject'] })),
  ),
  email_template_invoice: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for invoice emails'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_quote: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for quote emails'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_payment: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for payment emails'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_subject_reminder1: v.optional(
    v.pipe(
      v.string(),
      v.description('Email subject for Reminder'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_subject_reminder2: v.optional(
    v.pipe(
      v.string(),
      v.description('Email subject for Reminder'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_subject_reminder3: v.optional(
    v.pipe(
      v.string(),
      v.description('Email subject for Reminder'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_subject_reminder_endless: v.optional(
    v.pipe(
      v.string(),
      v.description('Email subject for endless reminders'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_reminder1: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for Reminder 1'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_reminder2: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for Reminder 2'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_reminder3: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for Reminder 3'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_reminder_endless: v.optional(
    v.pipe(
      v.string(),
      v.description('The full template for enless reminders'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  show_accept_invoice_terms: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the terms dialogue is shown to the client'),
      v.metadata({ examples: [true] }),
    ),
  ),
  show_accept_quote_terms: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the terms dialogue is shown to the client'),
      v.metadata({ examples: [true] }),
    ),
  ),
  require_invoice_signature: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a invoice signature is required'),
      v.metadata({ examples: [true] }),
    ),
  ),
  require_quote_signature: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether a quote signature is required'),
      v.metadata({ examples: [true] }),
    ),
  ),
  name: v.optional(
    v.pipe(v.string(), v.description('The company name'), v.metadata({ examples: ['Acme Co'] })),
  ),
  company_logo: v.optional(
    v.pipe(
      v.string(),
      v.description('The company logo file'),
      v.metadata({ examples: ['logo.png'] }),
    ),
  ),
  website: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The company website URL'),
      v.metadata({ examples: ['https://www.acme.com'] }),
    ),
  ),
  address1: v.optional(
    v.pipe(
      v.string(),
      v.description('The company address line 1'),
      v.metadata({ examples: ['Suite 888'] }),
    ),
  ),
  address2: v.optional(
    v.pipe(
      v.string(),
      v.description('The company address line 2'),
      v.metadata({ examples: ['5 Jimbo Way'] }),
    ),
  ),
  city: v.optional(
    v.pipe(v.string(), v.description('The company city'), v.metadata({ examples: ['Sydney'] })),
  ),
  state: v.optional(
    v.pipe(v.string(), v.description('The company state'), v.metadata({ examples: ['Florida'] })),
  ),
  postal_code: v.optional(
    v.pipe(
      v.string(),
      v.description('The company zip/postal code'),
      v.metadata({ examples: ['90210'] }),
    ),
  ),
  phone: v.optional(
    v.pipe(
      v.string(),
      v.description('The company phone'),
      v.metadata({ examples: ['555-213-3948'] }),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.string(),
      v.description('The company email, an empty string when not set'),
      v.metadata({ examples: ['joe@acme.co'] }),
    ),
  ),
  country_id: v.optional(
    v.pipe(v.string(), v.description('The country ID'), v.metadata({ examples: ['1'] })),
  ),
  vat_number: v.optional(
    v.pipe(
      v.string(),
      v.description('The company VAT/TAX ID number'),
      v.metadata({ examples: ['32 120 377 720'] }),
    ),
  ),
  page_size: v.optional(
    v.pipe(v.string(), v.description('The default page size'), v.metadata({ examples: ['A4'] })),
  ),
  font_size: v.optional(
    v.pipe(v.number(), v.description('The font size'), v.metadata({ examples: [9] })),
  ),
  primary_font: v.optional(
    v.pipe(v.string(), v.description('The primary font'), v.metadata({ examples: ['roboto'] })),
  ),
  secondary_font: v.optional(
    v.pipe(v.string(), v.description('The secondary font'), v.metadata({ examples: ['roboto'] })),
  ),
  hide_paid_to_date: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Flags whether to hide the paid to date field'),
      v.metadata({ examples: [false] }),
    ),
  ),
  embed_documents: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggled whether to embed documents in the PDF'),
      v.metadata({ examples: [false] }),
    ),
  ),
  all_pages_header: v.optional(
    v.pipe(v.boolean(), v.description('The header for the PDF'), v.metadata({ examples: [false] })),
  ),
  all_pages_footer: v.optional(
    v.pipe(v.boolean(), v.description('The footer for the PDF'), v.metadata({ examples: [false] })),
  ),
  document_email_attachment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether to attach documents in the email'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_client_portal_password: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles password protection of the client portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_email_markup: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles the use of markdown in emails'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_client_portal_dashboard: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the client dashboard is shown in the client portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_client_portal: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Toggles whether the entire client portal is displayed to the client, or only the context',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  email_template_statement: v.optional(
    v.pipe(
      v.string(),
      v.description('The body of the email for statements'),
      v.metadata({ examples: ['template matter'] }),
    ),
  ),
  email_subject_statement: v.optional(
    v.pipe(
      v.string(),
      v.description('The subject of the email for statements'),
      v.metadata({ examples: ['subject matter'] }),
    ),
  ),
  signature_on_pdf: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether the signature (if available) is displayed on the PDF'),
      v.metadata({ examples: [false] }),
    ),
  ),
  quote_footer: v.optional(
    v.pipe(
      v.string(),
      v.description('The default quote footer'),
      v.metadata({ examples: ['the quote footer'] }),
    ),
  ),
  email_subject_custom1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template subject'),
      v.metadata({ examples: ['Custom Subject 1'] }),
    ),
  ),
  email_subject_custom2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template subject'),
      v.metadata({ examples: ['Custom Subject 2'] }),
    ),
  ),
  email_subject_custom3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template subject'),
      v.metadata({ examples: ['Custom Subject 3'] }),
    ),
  ),
  email_template_custom1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template body'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_custom2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template body'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  email_template_custom3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom reminder template body'),
      v.metadata({ examples: ['<HTML></HTML>'] }),
    ),
  ),
  enable_reminder1: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether this reminder is enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_reminder2: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether this reminder is enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_reminder3: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles whether this reminder is enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  num_days_reminder1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Reminder interval'),
      v.metadata({ examples: [9] }),
    ),
  ),
  num_days_reminder2: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Reminder interval'),
      v.metadata({ examples: [9] }),
    ),
  ),
  num_days_reminder3: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Reminder interval'),
      v.metadata({ examples: [9] }),
    ),
  ),
  schedule_reminder1: v.optional(
    v.pipe(
      v.picklist(['after_invoice_date', 'before_due_date', 'after_due_date', '']),
      v.description(
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      ),
      v.metadata({ examples: ['after_invoice_date'] }),
    ),
  ),
  schedule_reminder2: v.optional(
    v.pipe(
      v.picklist(['after_invoice_date', 'before_due_date', 'after_due_date', '']),
      v.description(
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      ),
      v.metadata({ examples: ['after_invoice_date'] }),
    ),
  ),
  schedule_reminder3: v.optional(
    v.pipe(
      v.picklist(['after_invoice_date', 'before_due_date', 'after_due_date', '']),
      v.description(
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      ),
      v.metadata({ examples: ['after_invoice_date'] }),
    ),
  ),
  late_fee_amount1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The late fee amount for reminder 1'),
      v.metadata({ examples: [10] }),
    ),
  ),
  late_fee_amount2: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The late fee amount for reminder 2'),
      v.metadata({ examples: [20] }),
    ),
  ),
  late_fee_amount3: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The late fee amount for reminder 2'),
      v.metadata({ examples: [100] }),
    ),
  ),
  endless_reminder_frequency_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The frequency id of the endless reminder'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  client_online_payment_notification: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if a client should receive the notification for a online payment'),
      v.metadata({ examples: [false] }),
    ),
  ),
  client_manual_payment_notification: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Determines if a client should receive the notification for a manually entered payment',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_e_invoice: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if e-invoicing is enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  default_expense_payment_type_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The default payment type for expenses'),
      v.metadata({ examples: ['0'] }),
    ),
  ),
  e_invoice_type: v.optional(
    v.pipe(v.string(), v.description('The e-invoice type'), v.metadata({ examples: ['EN16931'] })),
  ),
  mailgun_endpoint: v.optional(
    v.pipe(
      v.picklist(['api.mailgun.net', 'api.eu.mailgun.net']),
      v.description('The mailgun endpoint - used to determine whether US or EU endpoints are used'),
      v.metadata({ examples: ['api.mailgun.net'] }),
    ),
  ),
  client_initiated_payments: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if clients can initiate payments directly from the client portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  client_initiated_payments_minimum: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The minimum amount a client can pay'),
      v.metadata({ examples: [10] }),
    ),
  ),
  sync_invoice_quote_columns: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  show_task_item_description: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the task item description is shown on the invoice'),
      v.metadata({ examples: [false] }),
    ),
  ),
  allow_billable_task_items: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if task items can be marked as billable'),
      v.metadata({ examples: [false] }),
    ),
  ),
  accept_client_input_quote_approval: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Determines if clients can approve quotes and also pass through a PO Number reference',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  custom_sending_email: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The FROM address for emails sent through custom SMTP, Mailgun, Brevo or Postmark, an empty string uses the default',
      ),
      v.metadata({ examples: ['bob@gmail.com'] }),
    ),
  ),
  show_paid_stamp: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the PAID stamp is shown on the invoice'),
      v.metadata({ examples: [false] }),
    ),
  ),
  show_shipping_address: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the shipping address is shown on the invoice'),
      v.metadata({ examples: [false] }),
    ),
  ),
  company_logo_size: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The size of the company logo on the PDF as a CSS size, an empty string when not set',
      ),
      v.metadata({ examples: ['65%'] }),
    ),
  ),
  show_email_footer: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the email footer is shown on emails'),
      v.metadata({ examples: [false] }),
    ),
  ),
  email_alignment: v.optional(
    v.pipe(
      v.picklist(['left', 'center', 'right']),
      v.description('The alignment of the email body text, options include left / center / right'),
      v.metadata({ examples: ['left'] }),
    ),
  ),
  auto_bill_standard_invoices: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Determines if standard invoices are automatically billed when they are created or due',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  postmark_secret: v.optional(
    v.pipe(
      v.string(),
      v.description('The Postmark secret API key'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  mailgun_secret: v.optional(
    v.pipe(
      v.string(),
      v.description('The Mailgun secret API key'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  mailgun_domain: v.optional(
    v.pipe(
      v.string(),
      v.description('The Mailgun domain'),
      v.metadata({ examples: ['sandbox123456.mailgun.org'] }),
    ),
  ),
  send_email_on_mark_paid: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if an email is sent when an invoice is marked as paid'),
      v.metadata({ examples: [false] }),
    ),
  ),
  vendor_portal_enable_uploads: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if vendors can upload files to the portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  besr_id: v.optional(
    v.pipe(v.string(), v.description('The BESR ID'), v.metadata({ examples: ['123456'] })),
  ),
  qr_iban: v.optional(
    v.pipe(
      v.string(),
      v.description('The IBAN for the QR code'),
      v.metadata({ examples: ['CH123456'] }),
    ),
  ),
  email_subject_purchase_order: v.optional(
    v.pipe(
      v.string(),
      v.description('The email subject for purchase orders'),
      v.metadata({ examples: ['Purchase Order'] }),
    ),
  ),
  email_template_purchase_order: v.optional(
    v.pipe(
      v.string(),
      v.description('The email template for purchase orders'),
      v.metadata({ examples: ['Please see attached your purchase order.'] }),
    ),
  ),
  require_purchase_order_signature: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if a signature is required on purchase orders'),
      v.metadata({ examples: [false] }),
    ),
  ),
  purchase_order_public_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('The public notes for purchase orders'),
      v.metadata({ examples: ['Please see attached your purchase order.'] }),
    ),
  ),
  purchase_order_terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The terms for purchase orders'),
      v.metadata({ examples: ['Please see attached your purchase order.'] }),
    ),
  ),
  purchase_order_footer: v.optional(
    v.pipe(
      v.string(),
      v.description('The footer for purchase orders'),
      v.metadata({ examples: ['Please see attached your purchase order.'] }),
    ),
  ),
  purchase_order_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The design id for purchase orders'),
      v.metadata({ examples: ['hd677df'] }),
    ),
  ),
  purchase_order_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('The pattern for purchase order numbers'),
      v.metadata({ examples: ['PO-000000'] }),
    ),
  ),
  purchase_order_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The counter for purchase order numbers'),
      v.metadata({ examples: [1] }),
    ),
  ),
  page_numbering_alignment: v.optional(
    v.pipe(
      v.picklist(['L', 'C', 'R']),
      v.description('The alignment for page numbering: L (left), C (center) or R (right)'),
      v.metadata({ examples: ['C'] }),
    ),
  ),
  page_numbering: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if page numbering is enabled on Document PDFs'),
      v.metadata({ examples: [false] }),
    ),
  ),
  auto_archive_invoice_cancelled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if invoices are automatically archived when they are cancelled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  email_from_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The FROM name for emails when using Custom emailers'),
      v.metadata({ examples: ['Bob Smith'] }),
    ),
  ),
  show_all_tasks_client_portal: v.optional(
    v.pipe(
      v.picklist(['all', 'uninvoiced', 'invoiced']),
      v.description('Determines if all tasks are shown on the client portal'),
      v.metadata({ examples: ['all'] }),
    ),
  ),
  entity_send_time: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(24)),
      v.description(
        "The hour (1 to 24) scheduled emails such as recurring invoices and reminders are sent at, in the client's time zone. 0 sends them at midnight UTC",
      ),
      v.metadata({ examples: [9] }),
    ),
  ),
  shared_invoice_credit_counter: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if the invoice and credit counter are shared'),
      v.metadata({ examples: [false] }),
    ),
  ),
  reply_to_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The reply to name for emails'),
      v.metadata({ examples: ['Bob Smith'] }),
    ),
  ),
  hide_empty_columns_on_pdf: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if empty columns are hidden on PDFs'),
      v.metadata({ examples: [false] }),
    ),
  ),
  enable_reminder_endless: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if endless reminders are enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  use_credits_payment: v.optional(
    v.pipe(
      v.picklist(['always', 'option', 'off']),
      v.description('Determines if credits can be used as a payment method'),
      v.metadata({ examples: ['off'] }),
    ),
  ),
  recurring_invoice_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('The pattern for recurring invoice numbers'),
      v.metadata({ examples: ['R-000000'] }),
    ),
  ),
  recurring_invoice_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The counter for recurring invoice numbers'),
      v.metadata({ examples: [1] }),
    ),
  ),
  client_portal_under_payment_minimum: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The minimum payment payment'),
      v.metadata({ examples: [10] }),
    ),
  ),
  auto_bill_date: v.optional(
    v.pipe(
      v.picklist(['on_send_date', 'on_due_date']),
      v.description('Determines when the invoices are auto billed'),
      v.metadata({ examples: ['on_send_date'] }),
    ),
  ),
  primary_color: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)),
      v.description('The primary color for the client portal / document highlights'),
      v.metadata({ examples: ['#ffffff'] }),
    ),
  ),
  secondary_color: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)),
      v.description('The secondary color for the client portal / document highlights'),
      v.metadata({ examples: ['#ffffff'] }),
    ),
  ),
  client_portal_allow_under_payment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if clients can pay invoices under the invoice amount due'),
      v.metadata({ examples: [false] }),
    ),
  ),
  client_portal_allow_over_payment: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if clients can pay invoices over the invoice amount'),
      v.metadata({ examples: [false] }),
    ),
  ),
  auto_bill: v.optional(
    v.pipe(
      v.picklist(['off', 'always', 'optin', 'optout']),
      v.description('Determines how autobilling is applied for recurring invoices'),
      v.metadata({ examples: ['off'] }),
    ),
  ),
  client_portal_terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The terms which are displayed on the client portal'),
      v.metadata({ examples: ['Please see attached your invoice.'] }),
    ),
  ),
  client_portal_privacy_policy: v.optional(
    v.pipe(
      v.string(),
      v.description('The privacy policy which is displayed on the client portal'),
      v.metadata({ examples: ['These are the terms of use for using the client portal.'] }),
    ),
  ),
  client_can_register: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if clients can register on the client portal'),
      v.metadata({ examples: [false] }),
    ),
  ),
  portal_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The design id for the client portal'),
      v.metadata({ examples: ['hd677df'] }),
    ),
  ),
  late_fee_endless_percent: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The late fee percentage for endless late fees'),
      v.metadata({ examples: [10] }),
    ),
  ),
  late_fee_endless_amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The late fee amount for endless late fees'),
      v.metadata({ examples: [10] }),
    ),
  ),
  auto_email_invoice: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Determines if invoices are automatically emailed when they are created'),
      v.metadata({ examples: [false] }),
    ),
  ),
  email_signature: v.optional(
    v.pipe(
      v.string(),
      v.description('The email signature for emails'),
      v.metadata({ examples: ['Bob Smith'] }),
    ),
  ),
  classification: v.optional(
    v.pipe(
      v.string(),
      v.description('The classification for the company'),
      v.metadata({ examples: ['individual'] }),
    ),
  ),
  valid_until: v.optional(
    v.pipe(
      v.string(),
      v.description('Default validity period for quotes'),
      v.metadata({ examples: ['30 days'] }),
    ),
  ),
  credit_terms: v.optional(
    v.pipe(
      v.string(),
      v.description('Default terms for credit notes'),
      v.metadata({ examples: ['Credit note terms'] }),
    ),
  ),
  credit_footer: v.optional(
    v.pipe(
      v.string(),
      v.description('Default footer for credit notes'),
      v.metadata({ examples: ['Credit note footer'] }),
    ),
  ),
  global_tag_inheritance: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, newly created records inherit matching global tags from related records',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  documents_public_by_default: v.optional(
    v.pipe(
      v.boolean(),
      v.description('When true, newly uploaded documents are public by default'),
      v.metadata({ examples: [true] }),
    ),
  ),
  hidden_payment_types: v.optional(
    v.pipe(
      v.string(),
      v.description('Comma separated payment type ids hidden from the manual payment type pickers'),
      v.metadata({ examples: ['3,25'] }),
    ),
  ),
  france_reporting_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('When true, French tax reporting extras are enabled'),
      v.metadata({ examples: [false] }),
    ),
  ),
  france_reporting_schedule: v.optional(
    v.pipe(
      v.string(),
      v.description('The French reporting schedule. ten_day or monthly'),
      v.metadata({ examples: ['ten_day'] }),
    ),
  ),
  brevo_secret: v.optional(
    v.pipe(v.string(), v.description('The Brevo API key used to send emails')),
  ),
  client_portal_enable_uploads: v.optional(
    v.pipe(v.boolean(), v.description('Whether clients can upload documents in the client portal')),
  ),
  credit_design_id: v.optional(
    v.pipe(v.string(), v.description('The hashed id of the default credit design')),
  ),
  delivery_note_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hashed id of the template design (a design with is_template set) used to render the delivery note PDF. When it is empty or not a template, the built-in layout is used',
      ),
    ),
  ),
  e_expense_forward_email: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Email address received e-expenses are forwarded to, for a processing service such as Yuki or WinAuditor',
      ),
    ),
  ),
  e_invoice_forward_email: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Email address sent e-invoices are forwarded to, for a processing service such as Yuki or WinAuditor',
      ),
    ),
  ),
  e_quote_type: v.optional(
    v.pipe(v.string(), v.description('The e-quote standard, for example OrderX_Comfort')),
  ),
  email_quote_subject_reminder1: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Subject line of the first quote reminder email. Empty uses the built-in default subject; template variables such as $number are replaced',
      ),
    ),
  ),
  email_quote_template_reminder1: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Body of the first quote reminder email. Empty uses the built-in default template; template variables such as $number are replaced',
      ),
    ),
  ),
  email_subject_credit: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Subject line of the email sent with a credit. Empty uses the built-in default subject; template variables such as $number are replaced',
      ),
    ),
  ),
  email_subject_payment_failed: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Subject line of the email sent when a payment fails. Empty uses the built-in default subject; template variables such as $number are replaced',
      ),
    ),
  ),
  email_subject_payment_partial: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Subject line of the email sent when a partial payment is received. Empty uses the built-in default subject; template variables such as $number are replaced',
      ),
    ),
  ),
  email_template_credit: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Body of the email sent with a credit. Empty uses the built-in default template; template variables such as $number are replaced',
      ),
    ),
  ),
  email_template_payment_failed: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Body of the email sent when a payment fails. Empty uses the built-in default template; template variables such as $number are replaced',
      ),
    ),
  ),
  email_template_payment_partial: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Body of the email sent when a partial payment is received. Empty uses the built-in default template; template variables such as $number are replaced',
      ),
    ),
  ),
  enable_client_profile_update: v.optional(
    v.pipe(
      v.boolean(),
      v.description("Whether contacts can edit the client's details in the client portal"),
    ),
  ),
  enable_quote_reminder1: v.optional(
    v.pipe(v.boolean(), v.description('Whether the first quote reminder is sent')),
  ),
  enable_rappen_rounding: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether invoice totals are rounded to the nearest 0.05 (Swiss Rappen rounding)',
      ),
    ),
  ),
  id_number: v.optional(
    v.pipe(
      v.string(),
      v.description("The company's registration number, shown on documents as $company.id_number"),
    ),
  ),
  late_fee_percent1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The late fee added with the first reminder, as a percentage of the balance'),
    ),
  ),
  late_fee_percent2: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The late fee added with the second reminder, as a percentage of the balance'),
    ),
  ),
  late_fee_percent3: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The late fee added with the third reminder, as a percentage of the balance'),
    ),
  ),
  merge_e_invoice_to_pdf: v.optional(
    v.pipe(v.boolean(), v.description('Whether the e-invoice XML is embedded in the PDF')),
  ),
  page_layout: v.optional(
    v.pipe(v.string(), v.description('The PDF page orientation, portrait or landscape')),
  ),
  payment_email_all_contacts: v.optional(
    v.pipe(v.boolean(), v.description('Whether the payment email is sent to all contacts')),
  ),
  payment_flow: v.optional(
    v.pipe(v.string(), v.description('The client portal payment flow, smooth or default')),
  ),
  payment_receipt_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hashed id of the template design (a design with is_template set) used to render the payment receipt PDF attached to the payment email. When it is empty or not a template, the built-in layout is used',
      ),
    ),
  ),
  payment_refund_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hashed id of the template design (a design with is_template set) used to render the refund receipt PDF attached to the refund email. When it is empty or not a template, the built-in layout is used',
      ),
    ),
  ),
  pdf_variables: v.optional(
    v.pipe(v.any(), v.description('The fields shown in each section of the PDF')),
  ),
  portal_custom_css: v.optional(
    v.pipe(v.string(), v.description('Custom CSS for the client portal')),
  ),
  portal_custom_footer: v.optional(
    v.pipe(v.string(), v.description('Custom footer HTML for the client portal')),
  ),
  portal_custom_head: v.optional(
    v.pipe(v.string(), v.description('Custom HTML added to the head of the client portal')),
  ),
  portal_custom_js: v.optional(
    v.pipe(v.string(), v.description('Custom JavaScript for the client portal')),
  ),
  preference_product_notes_for_html_view: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the item description is shown instead of the item title in the HTML view of an invoice',
      ),
    ),
  ),
  project_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for project numbers'),
    ),
  ),
  project_number_pattern: v.optional(
    v.pipe(v.string(), v.description('Allows customisation of the project number pattern')),
  ),
  quote_late_fee_amount1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Stored only: no late fee is added to quotes'),
    ),
  ),
  quote_late_fee_percent1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Stored only: no late fee is added to quotes'),
    ),
  ),
  quote_num_days_reminder1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of days before or after the date chosen by quote_schedule_reminder1 that the first quote reminder is sent',
      ),
    ),
  ),
  quote_schedule_reminder1: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When the first quote reminder is sent: before_valid_until_date, after_valid_until_date or after_quote_date',
      ),
    ),
  ),
  recurring_expense_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for recurring expense numbers'),
    ),
  ),
  recurring_expense_number_pattern: v.optional(
    v.pipe(
      v.string(),
      v.description('Allows customisation of the recurring expense number pattern'),
    ),
  ),
  recurring_number_prefix: v.optional(
    v.pipe(
      v.string(),
      v.description('A prefix added to the numbers of invoices generated by recurring invoices'),
    ),
  ),
  recurring_quote_number_counter: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The incrementing counter for recurring quote numbers'),
    ),
  ),
  recurring_quote_number_pattern: v.optional(
    v.pipe(v.string(), v.description('Allows customisation of the recurring quote number pattern')),
  ),
  ses_access_key: v.optional(v.pipe(v.string(), v.description('The Amazon SES access key id'))),
  ses_from_address: v.optional(
    v.pipe(v.string(), v.description('The Amazon SES sending address, must be verified in AWS')),
  ),
  ses_region: v.optional(
    v.pipe(v.string(), v.description('The Amazon SES region, for example us-east-1')),
  ),
  ses_secret_key: v.optional(v.pipe(v.string(), v.description('The Amazon SES secret key'))),
  ses_topic_arn: v.optional(
    v.pipe(v.string(), v.description('The Amazon SES topic ARN, only needed for webhook tracking')),
  ),
  show_pdfhtml_on_mobile: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the client portal shows invoices as HTML instead of the PDF on mobile devices',
      ),
    ),
  ),
  skip_automatic_email_with_peppol: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether invoices generated by recurring invoices and sent through PEPPOL are not also emailed to the client',
      ),
    ),
  ),
  statement_design_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The hashed id of the template design (a design with is_template set) used to render the client statement PDF. When it is empty or not a template, the built-in layout is used',
      ),
    ),
  ),
  task_round_to_nearest: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The interval in seconds task times are rounded to'),
    ),
  ),
  task_round_up: v.optional(
    v.pipe(v.boolean(), v.description('Whether task times are rounded up, otherwise down')),
  ),
  unlock_invoice_documents_after_payment: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Whether the invoice's documents are made public, and so visible to the client, once the invoice is paid",
      ),
    ),
  ),
  use_unapplied_payment: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Whether auto billing first uses the client's unapplied payments: always, option or off",
      ),
    ),
  ),
})

export type CompanySettings = v.InferOutput<typeof CompanySettingsSchema>

export const CompanyUserRefSchema = v.partial(
  v.object({
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the company user was created, as a Unix timestamp in seconds'),
    ),
    ninja_portal_url: v.pipe(
      v.string(),
      v.description('The URL of the Invoice Ninja account portal'),
    ),
    notifications: v.pipe(
      v.any(),
      v.description('The notification preferences of the user in this company'),
    ),
    permissions_updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
      ),
    ),
    permissions: v.pipe(
      v.string(),
      v.description('The user permissions for this company in a comma separated list'),
      v.metadata({ examples: ['create_invoice,create_client,view_client'] }),
    ),
    settings: v.pipe(
      v.object({}),
      v.description(
        'Settings that are used for the flutter applications to store user preferences / metadata',
      ),
      v.metadata({ readOnly: true }),
    ),
    react_settings: v.pipe(
      v.object({}),
      v.description('Dedicated settings object for the react web application'),
      v.metadata({ readOnly: true }),
    ),
    flutter_settings: v.pipe(
      v.object({}),
      v.description(
        'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
      ),
      v.metadata({ readOnly: true }),
    ),
    is_owner: v.pipe(
      v.boolean(),
      v.description('Determines whether the user owns this company'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    is_admin: v.pipe(
      v.boolean(),
      v.description('Determines whether the user is the admin of this company'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    is_locked: v.pipe(
      v.boolean(),
      v.description('Determines whether the users access to this company has been locked'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The last time the record was modified, format Unix Timestamp'),
      v.metadata({ examples: [1231232312321] }),
    ),
  }),
)

export type CompanyUserRef = v.InferOutput<typeof CompanyUserRefSchema>

export const UserSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the user'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    first_name: v.pipe(
      v.string(),
      v.description('The first name of the user'),
      v.metadata({ examples: ['Brad'] }),
    ),
    last_name: v.pipe(
      v.string(),
      v.description('The last name of the user'),
      v.metadata({ examples: ['Pitt'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('The users email address'),
      v.metadata({ examples: ['brad@pitt.com'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description('The users phone number'),
      v.metadata({ examples: ['555-1233-23232'] }),
    ),
    signature: v.pipe(
      v.string(),
      v.description('The users sign off signature'),
      v.metadata({ examples: ['Have a nice day!'] }),
    ),
    oauth_provider_id: v.pipe(
      v.string(),
      v.description('The oauth entity id'),
      v.metadata({ examples: ['google'], readOnly: true }),
    ),
    language_id: v.pipe(
      v.string(),
      v.description('The language id of the user'),
      v.metadata({ examples: ['1'] }),
    ),
    verified_phone_number: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag if the user has their phone verified. Required to settings up 2FA',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    has_password: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the user has a password'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    last_confirmed_email_address: v.pipe(
      v.string(),
      v.description('The last confirmed email address of the user'),
      v.metadata({ examples: ['bob@gmail.com'], readOnly: true }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['$1000'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the user has been deleted'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    google_2fa_secret: v.pipe(
      v.boolean(),
      v.description('Whether the user has two factor authentication enabled'),
      v.metadata({ examples: [false], readOnly: true }),
    ),
    passkey_enabled: v.pipe(
      v.boolean(),
      v.description('Boolean flag if passkey auth is enabled for this user'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    passkey_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of registered passkeys for this user'),
      v.metadata({ examples: [2], readOnly: true }),
    ),
    company_user: CompanyUserRefSchema,
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the user was created, as a Unix timestamp in seconds'),
    ),
    email_verified_at: v.pipe(
      v.nullable(v.any()),
      v.description(
        'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
      ),
    ),
    last_login: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the user last logged in, as a Unix timestamp in seconds; 0 when never'),
    ),
    oauth_user_token: v.pipe(
      v.string(),
      v.description('Masked as *** when an OAuth token is stored, otherwise an empty string'),
    ),
    referral_code: v.pipe(
      v.string(),
      v.description(
        'The code that new accounts sign up with to be counted as referred by this user',
      ),
    ),
    referral_meta: v.pipe(
      v.any(),
      v.description('The number of accounts the user referred, by plan: free, pro and enterprise'),
    ),
    settings: v.pipe(
      v.any(),
      v.description(
        "The user's settings, currently calendar_connection with the status and email of the connected calendar",
      ),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the user was last changed, as a Unix timestamp in seconds'),
    ),
    user_logged_in_notification: v.pipe(
      v.boolean(),
      v.description('Whether the user is emailed when they log in from a new IP address'),
    ),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const RecurringInvoiceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the recurring invoice'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    status_id: v.pipe(
      v.string(),
      v.description('The invoice status variable'),
      v.metadata({ examples: ['4'] }),
    ),
    frequency_id: v.pipe(
      v.string(),
      v.description('The recurring invoice frequency'),
      v.metadata({ examples: ['4'] }),
    ),
    remaining_cycles: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of invoices left to be generated'),
      v.metadata({ examples: [4] }),
    ),
    number: v.pipe(
      v.string(),
      v.description(
        'The recurringinvoice number - is a unique alpha numeric number per invoice per company',
      ),
      v.metadata({ examples: ['INV_101'] }),
    ),
    po_number: v.pipe(
      v.string(),
      v.description('The purchase order associated with this recurring invoice'),
      v.metadata({ examples: ['PO-1234'] }),
    ),
    terms: v.pipe(
      v.string(),
      v.description('The invoice terms'),
      v.metadata({ examples: ['These are invoice terms'] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('The public notes of the invoice'),
      v.metadata({ examples: ['These are some public notes'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('The private notes of the invoice'),
      v.metadata({ examples: ['These are some private notes'] }),
    ),
    footer: v.pipe(
      v.string(),
      v.description('The invoice footer notes'),
      v.metadata({ examples: [''] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['2022-10-01'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Something custom'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: [''] }),
    ),
    tax_name1: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_name2: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_rate1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    tax_name3: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_rate3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    total_taxes: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total taxes for the invoice'),
      v.metadata({ examples: [10] }),
    ),
    line_items: v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the invoice'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The invoice amount'),
      v.metadata({ examples: [10] }),
    ),
    balance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The invoice balance'),
      v.metadata({ examples: [10] }),
    ),
    paid_to_date: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount paid on the invoice to date'),
      v.metadata({ examples: [10] }),
    ),
    discount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The invoice discount, can be an amount or a percentage'),
      v.metadata({ examples: [10] }),
    ),
    partial: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The deposit/partial amount'),
      v.metadata({ examples: [10] }),
    ),
    is_amount_discount: v.pipe(
      v.boolean(),
      v.description('Flag determining if the discount is an amount or a percentage'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Defines if the invoice has been deleted'),
      v.metadata({ examples: [true] }),
    ),
    uses_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description('Defines the type of taxes used as either inclusive or exclusive'),
      v.metadata({ examples: [true] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The date of the recurring invoice, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    last_sent_date: v.pipe(
      v.string(),
      v.description(
        'The date the last invoice was generated and sent, an empty string when not set',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    next_send_date: v.pipe(
      v.string(),
      v.description(
        'The date the next invoice is generated, in the client time zone, an empty string when not set',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    partial_due_date: v.pipe(
      v.string(),
      v.description('The due date for the deposit/partial amount, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    due_date: v.pipe(
      v.string(),
      v.description(
        'The due date of the recurring invoice, an empty string when not set. The generated invoices get their due date from due_date_days',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    custom_surcharge1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('First Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Second Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Third Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge4: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Fourth Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge_tax1: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax2: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax3: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax4: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    location_id: v.pipe(
      v.string(),
      v.description('The client location id that this invoice relates to'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    auto_bill: v.pipe(
      v.string(),
      v.description('Auto-billing configuration setting'),
      v.metadata({ examples: ['always'] }),
    ),
    auto_bill_enabled: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether auto-billing is enabled'),
      v.metadata({ examples: [true] }),
    ),
    design_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the design template used for this recurring invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    due_date_days: v.pipe(
      v.string(),
      v.description(
        "The day of the month the invoices are due, 'terms' to use the payment terms or 'on_receipt'",
      ),
      v.metadata({ examples: ['terms'] }),
    ),
    e_invoice: v.pipe(v.any(), v.description('E-invoice configuration and data')),
    exchange_rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The exchange rate used for currency conversion'),
      v.metadata({ examples: [1] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the project associated with this recurring invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the vendor associated with this recurring invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    entity_type: v.pipe(
      v.string(),
      v.description('The entity type identifier returned by the API'),
    ),
    has_tasks: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    has_expenses: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the recurring invoice was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the recurring invoice'),
    ),
    invitations: v.pipe(
      v.array(v.object({})),
      v.description('The invitations of the recurring invoice'),
    ),
    next_send_datetime: v.pipe(
      v.string(),
      v.description(
        'The date and time the next invoice is generated, in UTC (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      ),
    ),
    recurring_dates: v.pipe(
      v.array(v.object({})),
      v.description(
        'The upcoming dates a new invoice is created on, only returned with ?show_dates=true; otherwise an empty array',
      ),
    ),
    subscription_id: v.pipe(
      v.string(),
      v.description('The hashed id of the subscription that created the recurring invoice'),
    ),
  }),
)

export type RecurringInvoice = v.InferOutput<typeof RecurringInvoiceSchema>

export const InvoiceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The invoice hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    status_id: v.pipe(
      v.string(),
      v.description('The invoice status variable'),
      v.metadata({ examples: ['4'] }),
    ),
    number: v.pipe(
      v.string(),
      v.description(
        'The invoice number - is a unique alpha numeric number per invoice per company',
      ),
      v.metadata({ examples: ['INV_101'] }),
    ),
    po_number: v.pipe(
      v.string(),
      v.description('The purchase order associated with this invoice'),
      v.metadata({ examples: ['PO-1234'] }),
    ),
    terms: v.pipe(
      v.string(),
      v.description('The invoice terms'),
      v.metadata({ examples: ['These are invoice terms'] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('The public notes of the invoice'),
      v.metadata({ examples: ['These are some public notes'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('The private notes of the invoice'),
      v.metadata({ examples: ['These are some private notes'] }),
    ),
    footer: v.pipe(
      v.string(),
      v.description('The invoice footer notes'),
      v.metadata({ examples: [''] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['2022-10-01'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Something custom'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: [''] }),
    ),
    tax_name1: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_name2: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_rate1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    tax_name3: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_rate3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    total_taxes: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total taxes for the invoice'),
      v.metadata({ examples: [10] }),
    ),
    line_items: v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the invoice'),
    ),
    invitations: v.pipe(
      v.array(InvoiceInvitationSchema),
      v.description('An array of objects which define the invitations of the invoice'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The invoice amount'),
      v.metadata({ examples: [10] }),
    ),
    balance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The invoice balance'),
      v.metadata({ examples: [10] }),
    ),
    paid_to_date: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount paid on the invoice to date'),
      v.metadata({ examples: [10] }),
    ),
    discount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The invoice discount, can be an amount or a percentage'),
      v.metadata({ examples: [10] }),
    ),
    partial: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The deposit/partial amount'),
      v.metadata({ examples: [10] }),
    ),
    is_amount_discount: v.pipe(
      v.boolean(),
      v.description('Flag determining if the discount is an amount or a percentage'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Defines if the invoice has been deleted'),
      v.metadata({ examples: [true] }),
    ),
    uses_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description('Defines the type of taxes used as either inclusive or exclusive'),
      v.metadata({ examples: [true] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The Invoice Date'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    last_sent_date: v.pipe(
      v.string(),
      v.description(
        'The last date the invoice was sent out (YYYY-MM-DD), an empty string when not set',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    next_send_date: v.pipe(
      v.string(),
      v.description('The next date a reminder is sent (YYYY-MM-DD), an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    partial_due_date: v.pipe(
      v.string(),
      v.description(
        'The due date for the deposit/partial amount (YYYY-MM-DD), an empty string when not set',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    due_date: v.pipe(
      v.string(),
      v.description('The due date of the invoice (YYYY-MM-DD), an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    custom_surcharge1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('First Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Second Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Third Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge4: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Fourth Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge_tax1: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax2: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax3: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax4: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The project associated with this invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    auto_bill_enabled: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the invoice is set to auto bill'),
      v.metadata({ examples: [true] }),
    ),
    subscription_id: v.pipe(
      v.string(),
      v.description('The subscription associated with this invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    location_id: v.pipe(
      v.string(),
      v.description('The client location id that this invoice relates to'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    design_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the design template used for this invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    e_invoice: v.pipe(v.any(), v.description('E-invoice configuration and data')),
    recurring_id: v.pipe(
      v.string(),
      v.description(
        'The hashed id of the recurring invoice that generated this invoice, an empty string when there is none',
      ),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to this invoice'),
      v.metadata({ readOnly: true }),
    ),
    exchange_rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The exchange rate used for currency conversion'),
      v.metadata({ examples: [1] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the vendor associated with this invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    tax_info: v.pipe(v.any(), v.description('Calculated tax data for this entity')),
    sync: v.pipe(
      v.nullable(v.any()),
      v.description('External accounting sync metadata for this entity'),
    ),
    entity_type: v.pipe(
      v.string(),
      v.description('The entity type identifier returned by the API'),
    ),
    has_tasks: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    has_expenses: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the invoice was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    backup: v.pipe(v.nullable(v.any()), v.description('Invoice backup metadata')),
    reminder1_sent: v.pipe(
      v.string(),
      v.description('Date the first reminder was sent'),
      v.metadata({ examples: ['2024-01-15'] }),
    ),
    reminder2_sent: v.pipe(
      v.string(),
      v.description('Date the second reminder was sent'),
      v.metadata({ examples: ['2024-01-22'] }),
    ),
    reminder3_sent: v.pipe(
      v.string(),
      v.description('Date the third reminder was sent'),
      v.metadata({ examples: ['2024-01-29'] }),
    ),
    reminder_last_sent: v.pipe(
      v.string(),
      v.description('Date the last reminder was sent'),
      v.metadata({ examples: ['2024-01-29'] }),
    ),
    reminder_schedule: v.pipe(
      v.string(),
      v.description(
        'A description of the reminder schedule, only returned with ?reminder_schedule=true',
      ),
    ),
    is_locked: v.pipe(
      v.boolean(),
      v.description(
        'Whether the invoice is locked by the lock_invoices setting, only returned with ?is_locked=true',
      ),
    ),
    schedule: v.pipe(
      v.array(
        v.partial(
          v.object({
            date: v.pipe(
              v.string(),
              v.description('The payment date, formatted in the client date format'),
            ),
            amount: v.pipe(
              v.string(),
              v.description('The formatted amount, or a percentage such as "50 %"'),
            ),
            auto_bill: v.pipe(
              v.boolean(),
              v.description('Whether the scheduled payment is auto billed'),
            ),
          }),
        ),
      ),
      v.description('The payment schedule, only returned with ?show_schedule=true'),
    ),
  }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const CreditInvitationSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The entity invitation hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    client_contact_id: v.pipe(
      v.string(),
      v.description('The client contact hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    key: v.pipe(
      v.string(),
      v.description('The invitation key'),
      v.metadata({ examples: ['Opnel5aKBz4343343566236gvbb'], readOnly: true }),
    ),
    link: v.pipe(
      v.string(),
      v.description('The invitation link'),
      v.metadata({
        examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
    sent_date: v.pipe(
      v.string(),
      v.description('The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set'),
      v.metadata({ readOnly: true }),
    ),
    viewed_date: v.pipe(
      v.string(),
      v.description(
        'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      ),
      v.metadata({ readOnly: true }),
    ),
    opened_date: v.pipe(
      v.string(),
      v.description(
        'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      ),
      v.metadata({ readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    email_error: v.pipe(
      v.string(),
      v.description('The email error'),
      v.metadata({ examples: ['The email error'], readOnly: true }),
    ),
    email_status: v.pipe(
      v.string(),
      v.description('The email status'),
      v.metadata({ readOnly: true }),
    ),
    can_sign: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
      ),
      v.metadata({ examples: [false], readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the invitation was created, as a Unix timestamp in seconds'),
    ),
    message_id: v.pipe(
      v.string(),
      v.description(
        'The message id the mail provider returned for the last email sent for this invitation',
      ),
    ),
  }),
)

export type CreditInvitation = v.InferOutput<typeof CreditInvitationSchema>

export const CreditSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique hashed ID of the credit'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The unique hashed ID of the user associated with the credit'),
      v.metadata({ examples: ['1a2b3c4d5e'] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The unique hashed ID of the assigned user responsible for the credit'),
      v.metadata({ examples: ['6f7g8h9i0j'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The unique hashed ID of the client associated with the credit'),
      v.metadata({ examples: ['p1q2r3s4t5'] }),
    ),
    status_id: v.pipe(
      v.string(),
      v.description('The ID representing the current status of the credit'),
      v.metadata({ examples: ['3'] }),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.description('The unique hashed ID of the linked invoice to which the credit is applied'),
      v.metadata({ examples: ['u1v2w3x4y5'] }),
    ),
    number: v.pipe(
      v.string(),
      v.description('The unique alphanumeric credit number per company'),
      v.metadata({ examples: ['QUOTE_101'] }),
    ),
    po_number: v.pipe(
      v.string(),
      v.description('The purchase order number referred to by the credit'),
      v.metadata({ examples: ['PO_12345'] }),
    ),
    terms: v.pipe(
      v.string(),
      v.description('The terms associated with the credit'),
      v.metadata({ examples: ['Net 30'] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('Public notes for the credit'),
      v.metadata({ examples: ['Thank you for your business.'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('Private notes for internal use, not visible to the client'),
      v.metadata({ examples: ['Client is requesting a discount.'] }),
    ),
    footer: v.pipe(
      v.string(),
      v.description('The footer text for the credit'),
      v.metadata({ examples: ['Footer text goes here.'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('Custom value 1 for additional credit information'),
      v.metadata({ examples: ['Custom data 1'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('Custom value 2 for additional credit information'),
      v.metadata({ examples: ['Custom data 2'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('Custom value 3 for additional credit information'),
      v.metadata({ examples: ['Custom data 3'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('Custom value 4 for additional credit information'),
      v.metadata({ examples: ['Custom data 4'] }),
    ),
    tax_name1: v.pipe(
      v.string(),
      v.description('The name of the first tax applied to the credit'),
      v.metadata({ examples: ['VAT'] }),
    ),
    tax_name2: v.pipe(
      v.string(),
      v.description('The name of the second tax applied to the credit'),
      v.metadata({ examples: ['GST'] }),
    ),
    tax_rate1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the first tax applied to the credit'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the second tax applied to the credit'),
      v.metadata({ examples: [5] }),
    ),
    tax_name3: v.pipe(
      v.string(),
      v.description('The name of the third tax applied to the credit'),
      v.metadata({ examples: ['PST'] }),
    ),
    tax_rate3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The rate of the third tax applied to the credit'),
      v.metadata({ examples: [8] }),
    ),
    total_taxes: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of taxes for the credit'),
      v.metadata({ examples: [23] }),
    ),
    line_items: v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the credit'),
    ),
    invitations: v.pipe(
      v.array(CreditInvitationSchema),
      v.description('An array of objects which define the invitations of the credit'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of the credit'),
      v.metadata({ examples: [100] }),
    ),
    balance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The outstanding balance of the credit'),
      v.metadata({ examples: [50] }),
    ),
    paid_to_date: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount paid to date for the credit'),
      v.metadata({ examples: [50] }),
    ),
    discount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The discount applied to the credit'),
      v.metadata({ examples: [10] }),
    ),
    partial: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The partial amount applied to the credit'),
      v.metadata({ examples: [20] }),
    ),
    is_amount_discount: v.pipe(
      v.boolean(),
      v.description('Indicates whether the discount applied is a fixed amount or a percentage'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Indicates whether the credit has been deleted'),
      v.metadata({ examples: [false] }),
    ),
    uses_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the tax rates applied to the credit are inclusive or exclusive',
      ),
      v.metadata({ examples: [true] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date the credit was issued'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    last_sent_date: v.pipe(
      v.string(),
      v.description('The date the credit was last sent out, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    next_send_date: v.pipe(
      v.string(),
      v.description(
        'Not used: no reminders are sent for credits, so this is normally an empty string',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    partial_due_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The due date for the partial amount of the credit'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    due_date: v.pipe(
      v.string(),
      v.description(
        'The due date for the total amount of the credit, an empty string when not set',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp of the last time the credit was updated'),
      v.metadata({ examples: [1434342123] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp of the last time the credit was archived'),
      v.metadata({ examples: [1434342123] }),
    ),
    custom_surcharge1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('First custom surcharge amount'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Second Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Third Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge4: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Fourth Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge_tax1: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax2: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax3: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax4: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    location_id: v.pipe(
      v.string(),
      v.description('The client location id that this invoice relates to'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    design_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the design template used for this credit'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    exchange_rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The exchange rate used for currency conversion'),
      v.metadata({ examples: [1] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the project associated with this credit'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    subscription_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the subscription associated with this credit'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the vendor associated with this credit'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    tax_info: v.pipe(v.any(), v.description('Calculated tax data for this entity')),
    sync: v.pipe(
      v.nullable(v.any()),
      v.description('External accounting sync metadata for this entity'),
    ),
    entity_type: v.pipe(
      v.string(),
      v.description('The entity type identifier returned by the API'),
    ),
    has_tasks: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    has_expenses: v.pipe(
      v.boolean(),
      v.description('Deprecated. Always false in current API versions.'),
      v.metadata({ examples: [false], deprecated: true }),
    ),
    e_invoice: v.pipe(v.any(), v.description('E-invoice configuration and data')),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the credit was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    backup: v.pipe(v.nullable(v.any()), v.description('Invoice backup metadata')),
    reminder1_sent: v.pipe(
      v.string(),
      v.description('Date the first reminder was sent'),
      v.metadata({ examples: ['2024-01-15'] }),
    ),
    reminder2_sent: v.pipe(
      v.string(),
      v.description('Date the second reminder was sent'),
      v.metadata({ examples: ['2024-01-22'] }),
    ),
    reminder3_sent: v.pipe(
      v.string(),
      v.description('Date the third reminder was sent'),
      v.metadata({ examples: ['2024-01-29'] }),
    ),
    reminder_last_sent: v.pipe(
      v.string(),
      v.description('Date the last reminder was sent'),
      v.metadata({ examples: ['2024-01-29'] }),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the credit'),
    ),
  }),
)

export type Credit = v.InferOutput<typeof CreditSchema>

export const PaymentableSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The paymentable hashed id'),
      v.metadata({ examples: ['AS3df3A'], readOnly: true }),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.description('The invoice hashed id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    credit_id: v.pipe(
      v.string(),
      v.description('The credit hashed id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    refunded: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount that has been refunded for this payment'),
      v.metadata({ examples: [10] }),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount that has been applied to the payment'),
      v.metadata({ examples: [10] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    payment_id: v.pipe(
      v.string(),
      v.description('The hashed id of the payment this allocation belongs to'),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the payment allocation was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
  }),
)

export type Paymentable = v.InferOutput<typeof PaymentableSchema>

export const PaymentSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The payment hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    invitation_id: v.pipe(
      v.string(),
      v.description('The invitation hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_contact_id: v.pipe(
      v.string(),
      v.description('The client contact hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    type_id: v.pipe(
      v.string(),
      v.description(
        'The payment type id (see PaymentType for the values), an empty string when not set',
      ),
      v.metadata({ examples: ['1'] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The Payment date'),
      v.metadata({ examples: ['1-1-2014'] }),
    ),
    transaction_reference: v.pipe(
      v.string(),
      v.description('The transaction reference as defined by the payment gateway'),
      v.metadata({ examples: ['xcsSxcs124asd'] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('The private notes of the payment'),
      v.metadata({ examples: ['The payment was refunded due to error'] }),
    ),
    is_manual: v.pipe(
      v.boolean(),
      v.description('Flags whether the payment was made manually or processed via a gateway'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Defines if the payment has been deleted'),
      v.metadata({ examples: [true] }),
    ),
    amount: v.pipe(
      v.number(),
      v.description('The amount of this payment'),
      v.metadata({ examples: [10] }),
    ),
    refunded: v.pipe(
      v.number(),
      v.description('The refunded amount of this payment'),
      v.metadata({ examples: [10] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    company_gateway_id: v.pipe(
      v.string(),
      v.description('The company gateway id'),
      v.metadata({ examples: ['3'] }),
    ),
    paymentables: v.pipe(
      v.array(PaymentableSchema),
      v.description('The invoices and credits this payment is applied to'),
    ),
    invoices: v.pipe(v.array(InvoicePaymentableSchema), v.description('')),
    credits: v.pipe(v.array(CreditPaymentableSchema), v.description('')),
    number: v.pipe(
      v.string(),
      v.description(
        'The payment number - is a unique alpha numeric number per payment per company',
      ),
      v.metadata({ examples: ['PAY_101'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('Custom field for storing additional information'),
      v.metadata({ examples: ['Payment reference 123'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('Custom field for storing additional information'),
      v.metadata({ examples: ['Approved by John'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('Custom field for storing additional information'),
      v.metadata({ examples: ['Urgent payment'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('Custom field for storing additional information'),
      v.metadata({ examples: ['Q1 2024'] }),
    ),
    exchange_currency_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the exchange currency'),
      v.metadata({ examples: ['2'] }),
    ),
    exchange_rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The exchange rate used for currency conversion'),
      v.metadata({ examples: [1] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    applied: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount of this payment already applied to invoices or credits'),
      v.metadata({ examples: [50], readOnly: true }),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('The hashed id of the related bank transaction'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the payment was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    gateway_type_id: v.pipe(
      v.string(),
      v.description('The payment gateway type id'),
      v.metadata({ examples: ['1'] }),
    ),
    status_id: v.pipe(
      v.string(),
      v.description('The payment status id'),
      v.metadata({ examples: ['4'] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The project associated with this payment'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The vendor associated with this payment'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    currency_id: v.pipe(
      v.string(),
      v.description('The currency id of the payment'),
      v.metadata({ examples: ['1'] }),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the payment'),
    ),
  }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const ExpenseSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The expense hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The associated project_id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.description('The related invoice hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    bank_id: v.pipe(
      v.string(),
      v.description('The bank id related to this expense'),
      v.metadata({ examples: [''] }),
    ),
    invoice_currency_id: v.pipe(
      v.string(),
      v.description('The currency id of the related invoice'),
      v.metadata({ examples: ['1'] }),
    ),
    currency_id: v.pipe(
      v.string(),
      v.description('The currency id of the expense'),
      v.metadata({ examples: ['2'] }),
    ),
    payment_type_id: v.pipe(
      v.string(),
      v.description('The payment type id'),
      v.metadata({ examples: [''] }),
    ),
    recurring_expense_id: v.pipe(
      v.string(),
      v.description('The related recurring expense this expense was created from'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('The private notes of the expense'),
      v.metadata({ examples: [''] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('The public notes of the expense'),
      v.metadata({ examples: [''] }),
    ),
    transaction_reference: v.pipe(
      v.string(),
      v.description('The transaction references of the expense'),
      v.metadata({ examples: [''] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: [''] }),
    ),
    tax_name1: v.pipe(v.string(), v.description('Tax Name 1'), v.metadata({ examples: ['GST'] })),
    tax_name2: v.pipe(v.string(), v.description('Tax Name 2'), v.metadata({ examples: ['VAT'] })),
    tax_name3: v.pipe(v.string(), v.description('Tax Name 3'), v.metadata({ examples: ['IVA'] })),
    tax_rate1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Tax rate 1'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Tax rate 2'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Tax rate 3'),
      v.metadata({ examples: [10] }),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total expense amont'),
      v.metadata({ examples: [10] }),
    ),
    foreign_amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total foreign amount of the expense'),
      v.metadata({ examples: [10] }),
    ),
    exchange_rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The exchange rate at the time of the expense'),
      v.metadata({ examples: [0.8] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The expense date format Y-m-d'),
      v.metadata({ examples: ['2022-12-01'] }),
    ),
    payment_date: v.pipe(
      v.string(),
      v.description('The date of payment for the expense, format Y-m-d'),
      v.metadata({ examples: ['2022-12-01'] }),
    ),
    should_be_invoiced: v.pipe(
      v.boolean(),
      v.description('Flag whether the expense should be invoiced'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Boolean determining whether the expense has been deleted'),
      v.metadata({ examples: [true] }),
    ),
    invoice_documents: v.pipe(
      v.boolean(),
      v.description('Passing the expense documents over to the invoice'),
      v.metadata({ examples: [true] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    calculate_tax_by_amount: v.pipe(
      v.boolean(),
      v.description(
        'Flag indicating whether to calculate tax based on amount rather than percentage',
      ),
      v.metadata({ examples: [true] }),
    ),
    category_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the expense category'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    number: v.pipe(
      v.string(),
      v.description('The unique number assigned to this expense'),
      v.metadata({ examples: ['EXP-0001'] }),
    ),
    tax_amount1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount of the first tax'),
      v.metadata({ examples: [10] }),
    ),
    tax_amount2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount of the second tax'),
      v.metadata({ examples: [5] }),
    ),
    tax_amount3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount of the third tax'),
      v.metadata({ examples: [2.5] }),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the transaction'),
      v.metadata({ examples: ['txn_1234567890'] }),
    ),
    uses_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether taxes are included in the price'),
      v.metadata({ examples: [true] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the vendor associated with this expense'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    expense_currency_id: v.pipe(
      v.string(),
      v.description('The currency id of the expense (alias of currency_id)'),
      v.metadata({ examples: ['2'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the expense was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    entity_type: v.pipe(
      v.string(),
      v.description('The entity type identifier returned by the API'),
      v.metadata({ examples: ['expense'] }),
    ),
    e_invoice: v.pipe(v.any(), v.description('E-invoice configuration and data')),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the expense'),
    ),
  }),
)

export type Expense = v.InferOutput<typeof ExpenseSchema>

export const ProjectSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The project hashed id'),
    v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
  ),
  user_id: v.pipe(
    v.string(),
    v.description('The user hashed id'),
    v.metadata({ examples: ['Opnel5aKBz'] }),
  ),
  assigned_user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The assigned user identifier associated with the project'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The client identifier associated with the project'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the project'),
    v.metadata({ examples: ['New Project'] }),
  ),
  task_rate: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('The default rate per task for the project'),
    v.metadata({ examples: [10] }),
  ),
  due_date: v.optional(
    v.pipe(
      v.string(),
      v.description('The due date for the project, an empty string when not set'),
      v.metadata({ examples: ['2019-01-01'] }),
    ),
  ),
  private_notes: v.optional(
    v.pipe(v.string(), v.description('Private notes associated with the project')),
  ),
  budgeted_hours: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('The number of budgeted hours for the project'),
  ),
  custom_value1: v.optional(v.pipe(v.string(), v.description('Custom value field 1'))),
  custom_value2: v.optional(v.pipe(v.string(), v.description('Custom value field 2'))),
  custom_value3: v.optional(v.pipe(v.string(), v.description('Custom value field 3'))),
  custom_value4: v.optional(v.pipe(v.string(), v.description('Custom value field 4'))),
  created_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp of the project creation'),
      v.metadata({ examples: [134341234234] }),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp of the last project update'),
      v.metadata({ examples: [134341234234] }),
    ),
  ),
  archived_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp of the project deletion'),
      v.metadata({ examples: [134341234234] }),
    ),
  ),
  public_notes: v.optional(
    v.pipe(v.string(), v.description('Public notes associated with the project')),
  ),
  is_deleted: v.pipe(v.boolean(), v.description('A flag indicating if the project is deleted')),
  number: v.optional(v.pipe(v.string(), v.description('The project number'))),
  color: v.pipe(v.string(), v.description('The color associated with the project')),
  tags: v.optional(
    v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to the project')),
  ),
  current_hours: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Logged hours currently recorded against the project'),
      v.metadata({ examples: [12], readOnly: true }),
    ),
  ),
  budgeted_amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The budgeted monetary amount for the project'),
      v.metadata({ examples: [5000] }),
    ),
  ),
  documents: v.optional(
    v.pipe(v.array(DocumentSchema), v.description('The documents attached to the project')),
  ),
})

export type Project = v.InferOutput<typeof ProjectSchema>

export const TaskSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the task'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The hashed id of the user who created the task'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The assigned user of the task'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The hashed if of the client'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.description('The hashed id of the invoice associated with the task'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The hashed id of the project associated with the task'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    number: v.pipe(
      v.string(),
      v.description('The number of the task'),
      v.metadata({ examples: ['TASK-123'] }),
    ),
    time_log: v.pipe(
      v.string(),
      v.description('An array of unix time stamps defining the start and end times of the task'),
      v.metadata({ examples: ['[[1,2],[3,4]]'] }),
    ),
    is_running: v.pipe(
      v.boolean(),
      v.description('Determines if the task is still running'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the task has been deleted'),
      v.metadata({ examples: [true] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The task description'),
      v.metadata({ examples: ['A wonder task to work on'] }),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The task duration in seconds'),
      v.metadata({ examples: [3600] }),
    ),
    due_date: v.pipe(
      v.string(),
      v.description('The due date of the task, an empty string when not set'),
      v.metadata({ examples: ['2024-01-31'] }),
    ),
    estimated_duration: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The estimated duration of the task in seconds, null when not set'),
      v.metadata({ examples: [7200] }),
    ),
    rate: v.pipe(v.number(), v.description('The task rate'), v.metadata({ examples: [10] })),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['2022-10-10'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['$1100'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['I need help'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['INV-3343'] }),
    ),
    is_date_based: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the task is date based'),
      v.metadata({ examples: [true] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    meta: v.pipe(
      v.any(),
      v.description(
        'Calendar sync data: calendar_event_id, the id of the calendar event linked to the task. An empty object when there is none',
      ),
    ),
    status_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the task status'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    status_order: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Sort order for status display, null when the task has not been sorted'),
      v.metadata({ examples: [1] }),
    ),
    status_sort_order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Alternative sort order for status'),
      v.metadata({ examples: [1] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to the task')),
    date: v.pipe(
      v.string(),
      v.description(
        "The date the task's first time log starts (YYYY-MM-DD), an empty string when the task has no time log",
      ),
      v.metadata({ examples: ['2024-01-15'] }),
    ),
    documents: v.pipe(v.array(DocumentSchema), v.description('The documents attached to the task')),
    project: ProjectSchema,
  }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const VendorSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the vendor. This is a unique identifier for the vendor.'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description(
        'The hashed id of the user who created the vendor. This is a unique identifier for the user.',
      ),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description(
        'The hashed id of the assigned user to this vendor. This is a unique identifier for the user.',
      ),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    contacts: v.pipe(
      v.array(VendorContactSchema),
      v.description('An array of contacts associated with the vendor.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the vendor.'),
      v.metadata({ examples: ['Harry cafe de wheels'] }),
    ),
    classification: v.pipe(
      v.string(),
      v.description('The classification of the vendor.'),
      v.metadata({ examples: ['individual'] }),
    ),
    website: v.pipe(
      v.string(),
      v.description('The website of the vendor.'),
      v.metadata({ examples: ['www.harry.com'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description(
        'The private notes of the vendor. These notes are only visible to users with appropriate permissions.',
      ),
      v.metadata({ examples: ['Shhh, do not tell the vendor'] }),
    ),
    address1: v.pipe(
      v.string(),
      v.description("The first line of the vendor's address."),
      v.metadata({ examples: [''] }),
    ),
    address2: v.pipe(
      v.string(),
      v.description("The second line of the vendor's address."),
      v.metadata({ examples: [''] }),
    ),
    city: v.pipe(
      v.string(),
      v.description("The city of the vendor's address."),
      v.metadata({ examples: [''] }),
    ),
    state: v.pipe(
      v.string(),
      v.description("The state of the vendor's address."),
      v.metadata({ examples: [''] }),
    ),
    postal_code: v.pipe(
      v.string(),
      v.description("The postal code of the vendor's address."),
      v.metadata({ examples: [''] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description('The phone number of the vendor.'),
      v.metadata({ examples: ['555-3434-3434'] }),
    ),
    country_id: v.pipe(
      v.string(),
      v.description('The country id of the vendor. This is a unique identifier for the country.'),
      v.metadata({ examples: [''] }),
    ),
    currency_id: v.pipe(
      v.string(),
      v.description('The currency id of the vendor. This is a unique identifier for the currency.'),
      v.metadata({ examples: ['4'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('The value of the first custom field for the vendor.'),
      v.metadata({ examples: [''] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('The value of the second custom field for the vendor.'),
      v.metadata({ examples: [''] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('The value of the third custom field for the vendor.'),
      v.metadata({ examples: [''] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('The value of the fourth custom field for the vendor.'),
      v.metadata({ examples: [''] }),
    ),
    vat_number: v.pipe(
      v.string(),
      v.description('The VAT number of the vendor.'),
      v.metadata({ examples: [''] }),
    ),
    id_number: v.pipe(
      v.string(),
      v.description('The ID number of the vendor.'),
      v.metadata({ examples: [''] }),
    ),
    number: v.pipe(
      v.string(),
      v.description('The number of the vendor'),
      v.metadata({ examples: ['11234'] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the vendor has been deleted'),
      v.metadata({ examples: [true] }),
    ),
    language_id: v.pipe(
      v.string(),
      v.description('The language id of the vendor. This is a unique identifier for the language.'),
      v.metadata({ examples: ['1'] }),
    ),
    last_login: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234], readOnly: true }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The display name of the vendor.'),
      v.metadata({ examples: ['Bob the vendor'], readOnly: true }),
    ),
    is_tax_exempt: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether the vendor is exempt from taxes'),
      v.metadata({ examples: [false] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('Notes that are visible to the vendor'),
      v.metadata({ examples: ['These are public notes visible to vendors'] }),
    ),
    routing_id: v.pipe(
      v.string(),
      v.description('The routing identifier for e-invoicing'),
      v.metadata({ examples: ['0088:12345678901'] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the vendor was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the vendor'),
    ),
  }),
)

export type Vendor = v.InferOutput<typeof VendorSchema>

export const ActivitySchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The id field of the activity'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    activity_type_id: v.pipe(
      v.string(),
      v.description('The activity type id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    company_id: v.pipe(
      v.string(),
      v.description('The company hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.description('The invoice hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    payment_id: v.pipe(
      v.string(),
      v.description('The payment hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    credit_id: v.pipe(
      v.string(),
      v.description('The credit hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unixtimestamp the last time the record was updated'),
      v.metadata({ examples: [343421434] }),
    ),
    expense_id: v.pipe(
      v.string(),
      v.description('The expense hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    is_system: v.pipe(
      v.boolean(),
      v.description('Defines is the activity was performed by the system'),
      v.metadata({ examples: [true] }),
    ),
    contact_id: v.pipe(
      v.string(),
      v.description('The contact hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    task_id: v.pipe(
      v.string(),
      v.description('The task hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    notes: v.pipe(
      v.string(),
      v.description('Activity Notes'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    token_id: v.pipe(
      v.string(),
      v.description('The hashed ID of the token who performed the action'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    ip: v.pipe(
      v.string(),
      v.description('The IP Address of the user who performed the action'),
      v.metadata({ examples: ['192.168.1.252'] }),
    ),
    user: UserSchema,
    client: ClientSchema,
    contact: ClientContactSchema,
    recurring_invoice: RecurringInvoiceSchema,
    invoice: InvoiceSchema,
    credit: CreditSchema,
    quote: QuoteSchema,
    payment: PaymentSchema,
    expense: ExpenseSchema,
    task: TaskSchema,
    purchase_order: PurchaseOrderSchema,
    vendor: VendorSchema,
    vendor_contact: VendorContactSchema,
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the activity was created, as a Unix timestamp in seconds'),
    ),
    purchase_order_id: v.pipe(
      v.string(),
      v.description('The hashed id of the purchase order, an empty string when not related'),
    ),
    quote_id: v.pipe(
      v.string(),
      v.description('The hashed id of the quote, an empty string when not related'),
    ),
    recurring_expense_id: v.pipe(
      v.string(),
      v.description('The hashed id of the recurring expense, an empty string when not related'),
    ),
    recurring_invoice_id: v.pipe(
      v.string(),
      v.description('The hashed id of the recurring invoice, an empty string when not related'),
    ),
    vendor_contact_id: v.pipe(
      v.string(),
      v.description('The hashed id of the vendor contact, an empty string when not related'),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The hashed id of the vendor, an empty string when not related'),
    ),
  }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const BTRulesSchema = v.partial(
  v.object({
    data_key: v.pipe(
      v.string(),
      v.description('The key to search'),
      v.metadata({ examples: ['description,amount'] }),
    ),
    operator: v.pipe(
      v.string(),
      v.description('The operator flag of the search'),
      v.metadata({ examples: ['>'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value to search for'),
      v.metadata({ examples: ['bob'] }),
    ),
    search_key: v.pipe(
      v.string(),
      v.description(
        'The transaction field a debit rule matches: description, amount, participant or participant_name. Credit rules match on value instead',
      ),
    ),
  }),
)

export type BTRules = v.InferOutput<typeof BTRulesSchema>

export const BankTransactionRuleSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The bank transaction rules hashed id'),
      v.metadata({ examples: ['AS3df3A'], readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the transaction'),
      v.metadata({ examples: ['Rule 1'] }),
    ),
    rules: v.pipe(
      v.array(BTRulesSchema),
      v.description('A mapped collection of the sub rules for the BankTransactionRule'),
    ),
    auto_convert: v.pipe(
      v.boolean(),
      v.description('Flags whether the rule converts the transaction automatically'),
      v.metadata({ examples: [true] }),
    ),
    matches_on_all: v.pipe(
      v.boolean(),
      v.description('Flags whether all subrules are required for the match'),
      v.metadata({ examples: [true] }),
    ),
    applies_to: v.pipe(
      v.string(),
      v.description('Flags whether the rule applies to a CREDIT or DEBIT'),
      v.metadata({ examples: ['CREDIT'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The vendor hashed id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    category_id: v.pipe(
      v.string(),
      v.description('The category hashed id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the bank transaction rule was created, as a Unix timestamp in seconds'),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Whether the bank transaction rule has been deleted'),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
      ),
    ),
  }),
)

export type BankTransactionRule = v.InferOutput<typeof BankTransactionRuleSchema>

export const BankTransactionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The bank integration hashed id'),
      v.metadata({ examples: ['AS3df3A'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    transaction_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the transaction rule'),
      v.metadata({ examples: [343434] }),
    ),
    amount: v.pipe(
      v.number(),
      v.description('The transaction amount'),
      v.metadata({ examples: [10] }),
    ),
    currency_id: v.pipe(
      v.string(),
      v.description('The currency ID of the currency'),
      v.metadata({ examples: ['1'] }),
    ),
    account_type: v.pipe(
      v.string(),
      v.description('The account type'),
      v.metadata({ examples: ['creditCard'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the transaction'),
      v.metadata({ examples: ['Potato purchases for kevin'] }),
    ),
    category_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The category id'),
      v.metadata({ examples: [1] }),
    ),
    category_type: v.pipe(
      v.string(),
      v.description('The category description'),
      v.metadata({ examples: ['Expenses'] }),
    ),
    base_type: v.pipe(
      v.string(),
      v.description('Either CREDIT or DEBIT'),
      v.metadata({ examples: ['CREDIT'] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The date of the transaction'),
      v.metadata({ examples: ['2022-09-01'] }),
    ),
    bank_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID number of the bank account'),
      v.metadata({ examples: [1] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    bank_integration_id: v.pipe(
      v.string(),
      v.description(
        'The hashed id of the bank account (bank integration) the transaction was imported from',
      ),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    ninja_category_id: v.pipe(
      v.string(),
      v.description('The hashed id of the mapped Invoice Ninja expense category'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    status_id: v.pipe(
      v.string(),
      v.description('The bank transaction status id'),
      v.metadata({ examples: ['1'] }),
    ),
    participant: v.pipe(
      v.string(),
      v.description('The counterparty account identifier from the bank feed'),
      v.metadata({ examples: ['DE89370400440532013000'] }),
    ),
    participant_name: v.pipe(
      v.string(),
      v.description('The counterparty name from the bank feed'),
      v.metadata({ examples: ['ACME Supplies'] }),
    ),
    invoice_ids: v.pipe(
      v.string(),
      v.description('Comma-separated hashed invoice ids matched to this transaction'),
      v.metadata({ examples: ['JxboYBLegw,JxboYBLeXX'] }),
    ),
    expense_id: v.pipe(
      v.string(),
      v.description('The hashed expense id created from this transaction'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    payment_id: v.pipe(
      v.string(),
      v.description('The hashed payment id matched to this transaction'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The hashed vendor id matched to this transaction'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    bank_transaction_rule_id: v.pipe(
      v.string(),
      v.description('The hashed id of the rule that matched this transaction'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Whether the bank transaction is deleted'),
      v.metadata({ examples: [false] }),
    ),
    nordigen_transaction_id: v.pipe(
      v.string(),
      v.description('The upstream Nordigen/GoCardless transaction id'),
      v.metadata({ examples: ['20220101-abc123'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the bank transaction was created, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the bank transaction was last changed, as a Unix timestamp in seconds'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
  }),
)

export type BankTransaction = v.InferOutput<typeof BankTransactionSchema>

export const GatewaySchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      name: v.string(),
      key: v.string(),
      provider: v.string(),
      visible: v.boolean(),
      sort_order: v.pipe(v.number(), v.integer()),
      default_gateway_type_id: v.string(),
      site_url: v.string(),
      is_offsite: v.boolean(),
      is_secure: v.boolean(),
      fields: v.string(),
      updated_at: v.pipe(v.number(), v.integer()),
      created_at: v.pipe(v.number(), v.integer()),
      options: v.pipe(
        v.union([
          v.record(
            v.string(),
            v.partial(
              v.object({
                refund: v.boolean(),
                token_billing: v.boolean(),
                webhooks: v.array(v.string()),
              }),
            ),
          ),
          v.pipe(v.array(v.object({})), v.maxLength(0)),
        ]),
        v.description(
          'Capabilities keyed by gateway type id; an empty array when none are defined',
        ),
      ),
    }),
  ),
  v.description('Payment gateway provider details'),
)

export type Gateway = v.InferOutput<typeof GatewaySchema>

export const FeesAndLimitsSchema = v.partial(
  v.object({
    min_limit: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The minimum amount accepted for this gateway'),
      v.metadata({ examples: [2] }),
    ),
    max_limit: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The maximum amount accepted for this gateway'),
      v.metadata({ examples: [2] }),
    ),
    fee_amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The gateway fee amount'),
      v.metadata({ examples: [2] }),
    ),
    fee_percent: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The gateway fee percentage'),
      v.metadata({ examples: [2] }),
    ),
    fee_tax_name1: v.pipe(
      v.string(),
      v.description('Fee tax name'),
      v.metadata({ examples: ['GST'] }),
    ),
    fee_tax_name2: v.pipe(
      v.string(),
      v.description('Fee tax name'),
      v.metadata({ examples: ['VAT'] }),
    ),
    fee_tax_name3: v.pipe(
      v.string(),
      v.description('Fee tax name'),
      v.metadata({ examples: ['CA Sales Tax'] }),
    ),
    fee_tax_rate1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    fee_tax_rate2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [17.5] }),
    ),
    fee_tax_rate3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [25] }),
    ),
    fee_cap: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('If set the fee amount will be no higher than this amount'),
      v.metadata({ examples: [2] }),
    ),
    adjust_fee_percent: v.pipe(
      v.boolean(),
      v.description('Adjusts the fee to match the exact gateway fee.'),
      v.metadata({ examples: [true] }),
    ),
    is_enabled: v.pipe(
      v.boolean(),
      v.description('Whether this payment type is enabled on the gateway'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type FeesAndLimits = v.InferOutput<typeof FeesAndLimitsSchema>

export const CompanyGatewaySchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the company gateway'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    gateway_key: v.pipe(
      v.string(),
      v.description('The gateway key (hash)'),
      v.metadata({ examples: ['2'] }),
    ),
    gateway: v.pipe(GatewaySchema, v.description('The gateway provider details, when included')),
    accepted_credit_cards: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Bitmask representation of cards'),
      v.metadata({ examples: [32] }),
    ),
    require_billing_address: v.pipe(
      v.boolean(),
      v.description('Determines if the the billing address is required prior to payment.'),
      v.metadata({ examples: [true] }),
    ),
    require_shipping_address: v.pipe(
      v.boolean(),
      v.description('Determines if the the billing address is required prior to payment.'),
      v.metadata({ examples: [true] }),
    ),
    config: v.pipe(
      v.string(),
      v.description('The configuration map for the gateway'),
      v.metadata({ examples: ['dfadsfdsafsafd'] }),
    ),
    update_details: v.pipe(
      v.boolean(),
      v.description('Determines if the client details should be updated.'),
      v.metadata({ examples: [true] }),
    ),
    fees_and_limits: v.pipe(
      v.record(v.string(), FeesAndLimitsSchema),
      v.description('The fees and limits for the configured gateway, keyed by gateway type id'),
    ),
    always_show_required_fields: v.pipe(
      v.boolean(),
      v.description(
        "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
      ),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the gateway was created, as a Unix timestamp in seconds'),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description(
        'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description(
        'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description(
        'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description(
        'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
    ),
    is_deleted: v.pipe(v.boolean(), v.description('Whether the company gateway has been deleted')),
    label: v.pipe(
      v.string(),
      v.description("The name of this gateway configuration, defaults to the gateway's name"),
    ),
    require_client_name: v.pipe(
      v.boolean(),
      v.description(
        'Whether the client must enter the client name before paying with this gateway',
      ),
    ),
    require_client_phone: v.pipe(
      v.boolean(),
      v.description(
        'Whether the client must enter the client phone number before paying with this gateway',
      ),
    ),
    require_contact_email: v.pipe(
      v.boolean(),
      v.description(
        'Whether the client must enter the contact email before paying with this gateway',
      ),
    ),
    require_contact_name: v.pipe(
      v.boolean(),
      v.description(
        'Whether the client must enter the contact name before paying with this gateway',
      ),
    ),
    require_custom_value1: v.pipe(
      v.boolean(),
      v.description(
        'Whether the client must fill in client custom field 1 before paying with this gateway',
      ),
    ),
    require_custom_value2: v.pipe(
      v.boolean(),
      v.description(
        'Whether the client must fill in client custom field 2 before paying with this gateway',
      ),
    ),
    require_custom_value3: v.pipe(
      v.boolean(),
      v.description(
        'Whether the client must fill in client custom field 3 before paying with this gateway',
      ),
    ),
    require_custom_value4: v.pipe(
      v.boolean(),
      v.description(
        'Whether the client must fill in client custom field 4 before paying with this gateway',
      ),
    ),
    require_cvv: v.pipe(
      v.boolean(),
      v.description("Whether the Authorize.net card form asks for the card's CVV"),
    ),
    require_postal_code: v.pipe(
      v.boolean(),
      v.description('Whether the client must enter a postal code before paying with this gateway'),
    ),
    require_zip: v.pipe(
      v.boolean(),
      v.description(
        'Legacy flag, not used by the payment flow. require_postal_code is used instead',
      ),
    ),
    settings: v.pipe(v.any(), v.description('Gateway settings that override the company settings')),
    show_billing_address: v.pipe(
      v.boolean(),
      v.description('Deprecated and not used. require_billing_address is used instead'),
    ),
    show_shipping_address: v.pipe(
      v.boolean(),
      v.description('Deprecated and not used. require_shipping_address is used instead'),
    ),
    test_mode: v.pipe(v.boolean(), v.description('Whether the gateway runs in test mode')),
    token_billing: v.pipe(
      v.string(),
      v.description('When card details are saved: always, optin, optout or off'),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the gateway was last changed, as a Unix timestamp in seconds'),
    ),
  }),
)

export type CompanyGateway = v.InferOutput<typeof CompanyGatewaySchema>

export const DesignSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The design hashed id'),
      v.metadata({ examples: ['AS3df3A'], readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The design name'),
      v.metadata({ examples: ['Beauty'] }),
    ),
    design: v.pipe(
      v.partial(
        v.object({
          includes: v.pipe(
            v.string(),
            v.description(
              'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            ),
          ),
          header: v.pipe(
            v.string(),
            v.description(
              'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            ),
          ),
          body: v.pipe(
            v.string(),
            v.description(
              'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            ),
          ),
          product: v.pipe(
            v.string(),
            v.description(
              'Legacy product table section, kept for older designs. It is not used when the PDF is built',
            ),
          ),
          task: v.pipe(
            v.string(),
            v.description(
              'Legacy task table section, kept for older designs. It is not used when the PDF is built',
            ),
          ),
          footer: v.pipe(
            v.string(),
            v.description(
              'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            ),
          ),
        }),
      ),
      v.description('The HTML sections of the design'),
    ),
    is_custom: v.pipe(
      v.boolean(),
      v.description('Flag to determine if the design is a custom user design'),
      v.metadata({ examples: [true] }),
    ),
    is_active: v.pipe(
      v.boolean(),
      v.description('Flag to determine if the design is available for use'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Flag to determine if the design is deleted'),
      v.metadata({ examples: [true] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    entities: v.pipe(
      v.string(),
      v.description('A comma separated list of the entities the design can be used for'),
    ),
    is_free: v.pipe(
      v.boolean(),
      v.description('Whether the design is one of the built-in free designs (ids 1 to 4)'),
    ),
    is_template: v.pipe(
      v.boolean(),
      v.description(
        'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
      ),
    ),
  }),
)

export type Design = v.InferOutput<typeof DesignSchema>

export const LocationSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The location hashed id'),
      v.metadata({ examples: ['Kd5S2M'], readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The location name'),
      v.metadata({ examples: ['Warehouse A'] }),
    ),
    address1: v.pipe(
      v.string(),
      v.description('The first line of the address'),
      v.metadata({ examples: ['123 Business Street'] }),
    ),
    address2: v.pipe(
      v.string(),
      v.description('The second line of the address'),
      v.metadata({ examples: ['Suite 100'] }),
    ),
    city: v.pipe(
      v.string(),
      v.description('The city name'),
      v.metadata({ examples: ['San Francisco'] }),
    ),
    state: v.pipe(
      v.string(),
      v.description('The state or region'),
      v.metadata({ examples: ['CA'] }),
    ),
    postal_code: v.pipe(
      v.string(),
      v.description('The postal or zip code'),
      v.metadata({ examples: ['94107'] }),
    ),
    country_id: v.pipe(
      v.string(),
      v.description('The ID of the associated country'),
      v.metadata({ examples: ['840'] }),
    ),
    custom_value1: v.pipe(v.nullable(v.string()), v.description('Custom field value 1')),
    custom_value2: v.pipe(v.nullable(v.string()), v.description('Custom field value 2')),
    custom_value3: v.pipe(v.nullable(v.string()), v.description('Custom field value 3')),
    custom_value4: v.pipe(v.nullable(v.string()), v.description('Custom field value 4')),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Indicates if the location has been deleted'),
      v.metadata({ examples: [false] }),
    ),
    is_shipping_location: v.pipe(
      v.boolean(),
      v.description('Indicates if this is a shipping location'),
      v.metadata({ examples: [true] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The vendor hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp of when the location was created'),
      v.metadata({ examples: [1623456789] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp of when the location was last updated'),
      v.metadata({ examples: [1623456999] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the location was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    tax_data: v.pipe(
      v.any(),
      v.description(
        "Sales tax data the tax provider looked up for the location's address, an empty object when none",
      ),
    ),
  }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const PaymentTermSchema = v.partial(
  v.object({
    num_days: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The payment term length in days'),
      v.metadata({ examples: [1] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The payment term length in string format'),
      v.metadata({ examples: ['NET 1'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234] }),
    ),
    id: v.pipe(v.string(), v.description('The payment term hashed id')),
    is_deleted: v.pipe(v.boolean(), v.description('Whether the payment term has been deleted')),
  }),
)

export type PaymentTerm = v.InferOutput<typeof PaymentTermSchema>

export const ProductSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed product ID.'),
      v.metadata({ examples: ['eP01N'], readOnly: true }),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed ID of the user that created this product.'),
      v.metadata({ examples: ['n30m4'], readOnly: true }),
    ),
  ),
  assigned_user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The hashed ID of the user assigned to this product.'),
      v.metadata({ examples: ['pR0j3'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom value field 1.'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom value field 2.'),
      v.metadata({ examples: ['Custom value 2'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom value field 3.'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom value field 4.'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
  ),
  product_key: v.optional(
    v.pipe(v.string(), v.description('The product key.'), v.metadata({ examples: ['1234'] })),
  ),
  notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Notes about the product.'),
      v.metadata({ examples: ['These are some notes about the product.'] }),
    ),
  ),
  cost: v.optional(
    v.pipe(
      v.number(),
      v.description('The cost of the product. (Your purchase price for this product)'),
      v.metadata({ examples: [10] }),
    ),
  ),
  price: v.optional(
    v.pipe(
      v.number(),
      v.description('The price of the product that you are charging.'),
      v.metadata({ examples: [20] }),
    ),
  ),
  quantity: v.optional(
    v.pipe(
      v.number(),
      v.description('The quantity of the product. (used as a default)'),
      v.metadata({ examples: [5] }),
    ),
  ),
  tax_name1: v.optional(
    v.pipe(v.string(), v.description('The name of tax 1.'), v.metadata({ examples: ['Tax 1'] })),
  ),
  tax_rate1: v.optional(
    v.pipe(v.number(), v.description('The rate of tax 1.'), v.metadata({ examples: [10] })),
  ),
  tax_name2: v.optional(
    v.pipe(v.string(), v.description('The name of tax 2.'), v.metadata({ examples: ['Tax 2'] })),
  ),
  tax_rate2: v.optional(
    v.pipe(v.number(), v.description('The rate of tax 2.'), v.metadata({ examples: [5] })),
  ),
  tax_name3: v.optional(
    v.pipe(v.string(), v.description('The name of tax 3.'), v.metadata({ examples: ['Tax 3'] })),
  ),
  tax_rate3: v.optional(
    v.pipe(v.number(), v.description('The rate of tax 3.'), v.metadata({ examples: [0] })),
  ),
  archived_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp when the product was archived.'),
      v.metadata({ examples: [1647604800], readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp when the product was created.'),
      v.metadata({ examples: [1647604800], readOnly: true }),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1647691496], readOnly: true }),
    ),
  ),
  is_deleted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the product has been deleted'),
      v.metadata({ examples: [false], readOnly: true }),
    ),
  ),
  in_stock_quantity: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 0),
    v.description('The quantity of the product that is currently in stock'),
  ),
  stock_notification: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Indicates whether stock notifications are enabled for this product'),
  ),
  stock_notification_threshold: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 0),
    v.description('The minimum quantity threshold for which stock notifications will be triggered'),
  ),
  max_quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximum quantity that can be ordered for this product'),
    ),
  ),
  product_image: v.optional(v.pipe(v.string(), v.description('The URL of the product image'))),
  tax_id: v.pipe(
    v.optional(v.string(), '1'),
    v.description(
      "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
    ),
    v.metadata({ examples: ['1'] }),
  ),
  income_account_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
      ),
      v.metadata({ examples: ['42'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
  ),
  documents: v.optional(
    v.pipe(v.array(DocumentSchema), v.description('The documents attached to the product')),
  ),
})

export type Product = v.InferOutput<typeof ProductSchema>

export const RecurringExpenseSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the recurring expense'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The hashed id of the user who created the recurring expense'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The hashed id of the user assigned to this recurring expense'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The hashed id of the client'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.description('The hashed id of the invoice'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    bank_id: v.pipe(
      v.string(),
      v.description('The id of the bank associated with this recurring expense'),
      v.metadata({ examples: ['22'] }),
    ),
    invoice_currency_id: v.pipe(
      v.string(),
      v.description('The currency id of the invoice associated with this recurring expense'),
      v.metadata({ examples: ['1'] }),
    ),
    payment_type_id: v.pipe(
      v.string(),
      v.description('The payment type id'),
      v.metadata({ examples: ['1'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('The recurring expense private notes'),
      v.metadata({ examples: ['Private and confidential'] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('The recurring expense public notes'),
      v.metadata({ examples: ['This is the best client in the world'] }),
    ),
    transaction_reference: v.pipe(
      v.string(),
      v.description('The recurring expense transaction reference'),
      v.metadata({ examples: ['EXP-1223-2333'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('Custom value field'),
      v.metadata({ examples: ['$1000'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('Custom value field'),
      v.metadata({ examples: ['2022-10-10'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('Custom value field'),
      v.metadata({ examples: ['short text'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('Custom value field'),
      v.metadata({ examples: ['very long text'] }),
    ),
    tax_name1: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
    tax_name2: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['VAT'] })),
    tax_rate1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    tax_name3: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_rate3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total amount of the recurring expense'),
      v.metadata({ examples: [10] }),
    ),
    frequency_id: v.pipe(
      v.string(),
      v.description(
        'How often an expense is created, as a frequency id string (see RecurringInvoice frequency_id), an empty string when not set',
      ),
      v.metadata({ examples: ['1'] }),
    ),
    remaining_cycles: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of remaining cycles for this recurring expense'),
      v.metadata({ examples: [1] }),
    ),
    foreign_amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The foreign currency amount of the recurring expense'),
      v.metadata({ examples: [10] }),
    ),
    exchange_rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The exchange rate for the expernse'),
      v.metadata({ examples: [0.8] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The date of the expense'),
      v.metadata({ examples: [''] }),
    ),
    payment_date: v.pipe(
      v.string(),
      v.description('The date the expense was paid'),
      v.metadata({ examples: [''] }),
    ),
    should_be_invoiced: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the expense should be invoiced'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the recurring expense is deleted'),
      v.metadata({ examples: [true] }),
    ),
    last_sent_date: v.pipe(
      v.string(),
      v.description('The date the last expense was created, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    next_send_date: v.pipe(
      v.string(),
      v.description('The date the next expense is created, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    invoice_documents: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag determining if the documents associated with this expense should be passed onto the invoice if it is converted to an invoice',
      ),
      v.metadata({ examples: [true] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    calculate_tax_by_amount: v.pipe(
      v.boolean(),
      v.description(
        'Flag indicating whether to calculate tax based on amount rather than percentage',
      ),
      v.metadata({ examples: [true] }),
    ),
    category_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the expense category'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    currency_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the currency'),
      v.metadata({ examples: ['1'] }),
    ),
    number: v.pipe(
      v.string(),
      v.description('The unique number assigned to this recurring expense'),
      v.metadata({ examples: ['RE-0001'] }),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the project associated with this recurring expense'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    tax_amount1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount of the first tax'),
      v.metadata({ examples: [10] }),
    ),
    tax_amount2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount of the second tax'),
      v.metadata({ examples: [5] }),
    ),
    tax_amount3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount of the third tax'),
      v.metadata({ examples: [2.5] }),
    ),
    transaction_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the transaction'),
      v.metadata({ examples: ['txn_1234567890'] }),
    ),
    uses_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether taxes are included in the price'),
      v.metadata({ examples: [true] }),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the vendor associated with this recurring expense'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the recurring expense was created, as a Unix timestamp in seconds'),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the recurring expense'),
    ),
    entity_type: v.pipe(
      v.string(),
      v.description('The type of the record, always "recurringExpense"'),
    ),
    recurring_dates: v.pipe(
      v.array(v.object({})),
      v.description(
        'The upcoming dates a new expense is created on, only returned with ?show_dates=true; otherwise an empty array',
      ),
    ),
    recurring_expense_currency_id: v.pipe(
      v.string(),
      v.description('Deprecated, always an empty string'),
    ),
    status_id: v.pipe(
      v.string(),
      v.description(
        'The status of the recurring expense: 1 draft, 2 active, 3 paused, 4 completed',
      ),
    ),
  }),
)

export type RecurringExpense = v.InferOutput<typeof RecurringExpenseSchema>

export const SubscriptionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the subscription'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the user associated with the subscription'),
      v.metadata({ examples: ['Ua6Rw4pVbS'] }),
    ),
    frequency_id: v.pipe(
      v.string(),
      v.description('integer const representation of the frequency'),
      v.metadata({ examples: ['1'] }),
    ),
    auto_bill: v.pipe(
      v.string(),
      v.description('enum setting'),
      v.metadata({ examples: ['always'] }),
    ),
    promo_code: v.pipe(
      v.string(),
      v.description('Promotional code applied to the subscription'),
      v.metadata({ examples: ['PROMOCODE4U'] }),
    ),
    promo_discount: v.pipe(
      v.number(),
      v.description('Discount percentage or amount applied to the subscription'),
      v.metadata({ examples: [10] }),
    ),
    is_amount_discount: v.pipe(
      v.boolean(),
      v.description('Indicates whether the discount is a fixed amount'),
      v.metadata({ examples: [true] }),
    ),
    allow_cancellation: v.pipe(
      v.boolean(),
      v.description('Indicates whether the subscription can be cancelled'),
      v.metadata({ examples: [true] }),
    ),
    per_seat_enabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether the subscription pricing is per seat'),
      v.metadata({ examples: [true] }),
    ),
    currency_id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the currency used in the subscription, an empty string when not set',
      ),
      v.metadata({ examples: ['1'] }),
    ),
    max_seats_limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of seats allowed for the subscription'),
      v.metadata({ examples: [100] }),
    ),
    trial_enabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether the subscription has a trial period'),
      v.metadata({ examples: [true] }),
    ),
    trial_duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration of the trial period in days'),
      v.metadata({ examples: [14] }),
    ),
    allow_query_overrides: v.pipe(
      v.boolean(),
      v.description('Indicates whether query overrides are allowed for the subscription'),
      v.metadata({ examples: [true] }),
    ),
    allow_plan_changes: v.pipe(
      v.boolean(),
      v.description('Indicates whether plan changes are allowed for the subscription'),
      v.metadata({ examples: [true] }),
    ),
    refund_period: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of days within which refunds can be requested'),
      v.metadata({ examples: [30] }),
    ),
    webhook_configuration: v.pipe(
      v.any(),
      v.description(
        'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
      ),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Indicates whether the subscription has been deleted'),
      v.metadata({ examples: [false] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [134341234234] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The hashed id of the user the subscription is assigned to; empty if none'),
    ),
    company_id: v.pipe(
      v.string(),
      v.description('The hashed id of the company the subscription belongs to'),
    ),
    group_id: v.pipe(
      v.string(),
      v.description('The hashed id of the group settings applied to clients who subscribe'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the subscription, shown in the billing portal'),
    ),
    optional_product_ids: v.pipe(
      v.string(),
      v.description('A comma separated list of the hashed ids of optional one-off products'),
    ),
    optional_recurring_product_ids: v.pipe(
      v.string(),
      v.description('A comma separated list of the hashed ids of optional recurring products'),
    ),
    plan_map: v.pipe(v.string(), v.description('Deprecated, always an empty string')),
    price: v.pipe(
      v.number(),
      v.description('The price charged in the billing portal when no promo code is applied'),
    ),
    product_ids: v.pipe(
      v.string(),
      v.description('A comma separated list of the hashed ids of one-off products'),
    ),
    promo_price: v.pipe(
      v.number(),
      v.description('The price charged in the billing portal once the promo_code is entered'),
    ),
    purchase_page: v.pipe(
      v.string(),
      v.description('The client portal URL to purchase the subscription'),
    ),
    recurring_product_ids: v.pipe(
      v.string(),
      v.description('A comma separated list of the hashed ids of recurring products'),
    ),
    registration_required: v.pipe(
      v.boolean(),
      v.description('Whether clients have to register before purchasing'),
    ),
    remaining_cycles: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of billing cycles, -1 for endless'),
    ),
    steps: v.pipe(
      v.string(),
      v.description(
        'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
      ),
    ),
    use_inventory_management: v.pipe(
      v.boolean(),
      v.description(
        'Whether the billing portal checks product stock and blocks products that are out of stock',
      ),
    ),
  }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SystemLogSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The account hashed id'),
      v.metadata({ examples: ['AS3df3A'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user_id hashed id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client_id hashed id'),
      v.metadata({ examples: ['AS3df3A'] }),
    ),
    event_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Log Type ID'),
      v.metadata({ examples: [1] }),
    ),
    category_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Category Type ID'),
      v.metadata({ examples: [1] }),
    ),
    type_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Type Type ID'),
      v.metadata({ examples: [1] }),
    ),
    log: v.pipe(
      v.union([v.any(), v.array(v.any()), v.string()]),
      v.description('The log entry: an object, or a string for plain messages'),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    company_id: v.pipe(
      v.string(),
      v.description('The hashed id of the company the log entry belongs to'),
    ),
  }),
)

export type SystemLog = v.InferOutput<typeof SystemLogSchema>

export const CompanySchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique hashed identifier for the company'),
      v.metadata({ examples: ['WJxbojagwO'], readOnly: true }),
    ),
    size_id: v.pipe(
      v.string(),
      v.description("The unique identifier representing the company's size category"),
      v.metadata({ examples: ['2'] }),
    ),
    industry_id: v.pipe(
      v.string(),
      v.description("The unique identifier representing the company's industry category"),
      v.metadata({ examples: ['5'] }),
    ),
    slack_webhook_url: v.pipe(
      v.string(),
      v.description("The URL for the company's Slack webhook notifications"),
      v.metadata({
        examples: ['https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX'],
      }),
    ),
    google_analytics_key: v.pipe(
      v.string(),
      v.description("The company's Google Analytics tracking ID"),
      v.metadata({ examples: ['UA-123456789-1'] }),
    ),
    portal_mode: v.pipe(
      v.string(),
      v.description(
        'The mode determining how client-facing URLs are structured (e.g., subdomain, domain, or iframe)',
      ),
      v.metadata({ examples: ['subdomain'] }),
    ),
    subdomain: v.pipe(
      v.string(),
      v.description(
        "The subdomain prefix for the company's domain (e.g., 'acme' in acme.domain.com)",
      ),
      v.metadata({ examples: ['acme'] }),
    ),
    portal_domain: v.pipe(
      v.string(),
      v.description('The fully qualified domain used for client-facing URLs'),
      v.metadata({ examples: ['https://subdomain.invoicing.co'] }),
    ),
    enabled_tax_rates: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of tax rates used per entity'),
      v.metadata({ examples: [2] }),
    ),
    fill_products: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to auto-fill product descriptions based on the product key',
      ),
      v.metadata({ examples: [true] }),
    ),
    convert_products: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to convert products between different types or units',
      ),
      v.metadata({ examples: [true] }),
    ),
    update_products: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to update product descriptions when the description changes',
      ),
      v.metadata({ examples: [true] }),
    ),
    show_product_details: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to display product details in the user interface'),
      v.metadata({ examples: [true] }),
    ),
    show_product_cost: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to display product cost is shown in the user interface',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_fields: v.pipe(
      v.object({}),
      v.description(
        'A mapping of custom fields for various objects within the company\n\n**note** \nThe custom fields object is formatted as follows\n\n  key : value\n  entity(integer) : label|type\n\n  for example:\n  "company1": "Number|single_line_text",\n\n  This defines the first company custom field, with label Number which has a custom field type of a single text line\n\n  Supported entity types\n\n  invoice\n  product\n  client\n  contact\n  task\n  user\n  project\n  vendor \n  expense\n  payment     \n\n  Supported input types values\n\n  single_line_text\n  date\n  switch\n\n  For text areas, you only need to supply the label ie "TextArea", the | and type values are not required.\n  For the dropdown the data format is as follows:\n\n  label|your,drop,down,values,in,comma,separated,format\n',
      ),
    ),
    enable_product_cost: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to show or hide the product cost field in the user interface',
      ),
      v.metadata({ examples: [true] }),
    ),
    enable_product_quantity: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to show or hide the product quantity field in the user interface',
      ),
      v.metadata({ examples: [true] }),
    ),
    default_quantity: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to use a default quantity for products'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_taxes1: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to apply taxes on custom surcharge amounts for the first custom surcharge field',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_taxes2: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to apply taxes on custom surcharge amounts for the second custom surcharge field',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_taxes3: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to apply taxes on custom surcharge amounts for the third custom surcharge field',
      ),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_taxes4: v.pipe(
      v.any(),
      v.description(
        'A flag determining whether to apply taxes on custom surcharge amounts for the fourth custom',
      ),
    ),
    company_key: v.pipe(
      v.string(),
      v.description('The static company key hash used to identify the Company'),
      v.metadata({ examples: ['Vnb14bRlwiFjc5ckte6cfbygTRkn5IMQ'], readOnly: true }),
    ),
    client_can_register: v.pipe(
      v.boolean(),
      v.description('A flag determining whether clients can register for the client portal'),
      v.metadata({ examples: [true] }),
    ),
    enabled_modules: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Bitmask representation of the modules that are enabled in the application\n\n```\nself::ENTITY_RECURRING_INVOICE => 1,\nself::ENTITY_CREDIT => 2,\nself::ENTITY_QUOTE => 4,\nself::ENTITY_TASK => 8,\nself::ENTITY_EXPENSE => 16,\nself::ENTITY_PROJECT => 32,\nself::ENTITY_VENDOR => 64,\nself::ENTITY_TICKET => 128,\nself::ENTITY_PROPOSAL => 256,\nself::ENTITY_RECURRING_EXPENSE => 512,\nself::ENTITY_RECURRING_TASK => 1024,\nself::ENTITY_RECURRING_QUOTE => 2048,\n```\n\nThe default per_page value is 20.\n',
      ),
      v.metadata({ examples: [2048] }),
    ),
    first_day_of_week: v.pipe(
      v.string(),
      v.description('The first day of the week for the company'),
      v.metadata({ examples: ['1'] }),
    ),
    first_month_of_year: v.pipe(
      v.string(),
      v.description('The first month for the company financial year'),
      v.metadata({ examples: ['1'] }),
    ),
    enabled_item_tax_rates: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of tax rates used per item'),
      v.metadata({ examples: [2] }),
    ),
    is_large: v.pipe(
      v.boolean(),
      v.description('A flag determining whether the company is considered large'),
      v.metadata({ examples: [true] }),
    ),
    mark_expenses_invoiceable: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to mark expenses as invoiceable by default'),
      v.metadata({ examples: [true] }),
    ),
    mark_expenses_paid: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to mark expenses as paid by default'),
      v.metadata({ examples: [true] }),
    ),
    invoice_expense_documents: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to include expense documents on invoices by default',
      ),
      v.metadata({ examples: [true] }),
    ),
    auto_start_tasks: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to auto-start tasks by default'),
      v.metadata({ examples: [true] }),
    ),
    invoice_task_timelog: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to include task time logs on invoices by default'),
      v.metadata({ examples: [true] }),
    ),
    invoice_task_documents: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to include task documents on invoices by default'),
      v.metadata({ examples: [true] }),
    ),
    show_tasks_table: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to show the tasks table on invoices by default'),
      v.metadata({ examples: [true] }),
    ),
    is_disabled: v.pipe(
      v.boolean(),
      v.description('A flag determining whether the company is disabled'),
      v.metadata({ examples: [true] }),
    ),
    default_task_is_date_based: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to default tasks to be date-based'),
      v.metadata({ examples: [true] }),
    ),
    enable_product_discount: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to show or hide the product discount field in the user interface',
      ),
      v.metadata({ examples: [true] }),
    ),
    calculate_expense_tax_by_amount: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to calculate expense taxes by amount'),
      v.metadata({ examples: [true] }),
    ),
    expense_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to include taxes in the expense amount'),
      v.metadata({ examples: [true] }),
    ),
    session_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The session timeout for the company'),
      v.metadata({ examples: [60] }),
    ),
    oauth_password_required: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to require a password for `dangerous` actions when using OAuth',
      ),
      v.metadata({ examples: [true] }),
    ),
    invoice_task_datelog: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to include task date logs on invoices by default'),
      v.metadata({ examples: [true] }),
    ),
    default_password_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The default password timeout for the company'),
      v.metadata({ examples: [60] }),
    ),
    show_task_end_date: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to show the task end date on invoices by default'),
      v.metadata({ examples: [true] }),
    ),
    markdown_enabled: v.pipe(
      v.boolean(),
      v.description('A flag determining whether markdown is enabled for the company'),
      v.metadata({ examples: [true] }),
    ),
    report_include_drafts: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to include draft invoices in reports'),
      v.metadata({ examples: [true] }),
    ),
    client_registration_fields: v.pipe(
      v.array(
        v.partial(
          v.object({
            key: v.pipe(
              v.string(),
              v.description(
                'The client or contact field this entry controls, e.g. first_name, email, phone, password, name or address1',
              ),
              v.metadata({ examples: ['first_name'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the field must be filled in to register'),
            ),
            visible: v.pipe(
              v.boolean(),
              v.description('Whether the field is shown on the registration form'),
            ),
          }),
        ),
      ),
      v.description(
        'The fields of the client portal registration form, as a list of {key, required, visible} entries',
      ),
    ),
    stop_on_unpaid_recurring: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to stop recurring invoices when they are unpaid'),
      v.metadata({ examples: [true] }),
    ),
    use_quote_terms_on_conversion: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to use quote terms on conversion to an invoice'),
      v.metadata({ examples: [true] }),
    ),
    enable_applying_payments: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to enable applying payments to invoices'),
      v.metadata({ examples: [true] }),
    ),
    track_inventory: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to track inventory for the company'),
      v.metadata({ examples: [true] }),
    ),
    inventory_notification_threshold: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The inventory notification threshold for the company'),
      v.metadata({ examples: [60] }),
    ),
    stock_notification: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to send stock notifications for the company'),
      v.metadata({ examples: [true] }),
    ),
    matomo_url: v.pipe(
      v.string(),
      v.description('The Matomo URL for the company'),
      v.metadata({ examples: ['https://matomo.example.com'] }),
    ),
    matomo_id: v.pipe(
      v.string(),
      v.description('The Matomo ID for the company'),
      v.metadata({ examples: ['1'] }),
    ),
    enabled_expense_tax_rates: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of tax rates used per expense'),
      v.metadata({ examples: [2] }),
    ),
    invoice_task_project: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to include the project on invoices by default'),
      v.metadata({ examples: [true] }),
    ),
    report_include_deleted: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to include deleted invoices in reports'),
      v.metadata({ examples: [true] }),
    ),
    invoice_task_lock: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to lock tasks when invoiced'),
      v.metadata({ examples: [true] }),
    ),
    convert_payment_currency: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to convert the payment currency'),
      v.metadata({ examples: [true] }),
    ),
    convert_expense_currency: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to convert the expense currency'),
      v.metadata({ examples: [true] }),
    ),
    notify_vendor_when_paid: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to notify the vendor when an expense is paid'),
      v.metadata({ examples: [true] }),
    ),
    invoice_task_hours: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to include the task hours on invoices by default'),
      v.metadata({ examples: [true] }),
    ),
    calculate_taxes: v.pipe(
      v.boolean(),
      v.description('A flag determining whether to calculate taxes for the company'),
      v.metadata({ examples: [true] }),
    ),
    tax_data: v.pipe(v.object({}), v.description('The tax data for the company')),
    origin_tax_data: v.pipe(v.object({}), v.description('The origin tax data for the company')),
    invoice_task_project_header: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to include the project header on invoices by default',
      ),
      v.metadata({ examples: [true] }),
    ),
    invoice_task_item_description: v.pipe(
      v.boolean(),
      v.description(
        'A flag determining whether to include the item description on invoices by default',
      ),
      v.metadata({ examples: [true] }),
    ),
    expense_mailbox: v.pipe(
      v.string(),
      v.description('The email address for the expense mailbox'),
      v.metadata({ examples: ['expenses@company.com'] }),
    ),
    expense_mailbox_active: v.pipe(
      v.boolean(),
      v.description('Whether the expense mailbox is active'),
      v.metadata({ examples: [true] }),
    ),
    inbound_mailbox_allow_company_users: v.pipe(
      v.boolean(),
      v.description('Whether company users are allowed to use the inbound mailbox'),
      v.metadata({ examples: [true] }),
    ),
    inbound_mailbox_allow_vendors: v.pipe(
      v.boolean(),
      v.description('Whether vendors are allowed to use the inbound mailbox'),
      v.metadata({ examples: [false] }),
    ),
    inbound_mailbox_allow_clients: v.pipe(
      v.boolean(),
      v.description('Whether clients are allowed to use the inbound mailbox'),
      v.metadata({ examples: [true] }),
    ),
    inbound_mailbox_allow_unknown: v.pipe(
      v.boolean(),
      v.description('Whether unknown senders are allowed to use the inbound mailbox'),
      v.metadata({ examples: [false] }),
    ),
    inbound_mailbox_whitelist: v.pipe(
      v.string(),
      v.description('Comma-separated list of whitelisted email addresses for the inbound mailbox'),
      v.metadata({ examples: ['user1@example.com,user2@example.com'] }),
    ),
    inbound_mailbox_blacklist: v.pipe(
      v.string(),
      v.description('Comma-separated list of blacklisted email addresses for the inbound mailbox'),
      v.metadata({ examples: ['spam@example.com,unwanted@example.com'] }),
    ),
    smtp_host: v.pipe(
      v.string(),
      v.description('The SMTP host for sending emails'),
      v.metadata({ examples: ['smtp.gmail.com'] }),
    ),
    smtp_port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The SMTP port for sending emails'),
      v.metadata({ examples: [587] }),
    ),
    smtp_encryption: v.pipe(
      v.nullable(v.picklist(['tls', 'ssl', ''])),
      v.description(
        'The encryption used for the custom SMTP server, for example tls or ssl; tls is used when it is not set',
      ),
      v.metadata({ examples: ['tls'] }),
    ),
    smtp_local_domain: v.pipe(
      v.string(),
      v.description('The local domain for SMTP'),
      v.metadata({ examples: ['company.com'] }),
    ),
    smtp_verify_peer: v.pipe(
      v.boolean(),
      v.description('Whether to verify the SMTP peer'),
      v.metadata({ examples: [true] }),
    ),
    e_invoice: v.pipe(v.any(), v.description('E-invoice settings for the company')),
    legal_entity_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The id of the company's legal entity on the Storecove e-invoicing network, null when the company is not registered",
      ),
      v.metadata({ examples: [1234] }),
    ),
    convert_rate_to_client: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether to convert rates to the client currency'),
      v.metadata({ examples: [true] }),
    ),
    enable_shop_api: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether the shop API is enabled'),
      v.metadata({ examples: [true] }),
    ),
    markdown_email_enabled: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether markdown formatting is enabled in emails'),
      v.metadata({ examples: [true] }),
    ),
    use_comma_as_decimal_place: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether to use comma as decimal separator instead of period'),
      v.metadata({ examples: [true] }),
    ),
    settings: CompanySettingsSchema,
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Always 0: companies cannot be archived'),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the company was created, as a Unix timestamp in seconds'),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the company'),
    ),
    enable_modules: v.pipe(
      v.boolean(),
      v.description('Whether DocuNinja is enabled for the company'),
    ),
    expense_amount_is_pretax: v.pipe(v.boolean(), v.description('Deprecated, always true')),
    google_analytics_url: v.pipe(v.string(), v.description('Deprecated, the Google Analytics key')),
    has_e_invoice_certificate: v.pipe(
      v.boolean(),
      v.description(
        'Whether an e-invoicing certificate has been uploaded. The certificate itself is never returned',
      ),
    ),
    has_e_invoice_certificate_passphrase: v.pipe(
      v.boolean(),
      v.description(
        'Whether a passphrase for the e-invoicing certificate is stored. The passphrase itself is never returned',
      ),
    ),
    hide_empty_columns_on_pdf: v.pipe(
      v.boolean(),
      v.description('Deprecated, always false. The setting is settings.hide_empty_columns_on_pdf'),
    ),
    quickbooks: v.pipe(
      v.nullable(v.any()),
      v.description(
        'The QuickBooks Online connection and sync settings without the access and refresh tokens, null when QuickBooks is not connected',
      ),
    ),
    smtp_password: v.pipe(
      v.string(),
      v.description('Masked as ******** when an SMTP password is set, otherwise an empty string'),
    ),
    smtp_username: v.pipe(
      v.string(),
      v.description('Masked as ******** when an SMTP username is set, otherwise an empty string'),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the company was last changed, as a Unix timestamp in seconds'),
    ),
    use_credits_payment: v.pipe(
      v.string(),
      v.description("Deprecated, always 'always'. The setting is settings.use_credits_payment"),
    ),
    activities: v.pipe(
      v.array(ActivitySchema),
      v.description('The activities of the company, returned with include=activities'),
    ),
    bank_integrations: v.pipe(
      v.array(BankIntegrationSchema),
      v.description(
        'The bank integrations of the company, returned with include=bank_integrations',
      ),
    ),
    bank_transaction_rules: v.pipe(
      v.array(BankTransactionRuleSchema),
      v.description(
        'The bank transaction rules of the company, returned with include=bank_transaction_rules',
      ),
    ),
    bank_transactions: v.pipe(
      v.array(BankTransactionSchema),
      v.description(
        'The bank transactions of the company, returned with include=bank_transactions',
      ),
    ),
    clients: v.pipe(
      v.array(ClientSchema),
      v.description('The clients of the company, returned with include=clients'),
    ),
    company_gateways: v.pipe(
      v.array(CompanyGatewaySchema),
      v.description('The payment gateways of the company, returned with include=company_gateways'),
    ),
    credits: v.pipe(
      v.array(CreditSchema),
      v.description('The credits of the company, returned with include=credits'),
    ),
    designs: v.pipe(
      v.array(DesignSchema),
      v.description('The designs of the company, returned with include=designs'),
    ),
    expense_categories: v.pipe(
      v.array(ExpenseCategorySchema),
      v.description(
        'The expense categories of the company, returned with include=expense_categories',
      ),
    ),
    expenses: v.pipe(
      v.array(ExpenseSchema),
      v.description('The expenses of the company, returned with include=expenses'),
    ),
    groups: v.pipe(
      v.array(GroupSettingSchema),
      v.description('The group settings of the company, returned with include=groups'),
    ),
    invoices: v.pipe(
      v.array(InvoiceSchema),
      v.description('The invoices of the company, returned with include=invoices'),
    ),
    locations: v.pipe(
      v.array(LocationSchema),
      v.description('The locations of the company, returned with include=locations'),
    ),
    payment_terms: v.pipe(
      v.array(PaymentTermSchema),
      v.description('The payment terms of the company, returned with include=payment_terms'),
    ),
    payments: v.pipe(
      v.array(PaymentSchema),
      v.description('The payments of the company, returned with include=payments'),
    ),
    products: v.pipe(
      v.array(ProductSchema),
      v.description('The products of the company, returned with include=products'),
    ),
    projects: v.pipe(
      v.array(ProjectSchema),
      v.description('The projects of the company, returned with include=projects'),
    ),
    purchase_orders: v.pipe(
      v.array(PurchaseOrderSchema),
      v.description('The purchase orders of the company, returned with include=purchase_orders'),
    ),
    quotes: v.pipe(
      v.array(QuoteSchema),
      v.description('The quotes of the company, returned with include=quotes'),
    ),
    recurring_expenses: v.pipe(
      v.array(RecurringExpenseSchema),
      v.description(
        'The recurring expenses of the company, returned with include=recurring_expenses',
      ),
    ),
    recurring_invoices: v.pipe(
      v.array(RecurringInvoiceSchema),
      v.description(
        'The recurring invoices of the company, returned with include=recurring_invoices',
      ),
    ),
    subscriptions: v.pipe(
      v.array(SubscriptionSchema),
      v.description('The subscriptions of the company, returned with include=subscriptions'),
    ),
    system_logs: v.pipe(
      v.array(SystemLogSchema),
      v.description('The system logs of the company, returned with include=system_logs'),
    ),
    task_schedulers: v.pipe(
      v.array(v.object({})),
      v.description('The task schedulers of the company, returned with include=task_schedulers'),
    ),
    task_statuses: v.pipe(
      v.array(TaskStatusSchema),
      v.description('The task statuses of the company, returned with include=task_statuses'),
    ),
    tasks: v.pipe(
      v.array(TaskSchema),
      v.description('The tasks of the company, returned with include=tasks'),
    ),
    tax_rates: v.pipe(
      v.array(TaxRateSchema),
      v.description('The tax rates of the company, returned with include=tax_rates'),
    ),
    tokens_hashed: v.pipe(
      v.array(CompanyTokenSchema),
      v.description(
        'The API tokens of the company with the token masked, returned with include=tokens_hashed',
      ),
    ),
    users: v.pipe(
      v.array(v.object({})),
      v.description('The users of the company, returned with include=users'),
    ),
    vendors: v.pipe(
      v.array(VendorSchema),
      v.description('The vendors of the company, returned with include=vendors'),
    ),
    webhooks: v.pipe(
      v.array(WebhookSchema),
      v.description('The webhooks of the company, returned with include=webhooks'),
    ),
  }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const CompanyLedgerSchema = v.partial(
  v.object({
    notes: v.pipe(
      v.string(),
      v.description('The notes which reference this entry of the ledger'),
      v.metadata({ examples: ['Credit note for invoice #3212'] }),
    ),
    balance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The client balance'),
      v.metadata({ examples: [10] }),
    ),
    adjustment: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount the client balance is adjusted by'),
      v.metadata({ examples: [10] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    activity_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unhashed numeric id of the activity that created the entry'),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Always 0: ledger entries cannot be archived'),
    ),
    credit_id: v.pipe(
      v.string(),
      v.description('The credit hashed id, present when the entry belongs to a credit'),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.description('The invoice hashed id, present when the entry belongs to an invoice'),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id, present when the entry belongs to a client'),
    ),
    payment_id: v.pipe(
      v.string(),
      v.description('The payment hashed id, present when the entry belongs to a payment'),
    ),
  }),
)

export type CompanyLedger = v.InferOutput<typeof CompanyLedgerSchema>

export const CompanyRequestSchema = v.pipe(
  v.intersect([
    CompanySchema,
    v.partial(
      v.object({
        e_invoice_certificate_passphrase: v.pipe(
          v.string(),
          v.description('The e-invoice certificate passphrase for the company'),
          v.metadata({ examples: ['secret'] }),
        ),
        e_invoicing_token: v.pipe(
          v.string(),
          v.description('Authentication token for e-invoicing services'),
          v.metadata({ examples: ['eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'The company fields a request can send: the Company fields, plus inputs the API accepts but does not return',
  ),
)

export type CompanyRequest = v.InferOutput<typeof CompanyRequestSchema>

export const PurchaseOrderRequestSchema = v.object({
  vendor_id: v.pipe(
    v.string(),
    v.description('The hashed ID of the vendor'),
    v.metadata({ examples: ['D2J234DFA'] }),
  ),
  date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Purchase order date'),
      v.metadata({ examples: ['2024-01-01'] }),
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Due date for the purchase order'),
      v.metadata({ examples: ['2024-01-31'] }),
    ),
  ),
  private_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Private notes for the purchase order'),
      v.metadata({ examples: ['Internal notes about this purchase order'] }),
    ),
  ),
  public_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Public notes for the purchase order'),
      v.metadata({ examples: ['Please deliver to our warehouse'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 1'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 2'),
      v.metadata({ examples: ['Custom value 2'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 3'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 4'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
  ),
  line_items: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            quantity: v.pipe(v.number(), v.metadata({ examples: [10] })),
            cost: v.pipe(v.number(), v.metadata({ examples: [25] })),
            product_key: v.pipe(v.string(), v.metadata({ examples: ['PROD_001'] })),
            notes: v.pipe(v.string(), v.metadata({ examples: ['Office supplies'] })),
            discount: v.pipe(v.number(), v.metadata({ examples: [0] })),
            is_amount_discount: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            tax_name1: v.pipe(v.string(), v.metadata({ examples: ['Sales Tax'] })),
            tax_rate1: v.pipe(v.number(), v.metadata({ examples: [8.5] })),
            tax_name2: v.pipe(v.string(), v.metadata({ examples: [''] })),
            tax_rate2: v.pipe(v.number(), v.metadata({ examples: [0] })),
            tax_name3: v.pipe(v.string(), v.metadata({ examples: [''] })),
            tax_rate3: v.pipe(v.number(), v.metadata({ examples: [0] })),
            sort_id: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
            custom_value1: v.pipe(v.string(), v.metadata({ examples: ['Department: IT'] })),
            custom_value2: v.pipe(v.string(), v.metadata({ examples: ['Priority: High'] })),
            custom_value3: v.pipe(v.string(), v.metadata({ examples: ['Approved by Manager'] })),
            custom_value4: v.pipe(v.string(), v.metadata({ examples: ['Budget Code: IT-2024'] })),
            type_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
            tax_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          }),
        ),
      ),
      v.description('Array of line items for the purchase order'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  ),
})

export type PurchaseOrderRequest = v.InferOutput<typeof PurchaseOrderRequestSchema>

export const BulkActionSchema = v.array(
  v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
)

export type BulkAction = v.InferOutput<typeof BulkActionSchema>

export const TaxRateRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Unique among active tax rates in the authenticated company.'),
  ),
  rate: v.number(),
})

export type TaxRateRequest = v.InferOutput<typeof TaxRateRequestSchema>

export const AccountSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The account hashed id'),
      v.metadata({ examples: ['AS3df3A'], readOnly: true }),
    ),
    account_sms_verified: v.pipe(
      v.boolean(),
      v.description('Whether the account phone number has been verified by SMS'),
      v.metadata({ examples: [true] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Always 0: accounts cannot be archived'),
    ),
    can_trial: v.pipe(
      v.boolean(),
      v.description(
        'Whether the account can still start a free trial: it is less than 14 days old and has never had a plan or trial',
      ),
    ),
    current_version: v.pipe(
      v.string(),
      v.description('The version of Invoice Ninja this server runs'),
    ),
    debug_enabled: v.pipe(
      v.boolean(),
      v.description('Whether debug mode is enabled on this server'),
    ),
    default_company_id: v.pipe(
      v.string(),
      v.description('The hashed id of the company the account opens by default'),
    ),
    default_url: v.pipe(
      v.string(),
      v.description('The base URL of this Invoice Ninja installation (APP_URL)'),
    ),
    disable_auto_update: v.pipe(
      v.boolean(),
      v.description('Whether automatic self-updates are disabled on this server'),
    ),
    docuninja_num_users: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of DocuNinja users included in the plan'),
    ),
    e_invoice_quota: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of e-invoices the account can still send through the e-invoicing network',
      ),
    ),
    email_quota: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of emails the account may send per day, 0 when the account is flagged',
      ),
    ),
    emails_sent: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of emails the account has sent today'),
    ),
    has_iap_plan: v.pipe(
      v.boolean(),
      v.description(
        'Whether the account pays for its plan through an in-app purchase (App Store or Google Play)',
      ),
    ),
    hosted_client_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of clients allowed on the hosted plan'),
    ),
    hosted_company_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of companies allowed on the hosted plan'),
    ),
    is_docker: v.pipe(
      v.boolean(),
      v.description('Whether this server runs the official Docker image (IS_DOCKER is set)'),
    ),
    is_hosted: v.pipe(
      v.boolean(),
      v.description('Whether this is the hosted platform rather than a self-hosted installation'),
    ),
    is_migrated: v.pipe(
      v.boolean(),
      v.description(
        'Whether the account was migrated from Invoice Ninja v4. Migrated accounts get no trial days',
      ),
    ),
    is_premium: v.pipe(
      v.boolean(),
      v.description(
        'Hosted only: whether the account is on a paid plan, not in a trial and more than a month old. Always false on self-hosted installations',
      ),
    ),
    is_scheduler_running: v.pipe(
      v.boolean(),
      v.description(
        'Whether the cron scheduler has run on this server. Always true on the hosted platform',
      ),
    ),
    key: v.pipe(
      v.string(),
      v.description('A random 32 character key generated when the account is created'),
    ),
    latest_version: v.pipe(
      v.string(),
      v.description('The latest released version of Invoice Ninja'),
    ),
    nordigen_enabled: v.pipe(
      v.boolean(),
      v.description('Whether the server is configured for Nordigen (GoCardless) bank integrations'),
    ),
    num_users: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of users included in the plan'),
    ),
    payment_id: v.pipe(
      v.string(),
      v.description(
        'The hashed id of the payment for the current plan, an empty string when there is none',
      ),
    ),
    plan: v.pipe(
      v.string(),
      v.description(
        'The active plan, for example pro or enterprise, an empty string when there is no plan or it has expired',
      ),
    ),
    plan_expires: v.pipe(
      v.string(),
      v.description('The date the plan expires (YYYY-MM-DD), an empty string when not set'),
    ),
    plan_paid: v.pipe(
      v.string(),
      v.description(
        'The date the current plan term was paid (YYYY-MM-DD), an empty string when not set',
      ),
    ),
    plan_price: v.pipe(
      v.number(),
      v.description(
        'The price of the hosted plan per plan_term (month or year); 0 when there is no paid plan',
      ),
    ),
    plan_started: v.pipe(
      v.string(),
      v.description('The date the plan started (YYYY-MM-DD), an empty string when not set'),
    ),
    plan_term: v.pipe(v.string(), v.description('The billing term of the plan, month or year')),
    referral_code: v.pipe(
      v.string(),
      v.description(
        'The referral code the account signed up with (the rc parameter), an empty string when none',
      ),
    ),
    report_errors: v.pipe(
      v.boolean(),
      v.description('Whether errors are reported to Invoice Ninja'),
    ),
    set_react_as_default_ap: v.pipe(
      v.boolean(),
      v.description('Whether the React app is the default web app'),
    ),
    tax_api_enabled: v.pipe(
      v.boolean(),
      v.description('Whether the server is configured for the Zip-Tax sales tax API'),
    ),
    trial_days_left: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of days left in the trial, always 0 on the hosted platform'),
    ),
    trial_plan: v.pipe(
      v.string(),
      v.description(
        'The plan being trialled, for example pro or enterprise, an empty string when there is no trial',
      ),
    ),
    trial_started: v.pipe(
      v.string(),
      v.description('The date the trial started (YYYY-MM-DD), an empty string when not set'),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the account was last changed, as a Unix timestamp in seconds'),
    ),
    upload_extensions: v.pipe(
      v.string(),
      v.description(
        'A comma separated list of the file extensions that can be uploaded as documents',
      ),
    ),
    user_agent: v.pipe(
      v.string(),
      v.description('The user agent of the browser the account was created with'),
    ),
    utm_content: v.pipe(
      v.string(),
      v.description('The utm_content campaign parameter recorded at sign up'),
    ),
    utm_medium: v.pipe(
      v.string(),
      v.description('The utm_medium campaign parameter recorded at sign up'),
    ),
    utm_source: v.pipe(
      v.string(),
      v.description('The utm_source campaign parameter recorded at sign up'),
    ),
    utm_term: v.pipe(
      v.string(),
      v.description('The utm_term campaign parameter recorded at sign up'),
    ),
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const ClientContactRequestSchema = v.partial(
  v.object({
    first_name: v.pipe(
      v.string(),
      v.description('The first name of the contact'),
      v.metadata({ examples: ['Sarah'] }),
    ),
    last_name: v.pipe(
      v.string(),
      v.description('The last name of the contact'),
      v.metadata({ examples: ['Johnson'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description('The phone number of the contact'),
      v.metadata({ examples: ['+1-555-123-4567'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A Custom field value'),
      v.metadata({ examples: ['Preferred Customer'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A Custom field value'),
      v.metadata({ examples: ['West Region'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A Custom field value'),
      v.metadata({ examples: ['Referral: Jane Smith'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A Custom field value'),
      v.metadata({ examples: ['Account #12345'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('The email of the contact'),
      v.metadata({ examples: ['sarah.johnson@example.com'] }),
    ),
    password: v.pipe(
      v.string(),
      v.description('The hashed password of the contact'),
      v.metadata({ examples: ['$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'] }),
    ),
    send_email: v.pipe(
      v.boolean(),
      v.description('Boolean flag that determines if this contact should receive emails'),
      v.metadata({ examples: [true] }),
    ),
    cc_only: v.pipe(
      v.boolean(),
      v.description(
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
      ),
      v.metadata({ examples: [false] }),
    ),
    can_sign: v.pipe(
      v.boolean(),
      v.description('When true this contact is permitted to electronically sign invitations.'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type ClientContactRequest = v.InferOutput<typeof ClientContactRequestSchema>

export const ClientRequestSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the client'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    contacts: v.pipe(
      v.array(ClientContactRequestSchema),
      v.description('A list of contacts associated with the client'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the client company or organization'),
      v.metadata({ examples: ['Bob & Co Housekeeping'] }),
    ),
    website: v.pipe(
      v.string(),
      v.description('The website URL of the client company or organization'),
      v.metadata({ examples: ['https://www.boandco-housekeeping.com'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('Notes that are only visible to the user who created the client'),
      v.metadata({ examples: ['Client prefers email communication over phone calls'] }),
    ),
    industry_id: v.pipe(
      v.number(),
      v.description('The unique identifier of the industry the client operates in'),
      v.metadata({ examples: [5] }),
    ),
    size_id: v.pipe(
      v.number(),
      v.description(
        'The unique identifier for the size category of the client company or organization',
      ),
      v.metadata({ examples: [2] }),
    ),
    address1: v.pipe(
      v.string(),
      v.description("First line of the client's address"),
      v.metadata({ examples: ['123 Main St'] }),
    ),
    address2: v.pipe(
      v.string(),
      v.description("Second line of the client's address, if needed"),
      v.metadata({ examples: ['Apt 4B'] }),
    ),
    city: v.pipe(
      v.string(),
      v.description('The city the client is located in'),
      v.metadata({ examples: ['Beverly Hills'] }),
    ),
    state: v.pipe(
      v.string(),
      v.description('The state, province, or locality the client is located in'),
      v.metadata({ examples: ['California'] }),
    ),
    postal_code: v.pipe(
      v.string(),
      v.description('The postal code or ZIP code of the client'),
      v.metadata({ examples: ['90210'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description("The client's phone number"),
      v.metadata({ examples: ['555-3434-3434'] }),
    ),
    country_id: v.pipe(
      CountryTypeSchema,
      v.description(
        "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
      ),
      v.metadata({ examples: [1] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom field for storing additional information'),
      v.metadata({ examples: ['Preferred contact: Email'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom field for storing additional information'),
      v.metadata({ examples: ['Account manager: John Doe'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom field for storing additional information'),
      v.metadata({ examples: ['VIP client: Yes'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom field for storing additional information'),
      v.metadata({ examples: ['Annual contract value: $50,000'] }),
    ),
    vat_number: v.pipe(
      v.string(),
      v.description("The client's VAT (Value Added Tax) number, if applicable"),
      v.metadata({ examples: ['VAT123456'] }),
    ),
    id_number: v.pipe(
      v.string(),
      v.description(
        'A unique identification number for the client, such as a tax ID or business registration number',
      ),
    ),
    number: v.pipe(
      v.string(),
      v.description(
        'A system-assigned unique number for the client, typically used for invoicing purposes',
      ),
      v.metadata({ examples: ['CL-0001'] }),
    ),
    shipping_address1: v.pipe(
      v.string(),
      v.description("First line of the client's shipping address"),
      v.metadata({ examples: ['5 Wallaby Way'] }),
    ),
    shipping_address2: v.pipe(
      v.string(),
      v.description("Second line of the client's shipping address, if needed"),
      v.metadata({ examples: ['Suite 5'] }),
    ),
    shipping_city: v.pipe(
      v.string(),
      v.description("The city of the client's shipping address"),
      v.metadata({ examples: ['Perth'] }),
    ),
    shipping_state: v.pipe(
      v.string(),
      v.description("The state, province, or locality of the client's shipping address"),
      v.metadata({ examples: ['Western Australia'] }),
    ),
    shipping_postal_code: v.pipe(
      v.string(),
      v.description("The postal code or ZIP code of the client's shipping address"),
      v.metadata({ examples: ['6110'] }),
    ),
    shipping_country_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
      ),
      v.metadata({ examples: [4] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('A boolean value indicating whether the client has been deleted or not'),
      v.metadata({ examples: [false], readOnly: true }),
    ),
    group_settings_id: v.pipe(
      v.string(),
      v.description('The group settings assigned to the client'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    routing_id: v.pipe(
      v.string(),
      v.description('The routing address id for e-invoicing for this client'),
      v.metadata({ examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'] }),
    ),
    is_tax_exempt: v.pipe(
      v.boolean(),
      v.description('Flag which defines if the client is exempt from taxes'),
      v.metadata({ examples: [false] }),
    ),
    has_valid_vat_number: v.pipe(
      v.boolean(),
      v.description('Flag which defines if the client has a valid VAT number'),
      v.metadata({ examples: [false] }),
    ),
    classification: v.pipe(
      v.string(),
      v.description('The classification of the client'),
      v.metadata({ examples: ['individual'] }),
    ),
    settings: ClientSettingsSchema,
    tags: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  }),
)

export type ClientRequest = v.InferOutput<typeof ClientRequestSchema>

export const ChartDateRequestSchema = v.partial(
  v.object({
    date_range: v.picklist([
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
    start_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    end_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    include_drafts: v.boolean(),
  }),
)

export type ChartDateRequest = v.InferOutput<typeof ChartDateRequestSchema>

export const GenericBulkActionSchema = v.partial(
  v.object({
    action: v.pipe(
      v.string(),
      v.description('The action to perform ie. archive / restore / delete'),
      v.metadata({ examples: ['archive'] }),
    ),
    ids: v.array(
      v.pipe(
        v.string(),
        v.description('string array of client hashed ids'),
        v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
      ),
    ),
  }),
)

export type GenericBulkAction = v.InferOutput<typeof GenericBulkActionSchema>

export const CreditInvitationRequestSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The entity invitation hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
  ),
  client_contact_id: v.pipe(
    v.string(),
    v.description('The client contact hashed id'),
    v.metadata({ examples: ['Opnel5aKBz'] }),
  ),
  key: v.optional(
    v.pipe(
      v.string(),
      v.description('The invitation key'),
      v.metadata({ examples: ['Opnel5aKBz4343343566236gvbb'], readOnly: true }),
    ),
  ),
  link: v.optional(
    v.pipe(
      v.string(),
      v.description('The invitation link'),
      v.metadata({
        examples: ['https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb'],
        readOnly: true,
      }),
    ),
  ),
  sent_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The invitation sent date'),
      v.metadata({ readOnly: true }),
    ),
  ),
  viewed_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The invitation viewed date'),
      v.metadata({ readOnly: true }),
    ),
  ),
  opened_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The invitation opened date'),
      v.metadata({ readOnly: true }),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
  ),
  archived_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123], readOnly: true }),
    ),
  ),
  email_error: v.optional(
    v.pipe(
      v.string(),
      v.description('The email error'),
      v.metadata({ examples: ['The email error'], readOnly: true }),
    ),
  ),
  email_status: v.optional(
    v.pipe(v.string(), v.description('The email status'), v.metadata({ readOnly: true })),
  ),
})

export type CreditInvitationRequest = v.InferOutput<typeof CreditInvitationRequestSchema>

export const TagSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The hashed tag id'),
    v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
  ),
  entity_type: v.pipe(
    v.picklist([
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
    ]),
    v.description('The fully qualified class name this tag may be assigned to'),
    v.metadata({ examples: ['App\\Models\\Task'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[^,]+$/), v.maxCodePoints(191)),
    v.description(
      'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
    ),
    v.metadata({ examples: ['Urgent'] }),
  ),
  color: v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/))),
    v.description('The tag color as a 3 or 6 digit hex value, or null when unset'),
    v.metadata({ examples: ['#FF0000'] }),
  ),
  is_deleted: v.pipe(
    v.boolean(),
    v.description('A boolean flag determining if the tag has been deleted'),
    v.metadata({ examples: [false], readOnly: true }),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1710410400], readOnly: true }),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1710410400], readOnly: true }),
    ),
  ),
  archived_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [0], readOnly: true }),
    ),
  ),
})

export type Tag = v.InferOutput<typeof TagSchema>

export const TagRequestSchema = v.object({
  entity_type: v.pipe(
    v.picklist([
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
    ]),
    v.description('Required on create. Immutable after creation.'),
    v.metadata({ examples: ['App\\Models\\Task'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.regex(/^[^,]+$/), v.maxCodePoints(191)),
    v.description(
      'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
    ),
    v.metadata({ examples: ['Urgent'] }),
  ),
  color: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/))),
      v.description('The tag color as a 3 or 6 digit hex value, or null to clear it.'),
      v.metadata({ examples: ['#FF0000'] }),
    ),
  ),
})

export type TagRequest = v.InferOutput<typeof TagRequestSchema>

export const TagBulkActionSchema = v.object({
  ids: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
    v.description('Array of hashed tag IDs to action'),
  ),
  action: v.optional(
    v.pipe(
      v.picklist(['archive', 'restore', 'delete']),
      v.description('Bulk action to perform. May be supplied in the query string or request body.'),
      v.metadata({ examples: ['archive'] }),
    ),
  ),
})

export type TagBulkAction = v.InferOutput<typeof TagBulkActionSchema>

export const ProjectBurnupRequestSchema = v.object({
  date_range: v.optional(v.unknown()),
  start_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  end_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  include_drafts: v.optional(v.boolean()),
  bucket_type: v.optional(v.picklist(['daily', 'weekly', 'monthly']), 'daily'),
})

export type ProjectBurnupRequest = v.InferOutput<typeof ProjectBurnupRequestSchema>

export const RecurringInvoiceRequestSchema = v.object({
  client_id: v.pipe(
    v.string(),
    v.description('The hashed ID of the client'),
    v.metadata({ examples: ['D2J234DFA'] }),
  ),
  date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Recurring invoice date'),
      v.metadata({ examples: ['2024-01-01'] }),
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Due date for the recurring invoice'),
      v.metadata({ examples: ['2024-01-31'] }),
    ),
  ),
  frequency_id: v.pipe(
    v.string(),
    v.description('Frequency ID for recurring invoice'),
    v.metadata({ examples: ['1'] }),
  ),
  remaining_cycles: v.optional(
    v.pipe(
      v.string(),
      v.description('Number of remaining cycles'),
      v.metadata({ examples: ['5'] }),
    ),
  ),
  private_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Private notes for the recurring invoice'),
      v.metadata({ examples: ['Internal notes about this recurring invoice'] }),
    ),
  ),
  public_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Public notes for the recurring invoice'),
      v.metadata({ examples: ['Thank you for your business!'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 1'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 2'),
      v.metadata({ examples: ['Custom value 2'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 3'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 4'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
  ),
  line_items: v.optional(
    v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the invoice'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  ),
})

export type RecurringInvoiceRequest = v.InferOutput<typeof RecurringInvoiceRequestSchema>

export const PaymentRequestSchema = v.partial(
  v.object({
    category_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the payment category'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    idempotency_key: v.pipe(
      v.string(),
      v.description('Unique key to ensure idempotent payment processing'),
      v.metadata({ examples: ['key_1234567890abcdef'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_contact_id: v.pipe(
      v.string(),
      v.description('The client contact hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    type_id: PaymentTypeSchema,
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The Payment date'),
      v.metadata({ examples: ['2024-01-01'] }),
    ),
    transaction_reference: v.pipe(
      v.string(),
      v.description('The transaction reference as defined by the payment gateway'),
      v.metadata({ examples: ['xcsSxcs124asd'] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('The private notes of the payment'),
      v.metadata({ examples: ['The payment was refunded due to error'] }),
    ),
    amount: v.pipe(
      v.number(),
      v.description('The amount of this payment'),
      v.metadata({ examples: [10] }),
    ),
    invoices: v.pipe(v.array(InvoicePaymentableSchema), v.description('')),
    credits: v.pipe(v.array(CreditPaymentableSchema), v.description('')),
    number: v.pipe(
      v.string(),
      v.description(
        'The payment number - is a unique alpha numeric number per payment per company',
      ),
      v.metadata({ examples: ['PAY_101'] }),
    ),
    tags: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  }),
)

export type PaymentRequest = v.InferOutput<typeof PaymentRequestSchema>

export const RecurringQuoteSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the recurring quote'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    assigned_user_id: v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The client hashed id'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
    status_id: v.pipe(
      v.string(),
      v.description('The quote status variable'),
      v.metadata({ examples: ['4'] }),
    ),
    frequency_id: v.pipe(
      v.string(),
      v.description('The recurring quote frequency'),
      v.metadata({ examples: ['4'] }),
    ),
    remaining_cycles: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of quotes left to be generated'),
      v.metadata({ examples: [4] }),
    ),
    number: v.pipe(
      v.string(),
      v.description(
        'The recurringquote number - is a unique alpha numeric number per quote per company',
      ),
      v.metadata({ examples: ['INV_101'] }),
    ),
    po_number: v.pipe(
      v.string(),
      v.description('The purchase order associated with this recurring quote'),
      v.metadata({ examples: ['PO-1234'] }),
    ),
    terms: v.pipe(
      v.string(),
      v.description('The quote terms'),
      v.metadata({ examples: ['These are quote terms'] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('The public notes of the quote'),
      v.metadata({ examples: ['These are some public notes'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('The private notes of the quote'),
      v.metadata({ examples: ['These are some private notes'] }),
    ),
    footer: v.pipe(
      v.string(),
      v.description('The quote footer notes'),
      v.metadata({ examples: [''] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['2022-10-01'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Something custom'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: [''] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: [''] }),
    ),
    tax_name1: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_name2: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_rate1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    tax_name3: v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
    tax_rate3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [10] }),
    ),
    total_taxes: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The total taxes for the quote'),
      v.metadata({ examples: [10] }),
    ),
    line_items: v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the quote'),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The quote amount'),
      v.metadata({ examples: [10] }),
    ),
    balance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The quote balance'),
      v.metadata({ examples: [10] }),
    ),
    paid_to_date: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The amount paid on the quote to date'),
      v.metadata({ examples: [10] }),
    ),
    discount: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The quote discount, can be an amount or a percentage'),
      v.metadata({ examples: [10] }),
    ),
    partial: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The deposit/partial amount'),
      v.metadata({ examples: [10] }),
    ),
    is_amount_discount: v.pipe(
      v.boolean(),
      v.description('Flag determining if the discount is an amount or a percentage'),
      v.metadata({ examples: [true] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Defines if the quote has been deleted'),
      v.metadata({ examples: [true] }),
    ),
    uses_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description('Defines the type of taxes used as either inclusive or exclusive'),
      v.metadata({ examples: [true] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The date of the recurring quote, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    last_sent_date: v.pipe(
      v.string(),
      v.description('The date the last quote was generated and sent, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    next_send_date: v.pipe(
      v.string(),
      v.description(
        'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    partial_due_date: v.pipe(
      v.string(),
      v.description('The due date for the deposit/partial amount, an empty string when not set'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    due_date: v.pipe(
      v.string(),
      v.description(
        'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
      ),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp'),
      v.metadata({ examples: [1434342123] }),
    ),
    custom_surcharge1: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('First Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge2: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Second Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge3: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Third Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge4: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Fourth Custom Surcharge'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge_tax1: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax2: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax3: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    custom_surcharge_tax4: v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
    auto_bill: v.pipe(
      v.string(),
      v.description(
        "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
      ),
    ),
    auto_bill_enabled: v.pipe(
      v.boolean(),
      v.description('True when auto_bill is always or optout'),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the recurring quote was created, as a Unix timestamp in seconds'),
    ),
    design_id: v.pipe(
      v.string(),
      v.description(
        'The hashed id of the design used to render the quotes this recurring quote generates',
      ),
    ),
    documents: v.pipe(
      v.array(DocumentSchema),
      v.description('The documents attached to the recurring quote'),
    ),
    due_date_days: v.pipe(
      v.string(),
      v.description(
        "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
      ),
    ),
    entity_type: v.pipe(
      v.string(),
      v.description('The type of the record, always "recurringQuote"'),
    ),
    exchange_rate: v.pipe(
      v.number(),
      v.description('The exchange rate between the client currency and the company currency'),
    ),
    has_expenses: v.pipe(
      v.boolean(),
      v.description(
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
      ),
    ),
    has_tasks: v.pipe(
      v.boolean(),
      v.description(
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
      ),
    ),
    invitations: v.pipe(
      v.array(v.object({})),
      v.description('The invitations of the recurring quote'),
    ),
    project_id: v.pipe(
      v.string(),
      v.description('The hashed id of the project the recurring quote belongs to; empty if none'),
    ),
    recurring_dates: v.pipe(
      v.array(v.object({})),
      v.description('The upcoming dates quotes are generated on'),
    ),
    subscription_id: v.pipe(
      v.string(),
      v.description('The hashed id of the subscription that created the recurring quote'),
    ),
    vendor_id: v.pipe(
      v.string(),
      v.description('The hashed id of the vendor linked to the recurring quote; empty if none'),
    ),
  }),
)

export type RecurringQuote = v.InferOutput<typeof RecurringQuoteSchema>

export const ProjectRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Project name'),
    v.metadata({ examples: ['Website Redesign Project'] }),
  ),
  client_id: v.pipe(
    v.string(),
    v.description('The hashed ID of the client'),
    v.metadata({ examples: ['D2J234DFA'] }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Project description'),
      v.metadata({ examples: ['Complete redesign of company website'] }),
    ),
  ),
  budgeted_hours: v.optional(
    v.pipe(
      v.number(),
      v.description('Budgeted hours for the project'),
      v.metadata({ examples: [120.5] }),
    ),
  ),
  task_rate: v.optional(
    v.pipe(
      v.number(),
      v.description('Hourly rate for tasks in this project'),
      v.metadata({ examples: [75] }),
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Due date for the project'),
      v.metadata({ examples: ['2024-03-31'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 1'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 2'),
      v.metadata({ examples: ['Custom value 2'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 3'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom field value 4'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
  ),
  is_deleted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the project is deleted'),
      v.metadata({ examples: [false] }),
    ),
  ),
  archived_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when project was archived'),
      v.metadata({ examples: [1640995200] }),
    ),
  ),
  color: v.optional(
    v.pipe(
      v.string(),
      v.description('Project color for UI display'),
      v.metadata({ examples: ['#FF5733'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  ),
})

export type ProjectRequest = v.InferOutput<typeof ProjectRequestSchema>

export const ProductBulkActionSchema = v.object({
  action: v.pipe(
    v.string(),
    v.description('The action to perform ie. archive / restore / delete / set_tax_id'),
    v.metadata({ examples: ['archive'] }),
  ),
  ids: v.array(
    v.pipe(
      v.string(),
      v.description('string array of client hashed ids'),
      v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
    ),
  ),
  tax_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      ),
      v.metadata({ examples: ['1'] }),
    ),
  ),
})

export type ProductBulkAction = v.InferOutput<typeof ProductBulkActionSchema>

export const FillableInvoiceSchema = v.partial(
  v.object({
    assigned_user_id: v.pipe(
      v.string(),
      v.description("The assigned user's hashed ID"),
      v.metadata({ examples: ['a1b2c3d4'] }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description("The client's hashed ID"),
      v.metadata({ examples: ['x1y2z3a4'] }),
    ),
    number: v.pipe(
      v.string(),
      v.description('The unique alphanumeric invoice number for each invoice per company'),
      v.metadata({ examples: ['INV_101'] }),
    ),
    po_number: v.pipe(
      v.string(),
      v.description('The purchase order number associated with the invoice'),
      v.metadata({ examples: ['PO12345'] }),
    ),
    terms: v.pipe(
      v.string(),
      v.description('The terms and conditions for the invoice'),
      v.metadata({ examples: ['Net 30'] }),
    ),
    public_notes: v.pipe(
      v.string(),
      v.description('Public notes visible to the client on the invoice'),
      v.metadata({ examples: ['Thank you for your business.'] }),
    ),
    private_notes: v.pipe(
      v.string(),
      v.description('Private notes for internal use only'),
      v.metadata({ examples: ['Client is a slow payer.'] }),
    ),
    footer: v.pipe(
      v.string(),
      v.description('The footer text displayed on the invoice'),
      v.metadata({ examples: ['Authorized Signature'] }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('First custom value for additional information'),
      v.metadata({ examples: ['Project ABC'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('Second custom value for additional information'),
      v.metadata({ examples: ['Department XYZ'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('Third custom value for additional information'),
      v.metadata({ examples: ['Location 123'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('Fourth custom value for additional information'),
      v.metadata({ examples: ['Currency USD'] }),
    ),
    tax_name1: v.pipe(
      v.string(),
      v.description('Name of the first tax applied to the invoice'),
      v.metadata({ examples: ['VAT'] }),
    ),
    tax_name2: v.pipe(
      v.string(),
      v.description('Name of the second tax applied to the invoice'),
      v.metadata({ examples: ['GST'] }),
    ),
    tax_rate1: v.pipe(
      v.number(),
      v.description('Rate of the first tax applied to the invoice'),
      v.metadata({ examples: [10] }),
    ),
    tax_rate2: v.pipe(
      v.number(),
      v.description('Rate of the second tax applied to the invoice'),
      v.metadata({ examples: [5] }),
    ),
    tax_name3: v.pipe(
      v.string(),
      v.description('Name of the third tax applied to the invoice'),
      v.metadata({ examples: ['PST'] }),
    ),
    tax_rate3: v.pipe(
      v.number(),
      v.description('Rate of the third tax applied to the invoice'),
      v.metadata({ examples: [8] }),
    ),
    line_items: v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the invoice'),
    ),
    discount: v.pipe(
      v.number(),
      v.description('The discount applied to the invoice'),
      v.metadata({ examples: [10] }),
    ),
    partial: v.pipe(
      v.number(),
      v.description('The partial amount applied to the invoice'),
      v.metadata({ examples: [20] }),
    ),
    is_amount_discount: v.pipe(
      v.boolean(),
      v.description('Indicates whether the discount applied is a fixed amount or a percentage'),
      v.metadata({ examples: [true] }),
    ),
    uses_inclusive_taxes: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the tax rates applied to the invoice are inclusive or exclusive',
      ),
      v.metadata({ examples: [true] }),
    ),
    date: v.pipe(
      v.string(),
      v.description('The date the invoice was issued'),
      v.metadata({ examples: ['1994-07-30'] }),
    ),
    partial_due_date: v.pipe(
      v.string(),
      v.description('The due date for the partial payment'),
      v.metadata({ examples: ['1994-08-15'] }),
    ),
    due_date: v.pipe(
      v.string(),
      v.description('The due date for the invoice'),
      v.metadata({ examples: ['1994-08-30'] }),
    ),
    custom_surcharge1: v.pipe(
      v.number(),
      v.description('First custom surcharge applied to the invoice'),
      v.metadata({ examples: [10] }),
    ),
    custom_surcharge2: v.pipe(
      v.number(),
      v.description('Second custom surcharge applied to the invoice'),
      v.metadata({ examples: [15] }),
    ),
    custom_surcharge3: v.pipe(
      v.number(),
      v.description('Third custom surcharge applied to the invoice'),
      v.metadata({ examples: [5] }),
    ),
    custom_surcharge4: v.pipe(
      v.number(),
      v.description('Fourth custom surcharge applied to the invoice'),
      v.metadata({ examples: [20] }),
    ),
  }),
)

export type FillableInvoice = v.InferOutput<typeof FillableInvoiceSchema>

export const CreditRequestSchema = v.object({
  user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The user hashed id'),
      v.metadata({ examples: ['AxP7K9nY5z'] }),
    ),
  ),
  assigned_user_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The assigned user hashed id'),
      v.metadata({ examples: ['Bw2M8vR4qL'] }),
    ),
  ),
  client_id: v.pipe(
    v.string(),
    v.description('The client hashed id'),
    v.metadata({ examples: ['Ht5N9cX3jK'] }),
  ),
  number: v.optional(
    v.pipe(
      v.string(),
      v.description('The credit number - is a unique alpha numeric number per credit per company'),
      v.metadata({ examples: ['INV-2024-0001'] }),
    ),
  ),
  po_number: v.optional(
    v.pipe(
      v.string(),
      v.description('The purchase order associated with this credit'),
      v.metadata({ examples: ['PO-2024-0123'] }),
    ),
  ),
  terms: v.optional(
    v.pipe(
      v.string(),
      v.description('The credit terms'),
      v.metadata({ examples: ['Net 30 - Payment is due within 30 days of credit date'] }),
    ),
  ),
  public_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('The public notes of the credit'),
      v.metadata({
        examples: ['Thank you for your business. Please include credit number with payment.'],
      }),
    ),
  ),
  private_notes: v.optional(
    v.pipe(
      v.string(),
      v.description('The private notes of the credit'),
      v.metadata({ examples: ['Client requested expedited delivery - premium rates apply'] }),
    ),
  ),
  footer: v.optional(
    v.pipe(
      v.string(),
      v.description('The credit footer notes'),
      v.metadata({ examples: ['Payment accepted via bank transfer or credit card'] }),
    ),
  ),
  custom_value1: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Department: Sales'] }),
    ),
  ),
  custom_value2: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Region: North America'] }),
    ),
  ),
  custom_value3: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Contract: C-2024-156'] }),
    ),
  ),
  custom_value4: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom field value'),
      v.metadata({ examples: ['Priority: High'] }),
    ),
  ),
  tax_name1: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['VAT'] })),
  ),
  tax_name2: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
  ),
  tax_rate1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [20] }),
    ),
  ),
  tax_rate2: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [5] }),
    ),
  ),
  tax_name3: v.optional(
    v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['State Tax'] })),
  ),
  tax_rate3: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The tax rate'),
      v.metadata({ examples: [8.5] }),
    ),
  ),
  line_items: v.optional(
    v.pipe(
      v.array(InvoiceItemSchema),
      v.description('An array of objects which define the line items of the credit'),
    ),
  ),
  invitations: v.optional(
    v.pipe(
      v.array(CreditInvitationRequestSchema),
      v.description('An array of objects which define the invitations of the credit'),
    ),
  ),
  discount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The credit discount, can be an amount or a percentage'),
      v.metadata({ examples: [15] }),
    ),
  ),
  partial: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The deposit/partial amount'),
      v.metadata({ examples: [250] }),
    ),
  ),
  is_amount_discount: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Flag determining if the discount is an amount or a percentage'),
      v.metadata({ examples: [true] }),
    ),
  ),
  uses_inclusive_taxes: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Defines the type of taxes used as either inclusive or exclusive'),
      v.metadata({ examples: [true] }),
    ),
  ),
  date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The credit Date'),
      v.metadata({ examples: ['2024-03-15'] }),
    ),
  ),
  partial_due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The due date for the deposit/partial amount'),
      v.metadata({ examples: ['2024-03-29'] }),
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The due date of the credit'),
      v.metadata({ examples: ['2024-04-14'] }),
    ),
  ),
  custom_surcharge1: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('First Custom Surcharge'),
      v.metadata({ examples: [25] }),
    ),
  ),
  custom_surcharge2: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Second Custom Surcharge'),
      v.metadata({ examples: [35] }),
    ),
  ),
  custom_surcharge3: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Third Custom Surcharge'),
      v.metadata({ examples: [45] }),
    ),
  ),
  custom_surcharge4: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Fourth Custom Surcharge'),
      v.metadata({ examples: [55] }),
    ),
  ),
  custom_surcharge_tax1: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
  ),
  custom_surcharge_tax2: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
  ),
  custom_surcharge_tax3: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
  ),
  custom_surcharge_tax4: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Toggles charging taxes on custom surcharge amounts'),
      v.metadata({ examples: [true] }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The project associated with this credit'),
      v.metadata({ examples: ['Opnel5aKBz'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
      v.description(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    ),
  ),
})

export type CreditRequest = v.InferOutput<typeof CreditRequestSchema>

export const UserRefSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The hashed id of the user'),
      v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
    ),
    first_name: v.pipe(
      v.string(),
      v.description('The first name of the user'),
      v.metadata({ examples: ['Brad'] }),
    ),
    last_name: v.pipe(
      v.string(),
      v.description('The last name of the user'),
      v.metadata({ examples: ['Pitt'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('The users email address'),
      v.metadata({ examples: ['brad@pitt.com'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description('The users phone number'),
      v.metadata({ examples: ['555-1233-23232'] }),
    ),
    signature: v.pipe(
      v.string(),
      v.description('The users sign off signature'),
      v.metadata({ examples: ['Have a nice day!'] }),
    ),
    oauth_provider_id: v.pipe(
      v.string(),
      v.description('The oauth entity id'),
      v.metadata({ examples: ['google'], readOnly: true }),
    ),
    language_id: v.pipe(
      v.string(),
      v.description('The language id of the user'),
      v.metadata({ examples: ['1'] }),
    ),
    verified_phone_number: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag if the user has their phone verified. Required to settings up 2FA',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    has_password: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the user has a password'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    last_confirmed_email_address: v.pipe(
      v.string(),
      v.description('The last confirmed email address of the user'),
      v.metadata({ examples: ['bob@gmail.com'], readOnly: true }),
    ),
    custom_value1: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['Custom value 1'] }),
    ),
    custom_value2: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['$1000'] }),
    ),
    custom_value3: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['Custom value 3'] }),
    ),
    custom_value4: v.pipe(
      v.string(),
      v.description('A custom value'),
      v.metadata({ examples: ['Custom value 4'] }),
    ),
    is_deleted: v.pipe(
      v.boolean(),
      v.description('Boolean flag determining if the user has been deleted'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    google_2fa_secret: v.pipe(
      v.boolean(),
      v.description('Whether the user has two factor authentication enabled'),
      v.metadata({ examples: [false], readOnly: true }),
    ),
    passkey_enabled: v.pipe(
      v.boolean(),
      v.description('Boolean flag if passkey auth is enabled for this user'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    passkey_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of registered passkeys for this user'),
      v.metadata({ examples: [2], readOnly: true }),
    ),
    oauth_user_token: v.pipe(
      v.string(),
      v.description('Masked as *** when an OAuth token is stored, otherwise an empty string'),
      v.metadata({ examples: ['***'] }),
    ),
    user_logged_in_notification: v.pipe(
      v.boolean(),
      v.description('Flag indicating whether to send login notifications'),
      v.metadata({ examples: [true] }),
    ),
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    company_user: v.pipe(
      v.any(),
      v.description(
        'The company user of the user in the current company, returned with include=company_user',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the user was created, as a Unix timestamp in seconds'),
    ),
    email_verified_at: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
      ),
    ),
    last_login: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the user last logged in, as a Unix timestamp in seconds; 0 when never'),
    ),
    referral_code: v.pipe(
      v.string(),
      v.description(
        'The code that new accounts sign up with to be counted as referred by this user',
      ),
    ),
    referral_meta: v.pipe(
      v.any(),
      v.description('The number of accounts the user referred, by plan: free, pro and enterprise'),
    ),
    settings: v.pipe(
      v.any(),
      v.description(
        "The user's settings, currently calendar_connection with the status and email of the connected calendar",
      ),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the user was last changed, as a Unix timestamp in seconds'),
    ),
  }),
)

export type UserRef = v.InferOutput<typeof UserRefSchema>

export const UserRequestSchema = v.pipe(
  v.intersect([
    UserSchema,
    v.partial(
      v.object({
        avatar: v.pipe(
          v.string(),
          v.description('The users avatar'),
          v.metadata({ examples: ['https://url.to.your/avatar.png'] }),
        ),
        accepted_terms_version: v.pipe(
          v.string(),
          v.description(
            'The version of the invoice ninja terms that has been accepted by the user',
          ),
          v.metadata({ examples: ['1.0.1'] }),
        ),
        oauth_user_id: v.pipe(
          v.string(),
          v.description('The provider id of the oauth entity'),
          v.metadata({ examples: ['jkhasdf789as6f675sdf768sdfs'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'The user fields a request can send: the User fields, plus inputs the API accepts but does not return',
  ),
)

export type UserRequest = v.InferOutput<typeof UserRequestSchema>

export const CompanyUserSchema = v.partial(
  v.object({
    permissions: v.pipe(
      v.string(),
      v.description('The user permissions for this company in a comma separated list'),
      v.metadata({ examples: ['create_invoice,create_client,view_client'] }),
    ),
    settings: v.pipe(
      v.object({}),
      v.description(
        'Settings that are used for the flutter applications to store user preferences / metadata',
      ),
      v.metadata({ readOnly: true }),
    ),
    react_settings: v.pipe(
      v.object({}),
      v.description('Dedicated settings object for the react web application'),
      v.metadata({ readOnly: true }),
    ),
    flutter_settings: v.pipe(
      v.object({}),
      v.description(
        'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
      ),
      v.metadata({ readOnly: true }),
    ),
    is_owner: v.pipe(
      v.boolean(),
      v.description('Determines whether the user owns this company'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    is_admin: v.pipe(
      v.boolean(),
      v.description('Determines whether the user is the admin of this company'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    is_locked: v.pipe(
      v.boolean(),
      v.description('Determines whether the users access to this company has been locked'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The last time the record was modified, format Unix Timestamp'),
      v.metadata({ examples: [1231232312321] }),
    ),
    account: AccountSchema,
    company: CompanySchema,
    user: UserRefSchema,
    token: CompanyTokenSchema,
    archived_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the company user was created, as a Unix timestamp in seconds'),
    ),
    ninja_portal_url: v.pipe(
      v.string(),
      v.description('The URL of the Invoice Ninja account portal'),
    ),
    notifications: v.pipe(
      v.any(),
      v.description('The notification preferences of the user in this company'),
    ),
    permissions_updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
      ),
    ),
  }),
)

export type CompanyUser = v.InferOutput<typeof CompanyUserSchema>

export const ExpenseRequestSchema = v.pipe(
  v.intersect([
    ExpenseSchema,
    v.partial(
      v.object({
        purchase_order_id: v.pipe(
          v.string(),
          v.description('The unique identifier of the associated purchase order'),
          v.metadata({ examples: ['Opnel5aKBz'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'The expense fields a request can send: the Expense fields, plus inputs the API accepts but does not return',
  ),
)

export type ExpenseRequest = v.InferOutput<typeof ExpenseRequestSchema>

export const InvoicePaymentScheduleRequestSchema = v.pipe(
  v.object({
    next_run: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    frequency_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
        ),
      ),
    ),
    remaining_cycles: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Required with frequency_id.')),
    ),
    parameters: v.optional(
      v.object({
        auto_bill: v.optional(v.boolean(), false),
        schedule: v.optional(
          v.array(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              amount: v.number(),
              is_amount: v.boolean(),
            }),
          ),
        ),
      }),
    ),
    schedule: v.optional(
      v.pipe(
        v.array(
          v.object({
            date: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            amount: v.number(),
            is_amount: v.boolean(),
          }),
        ),
        v.description(
          'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
        ),
      ),
    ),
  }),
  v.description(
    'Supply frequency_id with remaining_cycles, or explicit schedule entries. The server supplies parameters.invoice_id from the route and normalizes the schedule.',
  ),
)

export type InvoicePaymentScheduleRequest = v.InferOutput<
  typeof InvoicePaymentScheduleRequestSchema
>

export const TaskSortRequestSchema = v.object({
  status_ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Hashed task status ids in their new order; each status gets its position as status_order',
      ),
      v.metadata({ examples: [['Wpmbk5ezJn', 'Opnel5aKBz']] }),
    ),
  ),
  task_ids: v.pipe(
    v.record(v.string(), v.array(v.string())),
    v.description(
      'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
    ),
    v.metadata({
      examples: [{ Wpmbk5ezJn: ['D2J234DFA', 'E3K345EFB'], Opnel5aKBz: ['F4L456FGC'] }],
    }),
  ),
})

export type TaskSortRequest = v.InferOutput<typeof TaskSortRequestSchema>

export const RecurringExpenseRequestSchema = v.pipe(
  v.intersect([
    RecurringExpenseSchema,
    v.partial(
      v.object({
        next_send_date_client: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The next scheduled send date for the client'),
          v.metadata({ examples: ['2024-12-31'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'The recurring expense fields a request can send: the RecurringExpense fields, plus inputs the API accepts but does not return',
  ),
)

export type RecurringExpenseRequest = v.InferOutput<typeof RecurringExpenseRequestSchema>

export const DocumentUpdateRequestSchema = v.partial(
  v.object({ name: v.string(), is_public: v.boolean() }),
)

export type DocumentUpdateRequest = v.InferOutput<typeof DocumentUpdateRequestSchema>

export const EntityEmailHistoryRequestSchema = v.object({
  entity: v.picklist(['invoice', 'quote', 'credit', 'recurring_invoice', 'purchase_order']),
  entity_id: v.pipe(
    v.string(),
    v.description('Entity hashed ID belonging to the authenticated company.'),
  ),
})

export type EntityEmailHistoryRequest = v.InferOutput<typeof EntityEmailHistoryRequestSchema>

export const XAPISECRETParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['password'] }))
export const XRequestedWithParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['XMLHttpRequest'] }),
)
export const XAPITOKENParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] }))
export const XAPIPASSWORDParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['supersecretpassword'] }),
)
export const BankIntegrationIncludeParamsSchema = v.string()
export const ClientIncludeParamsSchema = v.string()
export const ActivityIncludeParamsSchema = v.string()
export const LoginIncludeParamsSchema = v.string()
export const PerPageMetaParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [20] }),
)
export const PageMetaParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [1] }),
)
export const IncludeParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))
export const IncludeStaticParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['include_static=true'] }),
)
export const ClearCacheParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['clear_cache=true'] }),
)
export const IndexParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['user'] }))
export const ApiVersionParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [1] }),
)
export const SortClientsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['name|desc', 'balance|asc']] }),
)
export const SortInvoicesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['number|asc', 'balance|desc']] }),
)
export const SortQuotesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['number|asc', 'id|desc']] }),
)
export const SortPaymentsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['date|desc', 'amount|asc']] }),
)
export const SortProductsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['product_key|asc', 'id|desc']] }),
)
export const SortRecurringInvoicesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['number|asc', 'next_send_date|desc']] }),
)
export const SortLocationsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['name|desc']] }),
)
export const SortProjectsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['name|asc', 'due_date|desc']] }),
)
export const SortCreditsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['number|asc', 'balance|desc']] }),
)
export const SortVendorsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['name|asc', 'id|desc']] }),
)
export const SortTasksParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['due_date|asc', 'id|desc']] }),
)
export const SortPurchaseOrdersParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['number|asc', 'date|desc']] }),
)
export const SortBankIntegrationsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['id|desc']] }),
)
export const SortBankTransactionsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['date|desc', 'amount|asc']] }),
)
export const SortBankTransactionRulesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['id|desc']] }),
)
export const SortCompanyGatewaysParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['label|asc']] }),
)
export const SortDesignsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['name|asc']] }),
)
export const SortDocumentsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['created_at|desc']] }),
)
export const SortExpenseCategoriesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['name|asc']] }),
)
export const SortExpensesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['date|desc', 'amount|asc']] }),
)
export const SortGroupSettingsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['id|desc']] }),
)
export const SortPaymentTermsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['number_of_days|asc']] }),
)
export const SortRecurringExpensesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['next_send_date|asc']] }),
)
export const SortRecurringQuotesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['number|asc']] }),
)
export const SortSubscriptionsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['created_at|desc']] }),
)
export const SortSystemLogsParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['created_at|desc']] }),
)
export const SortTaskStatusesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['sort_order|asc']] }),
)
export const SortTaxRatesParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['name|asc']] }),
)
export const SortTokensParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['name|asc']] }),
)
export const SortUsersParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['first_name|asc', 'email|asc']] }),
)
export const SortWebhooksParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['created_at|desc']] }),
)
export const StatusParamsSchema = v.string()
export const ClientIdParamsSchema = v.string()
export const CreatedAtParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const UpdatedAtParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const IsDeletedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const VendorIdParamsSchema = v.string()
export const FilterDeletedClientsParamsSchema = v.string()

export const XMINIMUMCLIENTVERSIONHeaderSchema = v.string()
export const XRateLimitRemainingHeaderSchema = v.pipe(v.number(), v.integer())
export const XRateLimitLimitHeaderSchema = v.pipe(v.number(), v.integer())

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
  query: v.partial(
    v.object({
      include: v.string(),
      include_static: v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
      clear_cache: v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] })),
    }),
  ),
  header: v.object({
    'x-api-secret': v.optional(v.pipe(v.string(), v.metadata({ examples: ['password'] }))),
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({
    email: v.pipe(
      v.string(),
      v.description('The users email address.'),
      v.metadata({ examples: ['demo@invoiceninja.com'] }),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description('The user password. Optional when performing passkey passwordless login.'),
        v.metadata({ examples: ['Password0'] }),
      ),
    ),
    one_time_password: v.optional(
      v.pipe(
        v.string(),
        v.description('The one time password if 2FA is enabled'),
        v.metadata({ examples: ['123456'] }),
      ),
    ),
    passkey_challenge_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Challenge token returned by passkey login options or second-factor challenge.',
        ),
        v.metadata({ examples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'] }),
      ),
    ),
    passkey_authentication: v.optional(
      v.pipe(v.any(), v.description('WebAuthn assertion payload.')),
    ),
  }),
  response: v.partial(v.object({ data: v.array(CompanyUserSchema), meta: MetaSchema })),
})

export const getApiV1ActivitiesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.string(),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(ActivitySchema), meta: MetaSchema })),
})

export const getApiV1ActivitiesDownloadEntityActivityIdHandler = defineHandler({
  param: v.object({ activity_id: v.string() }),
  query: v.partial(v.object({ include: v.string() })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1ActivitiesEntityHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({}),
  response: v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            user: v.any(),
            invoice: v.any(),
            client: v.any(),
            activity_type_id: v.pipe(v.number(), v.integer()),
            id: v.string(),
            hashed_id: v.string(),
            notes: v.string(),
            created_at: v.pipe(v.number(), v.integer()),
            ip: v.string(),
          }),
        ),
      ),
    }),
  ),
})

export const postApiV1ActivitiesNotesHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({}),
  response: v.partial(v.object({ data: ActivitySchema })),
})

export const postApiV1PasskeysLoginOptionsHandler = defineHandler({
  json: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['demo@invoiceninja.com'] })),
  }),
})

export const getApiV1SettingsPasskeysHandler = defineHandler({
  header: v.object({ 'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })) }),
})

export const postApiV1SettingsPasskeysHandler = defineHandler({
  header: v.object({ 'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })) }),
  json: v.object({
    challenge_token: v.string(),
    credential: v.any(),
    name: v.optional(v.string()),
  }),
})

export const postApiV1SettingsPasskeysOptionsHandler = defineHandler({
  header: v.object({ 'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })) }),
})

export const deleteApiV1SettingsPasskeysPasskeyHandler = defineHandler({
  param: v.object({ passkey: v.string() }),
  header: v.object({ 'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })) }),
})

export const postApiV1RefreshHandler = defineHandler({
  query: v.partial(
    v.object({
      updated_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      include_static: v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
      clear_cache: v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] })),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Return only data changed since this Unix timestamp; 0 or absent returns everything',
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(CompanyUserSchema), meta: MetaSchema })),
})

export const postApiV1YodleeRefreshHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: CreditSchema,
})

export const getApiV1BankIntegrationsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.string(),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      rows: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['id|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(BankIntegrationSchema), meta: MetaSchema })),
})

export const postApiV1BankIntegrationsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: BankIntegrationSchema,
  response: v.partial(v.object({ data: BankIntegrationSchema })),
})

export const getApiV1BankIntegrationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankIntegrationSchema })),
})

export const putApiV1BankIntegrationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: BankIntegrationSchema,
  response: v.partial(v.object({ data: BankIntegrationSchema })),
})

export const deleteApiV1BankIntegrationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankIntegrationSchema })),
})

export const getApiV1BankIntegrationsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankIntegrationSchema })),
})

export const getApiV1BankIntegrationsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankIntegrationSchema })),
})

export const postApiV1BankIntegrationsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(BankIntegrationSchema) })),
})

export const postApiV1BankIntegrationsRefreshAccountsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: BankIntegrationSchema,
})

export const postApiV1BankIntegrationsRemoveAccountAccIdHandler = defineHandler({
  param: v.object({ acc_id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: BankIntegrationSchema,
})

export const postApiV1BankIntegrationsGetTransactionsAccIdHandler = defineHandler({
  param: v.object({ acc_id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: BankIntegrationSchema,
})

export const getApiV1BankTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      rows: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['date|desc', 'amount|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(BankTransactionSchema), meta: MetaSchema })),
})

export const postApiV1BankTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: BankTransactionSchema,
  response: v.partial(v.object({ data: BankTransactionSchema })),
})

export const getApiV1BankTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankTransactionSchema })),
})

export const putApiV1BankTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: BankTransactionSchema,
  response: v.partial(v.object({ data: BankTransactionSchema })),
})

export const deleteApiV1BankTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankTransactionSchema })),
})

export const getApiV1BankTransactionsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankTransactionSchema })),
})

export const getApiV1BankTransactionsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankTransactionSchema })),
})

export const postApiV1BankTransactionsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(BankTransactionSchema) })),
})

export const postApiV1BankTransactionsMatchHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({
    transactions: v.array(
      v.object({
        id: v.pipe(v.string(), v.description('The hashed id of the bank transaction')),
        invoice_ids: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Comma separated hashed invoice ids to pay with a credit transaction'),
          ),
        ),
        payment_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The hashed id of an existing payment to link'),
          ),
        ),
        expense_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Comma separated hashed ids of existing expenses to link to a debit transaction',
            ),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The hashed vendor id for the expense created from a debit transaction'),
          ),
        ),
        ninja_category_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The hashed expense category id for the created expense'),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The hashed client id for the created expense'),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The hashed project id for the created expense'),
          ),
        ),
        should_be_invoiced: v.optional(
          v.pipe(v.boolean(), v.description('Whether the created expense should be invoiced')),
        ),
      }),
    ),
  }),
  response: v.partial(v.object({ data: v.array(BankTransactionSchema), meta: MetaSchema })),
})

export const getApiV1BankTransactionRulesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      rows: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['id|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(BankTransactionRuleSchema), meta: MetaSchema })),
})

export const postApiV1BankTransactionRulesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: BankTransactionRuleSchema,
  response: v.partial(v.object({ data: BankTransactionRuleSchema })),
})

export const getApiV1BankTransactionRulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankTransactionRuleSchema })),
})

export const putApiV1BankTransactionRulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: BankTransactionRuleSchema,
  response: v.partial(v.object({ data: BankTransactionRuleSchema })),
})

export const deleteApiV1BankTransactionRulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankTransactionRuleSchema })),
})

export const getApiV1BankTransactionRulesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankTransactionRuleSchema })),
})

export const getApiV1BankTransactionRulesCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: BankTransactionRuleSchema })),
})

export const postApiV1BankTransactionRulesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(BankTransactionRuleSchema) })),
})

export const postApiV1ChartsTotalsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      rows: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      date_range: v.pipe(
        v.picklist([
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
        v.description(
          'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
        ),
      ),
      start_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2026-01-01'] }),
      ),
      end_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2026-12-31'] }),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.looseObject({
        currencies: v.record(v.string(), v.string()),
        start_date: v.string(),
        end_date: v.string(),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
})

export const postApiV1ChartsTotalsV2Handler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({}),
  response: v.pipe(
    v.partial(
      v.looseObject({
        currencies: v.record(v.string(), v.string()),
        start_date: v.string(),
        end_date: v.string(),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
})

export const postApiV1ChartsChartSummaryV2Handler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({}),
  response: v.pipe(
    v.partial(v.looseObject({ start_date: v.string(), end_date: v.string() })),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['start_date', 'end_date'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
})

export const postApiV1ChartsCalculatedFieldsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({}),
  response: v.number(),
})

export const getApiV1ClientGatewayTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(ClientGatewayTokenSchema), meta: MetaSchema })),
})

export const postApiV1ClientGatewayTokensHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ClientGatewayTokenRequestSchema,
  response: v.partial(v.object({ data: ClientGatewayTokenSchema })),
})

export const getApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ClientGatewayTokenSchema })),
})

export const putApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ClientGatewayTokenRequestSchema,
  response: v.partial(v.object({ data: ClientGatewayTokenSchema })),
})

export const deleteApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ClientGatewayTokenSchema })),
})

export const getApiV1ClientGatewayTokensIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ClientGatewayTokenSchema })),
})

export const getApiV1ClientGatewayTokensCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ClientGatewayTokenSchema })),
})

export const getApiV1CompaniesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(CompanySchema), meta: MetaSchema })),
})

export const postApiV1CompaniesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(CompanyUserSchema) })),
})

export const getApiV1CompaniesCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanySchema })),
})

export const getApiV1CompaniesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanySchema })),
})

export const putApiV1CompaniesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: CompanyRequestSchema,
  response: v.partial(v.object({ data: CompanySchema })),
})

export const deleteApiV1CompaniesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanySchema })),
})

export const getApiV1CompaniesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanySchema })),
})

export const postApiV1CompaniesIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: CompanySchema })),
})

export const postApiV1CompaniesCompanyDefaultHandler = defineHandler({
  param: v.object({ company: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanySchema })),
})

export const postApiV1CompaniesCurrentHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanySchema })),
})

export const getApiV1CompanyGatewaysHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['label|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(CompanyGatewaySchema), meta: MetaSchema })),
})

export const postApiV1CompanyGatewaysHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: CompanyGatewaySchema,
  response: v.partial(v.object({ data: CompanyGatewaySchema })),
})

export const getApiV1CompanyGatewaysCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanyGatewaySchema })),
})

export const getApiV1CompanyGatewaysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanyGatewaySchema })),
})

export const putApiV1CompanyGatewaysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: CompanyGatewaySchema,
  response: v.partial(v.object({ data: CompanyGatewaySchema })),
})

export const deleteApiV1CompanyGatewaysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanyGatewaySchema })),
})

export const getApiV1CompanyGatewaysIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanyGatewaySchema })),
})

export const postApiV1CompanyGatewaysBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(CompanyGatewaySchema) })),
})

export const getApiV1CompanyLedgerHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(CompanyLedgerSchema), meta: MetaSchema })),
})

export const postApiV1ConnectedAccountHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      include_static: v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
      clear_cache: v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] })),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: UserSchema,
})

export const getApiV1DesignsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['name|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(DesignSchema), meta: MetaSchema })),
})

export const postApiV1DesignsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: DesignSchema,
  response: v.partial(v.object({ data: DesignSchema })),
})

export const getApiV1DesignsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: DesignSchema })),
})

export const putApiV1DesignsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: DesignSchema,
  response: v.partial(v.object({ data: DesignSchema })),
})

export const deleteApiV1DesignsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: DesignSchema })),
})

export const getApiV1DesignsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: DesignSchema })),
})

export const getApiV1DesignsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: DesignSchema })),
})

export const postApiV1DesignsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(DesignSchema) })),
})

export const getApiV1DocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['created_at|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(DocumentSchema), meta: MetaSchema })),
})

export const postApiV1EmailsHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({
    subject: v.optional(v.pipe(v.string(), v.description('The email subject'))),
    body: v.optional(v.pipe(v.string(), v.description('The email body'))),
    entity: v.pipe(v.string(), v.description('The entity name')),
    entity_id: v.pipe(v.string(), v.description('The entity_id')),
    cc_email: v.optional(
      v.pipe(v.string(), v.description("The email address of a user to be CC'd on the email")),
    ),
    template: v.pipe(
      v.picklist([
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
      ]),
      v.description('The template required'),
      v.metadata({ examples: ['email_template_invoice'] }),
    ),
  }),
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const getApiV1ExpenseCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['name|asc']] }),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(ExpenseCategorySchema), meta: MetaSchema })),
})

export const postApiV1ExpenseCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ExpenseCategorySchema,
  response: v.partial(v.object({ data: ExpenseCategorySchema })),
})

export const getApiV1ExpenseCategoriesCreateHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ExpenseCategorySchema })),
})

export const getApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ExpenseCategorySchema })),
})

export const putApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ExpenseCategorySchema,
  response: v.partial(v.object({ data: ExpenseCategorySchema })),
})

export const deleteApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ExpenseCategorySchema })),
})

export const getApiV1ExpenseCategoriesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ExpenseCategorySchema })),
})

export const postApiV1ExpenseCategoriesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(ExpenseCategorySchema) })),
})

export const getApiV1ExpensesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['date|desc', 'amount|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(ExpenseSchema), meta: MetaSchema })),
})

export const postApiV1ExpensesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ExpenseRequestSchema,
  response: v.partial(v.object({ data: ExpenseSchema })),
})

export const getApiV1ExpensesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ExpenseSchema })),
})

export const putApiV1ExpensesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ExpenseRequestSchema,
  response: v.partial(v.object({ data: ExpenseSchema })),
})

export const deleteApiV1ExpensesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ExpenseSchema })),
})

export const getApiV1ExpensesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ExpenseSchema })),
})

export const getApiV1ExpensesCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ExpenseSchema })),
})

export const postApiV1ExpensesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(ExpenseSchema) })),
})

export const postApiV1ExpensesIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ExpenseSchema })),
})

export const postApiV1ExportHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ message: v.string(), url: v.string() })),
})

export const getApiV1GroupSettingsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['id|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(GroupSettingSchema), meta: MetaSchema })),
})

export const postApiV1GroupSettingsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GroupSettingSchema,
  response: v.partial(v.object({ data: GroupSettingSchema })),
})

export const getApiV1GroupSettingsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: GroupSettingSchema })),
})

export const getApiV1GroupSettingsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: GroupSettingSchema })),
})

export const putApiV1GroupSettingsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GroupSettingSchema,
  response: v.partial(v.object({ data: GroupSettingSchema })),
})

export const deleteApiV1GroupSettingsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: GroupSettingSchema })),
})

export const getApiV1GroupSettingsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: GroupSettingSchema })),
})

export const postApiV1GroupSettingsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(GroupSettingSchema) })),
})

export const postApiV1GroupSettingsIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: GroupSettingSchema })),
})

export const postApiV1PreimportHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.object({
    import_type: v.pipe(
      v.string(),
      v.description('The type of import being performed'),
      v.metadata({ examples: ['invoice'] }),
    ),
    'files[invoice]': v.optional(v.pipe(v.file(), v.description('CSV file for invoices'))),
    'files[client]': v.optional(v.pipe(v.file(), v.description('CSV file for clients'))),
    'files[product]': v.optional(v.pipe(v.file(), v.description('CSV file for products'))),
    'files[payment]': v.optional(v.pipe(v.file(), v.description('CSV file for payments'))),
    'files[vendor]': v.optional(v.pipe(v.file(), v.description('CSV file for vendors'))),
    'files[expense]': v.optional(v.pipe(v.file(), v.description('CSV file for expenses'))),
  }),
  response: v.partial(
    v.object({
      hash: v.pipe(
        v.string(),
        v.description(
          'Unique reference to the uploaded file(s), required for the subsequent import call.',
        ),
        v.metadata({ examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'] }),
      ),
      mappings: v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              available: v.pipe(
                v.array(v.string()),
                v.description('System fields available for mapping.'),
                v.metadata({
                  examples: [
                    [
                      'invoice.number',
                      'invoice.amount',
                      'client.name',
                      'item.quantity',
                      'item.cost',
                    ],
                  ],
                }),
              ),
              headers: v.pipe(
                v.array(v.array(v.string())),
                v.description(
                  'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
                ),
                v.metadata({
                  examples: [
                    [
                      ['Client Name', 'Invoice Number', 'Amount'],
                      ['Acme Corp', 'INV-001', '1500.00'],
                    ],
                  ],
                }),
              ),
              hints: v.pipe(
                v.array(v.nullable(v.pipe(v.number(), v.integer()))),
                v.description(
                  'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
                ),
                v.metadata({ examples: [[4, 0, 2]] }),
              ),
            }),
          ),
        ),
        v.description(
          'An object keyed by entity type containing field mapping data for each uploaded CSV.',
        ),
      ),
    }),
  ),
})

export const postApiV1ImportHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({
    hash: v.pipe(
      v.string(),
      v.description('The unique file reference returned by the preimport endpoint.'),
      v.metadata({ examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'] }),
    ),
    import_type: v.pipe(
      v.string(),
      v.description('The source format of the import.'),
      v.metadata({ examples: ['csv'] }),
    ),
    skip_header: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When true, the first row of the CSV is treated as a header row and skipped during import.',
      ),
      v.metadata({ examples: [true] }),
    ),
    column_map: v.pipe(
      v.record(
        v.string(),
        v.partial(
          v.object({
            mapping: v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
              ),
              v.metadata({
                examples: [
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
        ),
      ),
      v.description(
        'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
      ),
    ),
  }),
  response: v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.metadata({
          examples: ["Your import has started, we'll send you an email once it completes."],
        }),
      ),
    }),
  ),
})

export const postApiV1ImportJsonHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1ConfirmPurchaseHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1ProcessWebhookHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1ClaimLicenseHandler = defineHandler({
  query: v.object({ license_key: v.string(), product_id: v.string() }),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1LogoutHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1CompaniesPurgeCompanyHandler = defineHandler({
  param: v.object({ company: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1CompaniesPurgeSaveSettingsCompanyHandler = defineHandler({
  param: v.object({ company: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1OneTimeTokenHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({
    context: v.pipe(
      v.string(),
      v.description('What the token is for, stored with it and returned when it is redeemed'),
    ),
    platform: v.optional(
      v.pipe(
        v.nullable(v.picklist(['flutter_native', 'flutter_web', 'react'])),
        v.description('The client app requesting the token'),
      ),
    ),
    institution_id: v.optional(
      v.pipe(v.string(), v.description('Bank institution id, for bank integration tokens')),
    ),
  }),
  response: v.partial(v.object({ hash: v.string() })),
})

export const getApiV1PaymentTermsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['number_of_days|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(PaymentTermSchema), meta: MetaSchema })),
})

export const postApiV1PaymentTermsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: PaymentTermSchema,
  response: v.partial(v.object({ data: PaymentTermSchema })),
})

export const getApiV1PaymentTermsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PaymentTermSchema })),
})

export const getApiV1PaymentTermsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PaymentTermSchema })),
})

export const putApiV1PaymentTermsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: PaymentTermSchema,
  response: v.partial(v.object({ data: PaymentTermSchema })),
})

export const deleteApiV1PaymentTermsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PaymentTermSchema })),
})

export const getApiV1PaymentTermsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PaymentTermSchema })),
})

export const postApiV1PaymentTermsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(PaymentTermSchema) })),
})

export const getApiV1PingHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ company_name: v.string(), user_name: v.string() })),
})

export const getApiV1HealthCheckHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(
    v.object({
      system_health: v.boolean(),
      extensions: v.array(v.any()),
      php_version: v.partial(
        v.object({
          minimum_php_version: v.string(),
          current_php_version: v.string(),
          current_php_cli_version: v.string(),
          is_okay: v.boolean(),
          memory_limit: v.string(),
        }),
      ),
      env_writable: v.boolean(),
      simple_db_check: v.boolean(),
      cache_enabled: v.boolean(),
      phantom_enabled: v.boolean(),
      exec: v.boolean(),
      open_basedir: v.boolean(),
      mail_mailer: v.string(),
      flutter_renderer: v.string(),
      pdf_engine: v.string(),
      queue: v.string(),
      queue_data: v.partial(
        v.object({
          failed: v.pipe(v.number(), v.integer()),
          pending: v.pipe(v.number(), v.integer()),
          last_error: v.string(),
        }),
      ),
      jobs_pending: v.pipe(v.number(), v.integer()),
      trailing_slash: v.boolean(),
      file_permissions: v.string(),
      exchange_rate_api_not_configured: v.boolean(),
      api_version: v.string(),
      is_docker: v.boolean(),
      pending_migrations: v.boolean(),
    }),
  ),
})

export const getApiV1LastErrorHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ last_error: v.string() })),
})

export const postApiV1PostmarkWebhookHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: CreditSchema,
})

export const postApiV1PreviewHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      entity: v.pipe(
        v.picklist(['invoice', 'quote', 'credit', 'recurring_invoice']),
        v.description('The entity type to render'),
      ),
      entity_id: v.pipe(
        v.string(),
        v.description('The hashed id of the entity to render; -1 or absent renders a blank entity'),
      ),
      design: v.pipe(
        v.object({}),
        v.description(
          'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        ),
      ),
    }),
  ),
})

export const postApiV1PreviewPurchaseOrderHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      entity: v.pipe(v.literal('purchase_order'), v.description('The entity type to render')),
      entity_id: v.pipe(
        v.string(),
        v.description(
          'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
        ),
      ),
      design: v.pipe(
        v.object({}),
        v.description(
          'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        ),
      ),
    }),
  ),
})

export const getApiV1RecurringExpensesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['next_send_date|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(RecurringExpenseSchema), meta: MetaSchema })),
})

export const postApiV1RecurringExpensesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: RecurringExpenseRequestSchema,
  response: v.partial(v.object({ data: RecurringExpenseSchema })),
})

export const getApiV1RecurringExpensesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringExpenseSchema })),
})

export const putApiV1RecurringExpensesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: RecurringExpenseRequestSchema,
  response: v.partial(v.object({ data: RecurringExpenseSchema })),
})

export const deleteApiV1RecurringExpensesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringExpenseSchema })),
})

export const getApiV1RecurringExpensesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringExpenseSchema })),
})

export const getApiV1RecurringExpensesCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringExpenseSchema })),
})

export const postApiV1RecurringExpensesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(RecurringExpenseSchema) })),
})

export const postApiV1RecurringExpensesIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: RecurringExpenseSchema })),
})

export const getApiV1RecurringQuotesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['number|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(RecurringQuoteSchema), meta: MetaSchema })),
})

export const postApiV1RecurringQuotesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: RecurringQuoteSchema,
  response: v.partial(v.object({ data: RecurringQuoteSchema })),
})

export const getApiV1RecurringQuotesCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringQuoteSchema })),
})

export const getApiV1RecurringQuotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringQuoteSchema })),
})

export const putApiV1RecurringQuotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: RecurringQuoteSchema,
  response: v.partial(v.object({ data: RecurringQuoteSchema })),
})

export const deleteApiV1RecurringQuotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringQuoteSchema })),
})

export const getApiV1RecurringQuotesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringQuoteSchema })),
})

export const postApiV1RecurringQuotesIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: RecurringQuoteSchema })),
})

export const postApiV1RecurringQuotesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(RecurringQuoteSchema) })),
})

export const postApiV1ReportsContactsHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsClientsHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsCreditsHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsExpensesHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsInvoiceItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsInvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsPaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsProductsHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsProductSalesHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsProfitlossHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsQuoteItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsQuotesHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsRecurringInvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsActivitiesHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsClientContactsHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsArDetailReportHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsArSummaryReportHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsClientBalanceReportHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsClientSalesReportHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsTaxSummaryReportHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsTaxPeriodReportHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsUserSalesReportHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsProjectsHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericReportSchemaSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsPreviewHashHandler = defineHandler({
  param: v.object({ hash: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({}),
})

export const postApiV1ExportsPreviewHashHandler = defineHandler({
  param: v.object({ hash: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({}),
})

export const postApiV1SelfUpdateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-api-password': v.pipe(v.string(), v.metadata({ examples: ['supersecretpassword'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1SelfUpdateCheckVersionHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const getApiV1StaticsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(
    v.object({
      industries: v.array(TagAssignmentSchema),
      countries: v.array(
        v.partial(
          v.object({
            id: v.string(),
            capital: v.nullable(v.string()),
            citizenship: v.string(),
            country_code: v.string(),
            currency: v.nullable(v.string()),
            currency_code: v.nullable(v.string()),
            currency_sub_unit: v.nullable(v.string()),
            full_name: v.nullable(v.string()),
            iso_3166_2: v.string(),
            iso_3166_3: v.string(),
            name: v.string(),
            region_code: v.string(),
            sub_region_code: v.string(),
            eea: v.boolean(),
            swap_postal_code: v.boolean(),
            swap_currency_symbol: v.boolean(),
            thousand_separator: v.string(),
            decimal_separator: v.string(),
          }),
        ),
      ),
      payment_types: v.array(
        v.partial(
          v.object({
            id: v.string(),
            name: v.string(),
            gateway_type_id: v.nullable(v.pipe(v.number(), v.integer())),
          }),
        ),
      ),
      languages: v.array(
        v.partial(v.object({ id: v.string(), name: v.string(), locale: v.string() })),
      ),
      currencies: v.array(
        v.partial(
          v.object({
            id: v.string(),
            name: v.string(),
            symbol: v.string(),
            precision: v.pipe(v.number(), v.integer()),
            thousand_separator: v.string(),
            decimal_separator: v.string(),
            code: v.string(),
            swap_currency_symbol: v.boolean(),
            exchange_rate: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      sizes: v.array(TagAssignmentSchema),
      datetime_formats: v.array(
        v.partial(
          v.object({
            id: v.string(),
            format: v.string(),
            format_moment: v.string(),
            format_dart: v.string(),
          }),
        ),
      ),
      gateways: v.array(
        v.partial(
          v.object({
            id: v.string(),
            name: v.string(),
            key: v.string(),
            provider: v.string(),
            visible: v.boolean(),
            sort_order: v.pipe(v.number(), v.integer()),
            site_url: v.nullable(v.string()),
            is_offsite: v.boolean(),
            is_secure: v.boolean(),
            fields: v.string(),
            default_gateway_type_id: v.string(),
            created_at: v.pipe(v.number(), v.integer()),
            updated_at: v.pipe(v.number(), v.integer()),
            options: v.any(),
          }),
        ),
      ),
      timezones: v.array(
        v.partial(
          v.object({
            id: v.string(),
            name: v.string(),
            location: v.string(),
            utc_offset: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      date_formats: v.array(
        v.partial(
          v.object({
            id: v.string(),
            format: v.string(),
            format_moment: v.string(),
            format_dart: v.string(),
          }),
        ),
      ),
      templates: v.partial(
        v.object({
          invoice: v.partial(v.object({ subject: v.string(), body: v.string() })),
          quote: v.partial(v.object({ subject: v.string(), body: v.string() })),
          payment: v.partial(v.object({ subject: v.string(), body: v.string() })),
          payment_failed: v.partial(v.object({ subject: v.string(), body: v.string() })),
          quote_reminder1: v.partial(v.object({ subject: v.string(), body: v.string() })),
          reminder1: v.partial(v.object({ subject: v.string(), body: v.string() })),
          reminder2: v.partial(v.object({ subject: v.string(), body: v.string() })),
          reminder3: v.partial(v.object({ subject: v.string(), body: v.string() })),
          reminder_endless: v.partial(v.object({ subject: v.string(), body: v.string() })),
          statement: v.partial(v.object({ subject: v.string(), body: v.string() })),
          purchase_order: v.partial(v.object({ subject: v.string(), body: v.string() })),
          partial_payment: v.partial(v.object({ subject: v.string(), body: v.string() })),
        }),
      ),
      bulk_updates: v.partial(
        v.object({
          client: v.array(v.string()),
          expense: v.array(v.string()),
          recurring_invoice: v.array(v.string()),
          task: v.array(v.string()),
        }),
      ),
      license_key: v.pipe(
        v.union([v.string(), v.literal(false)]),
        v.description('Self-hosted only: the configured license key, or false when none is set'),
      ),
    }),
  ),
})

export const getApiV1SubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['created_at|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(SubscriptionSchema), meta: MetaSchema })),
})

export const postApiV1SubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: SubscriptionSchema,
  response: v.partial(v.object({ data: SubscriptionSchema })),
})

export const getApiV1SubscriptionsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: SubscriptionSchema })),
})

export const getApiV1SubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: SubscriptionSchema })),
})

export const putApiV1SubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: SubscriptionSchema,
  response: v.partial(v.object({ data: SubscriptionSchema })),
})

export const deleteApiV1SubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: SubscriptionSchema })),
})

export const getApiV1SubscriptionsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: SubscriptionSchema })),
})

export const postApiV1SubscriptionsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(SubscriptionSchema) })),
})

export const getApiV1SchedulerHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1SupportMessagesSendHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(v.object({ message: v.pipe(v.string(), v.description('The support message')) })),
  response: v.array(
    v.pipe(v.string(), v.description('Server response'), v.metadata({ examples: ['success'] })),
  ),
})

export const getApiV1SystemLogsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['created_at|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(SystemLogSchema), meta: MetaSchema })),
})

export const getApiV1SystemLogsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: SystemLogSchema,
})

export const getApiV1TaskSchedulersHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(TaskSchedulerSchema) })),
})

export const postApiV1TaskSchedulersHandler = defineHandler({
  header: v.object({
    'x-api-secret': v.optional(v.pipe(v.string(), v.metadata({ examples: ['password'] }))),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TaskSchedulerSchemaSchema,
  response: v.partial(v.object({ data: TaskSchedulerSchema })),
})

export const getApiV1TaskSchedulersCreateHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskSchedulerSchema })),
})

export const getApiV1TaskSchedulersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskSchedulerSchema })),
})

export const putApiV1TaskSchedulersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-secret': v.optional(v.pipe(v.string(), v.metadata({ examples: ['password'] }))),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TaskSchedulerSchemaSchema,
  response: v.partial(v.object({ data: TaskSchedulerSchema })),
})

export const deleteApiV1TaskSchedulersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskSchedulerSchema })),
})

export const getApiV1TaskSchedulersIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskSchedulerSchema })),
})

export const postApiV1TaskSchedulersBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(TaskSchedulerSchema) })),
})

export const getApiV1TaskStatusesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['sort_order|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(TaskStatusSchema), meta: MetaSchema })),
})

export const postApiV1TaskStatusesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TaskStatusSchema,
  response: v.partial(v.object({ data: TaskStatusSchema })),
})

export const getApiV1TaskStatusesCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskStatusSchema })),
})

export const getApiV1TaskStatusesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskStatusSchema })),
})

export const putApiV1TaskStatusesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TaskStatusSchema,
  response: v.partial(v.object({ data: TaskStatusSchema })),
})

export const deleteApiV1TaskStatusesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskStatusSchema })),
})

export const getApiV1TaskStatusesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskStatusSchema })),
})

export const postApiV1TaskStatusesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(TaskStatusSchema) })),
})

export const getApiV1TaxRatesHandler = defineHandler({
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['name|asc']] }),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TaxRateSchema), meta: MetaSchema })),
})

export const postApiV1TaxRatesHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TaxRateRequestSchema,
  response: v.partial(v.object({ data: TaxRateSchema })),
})

export const getApiV1TaxRatesCreateHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaxRateSchema })),
})

export const getApiV1TaxRatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaxRateSchema })),
})

export const putApiV1TaxRatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TaxRateSchema,
  response: v.partial(v.object({ data: TaxRateSchema })),
})

export const deleteApiV1TaxRatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaxRateSchema })),
})

export const getApiV1TaxRatesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaxRateSchema })),
})

export const postApiV1TaxRatesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(TaxRateSchema) })),
})

export const postApiV1TemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      subject: v.pipe(v.string(), v.description('The email template subject')),
      body: v.pipe(v.string(), v.description('The email template body')),
    }),
  ),
  response: v.partial(
    v.object({
      subject: v.string(),
      body: v.string(),
      wrapper: v.string(),
      raw_body: v.string(),
      raw_subject: v.string(),
    }),
  ),
})

export const postApiV1TemplatesPreviewHashHandler = defineHandler({
  param: v.object({ hash: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({}),
})

export const postApiV1SearchHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({}),
  response: v.partial(
    v.object({
      clients: v.array(
        v.partial(
          v.object({ name: v.string(), type: v.string(), id: v.string(), path: v.string() }),
        ),
      ),
      client_contacts: v.array(
        v.partial(
          v.object({ name: v.string(), type: v.string(), id: v.string(), path: v.string() }),
        ),
      ),
      invoices: v.array(
        v.partial(
          v.object({ name: v.string(), type: v.string(), id: v.string(), path: v.string() }),
        ),
      ),
      projects: v.array(
        v.partial(
          v.object({ name: v.string(), type: v.string(), id: v.string(), path: v.string() }),
        ),
      ),
      settings: v.array(
        v.partial(
          v.object({
            name: v.string(),
            heading: v.string(),
            type: v.string(),
            id: v.string(),
            path: v.string(),
            keywords: v.string(),
          }),
        ),
      ),
    }),
  ),
})

export const getApiV1TokensHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['name|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(CompanyTokenSchema), meta: MetaSchema })),
})

export const postApiV1TokensHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: CompanyTokenSchema,
  response: v.partial(v.object({ data: CompanyTokenSchema })),
})

export const getApiV1TokensIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanyTokenSchema })),
})

export const putApiV1TokensIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: CompanyTokenSchema,
  response: v.partial(v.object({ data: CompanyTokenSchema })),
})

export const deleteApiV1TokensIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanyTokenSchema })),
})

export const getApiV1TokensIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanyTokenSchema })),
})

export const getApiV1TokensCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanyTokenSchema })),
})

export const postApiV1TokensBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(CompanyTokenSchema) })),
})

export const getApiV1UsersHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['first_name|asc', 'email|asc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(UserSchema), meta: MetaSchema })),
})

export const postApiV1UsersHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: UserRequestSchema,
  response: v.partial(v.object({ data: UserSchema })),
})

export const getApiV1UsersCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: UserSchema })),
})

export const getApiV1UsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: UserSchema })),
})

export const putApiV1UsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: UserRequestSchema,
  response: v.partial(v.object({ data: UserSchema })),
})

export const postApiV1UsersBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(UserSchema) })),
})

export const deleteApiV1UsersUserDetachFromCompanyHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1UsersUserInviteHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1UserUserReconfirmHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1WebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['created_at|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(WebhookSchema), meta: MetaSchema })),
})

export const postApiV1WebhooksHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: WebhookSchema,
  response: v.partial(v.object({ data: WebhookSchema })),
})

export const getApiV1WebhooksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: WebhookSchema })),
})

export const putApiV1WebhooksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: WebhookSchema,
  response: v.partial(v.object({ data: WebhookSchema })),
})

export const deleteApiV1WebhooksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: WebhookSchema })),
})

export const getApiV1WebhooksIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: WebhookSchema })),
})

export const getApiV1WebhooksCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: WebhookSchema })),
})

export const postApiV1WebhooksBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(WebhookSchema) })),
})

export const postApiV1ReportsVendorsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      date_range: v.string(),
      report_keys: v.array(v.object({})),
      send_email: v.boolean(),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsPurchaseOrdersHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      date_range: v.string(),
      report_keys: v.array(v.object({})),
      send_email: v.boolean(),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsPurchaseOrderItemsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      date_range: v.string(),
      report_keys: v.array(v.object({})),
      send_email: v.boolean(),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsRecurringInvoiceItemsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      date_range: v.string(),
      report_keys: v.array(v.object({})),
      send_email: v.boolean(),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsLocationsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      date_range: v.string(),
      report_keys: v.array(v.object({})),
      send_email: v.boolean(),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ReportsClientLocationsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      date_range: v.string(),
      report_keys: v.array(v.object({})),
      send_email: v.boolean(),
    }),
  ),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1SubscriptionsStepsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(
    v.object({
      'App\\Livewire\\BillingPortal\\Authentication\\Login': v.partial(
        v.object({ id: v.string(), dependencies: v.array(v.object({})) }),
      ),
      'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin': v.partial(
        v.object({ id: v.string(), dependencies: v.array(v.object({})) }),
      ),
      'App\\Livewire\\BillingPortal\\Authentication\\Register': v.partial(
        v.object({ id: v.string(), dependencies: v.array(v.object({})) }),
      ),
      'App\\Livewire\\BillingPortal\\Cart\\Cart': v.partial(
        v.object({ id: v.string(), dependencies: v.array(v.object({})) }),
      ),
    }),
  ),
})

export const postApiV1RefreshReactHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      created_at: v.pipe(v.number(), v.integer()),
      updated_at: v.pipe(v.number(), v.integer()),
    }),
  ),
  response: v.partial(v.object({ data: v.array(CompanyUserSchema), meta: MetaSchema })),
})

export const postApiV1LoginPrecheckHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(v.object({ email: v.string() })),
  response: v.partial(v.object({ methods: v.array(v.string()), secret_required: v.boolean() })),
})

export const postApiV1CompanyGatewaysCompanyGatewayCloneHandler = defineHandler({
  param: v.object({ company_gateway: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CompanyGatewaySchema })),
})

export const postApiV1WebhooksWebhookRetryHandler = defineHandler({
  param: v.object({ webhook: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(v.object({ entity: v.string(), entity_id: v.string() })),
  response: v.partial(v.object({ data: WebhookSchema })),
})

export const postApiV1FiltersEntityHandler = defineHandler({
  param: v.object({ entity: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.array(v.string()),
})

export const postApiV1LivePreviewHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      entity: v.string(),
      entity_id: v.string(),
      client_id: v.string(),
      line_items: v.array(
        v.partial(
          v.object({
            product_key: v.string(),
            notes: v.string(),
            cost: v.pipe(v.number(), v.integer()),
            quantity: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
    }),
  ),
})

export const getApiV1CompaniesCompanyLogoHandler = defineHandler({
  param: v.object({ company: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const getApiV1DocumentsDocumentDownloadHandler = defineHandler({
  param: v.object({ document: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const putApiV1CompanyUsersUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      company_user: v.partial(
        v.object({ notifications: v.partial(v.object({ email: v.array(v.string()) })) }),
      ),
    }),
  ),
  response: v.partial(v.object({ data: CompanyUserRefSchema })),
})

export const putApiV1CompanyUsersUserFlutterSettingsHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({
    flutter_settings: v.pipe(
      v.any(),
      v.metadata({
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
    ),
  }),
  response: v.partial(v.object({ data: UserSchema })),
})

export const getApiV1CreditsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['number|asc', 'balance|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(CreditSchema), meta: MetaSchema })),
})

export const postApiV1CreditsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: CreditRequestSchema,
  response: v.partial(v.object({ data: CreditSchema })),
})

export const getApiV1CreditsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CreditSchema })),
})

export const putApiV1CreditsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: CreditRequestSchema,
  response: v.partial(v.object({ data: CreditSchema })),
})

export const deleteApiV1CreditsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CreditSchema })),
})

export const getApiV1CreditsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CreditSchema })),
})

export const getApiV1CreditsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CreditSchema })),
})

export const postApiV1CreditsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(CreditSchema) })),
})

export const getApiV1CreditInvitationKeyDownloadHandler = defineHandler({
  param: v.object({ invitation_key: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1CreditsIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: CreditSchema })),
})

export const getApiV1CreditsCreditActionHandler = defineHandler({
  param: v.object({
    credit: v.string(),
    action: v.picklist([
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
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: CreditSchema })),
})

export const getApiV1DocumentsDocumentHandler = defineHandler({
  param: v.object({ document: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: DocumentSchema })),
})

export const putApiV1DocumentsDocumentHandler = defineHandler({
  param: v.object({ document: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: DocumentUpdateRequestSchema,
  response: v.partial(v.object({ data: DocumentSchema })),
})

export const deleteApiV1DocumentsDocumentHandler = defineHandler({
  param: v.object({ document: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1DocumentsDocumentEditHandler = defineHandler({
  param: v.object({ document: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: DocumentSchema })),
})

export const postApiV1DocumentsBulkHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: DocumentBulkRequestSchema,
  response: v.union([
    v.object({ data: v.array(DocumentSchema), meta: v.optional(MetaSchema) }),
    v.object({ message: v.string() }),
  ]),
})

export const getApiV1TagsHandler = defineHandler({
  query: v.object({
    index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
    per_page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    entity_type: v.picklist(['task', 'project']),
    filter: v.optional(v.string()),
    sort: v.optional(v.string()),
  }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(TagSchema), meta: MetaSchema })),
})

export const postApiV1TagsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TagRequestSchema,
  response: v.partial(v.object({ data: TagSchema })),
})

export const getApiV1TagsCreateHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TagSchema })),
})

export const getApiV1TagsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TagSchema })),
})

export const putApiV1TagsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(191)),
        v.metadata({ examples: ['High priority'] }),
      ),
      color: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/))),
        v.metadata({ examples: ['#FF5500'] }),
      ),
    }),
  ),
  response: v.partial(v.object({ data: TagSchema })),
})

export const deleteApiV1TagsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TagSchema })),
})

export const getApiV1TagsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TagSchema })),
})

export const postApiV1TagsBulkHandler = defineHandler({
  query: v.object({ action: v.picklist(['archive', 'restore', 'delete']) }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TagBulkActionSchema,
  response: v.partial(v.object({ data: v.array(TagSchema) })),
})

export const getApiV1LocationsHandler = defineHandler({
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['name|desc']] }),
      ),
      name: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(LocationSchema) })),
})

export const postApiV1LocationsHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: LocationRequestSchema,
  response: v.partial(v.object({ data: LocationSchema })),
})

export const getApiV1LocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: LocationSchema })),
})

export const putApiV1LocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: LocationRequestSchema,
  response: v.partial(v.object({ data: LocationSchema })),
})

export const deleteApiV1LocationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: LocationSchema })),
})

export const getApiV1LocationsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: LocationSchema })),
})

export const getApiV1LocationsCreateHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: LocationSchema })),
})

export const postApiV1LocationsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(LocationSchema) })),
})

export const getApiV1RecurringInvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['number|asc', 'next_send_date|desc']] }),
      ),
      client_id: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter_deleted_clients: v.string(),
      vendor_id: v.string(),
      filter: v.string(),
      client_status: v.string(),
      number: v.string(),
      product_key: v.string(),
      next_send_between: v.string(),
      frequency_id: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(RecurringInvoiceSchema), meta: MetaSchema })),
})

export const postApiV1RecurringInvoicesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: RecurringInvoiceRequestSchema,
  response: v.partial(v.object({ data: RecurringInvoiceSchema })),
})

export const getApiV1RecurringInvoicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringInvoiceSchema })),
})

export const putApiV1RecurringInvoicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: RecurringInvoiceRequestSchema,
  response: v.partial(v.object({ data: RecurringInvoiceSchema })),
})

export const deleteApiV1RecurringInvoicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringInvoiceSchema })),
})

export const getApiV1RecurringInvoicesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringInvoiceSchema })),
})

export const getApiV1RecurringInvoicesCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: RecurringInvoiceSchema })),
})

export const postApiV1RecurringInvoicesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.string(),
          v.description(
            'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
          ),
        ),
        ids: v.array(
          v.pipe(
            v.string(),
            v.description(
              "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
            ),
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ action: 'start', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }] }),
  ),
  response: v.partial(v.object({ data: v.array(RecurringInvoiceSchema) })),
})

export const postApiV1RecurringInvoicesIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: RecurringInvoiceSchema })),
})

export const getApiV1TasksHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['due_date|asc', 'id|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(TaskSchema), meta: MetaSchema })),
})

export const postApiV1TasksHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TaskRequestSchema,
  response: v.partial(v.object({ data: TaskSchema })),
})

export const getApiV1TasksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskSchema })),
})

export const putApiV1TasksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TaskRequestSchema,
  response: v.partial(v.object({ data: TaskSchema })),
})

export const deleteApiV1TasksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskSchema })),
})

export const getApiV1TasksIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskSchema })),
})

export const getApiV1TasksCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: TaskSchema })),
})

export const postApiV1TasksBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(TaskSchema) })),
})

export const postApiV1TasksIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: TaskSchema })),
})

export const postApiV1TasksSortHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: TaskSortRequestSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1DesignsSetDefaultHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: DesignDefaultRequestSchema,
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1QuotesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['number|asc', 'id|desc']] }),
      ),
      status: v.string(),
      client_id: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter_deleted_clients: v.string(),
      vendor_id: v.string(),
      filter: v.string(),
      client_status: v.string(),
      number: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(QuoteSchema), meta: MetaSchema })),
})

export const postApiV1QuotesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: QuoteRequestSchema,
  response: v.partial(v.object({ data: QuoteSchema })),
})

export const getApiV1QuotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: QuoteSchema })),
})

export const putApiV1QuotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: QuoteRequestSchema,
  response: v.partial(v.object({ data: QuoteSchema })),
})

export const deleteApiV1QuotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: QuoteSchema })),
})

export const getApiV1QuotesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: QuoteSchema })),
})

export const getApiV1QuotesCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: QuoteSchema })),
})

export const postApiV1QuotesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.string(),
          v.description(
            'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
          ),
        ),
        ids: v.array(
          v.pipe(
            v.string(),
            v.description(
              "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
            ),
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ action: 'convert', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }] }),
  ),
  response: v.partial(v.object({ data: v.array(QuoteSchema) })),
})

export const getApiV1QuotesIdActionHandler = defineHandler({
  param: v.object({ id: v.string(), action: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: QuoteSchema })),
})

export const getApiV1QuoteInvitationKeyDownloadHandler = defineHandler({
  param: v.object({ invitation_key: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1QuotesIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: QuoteSchema })),
})

export const getApiV1InvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['number|asc', 'balance|desc']] }),
      ),
      status: v.string(),
      client_id: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter_deleted_clients: v.string(),
      vendor_id: v.string(),
      client_status: v.string(),
      number: v.string(),
      filter: v.string(),
      without_deleted_clients: v.string(),
      overdue: v.string(),
      payable: v.string(),
      private_notes: v.string(),
      date: v.string(),
      date_range: v.string(),
      status_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(InvoiceSchema), meta: MetaSchema })),
})

export const postApiV1InvoicesHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: InvoiceRequestSchema,
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const getApiV1InvoicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const putApiV1InvoicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: InvoiceRequestSchema,
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const deleteApiV1InvoicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const getApiV1InvoicesIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const getApiV1InvoicesCreateHandler = defineHandler({
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const postApiV1InvoicesBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        email_type: v.pipe(
          v.string(),
          v.description(
            'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
          ),
        ),
        action: v.pipe(
          v.string(),
          v.description(
            'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
          ),
        ),
        ids: v.array(
          v.pipe(
            v.string(),
            v.description(
              "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
            ),
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ action: 'bulk_download', ids: ['D2J234DFA', 'D2J234DFA', 'D2J234DFA'] }],
    }),
  ),
  response: v.partial(v.object({ data: v.array(InvoiceSchema) })),
})

export const getApiV1InvoicesIdActionHandler = defineHandler({
  param: v.object({ id: v.string(), action: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const getApiV1InvoiceInvitationKeyDownloadHandler = defineHandler({
  param: v.object({ invitation_key: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const getApiV1InvoicesIdDownloadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const getApiV1InvoicesIdDeliveryNoteHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1InvoicesIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const postApiV1InvoicesInvoicePaymentScheduleHandler = defineHandler({
  param: v.object({ invoice: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: InvoicePaymentScheduleRequestSchema,
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const deleteApiV1InvoicesInvoicePaymentScheduleHandler = defineHandler({
  param: v.object({ invoice: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: InvoiceSchema })),
})

export const postApiV1InvoicesUpdateRemindersHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const getApiV1ProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['name|asc', 'due_date|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(ProjectSchema), meta: MetaSchema })),
})

export const postApiV1ProjectsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ProjectRequestSchema,
  response: v.partial(v.object({ data: ProjectSchema })),
})

export const getApiV1ProjectsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ProjectSchema })),
})

export const putApiV1ProjectsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ProjectRequestSchema,
  response: v.partial(v.object({ data: ProjectSchema })),
})

export const deleteApiV1ProjectsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ProjectSchema })),
})

export const getApiV1ProjectsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ProjectSchema })),
})

export const getApiV1ProjectsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ProjectSchema })),
})

export const postApiV1ProjectsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(ProjectSchema) })),
})

export const postApiV1ProjectsIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ProjectSchema })),
})

export const getApiV1VendorsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['name|asc', 'id|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(VendorSchema), meta: MetaSchema })),
})

export const postApiV1VendorsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: VendorRequestSchema,
  response: v.partial(v.object({ data: VendorSchema })),
})

export const getApiV1VendorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: VendorSchema })),
})

export const putApiV1VendorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: VendorRequestSchema,
  response: v.partial(v.object({ data: VendorSchema })),
})

export const deleteApiV1VendorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: VendorSchema })),
})

export const getApiV1VendorsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: VendorSchema })),
})

export const getApiV1VendorsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: VendorSchema })),
})

export const postApiV1VendorsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(VendorSchema) })),
})

export const postApiV1VendorsIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: VendorSchema })),
})

export const getApiV1PaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['date|desc', 'amount|asc']] }),
      ),
      status: v.string(),
      client_id: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter_deleted_clients: v.string(),
      vendor_id: v.string(),
      filter: v.string(),
      number: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(PaymentSchema), meta: MetaSchema })),
})

export const postApiV1PaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      email_receipt: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: PaymentRequestSchema,
  response: v.partial(v.object({ data: PaymentSchema })),
})

export const getApiV1PaymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PaymentSchema })),
})

export const putApiV1PaymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: PaymentRequestSchema,
  response: v.partial(v.object({ data: PaymentSchema })),
})

export const deleteApiV1PaymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PaymentSchema })),
})

export const getApiV1PaymentsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PaymentSchema })),
})

export const getApiV1PaymentsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PaymentSchema })),
})

export const postApiV1PaymentsRefundHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: PaymentSchema,
  response: v.partial(v.object({ data: PaymentSchema })),
})

export const postApiV1PaymentsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(PaymentSchema) })),
})

export const postApiV1PaymentsIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: PaymentSchema })),
})

export const postApiV1EmailsClientHistoryClientHandler = defineHandler({
  param: v.object({ client: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.array(v.object({})),
})

export const postApiV1EmailsEntityHistoryHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: EntityEmailHistoryRequestSchema,
  response: v.array(v.object({})),
})

export const getApiV1ClientsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.string(),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['name|desc', 'balance|asc']] }),
      ),
      status: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter_deleted_clients: v.string(),
      name: v.string(),
      balance: v.string(),
      between_balance: v.string(),
      email: v.string(),
      id_number: v.string(),
      number: v.string(),
      filter: v.string(),
      group: v.string(),
      client_id: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(ClientSchema), meta: MetaSchema })),
})

export const postApiV1ClientsHandler = defineHandler({
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ClientRequestSchema,
  response: v.partial(v.object({ data: ClientSchema })),
})

export const getApiV1ClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ClientSchema })),
})

export const putApiV1ClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ClientRequestSchema,
  response: v.partial(v.object({ data: ClientSchema })),
})

export const deleteApiV1ClientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ClientSchema })),
})

export const getApiV1ClientsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ClientSchema })),
})

export const getApiV1ClientsCreateHandler = defineHandler({
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ClientSchema })),
})

export const postApiV1ClientsBulkHandler = defineHandler({
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(ClientSchema) })),
})

export const postApiV1ClientsIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
      'documents[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.file(), v.description('The file contents'))),
        ),
        v.description(
          "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
        ),
        v.metadata({ examples: [['@/path/to/document.pdf']] }),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ClientSchema })),
})

export const postApiV1ClientsIdPurgeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
    'x-api-password': v.pipe(v.string(), v.metadata({ examples: ['supersecretpassword'] })),
  }),
  response: v.partial(v.object({ message: v.string() })),
})

export const postApiV1ClientsIdMergeableClientHashedIdMergeHandler = defineHandler({
  param: v.object({ id: v.string(), mergeable_client_hashed_id: v.string() }),
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
    'x-api-password': v.pipe(v.string(), v.metadata({ examples: ['supersecretpassword'] })),
  }),
})

export const postApiV1ClientStatementHandler = defineHandler({
  query: v.object({
    index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
    include: v.optional(v.string()),
    send_email: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.partial(
    v.object({
      start_date: v.pipe(
        v.string(),
        v.description('The start date of the statement period - format Y-m-d'),
      ),
      end_date: v.pipe(
        v.string(),
        v.description('The start date of the statement period - format Y-m-d'),
      ),
      client_id: v.pipe(v.string(), v.description('The hashed ID of the client')),
      show_payments_table: v.pipe(
        v.boolean(),
        v.description('Flag which determines if the payments table is shown'),
      ),
      show_credits_table: v.pipe(
        v.boolean(),
        v.description('Flag which determines if the credits table is shown'),
      ),
      show_aging_table: v.pipe(
        v.boolean(),
        v.description('Flag which determines if the aging table is shown'),
      ),
    }),
  ),
})

export const postApiV1ReactivateEmailBounceIdHandler = defineHandler({
  param: v.object({ bounce_id: v.string() }),
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1ClientsClientUpdateTaxDataHandler = defineHandler({
  param: v.object({ client: v.string() }),
  query: v.partial(
    v.object({
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      include: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1ClientsClientDocumentsHandler = defineHandler({
  param: v.object({ client: v.string() }),
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      filter: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(DocumentSchema), meta: MetaSchema })),
})

export const postApiV1ClientsClientShowSettingsHandler = defineHandler({
  param: v.object({ client: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(
    v.object({ group_settings: v.array(v.object({})), client_settings: v.array(v.object({})) }),
  ),
})

export const getApiV1ClientsClientVatStatusHandler = defineHandler({
  param: v.object({ client: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ message: v.nullable(v.string()) })),
})

export const getApiV1PurchaseOrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['number|asc', 'date|desc']] }),
      ),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(PurchaseOrderSchema), meta: MetaSchema })),
})

export const postApiV1PurchaseOrdersHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: PurchaseOrderRequestSchema,
  response: v.partial(v.object({ data: PurchaseOrderSchema })),
})

export const getApiV1PurchaseOrdersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PurchaseOrderSchema })),
})

export const putApiV1PurchaseOrdersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: PurchaseOrderRequestSchema,
  response: v.partial(v.object({ data: PurchaseOrderSchema })),
})

export const deleteApiV1PurchaseOrdersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PurchaseOrderSchema })),
})

export const getApiV1PurchaseOrdersIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PurchaseOrderSchema })),
})

export const getApiV1PurchaseOrdersCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PurchaseOrderSchema })),
})

export const postApiV1PurchaseOrdersBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: GenericBulkActionSchema,
  response: v.partial(v.object({ data: v.array(PurchaseOrderSchema) })),
})

export const getApiV1PurchaseOrdersIdActionHandler = defineHandler({
  param: v.object({ id: v.string(), action: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: PurchaseOrderSchema })),
})

export const postApiV1PurchaseOrdersIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.file(), v.description('Array of binary documents for upload'))),
      ),
    }),
  ),
  response: v.partial(v.object({ data: PurchaseOrderSchema })),
})

export const getApiV1PurchaseOrderInvitationKeyDownloadHandler = defineHandler({
  param: v.object({ invitation_key: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})

export const postApiV1ChartsChartSummaryHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ChartDateRequestSchema,
  response: v.pipe(
    v.partial(v.looseObject({ start_date: v.string(), end_date: v.string() })),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['start_date', 'end_date'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
})

export const postApiV1ChartsEntityTotalsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: v.object({
    entity: v.pipe(
      v.picklist([
        'clients',
        'invoices',
        'quotes',
        'credits',
        'payments',
        'recurring_invoices',
        'purchase_orders',
        'expenses',
        'recurring_expenses',
      ]),
      v.description(
        'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
      ),
    ),
  }),
  response: v.partial(
    v.object({
      data: v.record(
        v.string(),
        v.partial(
          v.object({
            amount: v.pipe(v.string(), v.metadata({ examples: ['123.45'] })),
            count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
          }),
        ),
      ),
    }),
  ),
})

export const postApiV1ChartsAnalyticsSummaryHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ChartDateRequestSchema,
  response: v.pipe(
    v.partial(v.looseObject({ start_date: v.string(), end_date: v.string() })),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['start_date', 'end_date'].includes(key) || v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
})

export const postApiV1ChartsAnalyticsTotalsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ChartDateRequestSchema,
  response: v.pipe(
    v.partial(
      v.looseObject({
        currencies: v.record(v.string(), v.string()),
        start_date: v.string(),
        end_date: v.string(),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) ||
          v.safeParse(v.object({}), value).success,
      ),
    ),
  ),
})

export const postApiV1ChartsCashflowForecastHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ChartForecastRequestSchema,
  response: v.partial(
    v.object({
      start_date: v.string(),
      end_date: v.string(),
      bucket_type: v.string(),
      buckets: v.array(
        v.partial(
          v.object({
            period: v.string(),
            period_start: v.string(),
            period_end: v.string(),
            inflows: v.any(),
            outflows: v.any(),
            net: v.number(),
            weighted_net: v.number(),
            confidence: v.number(),
          }),
        ),
      ),
      totals: v.partial(
        v.object({
          total_inflows: v.number(),
          weighted_inflows: v.number(),
          total_outflows: v.number(),
          net: v.number(),
          weighted_net: v.number(),
        }),
      ),
    }),
  ),
})

export const postApiV1ChartsClientPaymentAnalyticsHandler = defineHandler({
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ChartDateRequestSchema,
  response: v.partial(
    v.object({
      company_summary: v.partial(
        v.object({
          avg_payment_days: v.number(),
          stddev_payment_days: v.number(),
          total_invoices: v.number(),
          late_payment_ratio: v.number(),
        }),
      ),
      thresholds: v.partial(
        v.object({
          avg_days: v.partial(v.object({ green: v.number(), yellow: v.number() })),
          stddev: v.partial(v.object({ green: v.number(), yellow: v.number() })),
          late_rate: v.partial(v.object({ green: v.number(), yellow: v.number() })),
          data_points: v.partial(v.object({ green: v.number(), yellow: v.number() })),
        }),
      ),
      clients: v.array(v.object({})),
    }),
  ),
})

export const postApiV1ChartsProjectAnalyticsProjectHandler = defineHandler({
  param: v.object({ project: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ChartDateRequestSchema,
  response: v.partial(
    v.object({
      budget_summary: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            client_id: v.string(),
            budgeted_hours: v.number(),
            current_hours: v.number(),
            task_rate: v.number(),
            due_date: v.nullable(v.any()),
            total_tasks: v.number(),
            invoiced_tasks: v.number(),
            uninvoiced_tasks: v.number(),
            running_tasks: v.number(),
            utilization: v.number(),
            hours_remaining: v.number(),
            budgeted_amount: v.number(),
            actual_amount: v.number(),
            remaining_budget: v.number(),
            budget_utilization: v.number(),
            currency_id: v.string(),
          }),
        ),
      ),
      budget_vs_actual: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            budgeted_amount: v.number(),
            actual_amount: v.number(),
            labor_value: v.number(),
            expense_amount: v.number(),
            remaining_budget: v.number(),
            budget_utilization: v.number(),
            currency_id: v.string(),
          }),
        ),
      ),
      estimated_vs_logged_hours: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            estimated_hours: v.number(),
            logged_hours: v.number(),
            billable_hours: v.number(),
            remaining_hours: v.number(),
            task_estimated_hours: v.number(),
            remaining_estimated_hours: v.number(),
            unestimated_active_task_count: v.number(),
            active_tasks_over_estimate_count: v.number(),
            utilization: v.number(),
          }),
        ),
      ),
      invoice_progress: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            completion_percentage: v.number(),
            work_value: v.number(),
            invoiced_amount: v.number(),
            paid_amount: v.number(),
            outstanding_amount: v.number(),
            unbilled_amount: v.number(),
            invoice_progress: v.number(),
            paid_progress: v.number(),
            currency_id: v.string(),
          }),
        ),
      ),
      forecast_completion: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            average_daily_velocity: v.number(),
            remaining_hours: v.number(),
            forecast_finish_date: v.string(),
            due_date: v.nullable(v.any()),
            schedule_variance_days: v.nullable(v.any()),
          }),
        ),
      ),
      project_health: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            health_score: v.number(),
            health_status: v.string(),
            indicators: v.any(),
          }),
        ),
      ),
      team_contribution: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            team_contribution: v.array(v.object({})),
          }),
        ),
      ),
      time_distribution: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            time_distribution: v.array(v.object({})),
          }),
        ),
      ),
      unbilled_hours: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            unbilled_hours: v.number(),
            unbilled_amount: v.number(),
            uninvoiced_tasks: v.number(),
            currency_id: v.string(),
          }),
        ),
      ),
      velocity_trend: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            velocity_trend: v.array(v.object({})),
          }),
        ),
      ),
      timeline_variance: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            due_date: v.nullable(v.any()),
            forecast_finish_date: v.string(),
            completion_percentage: v.number(),
            ideal_progress_percentage: v.nullable(v.any()),
            schedule_variance_days: v.nullable(v.any()),
          }),
        ),
      ),
      expense_breakdown: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            expense_breakdown: v.array(v.object({})),
          }),
        ),
      ),
      cumulative_spend: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            cumulative_spend: v.array(v.object({})),
          }),
        ),
      ),
      profitability: v.array(
        v.partial(
          v.object({
            project_id: v.string(),
            project_name: v.string(),
            client_id: v.string(),
            invoiced_amount: v.number(),
            expense_amount: v.number(),
            net_margin: v.number(),
            margin_ratio: v.number(),
            currency_id: v.string(),
          }),
        ),
      ),
      metadata: v.partial(
        v.object({
          project_count: v.number(),
          include_drafts: v.boolean(),
          generated_at: v.string(),
          can_view_financials: v.boolean(),
        }),
      ),
    }),
  ),
})

export const postApiV1ChartsProjectBurnupProjectHandler = defineHandler({
  param: v.object({ project: v.string() }),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ProjectBurnupRequestSchema,
  response: v.partial(
    v.object({
      start_date: v.string(),
      end_date: v.string(),
      bucket_type: v.string(),
      project: v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          client_id: v.string(),
          start_date: v.string(),
          due_date: v.nullable(v.any()),
          budgeted_hours: v.number(),
          task_estimated_hours: v.number(),
          task_rate: v.number(),
          budgeted_amount: v.number(),
          currency_id: v.string(),
        }),
      ),
      markers: v.partial(
        v.object({
          due_date: v.nullable(v.any()),
          budgeted_hours: v.number(),
          task_estimated_hours: v.number(),
          budgeted_amount: v.number(),
        }),
      ),
      series: v.array(
        v.partial(
          v.object({
            period: v.string(),
            date: v.string(),
            period_start: v.string(),
            period_end: v.string(),
            logged_hours: v.number(),
            billable_hours: v.number(),
            task_value: v.number(),
            invoiced_amount: v.number(),
            paid_to_date: v.number(),
            outstanding_amount: v.number(),
            expense_amount: v.number(),
            net_invoiced_amount: v.number(),
            net_paid_amount: v.number(),
            task_log_count: v.number(),
            invoice_count: v.number(),
            expense_count: v.number(),
            cumulative_logged_hours: v.number(),
            cumulative_billable_hours: v.number(),
            cumulative_task_value: v.number(),
            cumulative_invoiced_amount: v.number(),
            cumulative_paid_to_date: v.number(),
            cumulative_outstanding_amount: v.number(),
            cumulative_expense_amount: v.number(),
            cumulative_net_invoiced_amount: v.number(),
            cumulative_net_paid_amount: v.number(),
            budgeted_hours: v.number(),
            task_estimated_hours: v.number(),
            budgeted_amount: v.number(),
            ideal_hours: v.number(),
            ideal_amount: v.number(),
          }),
        ),
      ),
      totals: v.partial(
        v.object({
          logged_hours: v.number(),
          billable_hours: v.number(),
          task_value: v.number(),
          invoiced_amount: v.number(),
          paid_to_date: v.number(),
          outstanding_amount: v.number(),
          expense_amount: v.number(),
          net_invoiced_amount: v.number(),
          net_paid_amount: v.number(),
        }),
      ),
      metadata: v.partial(
        v.object({ can_view_financials: v.boolean(), unestimated_task_count: v.number() }),
      ),
    }),
  ),
})

export const getApiV1ProductsHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
      index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['product_key|asc', 'id|desc']] }),
      ),
      status: v.string(),
      client_id: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filter_deleted_clients: v.string(),
      vendor_id: v.string(),
      filter: v.string(),
      product_key: v.string(),
    }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: v.array(ProductSchema), meta: MetaSchema })),
})

export const postApiV1ProductsHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ProductRequestSchema,
  response: v.partial(v.object({ data: ProductSchema })),
})

export const getApiV1ProductsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ProductSchema })),
})

export const putApiV1ProductsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ProductRequestSchema,
  response: v.partial(v.object({ data: ProductSchema })),
})

export const deleteApiV1ProductsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ProductSchema })),
})

export const getApiV1ProductsIdEditHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ProductSchema })),
})

export const getApiV1ProductsCreateHandler = defineHandler({
  query: v.partial(
    v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
  ),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  response: v.partial(v.object({ data: ProductSchema })),
})

export const postApiV1ProductsBulkHandler = defineHandler({
  query: v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  json: ProductBulkActionSchema,
  response: v.partial(v.object({ data: v.array(ProductSchema) })),
})

export const postApiV1ProductsIdUploadHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ include: v.string() })),
  header: v.object({
    'x-api-token': v.pipe(v.string(), v.metadata({ examples: ['TOKEN'] })),
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
  form: v.partial(
    v.object({
      _method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
      documents: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
    }),
  ),
  response: v.partial(v.object({ data: ProductSchema })),
})

export const getWebcronHandler = defineHandler({
  header: v.object({
    'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
  }),
})
