import { t } from 'elysia'

export const CreditPaymentableSchema = t.Object({
  credit_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The credit hashed id' })),
  amount: t.Optional(t.String({ example: '2', description: 'The credit amount' })),
})

export const GenericReportSchemaSchema = t.Object({
  date_range: t.Optional(
    t.String({
      example: 'last7',
      description: 'The string representation of the date range of data to be returned',
    }),
  ),
  date_key: t.Optional(
    t.String({ example: 'created_at', description: 'The date column to search between.' }),
  ),
  start_date: t.Optional(
    t.String({ example: '2000-10-31', description: 'The start date to search between' }),
  ),
  end_date: t.Optional(t.String({ example: '2', description: 'The end date to search between' })),
  report_keys: t.Optional(
    t.Array(t.String({ example: "['name','date']", description: 'Array of Keys to export' })),
  ),
})

export const DocumentSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'AS3df3A', description: 'The document hashed id', readOnly: true }),
  ),
  user_id: t.Optional(t.String({ example: '', description: 'The user hashed id' })),
  assigned_user_id: t.Optional(
    t.String({ example: '', description: 'The assigned user hashed id' }),
  ),
  project_id: t.Optional(
    t.String({ example: '', description: 'The project associated with this document' }),
  ),
  vendor_id: t.Optional(
    t.String({ example: '', description: 'The vendor associated with this documents' }),
  ),
  name: t.Optional(t.String({ example: 'Beauty', description: 'The document name' })),
  url: t.Optional(t.String({ example: 'Beauty', description: 'The document url' })),
  preview: t.Optional(t.String({ example: 'Beauty', description: 'The document preview url' })),
  type: t.Optional(t.String({ example: 'Beauty', description: 'The document type' })),
  disk: t.Optional(t.String({ example: 'Beauty', description: 'The document disk' })),
  hash: t.Optional(t.String({ example: 'Beauty', description: 'The document hashed' })),
  is_deleted: t.Optional(
    t.Boolean({ example: true, description: 'Flag to determine if the document is deleted' }),
  ),
  is_default: t.Optional(
    t.Boolean({ example: true, description: 'Flag to determine if the document is a default doc' }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 134341234234, description: 'Timestamp' }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 134341234234, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the document was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  height: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The image height in pixels, 0 for other files',
    }),
  ),
  is_public: t.Optional(
    t.Boolean({
      description:
        'Whether the document is shared with the client in the client portal and on the PDF. Defaults to the documents_public_by_default setting',
    }),
  ),
  link: t.Optional(t.String({ description: 'The URL to download the document' })),
  size: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The file size in bytes' })),
  width: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The image width in pixels, 0 for other files',
    }),
  ),
  documentable_id: t.Optional(
    t.String({
      example: 'AS3df3A',
      description: 'The hashed id of the record the document is attached to',
    }),
  ),
  documentable_type: t.Optional(
    t.String({
      example: 'invoice',
      description: 'The type of the record the document is attached to, in snake case',
    }),
  ),
})

export const GroupSettingSchema = t.Object({
  id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The group setting hashed id' })),
  name: t.Optional(t.String({ example: 'A groupies group', description: 'The name of the group' })),
  settings: t.Optional(t.Object({}, { example: {}, description: 'The settings object' })),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the group setting was created, as a Unix timestamp in seconds',
    }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the group setting' }),
  ),
  is_deleted: t.Optional(t.Boolean({ description: 'Whether the group setting has been deleted' })),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the group setting was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export const InvoicePaymentableSchema = t.Object({
  invoice_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: '______' })),
  amount: t.Optional(t.String({ example: '2', description: '______' })),
})

export const TaskSchedulerSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The scheduled task hashed id',
      readOnly: true,
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'Monthly statements',
      description: 'The name the user gave the scheduled task',
    }),
  ),
  frequency_id: t.Optional(
    t.String({
      example: '5',
      description:
        'How often the task runs, as a frequency id string: 1 daily, 2 weekly, 3 every two weeks, 4 every four weeks, 5 monthly, 6 every two months, 7 every three months, 8 every four months, 9 every six months, 10 yearly, 11 every two years, 12 every three years',
    }),
  ),
  next_run: t.Optional(
    t.String({
      example: '2030-01-01',
      description: 'The next date the task runs (YYYY-MM-DD), in the company time zone',
    }),
  ),
  template: t.Optional(
    t.String({
      example: 'client_statement',
      description:
        'What the task does: email_statement, email_record, email_report, invoice_outstanding_tasks or payment_schedule',
    }),
  ),
  is_paused: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether the task is paused and skipped until it is resumed',
    }),
  ),
  parameters: t.Optional(
    t.Object(
      {},
      {
        description:
          'The options for the template, for example clients, date_range and entity for email_statement, or report_name for email_report',
      },
    ),
  ),
  remaining_cycles: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: -1,
      description: 'The number of runs left, -1 for endless',
    }),
  ),
  is_deleted: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description: 'Whether the scheduled task has been deleted',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the scheduled task was last changed, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the scheduled task was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description:
        'When the scheduled task was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      readOnly: true,
    }),
  ),
})

export const TaskSchedulerSchemaSchema = t.Object({
  paused: t.Optional(t.Boolean({ example: false, description: 'The scheduler paused state' })),
  repeat_every: t.Optional(
    t.String({ example: 'DAY', description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)' }),
  ),
  start_from: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1652898504,
      description: 'Timestamp when we should start the scheduler, default is today',
    }),
  ),
  job: t.Optional(
    t.String({
      example: 'create_credit_report',
      description: 'Job, we can find list of available jobs in Scheduler model',
    }),
  ),
  date_range: t.Optional(
    t.String({
      example: 'last7',
      description: 'The string representation of the date range of data to be returned',
    }),
  ),
  date_key: t.Optional(
    t.String({ example: 'created_at', description: 'The date column to search between.' }),
  ),
  start_date: t.Optional(
    t.String({ example: '2022-10-31', description: 'The start date to search between' }),
  ),
  end_date: t.Optional(
    t.String({ example: '2022-10-31', description: 'The end date to search between' }),
  ),
  report_keys: t.Optional(
    t.Array(t.String({ example: "['name','date']", description: 'Array of Keys to export' })),
  ),
})

export const UpdateTaskSchedulerSchemaSchema = t.Object({
  paused: t.Optional(t.Boolean({ example: false, description: 'The scheduler paused state' })),
  repeat_every: t.Optional(
    t.String({ example: 'DAY', description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)' }),
  ),
  start_from: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1652898504,
      description: 'Timestamp when we should start the scheduler, default is today',
    }),
  ),
  job: t.Optional(
    t.String({
      example: 'create_credit_report',
      description: 'Job, we can find list of available jobs in Scheduler model',
    }),
  ),
  date_range: t.Optional(
    t.String({
      example: 'last7',
      description: 'The string representation of the date range of data to be returned',
    }),
  ),
  date_key: t.Optional(
    t.String({ example: 'created_at', description: 'The date column to search between.' }),
  ),
  start_date: t.Optional(
    t.String({ example: '2022-10-31', description: 'The start date to search between' }),
  ),
  end_date: t.Optional(
    t.String({ example: '2022-10-31', description: 'The end date to search between' }),
  ),
})

export const UpdateJobForASchedulerSchemaSchema = t.Object({
  job: t.Optional(
    t.String({
      example: 'create_client_report',
      description: 'Set action name, action names can be found in Scheduler Model',
    }),
  ),
})

export const TaskStatusSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The task status hashed id', readOnly: true }),
  ),
  name: t.Optional(t.String({ example: 'Backlog', description: 'The task status name' })),
  color: t.Optional(
    t.String({ example: '#000000', description: 'The task status color - hex value' }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  is_deleted: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'A boolean flag determining if the task status has been deleted',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  status_order: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The sort order of the status, null when the statuses have not been sorted',
      }),
      t.Null(),
    ]),
  ),
})

export const TaxRateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'Thie hashed id of the tax', readOnly: true }),
  ),
  name: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  rate: t.Optional(t.Number({ example: 10, description: 'The tax rate' })),
  is_deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the tax has been deleted',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the tax rate was created, as a Unix timestamp in seconds',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the tax rate was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export const TemplateSchema = t.Object({
  html: t.Optional(t.String({ example: '<HTML></HTML>', description: 'The template HTML' })),
})

export const AuthenticationErrorSchema = t.Object({
  message: t.Optional(
    t.String({
      example: 'These credentials do not match our records / Invalid Token',
      description: 'These credentials do not match our records / Invalid Token',
    }),
  ),
})

export const ValidationErrorSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'The given data was invalid.', description: 'The error message' }),
  ),
  errors: t.Optional(t.Object({ value: t.Optional(t.Array(t.String())) })),
})

export const AuthorizationErrorSchema = t.Object({
  message: t.Optional(
    t.String({
      example: 'Insufficient permissions for this resource.',
      description: 'Insufficient permissions for this resource.',
    }),
  ),
  errors: t.Optional(t.Object({ value: t.Optional(t.Array(t.String())) })),
})

export const RateLimiterErrorSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'Rate limit exceeded.', description: 'Rate limit exceeded.' }),
  ),
  errors: t.Optional(t.Object({ value: t.Optional(t.Array(t.String())) })),
})

export const InvalidInputErrorSchema = t.Object({
  message: t.Optional(t.String({ example: 'Invalid input', description: 'Invalid input' })),
  errors: t.Optional(t.Object({ value: t.Optional(t.Array(t.String())) })),
})

export const WebhookSchema = t.Object({
  id: t.Optional(t.String({ example: 'AS3df3A', description: 'The subscription hashed id' })),
  event_id: t.Optional(t.String({ example: 'AS3df3A', description: 'The subscription event id' })),
  target_url: t.Optional(t.String({ example: 'AS3df3A', description: 'The api endpoint' })),
  format: t.Optional(t.String({ example: 'JSON', description: 'JSON or UBL' })),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  company_id: t.Optional(
    t.String({ description: 'The hashed id of the company the webhook belongs to' }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the webhook was created, as a Unix timestamp in seconds',
    }),
  ),
  headers: t.Optional(
    t.Union([t.Record(t.String(), t.String()), t.Array(t.Unknown(), { maxItems: 0 })], {
      example: { 'X-Custom-Header': 'value' },
      description:
        'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
    }),
  ),
  is_deleted: t.Optional(t.Boolean({ description: 'Whether the webhook has been deleted' })),
  rest_method: t.Optional(
    t.String({ description: 'The HTTP method used to call the target URL, post or put' }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the webhook was last changed, as a Unix timestamp in seconds',
    }),
  ),
  user_id: t.Optional(
    t.String({ description: 'The hashed id of the user who created the webhook' }),
  ),
})

export const PaymentTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: '1',
    description: 'The payment type used to complete this payment',
    default: undefined,
  },
)

export const CurrencyTypeSchema = t.Integer({
  maximum: 9007199254740991,
  title: 'Currency Types',
  description:
    'Available currency types:\n- 1: US Dollar\n- 2: British Pound\n- 3: Euro\n- 4: South African Rand\n- 5: Danish Krone\n- 6: Israeli Shekel\n- 7: Swedish Krona\n- 8: Kenyan Shilling\n- 9: Canadian Dollar\n- 10: Philippine Peso\n- 11: Indian Rupee\n- 12: Australian Dollar\n- 13: Singapore Dollar\n- 14: Norske Kroner\n- 15: New Zealand Dollar\n- 16: Vietnamese Dong\n- 17: Swiss Franc\n- 18: Guatemalan Quetzal\n- 19: Malaysian Ringgit\n- 20: Brazilian Real\n- 21: Thai Baht\n- 22: Nigerian Naira\n- 23: Argentine Peso\n- 24: Bangladeshi Taka\n- 25: United Arab Emirates Dirham\n- 26: Hong Kong Dollar\n- 27: Indonesian Rupiah\n- 28: Mexican Peso\n- 29: Egyptian Pound\n- 30: Colombian Peso\n- 31: West African Franc\n- 32: Chinese Renminbi\n- 33: Rwandan Franc\n- 34: Tanzanian Shilling\n- 35: Netherlands Antillean Guilder\n- 36: Trinidad and Tobago Dollar\n- 37: East Caribbean Dollar\n- 38: Ghanaian Cedi\n- 39: Bulgarian Lev\n- 40: Aruban Florin\n- 41: Turkish Lira\n- 42: Romanian New Leu\n- 43: Croatian Kuna\n- 44: Saudi Riyal\n- 45: Japanese Yen\n- 46: Maldivian Rufiyaa\n- 47: Costa Rican Colón\n- 48: Pakistani Rupee\n- 49: Polish Zloty\n- 50: Sri Lankan Rupee\n- 51: Czech Koruna\n- 52: Uruguayan Peso\n- 53: Namibian Dollar\n- 54: Tunisian Dinar\n- 55: Russian Ruble\n- 56: Mozambican Metical\n- 57: Omani Rial\n- 58: Ukrainian Hryvnia\n- 59: Macanese Pataca\n- 60: Taiwan New Dollar\n- 61: Dominican Peso\n- 62: Chilean Peso\n- 63: Icelandic Króna\n- 64: Papua New Guinean Kina\n- 65: Jordanian Dinar\n- 66: Myanmar Kyat\n- 67: Peruvian Sol\n- 68: Botswana Pula\n- 69: Hungarian Forint\n- 70: Ugandan Shilling\n- 71: Barbadian Dollar\n- 72: Brunei Dollar\n- 73: Georgian Lari\n- 74: Qatari Riyal\n- 75: Honduran Lempira\n- 76: Surinamese Dollar\n- 77: Bahraini Dinar\n- 78: Venezuelan Bolivars\n- 79: South Korean Won\n- 80: Moroccan Dirham\n- 81: Jamaican Dollar\n- 82: Angolan Kwanza\n- 83: Haitian Gourde\n- 84: Zambian Kwacha\n- 85: Nepalese Rupee\n- 86: CFP Franc\n- 87: Mauritian Rupee\n- 88: Cape Verdean Escudo\n- 89: Kuwaiti Dinar\n- 90: Algerian Dinar\n- 91: Macedonian Denar\n- 92: Fijian Dollar\n- 93: Bolivian Boliviano\n- 94: Albanian Lek\n- 95: Serbian Dinar\n- 96: Lebanese Pound\n- 97: Armenian Dram\n- 98: Azerbaijan Manat\n- 99: Bosnia and Herzegovina Convertible Mark\n- 100: Belarusian Ruble\n- 101: Gibraltar Pound\n- 102: Moldovan Leu\n- 103: Kazakhstani Tenge\n- 104: Ethiopian Birr\n- 105: Gambia Dalasi\n- 106: Paraguayan Guarani\n- 107: Malawi Kwacha\n- 108: Zimbabwean Dollar\n- 109: Cambodian Riel\n- 110: Vanuatu Vatu\n- 111: Cuban Peso\n- 112: Cayman Island Dollar\n- 113: Swazi lilangeni\n- 114: BZ Dollar\n- 115: Libyan Dinar\n- 116: Silver Troy Ounce\n- 117: Gold Troy Ounce\n- 118: Nicaraguan Córdoba\n- 119: Malagasy ariary\n- 120: Tongan Pa anga\n- 121: Lao kip\n- 122: Bhutan Ngultrum\n- 123: Mauritanian Ouguiya\n- 124: Bermudian Dollar\n- 125: Central African CFA Franc\n- 126: Congolese Franc\n- 127: Djiboutian Franc\n- 128: Eritrean Nakfa\n- 129: Falkland Islands Pound\n- 130: Guinean Franc\n- 131: Iraqi Dinar\n- 132: Lesotho Loti\n- 133: Mongolian Tugrik\n- 134: Seychellois Rupee\n- 135: Solomon Islands Dollar\n- 136: Somali Shilling\n- 137: South Sudanese Pound\n- 138: Sudanese Pound\n- 139: Tajikistani Somoni\n- 140: Turkmenistani Manat\n- 141: Uzbekistani Som\n- 142: Samoan Tala\n',
})

export const LanguageTypeSchema = t.Integer({
  maximum: 9007199254740991,
  title: 'Language Types',
  description:
    'Available language types:\n- 1: English - United States\n- 2: Italian\n- 3: German\n- 4: French\n- 5: Portuguese - Brazilian\n- 6: Dutch\n- 7: Spanish\n- 8: Norwegian\n- 9: Danish\n- 10: Japanese\n- 11: Swedish\n- 12: Spanish - Spain\n- 13: French - Canada\n- 14: Lithuanian\n- 15: Polish\n- 16: Czech\n- 17: Croatian\n- 18: Albanian\n- 19: Greek\n- 20: English - United Kingdom\n- 21: Portuguese - Portugal\n- 22: Slovenian\n- 23: Finnish\n- 24: Romanian\n- 25: Turkish - Turkey\n- 26: Thai\n- 27: Macedonian\n- 28: Chinese - Taiwan\n- 29: Russian (Russia)\n- 30: Arabic\n- 31: Persian\n- 32: Latvian\n- 33: Serbian\n- 34: Slovak\n- 35: Estonian\n- 36: Bulgarian\n- 37: Hebrew\n- 38: Khmer\n- 39: Hungarian\n- 40: French - Swiss\n- 41: Lao\n- 42: Vietnamese\n',
})

export const TimezoneTypeSchema = t.Integer({
  maximum: 9007199254740991,
  title: 'Timezone Types',
  description:
    'Available timezone types:\n- 1: Pacific/Midway\n- 2: Pacific/Pago_Pago\n- 3: Pacific/Honolulu\n- 4: America/Anchorage\n- 5: America/Los_Angeles\n- 6: America/Tijuana\n- 7: America/Phoenix\n- 8: America/Denver\n- 9: America/Chihuahua\n- 10: America/Mazatlan\n- 11: America/Mexico_City\n- 12: America/Monterrey\n- 13: America/Regina\n- 14: America/Chicago\n- 15: America/New_York\n- 16: America/Indiana/Indianapolis\n- 17: America/Bogota\n- 18: America/Lima\n- 19: America/Caracas\n- 20: America/Halifax\n- 21: America/La_Paz\n- 22: America/Santiago\n- 23: America/St_Johns\n- 24: America/Argentina/Buenos_Aires\n- 25: America/Godthab\n- 26: America/Sao_Paulo\n- 27: Atlantic/Stanley\n- 28: Atlantic/Azores\n- 29: Atlantic/Cape_Verde\n- 30: Africa/Casablanca\n- 31: Europe/Dublin\n- 32: Europe/Lisbon\n- 33: Europe/London\n- 34: Africa/Monrovia\n- 35: Europe/Amsterdam\n- 36: Europe/Belgrade\n- 37: Europe/Berlin\n- 38: Europe/Bratislava\n- 39: Europe/Brussels\n- 40: Europe/Budapest\n- 41: Europe/Copenhagen\n- 42: Europe/Ljubljana\n- 43: Europe/Madrid\n- 44: Europe/Paris\n- 45: Europe/Prague\n- 46: Europe/Rome\n- 47: Europe/Sarajevo\n- 48: Europe/Skopje\n- 49: Europe/Stockholm\n- 50: Europe/Vienna\n- 51: Europe/Warsaw\n- 52: Europe/Zagreb\n- 53: Europe/Athens\n- 54: Europe/Bucharest\n- 55: Africa/Cairo\n- 56: Africa/Harare\n- 57: Europe/Helsinki\n- 58: Asia/Jerusalem\n- 59: Europe/Kyiv\n- 60: Europe/Minsk\n- 61: Europe/Riga\n- 62: Europe/Sofia\n- 63: Europe/Tallinn\n- 64: Europe/Vilnius\n- 65: Europe/Istanbul\n- 66: Asia/Baghdad\n- 67: Asia/Kuwait\n- 68: Africa/Nairobi\n- 69: Asia/Riyadh\n- 70: Asia/Tehran\n- 71: Europe/Moscow\n- 72: Asia/Baku\n- 73: Europe/Volgograd\n- 74: Asia/Muscat\n- 75: Asia/Tbilisi\n- 76: Asia/Yerevan\n- 77: Asia/Kabul\n- 78: Asia/Karachi\n- 79: Asia/Tashkent\n- 80: Asia/Kolkata\n- 81: Asia/Kathmandu\n- 82: Asia/Yekaterinburg\n- 83: Asia/Almaty\n- 84: Asia/Dhaka\n- 85: Asia/Novosibirsk\n- 86: Asia/Bangkok\n- 87: Asia/Ho_Chi_Minh\n- 88: Asia/Jakarta\n- 89: Asia/Krasnoyarsk\n- 90: Asia/Chongqing\n- 91: Asia/Hong_Kong\n- 92: Asia/Kuala_Lumpur\n- 93: Australia/Perth\n- 94: Asia/Singapore\n- 95: Asia/Taipei\n- 96: Asia/Ulaanbaatar\n- 97: Asia/Urumqi\n- 98: Asia/Irkutsk\n- 99: Asia/Seoul\n- 100: Asia/Tokyo\n- 101: Australia/Adelaide\n- 102: Australia/Darwin\n- 103: Asia/Yakutsk\n- 104: Australia/Brisbane\n- 110: Australia/Sydney\n- 106: Pacific/Guam\n- 107: Australia/Hobart\n- 108: Australia/Melbourne\n- 109: Pacific/Port_Moresby\n- 111: Asia/Vladivostok\n- 112: Asia/Magadan\n- 113: Pacific/Auckland\n- 114: Pacific/Fiji\n- 115: Asia/Dubai\n',
})

export const CountryTypeSchema = t.Integer({
  maximum: 9007199254740991,
  title: 'Country Types',
  description:
    "Available country types:\n- 4: Afghanistan (AF/AFG)\n- 8: Albania (AL/ALB)\n- 10: Antarctica (AQ/ATA)\n- 12: Algeria (DZ/DZA)\n- 16: American Samoa (AS/ASM)\n- 20: Andorra (AD/AND)\n- 24: Angola (AO/AGO)\n- 28: Antigua and Barbuda (AG/ATG)\n- 31: Azerbaijan (AZ/AZE)\n- 32: Argentina (AR/ARG)\n- 36: Australia (AU/AUS)\n- 40: Austria (AT/AUT)\n- 44: Bahamas (BS/BHS)\n- 48: Bahrain (BH/BHR)\n- 50: Bangladesh (BD/BGD)\n- 51: Armenia (AM/ARM)\n- 52: Barbados (BB/BRB)\n- 56: Belgium (BE/BEL)\n- 60: Bermuda (BM/BMU)\n- 64: Bhutan (BT/BTN)\n- 68: Bolivia, Plurinational State of (BO/BOL)\n- 70: Bosnia and Herzegovina (BA/BIH)\n- 72: Botswana (BW/BWA)\n- 74: Bouvet Island (BV/BVT)\n- 76: Brazil (BR/BRA)\n- 84: Belize (BZ/BLZ)\n- 86: British Indian Ocean Territory (IO/IOT)\n- 90: Solomon Islands (SB/SLB)\n- 92: Virgin Islands, British (VG/VGB)\n- 96: Brunei Darussalam (BN/BRN)\n- 100: Bulgaria (BG/BGR)\n- 104: Myanmar (MM/MMR)\n- 108: Burundi (BI/BDI)\n- 112: Belarus (BY/BLR)\n- 116: Cambodia (KH/KHM)\n- 120: Cameroon (CM/CMR)\n- 124: Canada (CA/CAN)\n- 132: Cape Verde (CV/CPV)\n- 136: Cayman Islands (KY/CYM)\n- 140: Central African Republic (CF/CAF)\n- 144: Sri Lanka (LK/LKA)\n- 148: Chad (TD/TCD)\n- 152: Chile (CL/CHL)\n- 156: China (CN/CHN)\n- 158: Taiwan (TW/TWN)\n- 162: Christmas Island (CX/CXR)\n- 166: Cocos (Keeling) Islands (CC/CCK)\n- 170: Colombia (CO/COL)\n- 174: Comoros (KM/COM)\n- 175: Mayotte (YT/MYT)\n- 178: Congo (CG/COG)\n- 180: Congo, the Democratic Republic of the (CD/COD)\n- 184: Cook Islands (CK/COK)\n- 188: Costa Rica (CR/CRI)\n- 191: Croatia (HR/HRV)\n- 192: Cuba (CU/CUB)\n- 196: Cyprus (CY/CYP)\n- 203: Czech Republic (CZ/CZE)\n- 204: Benin (BJ/BEN)\n- 208: Denmark (DK/DNK)\n- 212: Dominica (DM/DMA)\n- 214: Dominican Republic (DO/DOM)\n- 218: Ecuador (EC/ECU)\n- 222: El Salvador (SV/SLV)\n- 226: Equatorial Guinea (GQ/GNQ)\n- 231: Ethiopia (ET/ETH)\n- 232: Eritrea (ER/ERI)\n- 233: Estonia (EE/EST)\n- 234: Faroe Islands (FO/FRO)\n- 238: Falkland Islands (Malvinas) (FK/FLK)\n- 239: South Georgia and the South Sandwich Islands (GS/SGS)\n- 242: Fiji (FJ/FJI)\n- 246: Finland (FI/FIN)\n- 248: Åland Islands (AX/ALA)\n- 250: France (FR/FRA)\n- 254: French Guiana (GF/GUF)\n- 258: French Polynesia (PF/PYF)\n- 260: French Southern Territories (TF/ATF)\n- 262: Djibouti (DJ/DJI)\n- 266: Gabon (GA/GAB)\n- 268: Georgia (GE/GEO)\n- 270: Gambia (GM/GMB)\n- 275: Palestine (PS/PSE)\n- 276: Germany (DE/DEU)\n- 288: Ghana (GH/GHA)\n- 292: Gibraltar (GI/GIB)\n- 296: Kiribati (KI/KIR)\n- 300: Greece (GR/GRC)\n- 304: Greenland (GL/GRL)\n- 308: Grenada (GD/GRD)\n- 312: Guadeloupe (GP/GLP)\n- 316: Guam (GU/GUM)\n- 320: Guatemala (GT/GTM)\n- 324: Guinea (GN/GIN)\n- 328: Guyana (GY/GUY)\n- 332: Haiti (HT/HTI)\n- 334: Heard Island and McDonald Islands (HM/HMD)\n- 336: Holy See (Vatican City State) (VA/VAT)\n- 340: Honduras (HN/HND)\n- 344: Hong Kong (HK/HKG)\n- 348: Hungary (HU/HUN)\n- 352: Iceland (IS/ISL)\n- 356: India (IN/IND)\n- 360: Indonesia (ID/IDN)\n- 364: Iran, Islamic Republic of (IR/IRN)\n- 368: Iraq (IQ/IRQ)\n- 372: Ireland (IE/IRL)\n- 376: Israel (IL/ISR)\n- 380: Italy (IT/ITA)\n- 384: Côte d'Ivoire (CI/CIV)\n- 388: Jamaica (JM/JAM)\n- 392: Japan (JP/JPN)\n- 398: Kazakhstan (KZ/KAZ)\n- 400: Jordan (JO/JOR)\n- 404: Kenya (KE/KEN)\n- 408: Korea, Democratic People's Republic of (KP/PRK)\n- 410: Korea, Republic of (KR/KOR)\n- 414: Kuwait (KW/KWT)\n- 417: Kyrgyzstan (KG/KGZ)\n- 418: Lao People's Democratic Republic (LA/LAO)\n- 422: Lebanon (LB/LBN)\n- 426: Lesotho (LS/LSO)\n- 428: Latvia (LV/LVA)\n- 430: Liberia (LR/LBR)\n- 434: Libya (LY/LBY)\n- 438: Liechtenstein (LI/LIE)\n- 440: Lithuania (LT/LTU)\n- 442: Luxembourg (LU/LUX)\n- 446: Macao (MO/MAC)\n- 450: Madagascar (MG/MDG)\n- 454: Malawi (MW/MWI)\n- 458: Malaysia (MY/MYS)\n- 462: Maldives (MV/MDV)\n- 466: Mali (ML/MLI)\n- 470: Malta (MT/MLT)\n- 474: Martinique (MQ/MTQ)\n- 478: Mauritania (MR/MRT)\n- 480: Mauritius (MU/MUS)\n- 484: Mexico (MX/MEX)\n- 492: Monaco (MC/MCO)\n- 496: Mongolia (MN/MNG)\n- 498: Moldova, Republic of (MD/MDA)\n- 499: Montenegro (ME/MNE)\n- 500: Montserrat (MS/MSR)\n- 504: Morocco (MA/MAR)\n- 508: Mozambique (MZ/MOZ)\n- 512: Oman (OM/OMN)\n- 516: Namibia (NA/NAM)\n- 520: Nauru (NR/NRU)\n- 524: Nepal (NP/NPL)\n- 528: Netherlands (NL/NLD)\n- 531: Curaçao (CW/CUW)\n- 533: Aruba (AW/ABW)\n- 534: Sint Maarten (Dutch part) (SX/SXM)\n- 535: Bonaire, Sint Eustatius and Saba (BQ/BES)\n- 540: New Caledonia (NC/NCL)\n- 548: Vanuatu (VU/VUT)\n- 554: New Zealand (NZ/NZL)\n- 558: Nicaragua (NI/NIC)\n- 562: Niger (NE/NER)\n- 566: Nigeria (NG/NGA)\n- 570: Niue (NU/NIU)\n- 574: Norfolk Island (NF/NFK)\n- 578: Norway (NO/NOR)\n- 580: Northern Mariana Islands (MP/MNP)\n- 581: United States Minor Outlying Islands (UM/UMI)\n- 583: Micronesia, Federated States of (FM/FSM)\n- 584: Marshall Islands (MH/MHL)\n- 585: Palau (PW/PLW)\n- 586: Pakistan (PK/PAK)\n- 591: Panama (PA/PAN)\n- 598: Papua New Guinea (PG/PNG)\n- 600: Paraguay (PY/PRY)\n- 604: Peru (PE/PER)\n- 608: Philippines (PH/PHL)\n- 612: Pitcairn (PN/PCN)\n- 616: Poland (PL/POL)\n- 620: Portugal (PT/PRT)\n- 624: Guinea-Bissau (GW/GNB)\n- 626: Timor-Leste (TL/TLS)\n- 630: Puerto Rico (PR/PRI)\n- 634: Qatar (QA/QAT)\n- 638: Réunion (RE/REU)\n- 642: Romania (RO/ROU)\n- 643: Russian Federation (RU/RUS)\n- 646: Rwanda (RW/RWA)\n- 652: Saint Barthélemy (BL/BLM)\n- 654: Saint Helena, Ascension and Tristan da Cunha (SH/SHN)\n- 659: Saint Kitts and Nevis (KN/KNA)\n- 660: Anguilla (AI/AIA)\n- 662: Saint Lucia (LC/LCA)\n- 663: Saint Martin (French part) (MF/MAF)\n- 666: Saint Pierre and Miquelon (PM/SPM)\n- 670: Saint Vincent and the Grenadines (VC/VCT)\n- 674: San Marino (SM/SMR)\n- 678: Sao Tome and Principe (ST/STP)\n- 682: Saudi Arabia (SA/SAU)\n- 686: Senegal (SN/SEN)\n- 688: Serbia (RS/SRB)\n- 690: Seychelles (SC/SYC)\n- 694: Sierra Leone (SL/SLE)\n- 702: Singapore (SG/SGP)\n- 703: Slovakia (SK/SVK)\n- 704: Viet Nam (VN/VNM)\n- 705: Slovenia (SI/SVN)\n- 706: Somalia (SO/SOM)\n- 710: South Africa (ZA/ZAF)\n- 716: Zimbabwe (ZW/ZWE)\n- 724: Spain (ES/ESP)\n- 728: South Sudan (SS/SSD)\n- 729: Sudan (SD/SDN)\n- 732: Western Sahara (EH/ESH)\n- 740: Suriname (SR/SUR)\n- 744: Svalbard and Jan Mayen (SJ/SJM)\n- 748: Swaziland (SZ/SWZ)\n- 752: Sweden (SE/SWE)\n- 756: Switzerland (CH/CHE)\n- 760: Syrian Arab Republic (SY/SYR)\n- 762: Tajikistan (TJ/TJK)\n- 764: Thailand (TH/THA)\n- 768: Togo (TG/TGO)\n- 772: Tokelau (TK/TKL)\n- 776: Tonga (TO/TON)\n- 780: Trinidad and Tobago (TT/TTO)\n- 784: United Arab Emirates (AE/ARE)\n- 788: Tunisia (TN/TUN)\n- 792: Turkey (TR/TUR)\n- 795: Turkmenistan (TM/TKM)\n- 796: Turks and Caicos Islands (TC/TCA)\n- 798: Tuvalu (TV/TUV)\n- 800: Uganda (UG/UGA)\n- 804: Ukraine (UA/UKR)\n- 807: Macedonia, the former Yugoslav Republic of (MK/MKD)\n- 818: Egypt (EG/EGY)\n- 826: United Kingdom (GB/GBR)\n- 831: Guernsey (GG/GGY)\n- 832: Jersey (JE/JEY)\n- 833: Isle of Man (IM/IMN)\n- 834: Tanzania, United Republic of (TZ/TZA)\n- 840: United States (US/USA)\n- 850: Virgin Islands, U.S. (VI/VIR)\n- 854: Burkina Faso (BF/BFA)\n- 858: Uruguay (UY/URY)\n- 860: Uzbekistan (UZ/UZB)\n- 862: Venezuela, Bolivarian Republic of (VE/VEN)\n- 876: Wallis and Futuna (WF/WLF)\n- 882: Samoa (WS/WSM)\n- 887: Yemen (YE/YEM)\n- 894: Zambia (ZM/ZMB)\n",
})

export const PaginationSchema = t.Object({
  total: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The total number of items',
      readOnly: true,
    }),
  ),
  count: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of items per page',
      readOnly: true,
    }),
  ),
  per_page: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of items per page',
      readOnly: true,
    }),
  ),
  current_page: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The current page number',
      readOnly: true,
    }),
  ),
  total_pages: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The total number of pages',
      readOnly: true,
    }),
  ),
  links: t.ReadonlyOptional(t.Object({}, { description: 'The pagination links', readOnly: true })),
})

export const MetaSchema = t.Object({ pagination: t.Optional(PaginationSchema) })

export const TaskRequestSchema = t.Object({
  description: t.String({
    example: 'Complete project documentation',
    description: 'Task description',
  }),
  client_id: t.Optional(
    t.String({ example: 'D2J234DFA', description: 'The hashed ID of the client' }),
  ),
  project_id: t.Optional(
    t.String({ example: 'P2J234DFA', description: 'The hashed ID of the project' }),
  ),
  time_log: t.Optional(t.String({ example: '2.5', description: 'Time logged for the task' })),
  status_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Status ID of the task' }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Custom value 1', description: 'Custom field value 1' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Custom value 2', description: 'Custom field value 2' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Custom value 3', description: 'Custom field value 3' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Custom value 4', description: 'Custom field value 4' }),
  ),
  is_deleted: t.Optional(t.Boolean({ example: false, description: 'Whether the task is deleted' })),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1640995200,
      description: 'Timestamp when task was archived',
    }),
  ),
  due_date: t.Optional(t.Date({ example: '2024-01-31', description: 'Due date for the task' })),
  estimated_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 7200,
      description: 'Estimated duration for the task in seconds',
    }),
  ),
  priority: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Priority level of the task' }),
  ),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const LocationRequestSchema = t.Object({
  name: t.Optional(t.String({ example: 'Warehouse A', description: 'The location name' })),
  address1: t.Optional(
    t.String({ example: '123 Business Street', description: 'The first line of the address' }),
  ),
  address2: t.Optional(
    t.String({ example: 'Suite 100', description: 'The second line of the address' }),
  ),
  city: t.Optional(t.String({ example: 'San Francisco', description: 'The city name' })),
  state: t.Optional(t.String({ example: 'CA', description: 'The state or region' })),
  postal_code: t.Optional(t.String({ example: '94107', description: 'The postal or zip code' })),
  country_id: t.Optional(
    t.String({ example: '840', description: 'The ID of the associated country' }),
  ),
  custom_value1: t.Optional(t.Union([t.String({ description: 'Custom field value 1' }), t.Null()])),
  custom_value2: t.Optional(t.Union([t.String({ description: 'Custom field value 2' }), t.Null()])),
  custom_value3: t.Optional(t.Union([t.String({ description: 'Custom field value 3' }), t.Null()])),
  custom_value4: t.Optional(t.Union([t.String({ description: 'Custom field value 4' }), t.Null()])),
  is_shipping_location: t.Optional(
    t.Boolean({ example: true, description: 'Indicates if this is a shipping location' }),
  ),
  assigned_user_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The assigned user hashed id' }),
  ),
  client_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The client hashed id' })),
  vendor_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The vendor hashed id' })),
})

export const InvoiceItemSchema = t.Object({
  quantity: t.Optional(
    t.Number({ example: 1, description: 'The quantity of the product offered for this line item' }),
  ),
  cost: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The cost of the product offered for this line item',
    }),
  ),
  product_key: t.Optional(
    t.String({
      example: 'Product key',
      description:
        'The product key of the product offered for this line item (Referred to as Product in the product tab)',
    }),
  ),
  tags: t.Optional(
    t.String({
      example: 'Retail,Priority Customer',
      description: 'A comma-separated snapshot of the product tag names for this line item',
    }),
  ),
  product_cost: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description:
        'The cost of the product offered for this line item (Referred to as Cost in the product tab)',
    }),
  ),
  notes: t.Optional(
    t.String({
      example: 'Item notes',
      description: 'The notes/description for the product offered for this line item',
    }),
  ),
  discount: t.Optional(
    t.Number({
      format: 'float',
      example: 5,
      description: 'The discount applied to the product offered for this line item',
    }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Indicates whether the discount applied to the product offered for this line item is a fixed amount or a percentage',
    }),
  ),
  is_optional: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Indicates whether this line item is an optional quote item that the client may select or decline',
    }),
  ),
  tax_name1: t.Optional(
    t.String({
      example: 'GST',
      description: 'The name of the first tax applied to the product offered for this line item',
    }),
  ),
  tax_rate1: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The rate of the first tax applied to the product offered for this line item',
    }),
  ),
  tax_name2: t.Optional(
    t.String({
      example: 'VAT',
      description: 'The name of the second tax applied to the product offered for this line item',
    }),
  ),
  tax_rate2: t.Optional(
    t.Number({
      format: 'float',
      example: 5,
      description: 'The rate of the second tax applied to the product offered for this line item',
    }),
  ),
  tax_name3: t.Optional(
    t.String({
      example: 'CA Sales Tax',
      description: 'The name of the third tax applied to the product offered for this line item',
    }),
  ),
  tax_rate3: t.Optional(
    t.Number({
      format: 'float',
      example: 3,
      description: 'The rate of the third tax applied to the product offered for this line item',
    }),
  ),
  sort_id: t.Optional(t.String({ example: '0', description: 'Deprecated', deprecated: true })),
  line_total: t.ReadonlyOptional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The total amount of the product offered for this line item',
      readOnly: true,
    }),
  ),
  gross_line_total: t.ReadonlyOptional(
    t.Number({
      format: 'float',
      example: 15,
      description: 'The total amount of the product offered for this line item before discounts',
      readOnly: true,
    }),
  ),
  tax_amount: t.ReadonlyOptional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The total amount of tax applied to the product offered for this line item',
      readOnly: true,
    }),
  ),
  custom_value1: t.Optional(
    t.String({
      example: 'Custom value 1',
      description: 'The first custom value of the product offered for this line item',
    }),
  ),
  custom_value2: t.Optional(
    t.String({
      example: 'Custom value 2',
      description: 'The second custom value of the product offered for this line item',
    }),
  ),
  custom_value3: t.Optional(
    t.String({
      example: 'Custom value 3',
      description: 'The third custom value of the product offered for this line item',
    }),
  ),
  custom_value4: t.Optional(
    t.String({
      example: 'Custom value 4',
      description: 'The fourth custom value of the product offered for this line item',
    }),
  ),
  type_id: t.Optional(
    t.String({
      example: '1',
      description:
        '1 = product, 2 = service, 3 unpaid gateway fee, 4 paid gateway fee, 5 late fee, 6 expense',
      default: '1',
    }),
  ),
  tax_id: t.Optional(
    t.String({
      example: '1',
      description:
        'The tax ID of the product: 1 product, 2 service, 3 digital, 4 shipping, 5 exempt, 5 reduced tax, 7 override, 8 zero rate, 9 reverse tax',
      default: '1',
    }),
  ),
  net_cost: t.ReadonlyOptional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The cost of the line item net of inclusive taxes',
      readOnly: true,
    }),
  ),
  date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The date of the line item, an empty string when not set',
    }),
  ),
  task_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description:
        'The hashed id of the task this line item was created from, an empty string when there is none',
    }),
  ),
  expense_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description:
        'The hashed id of the expense this line item was created from, an empty string when there is none',
    }),
  ),
  unit_code: t.Optional(
    t.String({
      example: 'C62',
      description: 'The UN/ECE Recommendation 20 unit code used in e-invoices',
      default: 'C62',
    }),
  ),
  income_account_id: t.Optional(
    t.String({
      example: '',
      description:
        'The id of the income account this line item is booked to in a connected accounting system such as QuickBooks, an empty string when not set',
    }),
  ),
})

export const QuoteRequestSchema = t.Object({
  client_id: t.String({ example: 'D2J234DFA', description: 'The hashed ID of the client' }),
  date: t.Optional(t.Date({ example: '2024-01-01', description: 'Quote date' })),
  due_date: t.Optional(t.Date({ example: '2024-01-31', description: 'Due date for the quote' })),
  private_notes: t.Optional(
    t.String({
      example: 'Internal notes about this quote',
      description: 'Private notes for the quote',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'Thank you for your business!',
      description: 'Public notes for the quote',
    }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Custom value 1', description: 'Custom field value 1' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Custom value 2', description: 'Custom field value 2' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Custom value 3', description: 'Custom field value 3' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Custom value 4', description: 'Custom field value 4' }),
  ),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the quote',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const ErrorSchema = t.Object({
  message: t.Optional(
    t.String({ example: 'Unexpected error', description: 'Something terrible went wrong' }),
  ),
  code: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 500,
      description: 'The HTTP error code, ie 5xx 4xx',
    }),
  ),
})

export const ClientGatewayTokenSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the client gateway token',
      readOnly: true,
    }),
  ),
  token: t.Optional(t.String({ example: '2', description: 'The payment token' })),
  company_gateway_id: t.Optional(
    t.String({ example: '2', description: 'The hashed id of the company gateway' }),
  ),
  is_default: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag determining if the token is the default payment method',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the client gateway token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the client gateway token was created, as a Unix timestamp in seconds',
    }),
  ),
  gateway_customer_reference: t.Optional(
    t.String({
      description:
        'The id of the customer at the payment gateway, for example a Stripe customer id (cus_...)',
    }),
  ),
  gateway_type_id: t.Optional(
    t.String({ description: 'The gateway type id, for example 1 for credit card' }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ description: 'Whether the client gateway token has been deleted' }),
  ),
  meta: t.Optional(
    t.Object(
      {},
      {
        description:
          'Details of the payment method, such as the card brand, last 4 digits and expiry',
      },
    ),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the client gateway token was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export const ClientGatewayTokenRequestSchema = t.Intersect(
  [
    ClientGatewayTokenSchema,
    t.Object({
      client_id: t.Optional(t.String({ example: '2', description: 'The hashed_id of the client' })),
      routing_number: t.Optional(
        t.String({ example: '2', description: 'THe bank account routing number' }),
      ),
    }),
  ],
  {
    description:
      'The client gateway token fields a request can send: the ClientGatewayToken fields, plus inputs the API accepts but does not return',
  },
)

export const ExpenseCategorySchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The expense hashed id', readOnly: true }),
  ),
  name: t.Optional(t.String({ example: 'Accounting', description: 'The expense category name' })),
  user_id: t.Optional(t.String({ example: 'XS987sD', description: 'The user hashed id' })),
  is_deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag determining whether the expense category has been deleted',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'The updated at timestamp' }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'The created at timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  color: t.Optional(t.String({ description: 'The colour of the category as a hex code' })),
})

export const ClientContactSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed if of the contact',
      readOnly: true,
    }),
  ),
  first_name: t.Optional(
    t.String({ example: 'John', description: 'The first name of the contact' }),
  ),
  last_name: t.Optional(t.String({ example: 'Doe', description: 'The last name of the contact' })),
  phone: t.Optional(
    t.String({ example: '555-152-4524', description: 'The phone number of the contact' }),
  ),
  custom_value1: t.Optional(t.String({ example: '', description: 'A Custom field value' })),
  custom_value2: t.Optional(t.String({ example: '', description: 'A Custom field value' })),
  custom_value3: t.Optional(t.String({ example: '', description: 'A Custom field value' })),
  custom_value4: t.Optional(t.String({ example: '', description: 'A Custom field value' })),
  email: t.Optional(t.String({ example: '', description: 'The email of the contact' })),
  password: t.Optional(
    t.String({ example: '*****', description: 'The hashed password of the contact' }),
  ),
  contact_key: t.ReadonlyOptional(
    t.String({
      example: 'JD0X52bkfZlJRiroCJ0tcSiAjsJTntZ5uqKdiZ0a',
      description: 'A unique identifier for the contact',
      readOnly: true,
    }),
  ),
  is_primary: t.Optional(
    t.Boolean({
      example: true,
      description: 'Defines is this contact is the primary contact for the client',
    }),
  ),
  is_locked: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean value defines if the contact has been locked out.',
    }),
  ),
  send_email: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean value determines is this contact should receive emails',
    }),
  ),
  cc_only: t.Optional(
    t.Boolean({
      example: false,
      description:
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
    }),
  ),
  can_sign: t.Optional(
    t.Boolean({
      example: false,
      description:
        'When true this contact is permitted to electronically sign invitations (invoices, quotes, credits, purchase orders, recurring invoices).',
    }),
  ),
  last_login: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  link: t.Optional(t.String({ description: 'The client portal login link of the contact' })),
})

export const ClientSettingsSchema = t.Object({
  currency_id: t.String({ example: '1', description: 'The default currency id' }),
  timezone_id: t.Optional(t.String({ example: '15', description: 'The timezone id' })),
  date_format_id: t.Optional(t.String({ example: '15', description: 'The date format id' })),
  military_time: t.Optional(t.Boolean({ example: true, description: 'Toggles 12/24 hour time' })),
  language_id: t.Optional(t.String({ example: '1', description: 'The language id' })),
  show_currency_code: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether the currency symbol or code is shown',
    }),
  ),
  payment_terms: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        '-1 sets no payment term, 0 sets payment due immediately, positive integers indicates payment terms in days',
    }),
  ),
  company_gateway_ids: t.Optional(
    t.String({ example: '1,2,3,4', description: 'A commad separate list of available gateways' }),
  ),
  custom_value1: t.Optional(t.String({ example: 'Custom Label', description: 'A Custom Label' })),
  custom_value2: t.Optional(t.String({ example: 'Custom Label', description: 'A Custom Label' })),
  custom_value3: t.Optional(t.String({ example: 'Custom Label', description: 'A Custom Label' })),
  custom_value4: t.Optional(t.String({ example: 'Custom Label', description: 'A Custom Label' })),
  default_task_rate: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The default task rate' }),
  ),
  send_reminders: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether reminders are sent' }),
  ),
  enable_client_portal_tasks: t.Optional(
    t.Boolean({ example: true, description: 'Show/hide the tasks panel in the client portal' }),
  ),
  email_style: t.Optional(
    t.String({ example: 'light', description: 'options include plain,light,dark,custom' }),
  ),
  reply_to_email: t.Optional(
    t.String({ example: 'email@gmail.com', description: 'The reply to email address' }),
  ),
  bcc_email: t.Optional(
    t.String({
      example: 'email@gmail.com, contact@gmail.com',
      description: 'A comma separate list of BCC emails',
    }),
  ),
  pdf_email_attachment: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether to attach PDF as attachment' }),
  ),
  ubl_email_attachment: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether to attach UBL as attachment' }),
  ),
  email_style_custom: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The custom template' }),
  ),
  counter_number_applied: t.Optional(
    t.String({
      example: 'when_sent',
      description:
        'enum when the invoice number counter is set, ie when_saved, when_sent, when_paid',
    }),
  ),
  quote_number_applied: t.Optional(
    t.String({
      example: 'when_sent',
      description: 'enum when the quote number counter is set, ie when_saved, when_sent',
    }),
  ),
  custom_message_dashboard: t.Optional(
    t.String({
      example: 'Please pay invoices immediately',
      description: 'A custom message which is displayed on the dashboard',
    }),
  ),
  custom_message_unpaid_invoice: t.Optional(
    t.String({
      example: 'Please pay invoices immediately',
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
    }),
  ),
  custom_message_paid_invoice: t.Optional(
    t.String({
      example: 'Thanks for paying this invoice!',
      description:
        'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
    }),
  ),
  custom_message_unapproved_quote: t.Optional(
    t.String({
      example: 'Please approve quote',
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
    }),
  ),
  lock_invoices: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether invoices are locked once sent and cannot be modified further',
    }),
  ),
  auto_archive_invoice: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether a invoice is archived immediately following payment',
    }),
  ),
  auto_archive_quote: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether a quote is archived after being converted to a invoice',
    }),
  ),
  auto_convert_quote: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether a quote is converted to a invoice when approved',
    }),
  ),
  inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining whether inclusive or exclusive taxes are used',
    }),
  ),
  task_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the task number pattern',
    }),
  ),
  task_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for tasks',
    }),
  ),
  reminder_send_time: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 32400,
      description: 'Time from UTC +0 when the email will be sent to the client',
    }),
  ),
  expense_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the expense number pattern',
    }),
  ),
  expense_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for expenses',
    }),
  ),
  vendor_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the vendor number pattern',
    }),
  ),
  vendor_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for vendors',
    }),
  ),
  ticket_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the ticket number pattern',
    }),
  ),
  ticket_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for tickets',
    }),
  ),
  payment_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the payment number pattern',
    }),
  ),
  payment_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for payments',
    }),
  ),
  invoice_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the invoice number pattern',
    }),
  ),
  invoice_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for invoices',
    }),
  ),
  quote_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the quote number pattern',
    }),
  ),
  quote_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for quotes',
    }),
  ),
  client_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the client number pattern',
    }),
  ),
  client_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for clients',
    }),
  ),
  credit_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the credit number pattern',
    }),
  ),
  credit_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for credits',
    }),
  ),
  reset_counter_frequency_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'CONSTANT which is used to apply the frequency which the counters are reset',
    }),
  ),
  reset_counter_date: t.Optional(
    t.String({
      example: '2019-01-01',
      description: 'The explicit date which is used to reset counters',
    }),
  ),
  counter_padding: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Pads the counter with leading zeros',
    }),
  ),
  shared_invoice_quote_counter: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flags whether to share the counter for invoices and quotes',
    }),
  ),
  invoice_terms: t.Optional(
    t.String({ example: 'Invoice Terms are...', description: 'The default invoice terms' }),
  ),
  quote_terms: t.Optional(
    t.String({ example: 'Quote Terms are...', description: 'The default quote terms' }),
  ),
  invoice_taxes: t.Optional(
    t.Number({ example: 1, description: 'Taxes can be applied to the invoice' }),
  ),
  invoice_design_id: t.Optional(
    t.String({ example: '1', description: 'The default design id (invoice, quote etc)' }),
  ),
  quote_design_id: t.Optional(
    t.String({ example: '1', description: 'The default design id (invoice, quote etc)' }),
  ),
  invoice_footer: t.Optional(t.String({ example: '1', description: 'The default invoice footer' })),
  invoice_labels: t.Optional(
    t.String({ example: '1', description: 'JSON string of invoice labels' }),
  ),
  tax_rate1: t.Optional(t.Number({ example: 10, description: 'The tax rate (float)' })),
  tax_name1: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  tax_rate2: t.Optional(t.Number({ example: 10, description: 'The tax rate (float)' })),
  tax_name2: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  tax_rate3: t.Optional(t.Number({ example: 10, description: 'The tax rate (float)' })),
  tax_name3: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  payment_type_id: t.Optional(
    t.String({ example: '1', description: 'The default payment type id' }),
  ),
  email_sending_method: t.Optional(
    t.String({
      example: 'default',
      description: 'The email driver to use to send email, options include default, gmail',
    }),
  ),
  gmail_sending_user_id: t.Optional(
    t.String({
      example: 'F76sd34D',
      description: 'The hashed_id of the user account to send email from',
    }),
  ),
  email_subject_invoice: t.Optional(t.String({ example: 'Your Invoice Subject', description: '' })),
  email_subject_quote: t.Optional(t.String({ example: 'Your Quote Subject', description: '' })),
  email_subject_payment: t.Optional(t.String({ example: 'Your Payment Subject', description: '' })),
  email_template_invoice: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for invoice emails' }),
  ),
  email_template_quote: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for quote emails' }),
  ),
  email_template_payment: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for payment emails' }),
  ),
  email_subject_reminder1: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Email subject for Reminder' }),
  ),
  email_subject_reminder2: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Email subject for Reminder' }),
  ),
  email_subject_reminder3: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Email subject for Reminder' }),
  ),
  email_subject_reminder_endless: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Email subject for endless reminders' }),
  ),
  email_template_reminder1: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for Reminder 1' }),
  ),
  email_template_reminder2: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for Reminder 2' }),
  ),
  email_template_reminder3: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for Reminder 3' }),
  ),
  email_template_reminder_endless: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for enless reminders' }),
  ),
  show_accept_invoice_terms: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether the terms dialogue is shown to the client',
    }),
  ),
  show_accept_quote_terms: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether the terms dialogue is shown to the client',
    }),
  ),
  require_invoice_signature: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether a invoice signature is required' }),
  ),
  require_quote_signature: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether a quote signature is required' }),
  ),
  name: t.Optional(t.String({ example: 'Acme Co', description: 'The company name' })),
  company_logo: t.Optional(t.Object({}, { example: {}, description: 'The company logo file' })),
  website: t.Optional(
    t.String({ example: 'https://www.acme.com', description: 'The company website URL' }),
  ),
  address1: t.Optional(
    t.String({ example: 'Suite 888', description: 'The company address line 1' }),
  ),
  address2: t.Optional(
    t.String({ example: '5 Jimbo Way', description: 'The company address line 2' }),
  ),
  city: t.Optional(t.String({ example: 'Sydney', description: 'The company city' })),
  state: t.Optional(t.String({ example: 'Florisa', description: 'The company state' })),
  postal_code: t.Optional(
    t.String({ example: '90210', description: 'The company zip/postal code' }),
  ),
  phone: t.Optional(t.String({ example: '555-213-3948', description: 'The company phone' })),
  email: t.Optional(t.String({ example: 'joe@acme.co', description: 'The company email' })),
  country_id: t.Optional(t.String({ example: '1', description: 'The country ID' })),
  vat_number: t.Optional(
    t.String({ example: '32 120 377 720', description: 'The company VAT/TAX ID number' }),
  ),
  page_size: t.Optional(t.String({ example: 'A4', description: 'The default page size' })),
  font_size: t.Optional(t.Number({ example: 9, description: 'The font size' })),
  primary_font: t.Optional(t.String({ example: 'roboto', description: 'The primary font' })),
  secondary_font: t.Optional(t.String({ example: 'roboto', description: 'The secondary font' })),
  hide_paid_to_date: t.Optional(
    t.Boolean({ example: false, description: 'Flags whether to hide the paid to date field' }),
  ),
  embed_documents: t.Optional(
    t.Boolean({ example: false, description: 'Toggled whether to embed documents in the PDF' }),
  ),
  all_pages_header: t.Optional(
    t.Boolean({ example: false, description: 'The header for the PDF' }),
  ),
  all_pages_footer: t.Optional(
    t.Boolean({ example: false, description: 'The footer for the PDF' }),
  ),
  document_email_attachment: t.Optional(
    t.Boolean({ example: false, description: 'Toggles whether to attach documents in the email' }),
  ),
  enable_client_portal_password: t.Optional(
    t.Boolean({ example: false, description: 'Toggles password protection of the client portal' }),
  ),
  enable_email_markup: t.Optional(
    t.Boolean({ example: false, description: 'Toggles the use of markdown in emails' }),
  ),
  enable_client_portal_dashboard: t.Optional(
    t.Boolean({
      example: false,
      description: 'Toggles whether the client dashboard is shown in the client portal',
    }),
  ),
  enable_client_portal: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Toggles whether the entire client portal is displayed to the client, or only the context',
    }),
  ),
  email_template_statement: t.Optional(
    t.String({ example: 'template matter', description: 'The body of the email for statements' }),
  ),
  email_subject_statement: t.Optional(
    t.String({ example: 'subject matter', description: 'The subject of the email for statements' }),
  ),
  signature_on_pdf: t.Optional(
    t.Boolean({
      example: false,
      description: 'Toggles whether the signature (if available) is displayed on the PDF',
    }),
  ),
  quote_footer: t.Optional(
    t.String({ example: 'the quote footer', description: 'The default quote footer' }),
  ),
  email_subject_custom1: t.Optional(
    t.String({ example: 'Custom Subject 1', description: 'Custom reminder template subject' }),
  ),
  email_subject_custom2: t.Optional(
    t.String({ example: 'Custom Subject 2', description: 'Custom reminder template subject' }),
  ),
  email_subject_custom3: t.Optional(
    t.String({ example: 'Custom Subject 3', description: 'Custom reminder template subject' }),
  ),
  email_template_custom1: t.Optional(
    t.String({ example: '<HTML>', description: 'Custom reminder template body' }),
  ),
  email_template_custom2: t.Optional(
    t.String({ example: '<HTML>', description: 'Custom reminder template body' }),
  ),
  email_template_custom3: t.Optional(
    t.String({ example: '<HTML>', description: 'Custom reminder template body' }),
  ),
  enable_reminder1: t.Optional(
    t.Boolean({ example: false, description: 'Toggles whether this reminder is enabled' }),
  ),
  enable_reminder2: t.Optional(
    t.Boolean({ example: false, description: 'Toggles whether this reminder is enabled' }),
  ),
  enable_reminder3: t.Optional(
    t.Boolean({ example: false, description: 'Toggles whether this reminder is enabled' }),
  ),
  num_days_reminder1: t.Optional(t.Number({ example: 9, description: 'The Reminder interval' })),
  num_days_reminder2: t.Optional(t.Number({ example: 9, description: 'The Reminder interval' })),
  num_days_reminder3: t.Optional(t.Number({ example: 9, description: 'The Reminder interval' })),
  schedule_reminder1: t.Optional(
    t.String({
      example: 'after_invoice_date',
      description: '(enum: after_invoice_date, before_due_date, after_due_date)',
    }),
  ),
  schedule_reminder2: t.Optional(
    t.String({
      example: 'after_invoice_date',
      description: '(enum: after_invoice_date, before_due_date, after_due_date)',
    }),
  ),
  schedule_reminder3: t.Optional(
    t.String({
      example: 'after_invoice_date',
      description: '(enum: after_invoice_date, before_due_date, after_due_date)',
    }),
  ),
  late_fee_amount1: t.Optional(
    t.Number({ example: 10, description: 'The late fee amount for reminder 1' }),
  ),
  late_fee_amount2: t.Optional(
    t.Number({ example: 20, description: 'The late fee amount for reminder 2' }),
  ),
  late_fee_amount3: t.Optional(
    t.Number({ example: 100, description: 'The late fee amount for reminder 2' }),
  ),
  endless_reminder_frequency_id: t.Optional(
    t.String({ example: '1', description: 'The frequency id of the endless reminder' }),
  ),
  client_online_payment_notification: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if a client should receive the notification for a online payment',
    }),
  ),
  client_manual_payment_notification: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Determines if a client should receive the notification for a manually entered payment',
    }),
  ),
  enable_e_invoice: t.Optional(
    t.Boolean({ example: false, description: 'Determines if e-invoicing is enabled' }),
  ),
  default_expense_payment_type_id: t.Optional(
    t.String({ example: '0', description: 'The default payment type for expenses' }),
  ),
  e_invoice_type: t.Optional(t.String({ example: 'EN16931', description: 'The e-invoice type' })),
  mailgun_endpoint: t.Optional(
    t.String({
      example: 'api.mailgun.net or api.eu.mailgun.net',
      description: 'The mailgun endpoint - used to determine whether US or EU endpoints are used',
    }),
  ),
  client_initiated_payments: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if clients can initiate payments directly from the client portal',
    }),
  ),
  client_initiated_payments_minimum: t.Optional(
    t.Number({ example: 10, description: 'The minimum amount a client can pay' }),
  ),
  sync_invoice_quote_columns: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
    }),
  ),
  show_task_item_description: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if the task item description is shown on the invoice',
    }),
  ),
  allow_billable_task_items: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if task items can be marked as billable',
    }),
  ),
  accept_client_input_quote_approval: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Determines if clients can approve quotes and also pass through a PO Number reference',
    }),
  ),
  custom_sending_email: t.Optional(
    t.String({
      example: 'bob@gmail.com',
      description:
        'When using Mailgun or Postmark, the FROM email address can be customized using this setting.',
    }),
  ),
  show_paid_stamp: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if the PAID stamp is shown on the invoice',
    }),
  ),
  show_shipping_address: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if the shipping address is shown on the invoice',
    }),
  ),
  company_logo_size: t.Optional(
    t.Number({
      example: 100,
      description: 'The size of the company logo on the PDF - percentage value between 0 and 100',
    }),
  ),
  show_email_footer: t.Optional(
    t.Boolean({ example: false, description: 'Determines if the email footer is shown on emails' }),
  ),
  email_alignment: t.Optional(
    t.String({
      example: 'left',
      description: 'The alignment of the email body text, options include left / center / right',
    }),
  ),
  auto_bill_standard_invoices: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Determines if standard invoices are automatically billed when they are created or due',
    }),
  ),
  postmark_secret: t.Optional(
    t.String({ example: '123456', description: 'The Postmark secret API key' }),
  ),
  mailgun_secret: t.Optional(
    t.String({ example: '123456', description: 'The Mailgun secret API key' }),
  ),
  mailgun_domain: t.Optional(
    t.String({ example: 'sandbox123456.mailgun.org', description: 'The Mailgun domain' }),
  ),
  send_email_on_mark_paid: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if an email is sent when an invoice is marked as paid',
    }),
  ),
  vendor_portal_enable_uploads: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if vendors can upload files to the portal',
    }),
  ),
  besr_id: t.Optional(t.String({ example: '123456', description: 'The BESR ID' })),
  qr_iban: t.Optional(t.String({ example: 'CH123456', description: 'The IBAN for the QR code' })),
  email_subject_purchase_order: t.Optional(
    t.String({ example: 'Purchase Order', description: 'The email subject for purchase orders' }),
  ),
  email_template_purchase_order: t.Optional(
    t.String({
      example: 'Please see attached your purchase order.',
      description: 'The email template for purchase orders',
    }),
  ),
  require_purchase_order_signature: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if a signature is required on purchase orders',
    }),
  ),
  purchase_order_public_notes: t.Optional(
    t.String({
      example: 'Please see attached your purchase order.',
      description: 'The public notes for purchase orders',
    }),
  ),
  purchase_order_terms: t.Optional(
    t.String({
      example: 'Please see attached your purchase order.',
      description: 'The terms for purchase orders',
    }),
  ),
  purchase_order_footer: t.Optional(
    t.String({
      example: 'Please see attached your purchase order.',
      description: 'The footer for purchase orders',
    }),
  ),
  purchase_order_design_id: t.Optional(
    t.String({ example: 'hd677df', description: 'The design id for purchase orders' }),
  ),
  purchase_order_number_pattern: t.Optional(
    t.String({ example: 'PO-000000', description: 'The pattern for purchase order numbers' }),
  ),
  purchase_order_number_counter: t.Optional(
    t.Number({ example: 1, description: 'The counter for purchase order numbers' }),
  ),
  page_numbering_alignment: t.Optional(
    t.String({
      example: 'left',
      description: 'The alignment for page numbering: options include left / center / right',
    }),
  ),
  page_numbering: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if page numbering is enabled on Document PDFs',
    }),
  ),
  auto_archive_invoice_cancelled: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if invoices are automatically archived when they are cancelled',
    }),
  ),
  email_from_name: t.Optional(
    t.String({
      example: 'Bob Smith',
      description: 'The FROM name for emails when using Custom emailers',
    }),
  ),
  show_all_tasks_client_portal: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if all tasks are shown on the client portal',
    }),
  ),
  entity_send_time: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 9,
      description:
        'The time that emails are sent. The time is localized to the clients locale, integer values from 1 - 24',
    }),
  ),
  shared_invoice_credit_counter: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if the invoice and credit counter are shared',
    }),
  ),
  reply_to_name: t.Optional(
    t.String({ example: 'Bob Smith', description: 'The reply to name for emails' }),
  ),
  hide_empty_columns_on_pdf: t.Optional(
    t.Boolean({ example: false, description: 'Determines if empty columns are hidden on PDFs' }),
  ),
  enable_reminder_endless: t.Optional(
    t.Boolean({ example: false, description: 'Determines if endless reminders are enabled' }),
  ),
  use_credits_payment: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if credits can be used as a payment method',
    }),
  ),
  recurring_invoice_number_pattern: t.Optional(
    t.String({ example: 'R-000000', description: 'The pattern for recurring invoice numbers' }),
  ),
  recurring_invoice_number_counter: t.Optional(
    t.Number({ example: 1, description: 'The counter for recurring invoice numbers' }),
  ),
  client_portal_under_payment_minimum: t.Optional(
    t.Number({ example: 10, description: 'The minimum payment payment' }),
  ),
  auto_bill_date: t.Optional(
    t.String({
      example: 'on_send_date',
      description:
        'Determines when the invoices are auto billed, options are on_send_date (when the invoice is sent) or on_due_date (when the invoice is due))',
    }),
  ),
  primary_color: t.Optional(
    t.String({
      example: '#ffffff',
      description: 'The primary color for the client portal / document highlights',
    }),
  ),
  secondary_color: t.Optional(
    t.String({
      example: '#ffffff',
      description: 'The secondary color for the client portal / document highlights',
    }),
  ),
  client_portal_allow_under_payment: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if clients can pay invoices under the invoice amount due',
    }),
  ),
  client_portal_allow_over_payment: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if clients can pay invoices over the invoice amount',
    }),
  ),
  auto_bill: t.Optional(
    t.String({
      example: 'off',
      description:
        'Determines how autobilling is applied for recurring invoices. off (no auto billed), always (always auto bill), optin (The user must opt in to auto billing), optout (The user must opt out of auto billing',
    }),
  ),
  client_portal_terms: t.Optional(
    t.String({
      example: 'Please see attached your invoice.',
      description: 'The terms which are displayed on the client portal',
    }),
  ),
  client_portal_privacy_policy: t.Optional(
    t.String({
      example: 'These are the terms of use for using the client portal.',
      description: 'The privacy policy which is displayed on the client portal',
    }),
  ),
  client_can_register: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if clients can register on the client portal',
    }),
  ),
  portal_design_id: t.Optional(
    t.String({ example: 'hd677df', description: 'The design id for the client portal' }),
  ),
  late_fee_endless_percent: t.Optional(
    t.Number({ example: 10, description: 'The late fee percentage for endless late fees' }),
  ),
  late_fee_endless_amount: t.Optional(
    t.Number({ example: 10, description: 'The late fee amount for endless late fees' }),
  ),
  auto_email_invoice: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if invoices are automatically emailed when they are created',
    }),
  ),
  email_signature: t.Optional(
    t.String({ example: 'Bob Smith', description: 'The email signature for emails' }),
  ),
  global_tag_inheritance: t.Optional(
    t.Boolean({
      example: false,
      description:
        'When true, newly created records inherit matching global tags from related records',
    }),
  ),
  documents_public_by_default: t.Optional(
    t.Boolean({
      example: true,
      description: 'When true, newly uploaded documents are public by default',
    }),
  ),
  hidden_payment_types: t.Optional(
    t.String({
      example: '3,25',
      description: 'Comma separated payment type ids hidden from the manual payment type pickers',
    }),
  ),
  france_reporting_enabled: t.Optional(
    t.Boolean({
      example: false,
      description: 'When true, French tax reporting extras are enabled',
    }),
  ),
  france_reporting_schedule: t.Optional(
    t.String({
      example: 'ten_day',
      description: 'The French reporting schedule. ten_day or monthly',
    }),
  ),
  entity: t.Optional(
    t.String({
      description: 'The class of the entity the settings belong to, App\\Models\\Client',
    }),
  ),
  industry_id: t.Optional(
    t.String({
      description:
        "Not used: a client's industry is stored in the client's own industry_id field. Kept in the settings for compatibility and usually empty",
    }),
  ),
  size_id: t.Optional(
    t.String({
      description:
        "Not used: a client's size is stored in the client's own size_id field. Kept in the settings for compatibility and usually empty",
    }),
  ),
})

export const TagAssignmentSchema = t.Object(
  {
    id: t.String({ example: 'Opnel5aKBz', description: 'The hashed tag id' }),
    name: t.String({ example: 'Urgent', description: 'The tag name' }),
    color: t.Optional(
      t.Union([
        t.String({
          example: '#FF0000',
          description: 'The tag color as a hex value, or null when unset',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A tag assigned to an entity.' },
)

export const ClientSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the client',
      readOnly: true,
    }),
  ),
  contacts: t.Optional(t.Array(ClientContactSchema)),
  user_id: t.ReadonlyOptional(
    t.String({
      example: 'Ua6Rw4pVbS',
      description: 'The unique identifier of the user who created the client',
      readOnly: true,
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({
      example: 'Ua6Rw4pVbS',
      description: 'The unique identifier of the user who has been assigned the client',
    }),
  ),
  name: t.Optional(
    t.String({
      example: "Jim's Housekeeping",
      description: 'The name of the client company or organization',
    }),
  ),
  website: t.Optional(
    t.String({
      example: 'https://www.jims-housekeeping.com',
      description: 'The website URL of the client company or organization',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'Client prefers email communication over phone calls',
      description: 'Notes that are only visible to the user who created the client',
    }),
  ),
  client_hash: t.ReadonlyOptional(
    t.String({
      example: 'asdfkjhk342hjhbfdvmnfb1',
      description: 'A unique hash value for the client',
      readOnly: true,
    }),
  ),
  industry_id: t.Optional(
    t.String({
      example: '5',
      description: 'The unique identifier of the industry the client operates in',
    }),
  ),
  size_id: t.Optional(
    t.String({
      example: '2',
      description:
        'The unique identifier for the size category of the client company or organization',
    }),
  ),
  address1: t.Optional(
    t.String({ example: '123 Main St', description: "First line of the client's address" }),
  ),
  address2: t.Optional(
    t.String({ example: 'Apt 4B', description: "Second line of the client's address, if needed" }),
  ),
  city: t.Optional(
    t.String({ example: 'Beverly Hills', description: 'The city the client is located in' }),
  ),
  state: t.Optional(
    t.String({
      example: 'California',
      description: 'The state, province, or locality the client is located in',
    }),
  ),
  postal_code: t.Optional(
    t.String({ example: '90210', description: 'The postal code or ZIP code of the client' }),
  ),
  phone: t.Optional(
    t.String({ example: '555-3434-3434', description: "The client's phone number" }),
  ),
  country_id: t.Optional(
    t.String({
      example: '1',
      description:
        "The unique identifier of the client's country, as a string (see CountryType for the values)",
    }),
  ),
  custom_value1: t.Optional(
    t.String({
      example: 'Preferred contact: Email',
      description: 'A custom field for storing additional information',
    }),
  ),
  custom_value2: t.Optional(
    t.String({
      example: 'Account manager: John Doe',
      description: 'A custom field for storing additional information',
    }),
  ),
  custom_value3: t.Optional(
    t.String({
      example: 'VIP client: Yes',
      description: 'A custom field for storing additional information',
    }),
  ),
  custom_value4: t.Optional(
    t.String({
      example: 'Annual contract value: $50,000',
      description: 'A custom field for storing additional information',
    }),
  ),
  vat_number: t.Optional(
    t.String({
      example: 'VAT123456',
      description: "The client's VAT (Value Added Tax) number, if applicable",
    }),
  ),
  id_number: t.Optional(
    t.String({
      description:
        'A unique identification number for the client, such as a tax ID or business registration number',
    }),
  ),
  number: t.Optional(
    t.String({
      example: 'CL-0001',
      description:
        'A system-assigned unique number for the client, typically used for invoicing purposes',
    }),
  ),
  shipping_address1: t.Optional(
    t.String({
      example: '5 Wallaby Way',
      description: "First line of the client's shipping address",
    }),
  ),
  shipping_address2: t.Optional(
    t.String({
      example: 'Suite 5',
      description: "Second line of the client's shipping address, if needed",
    }),
  ),
  shipping_city: t.Optional(
    t.String({ example: 'Perth', description: "The city of the client's shipping address" }),
  ),
  shipping_state: t.Optional(
    t.String({
      example: 'Western Australia',
      description: "The state, province, or locality of the client's shipping address",
    }),
  ),
  shipping_postal_code: t.Optional(
    t.String({
      example: '6110',
      description: "The postal code or ZIP code of the client's shipping address",
    }),
  ),
  shipping_country_id: t.Optional(
    t.String({
      example: '4',
      description: "The unique identifier of the country for the client's shipping address",
    }),
  ),
  is_deleted: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description: 'A boolean value indicating whether the client has been deleted or not',
      readOnly: true,
    }),
  ),
  balance: t.ReadonlyOptional(
    t.Number({
      format: 'float',
      example: 500,
      description: 'The outstanding balance the client owes',
      readOnly: true,
    }),
  ),
  paid_to_date: t.ReadonlyOptional(
    t.Number({
      format: 'float',
      example: 2000,
      description: 'The total amount the client has paid to date',
      readOnly: true,
    }),
  ),
  credit_balance: t.ReadonlyOptional(
    t.Number({
      format: 'float',
      example: 100,
      description: 'The available credit balance for the client to use on future purchases',
      readOnly: true,
    }),
  ),
  last_login: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1628686031,
      description: "The timestamp of the client's last login",
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1617629031,
      description: 'The timestamp when the client was created',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1628445631,
      description: 'The timestamp when the client was last updated',
      readOnly: true,
    }),
  ),
  group_settings_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The group settings assigned to the client' }),
  ),
  routing_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz3489-dfkiu-2239-sdsd',
      description: 'The routing address id for e-invoicing for this client',
    }),
  ),
  is_tax_exempt: t.Optional(
    t.Boolean({
      example: false,
      description: 'Flag which defines if the client is exempt from taxes',
    }),
  ),
  has_valid_vat_number: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description: 'Flag which defines if the client has a valid VAT number',
      readOnly: true,
    }),
  ),
  payment_balance: t.ReadonlyOptional(
    t.Number({
      example: 100,
      description:
        'Defines the payment balance the client has on file (pre payments / over payments / unapplied amounts)',
      readOnly: true,
    }),
  ),
  settings: t.Optional(ClientSettingsSchema),
  classification: t.Optional(
    t.String({
      example: 'VIP',
      description: 'Classification or category label for organizational purposes',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'These are public notes visible to clients',
      description: 'Notes that are visible to the client',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description:
        'When the client was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      readOnly: true,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      example: 'Acme Inc',
      description: 'The calculated display name of the client',
      readOnly: true,
    }),
  ),
  tax_info: t.Optional(t.Object({}, { description: 'Calculated tax data for this entity' })),
  e_invoice: t.Optional(t.Object({}, { description: 'E-invoice configuration and data' })),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the client' }),
  ),
  gateway_tokens: t.Optional(
    t.Array(t.Object({}), { description: 'The saved payment methods of the client' }),
  ),
  locations: t.Optional(
    t.Array(t.Object({}), { description: 'The additional addresses of the client' }),
  ),
})

export const QuoteSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique hashed identifier for the quote',
      readOnly: true,
    }),
  ),
  user_id: t.Optional(
    t.String({
      example: '',
      description: 'The unique hashed identifier for the user who created the quote',
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({
      example: '',
      description: 'The unique hashed identifier for the user assigned to the quote',
    }),
  ),
  client_id: t.Optional(
    t.String({
      example: '',
      description: 'The unique hashed identifier for the client associated with the quote',
    }),
  ),
  status_id: t.Optional(
    t.String({
      example: '',
      description: 'The status of the quote represented by a unique identifier',
    }),
  ),
  number: t.Optional(
    t.String({
      example: 'QUOTE_101',
      description: 'The unique alpha-numeric quote number for the quote per company',
    }),
  ),
  po_number: t.Optional(
    t.String({
      example: 'PO-1234',
      description: 'The purchase order number associated with the quote',
    }),
  ),
  terms: t.Optional(
    t.String({
      example: 'These are some quote terms. Valid for 14 days.',
      description: 'The terms and conditions for the quote',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'These are public notes which the client may see',
      description: 'Publicly visible notes associated with the quote',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'These are private notes, not to be disclosed to the client',
      description: 'Privately visible notes associated with the quote, not disclosed to the client',
    }),
  ),
  footer: t.Optional(
    t.String({
      example: 'The text goes in the footer of the quote',
      description: 'The footer text of the quote',
    }),
  ),
  custom_value1: t.Optional(
    t.String({
      example: 'A custom value',
      description: 'First custom value field for additional information',
    }),
  ),
  custom_value2: t.Optional(
    t.String({
      example: 'A custom value',
      description: 'Second custom value field for additional information',
    }),
  ),
  custom_value3: t.Optional(
    t.String({
      example: 'A custom value',
      description: 'Third custom value field for additional information',
    }),
  ),
  custom_value4: t.Optional(
    t.String({
      example: 'A custom value',
      description: 'Fourth custom value field for additional information',
    }),
  ),
  tax_name1: t.Optional(
    t.String({ example: 'GST', description: 'The name of the first tax applied to the quote' }),
  ),
  tax_name2: t.Optional(
    t.String({ example: 'VAT', description: 'The name of the second tax applied to the quote' }),
  ),
  tax_rate1: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The rate of the first tax applied to the quote',
    }),
  ),
  tax_rate2: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The rate of the second tax applied to the quote',
    }),
  ),
  tax_name3: t.Optional(
    t.String({ example: '', description: 'The name of the third tax applied to the quote' }),
  ),
  tax_rate3: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The rate of the third tax applied to the quote',
    }),
  ),
  total_taxes: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The total amount of taxes for the quote',
    }),
  ),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the quote',
    }),
  ),
  amount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The total amount of the quote before taxes and discounts',
    }),
  ),
  balance: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The balance due for the quote after accounting for payments',
    }),
  ),
  paid_to_date: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The total amount paid on the quote so far',
    }),
  ),
  discount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The discount amount or percentage applied to the quote',
    }),
  ),
  partial: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The partial or deposit amount for the quote',
    }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag indicating if the discount is a fixed amount or a percentage',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({
      example: false,
      description: 'Boolean flag indicating if the quote has been deleted',
    }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag indicating if the taxes used are inclusive or exclusive',
    }),
  ),
  date: t.Optional(
    t.Date({ example: '1994-07-30', description: 'The date the quote was created' }),
  ),
  last_sent_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The last date the quote was sent to the client, an empty string when not set',
    }),
  ),
  next_send_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The next scheduled date for sending a reminder for the quote, an empty string when not set',
    }),
  ),
  partial_due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The due date for the partial or deposit amount, an empty string when not set',
    }),
  ),
  due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The due date for the total amount of the quote, an empty string when not set',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'The timestamp of the last update to the quote',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'The timestamp of when the quote was archived',
    }),
  ),
  custom_surcharge1: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'First custom surcharge amount for the quote',
    }),
  ),
  custom_surcharge2: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'Second custom surcharge amount for the quote',
    }),
  ),
  custom_surcharge3: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'Third custom surcharge amount for the quote',
    }),
  ),
  custom_surcharge4: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'Fourth custom surcharge amount for the quote',
    }),
  ),
  custom_surcharge_tax1: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
    }),
  ),
  custom_surcharge_tax2: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
    }),
  ),
  custom_surcharge_tax3: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
    }),
  ),
  custom_surcharge_tax4: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
    }),
  ),
  location_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The client location id that this invoice relates to',
    }),
  ),
  design_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the design template used for this quote',
    }),
  ),
  exchange_rate: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The exchange rate used for currency conversion',
    }),
  ),
  project_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the project associated with this quote',
    }),
  ),
  subscription_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the subscription associated with this quote',
    }),
  ),
  vendor_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the vendor associated with this quote',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  tax_info: t.Optional(t.Object({}, { description: 'Calculated tax data for this entity' })),
  sync: t.Optional(
    t.Union([
      t.Object({}, { description: 'External accounting sync metadata for this entity' }),
      t.Null(),
    ]),
  ),
  entity_type: t.Optional(
    t.String({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  has_expenses: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  e_invoice: t.Optional(t.Object({}, { description: 'E-invoice configuration and data' })),
  invoice_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the invoice created from this quote',
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the quote was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  reminder1_sent: t.Optional(
    t.String({ example: '2024-01-15', description: 'Date the first reminder was sent' }),
  ),
  reminder2_sent: t.Optional(
    t.String({ example: '2024-01-22', description: 'Date the second reminder was sent' }),
  ),
  reminder3_sent: t.Optional(
    t.String({ example: '2024-01-29', description: 'Date the third reminder was sent' }),
  ),
  reminder_last_sent: t.Optional(
    t.String({ example: '2024-01-29', description: 'Date the last reminder was sent' }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the quote' }),
  ),
  invitations: t.Optional(t.Array(t.Object({}), { description: 'The invitations of the quote' })),
})

export const ChartForecastRequestSchema = t.Object({
  date_range: t.Optional(t.Unknown()),
  start_date: t.Optional(t.Date()),
  end_date: t.Optional(t.Date()),
  include_drafts: t.Optional(t.Boolean()),
  bucket_type: t.Optional(t.UnionEnum(['daily', 'weekly', 'monthly'], { default: 'monthly' })),
})

export const DesignDefaultRequestSchema = t.Object({
  entity: t.UnionEnum(['invoice', 'quote', 'credit', 'purchase_order', 'recurring_invoice'], {
    default: undefined,
  }),
  design_id: t.String({ description: 'Design hashed ID.' }),
  settings_level: t.Optional(
    t.UnionEnum(['company', 'client', 'group_settings'], { default: 'company' }),
  ),
  client_id: t.Optional(
    t.String({ description: 'Client hashed ID. Required when settings_level is client.' }),
  ),
  group_settings_id: t.Optional(
    t.String({
      description: 'Group settings hashed ID. Required when settings_level is group_settings.',
    }),
  ),
})

export const InvoiceInvitationRequestSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The entity invitation hashed id',
      readOnly: true,
    }),
  ),
  client_contact_id: t.String({
    example: 'Opnel5aKBz',
    description: 'The client contact hashed id',
  }),
  key: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz4343343566236gvbb',
      description: 'The invitation key',
      readOnly: true,
    }),
  ),
  link: t.ReadonlyOptional(
    t.String({
      example: 'https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb',
      description: 'The invitation link',
      readOnly: true,
    }),
  ),
  sent_date: t.ReadonlyOptional(
    t.Date({ description: 'The invitation sent date', readOnly: true }),
  ),
  viewed_date: t.ReadonlyOptional(
    t.Date({ description: 'The invitation viewed date', readOnly: true }),
  ),
  opened_date: t.ReadonlyOptional(
    t.Date({ description: 'The invitation opened date', readOnly: true }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  email_error: t.ReadonlyOptional(
    t.String({ example: 'The email error', description: 'The email error', readOnly: true }),
  ),
  email_status: t.ReadonlyOptional(t.String({ description: 'The email status', readOnly: true })),
})

export const InvoiceRequestSchema = t.Object({
  user_id: t.Optional(t.String({ example: 'AxP7K9nY5z', description: 'The user hashed id' })),
  assigned_user_id: t.Optional(
    t.String({ example: 'Bw2M8vR4qL', description: 'The assigned user hashed id' }),
  ),
  client_id: t.String({ example: 'Ht5N9cX3jK', description: 'The client hashed id' }),
  location_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The location id of the client this request related to',
    }),
  ),
  number: t.Optional(
    t.String({
      example: 'INV-2024-0001',
      description: 'The invoice number - is a unique alpha numeric number per invoice per company',
    }),
  ),
  po_number: t.Optional(
    t.String({
      example: 'PO-2024-0123',
      description: 'The purchase order associated with this invoice',
    }),
  ),
  terms: t.Optional(
    t.String({
      example: 'Net 30 - Payment is due within 30 days of invoice date',
      description: 'The invoice terms',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'Thank you for your business. Please include invoice number with payment.',
      description: 'The public notes of the invoice',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'Client requested expedited delivery - premium rates apply',
      description: 'The private notes of the invoice',
    }),
  ),
  footer: t.Optional(
    t.String({
      example: 'Payment accepted via bank transfer or credit card',
      description: 'The invoice footer notes',
    }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Department: Sales', description: 'A custom field value' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Region: North America', description: 'A custom field value' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Contract: C-2024-156', description: 'A custom field value' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Priority: High', description: 'A custom field value' }),
  ),
  tax_name1: t.Optional(t.String({ example: 'VAT', description: 'The tax name' })),
  tax_name2: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  tax_rate1: t.Optional(t.Number({ format: 'float', example: 20, description: 'The tax rate' })),
  tax_rate2: t.Optional(t.Number({ format: 'float', example: 5, description: 'The tax rate' })),
  tax_name3: t.Optional(t.String({ example: 'State Tax', description: 'The tax name' })),
  tax_rate3: t.Optional(t.Number({ format: 'float', example: 8.5, description: 'The tax rate' })),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  invitations: t.Optional(
    t.Array(InvoiceInvitationRequestSchema, {
      description: 'An array of objects which define the invitations of the invoice',
    }),
  ),
  discount: t.Optional(
    t.Number({
      format: 'float',
      example: 15,
      description: 'The invoice discount, can be an amount or a percentage',
    }),
  ),
  partial: t.Optional(
    t.Number({ format: 'float', example: 250, description: 'The deposit/partial amount' }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag determining if the discount is an amount or a percentage',
    }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Defines the type of taxes used as either inclusive or exclusive',
    }),
  ),
  date: t.Optional(t.Date({ example: '2024-03-15', description: 'The Invoice Date' })),
  partial_due_date: t.Optional(
    t.Date({ example: '2024-03-29', description: 'The due date for the deposit/partial amount' }),
  ),
  due_date: t.Optional(
    t.Date({ example: '2024-04-14', description: 'The due date of the invoice' }),
  ),
  custom_surcharge1: t.Optional(
    t.Number({ format: 'float', example: 25, description: 'First Custom Surcharge' }),
  ),
  custom_surcharge2: t.Optional(
    t.Number({ format: 'float', example: 35, description: 'Second Custom Surcharge' }),
  ),
  custom_surcharge3: t.Optional(
    t.Number({ format: 'float', example: 45, description: 'Third Custom Surcharge' }),
  ),
  custom_surcharge4: t.Optional(
    t.Number({ format: 'float', example: 55, description: 'Fourth Custom Surcharge' }),
  ),
  custom_surcharge_tax1: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax2: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax3: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax4: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  project_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The project associated with this invoice' }),
  ),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const ProductRequestSchema = t.Object({
  assigned_user_id: t.Optional(
    t.String({
      example: 'pR0j3',
      description: 'The hashed ID of the user assigned to this product.',
    }),
  ),
  project_id: t.Optional(
    t.String({
      example: 'pR0j3',
      description: 'The hashed ID of the project that this product is associated with.',
    }),
  ),
  vendor_id: t.Optional(
    t.String({
      example: 'pR0j3',
      description: 'The hashed ID of the vendor that this product is associated with.',
    }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Custom value 1', description: 'Custom value field 1.' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Custom value 2', description: 'Custom value field 2.' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Custom value 3', description: 'Custom value field 3.' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Custom value 4', description: 'Custom value field 4.' }),
  ),
  product_key: t.Optional(t.String({ example: '1234', description: 'The product key.' })),
  notes: t.Optional(
    t.String({
      example: 'These are some notes about the product.',
      description: 'Notes about the product.',
    }),
  ),
  cost: t.Optional(
    t.Number({ format: 'double', example: 10, description: 'The cost of the product.' }),
  ),
  price: t.Optional(
    t.Number({ format: 'double', example: 20, description: 'The price of the product.' }),
  ),
  quantity: t.Optional(
    t.Number({
      format: 'double',
      example: 5,
      description: 'The quantity of the product.',
      default: 1,
    }),
  ),
  tax_name1: t.Optional(
    t.String({
      example: 'Tax 1',
      description: 'The default tax name associated with this product',
    }),
  ),
  tax_rate1: t.Optional(
    t.Number({
      format: 'double',
      example: 10,
      description: 'The default tax rate for this product',
    }),
  ),
  tax_name2: t.Optional(
    t.String({
      example: 'Tax 2',
      description: 'The default tax name associated with this product',
    }),
  ),
  tax_rate2: t.Optional(
    t.Number({
      format: 'double',
      example: 5,
      description: 'The default tax rate for this product',
    }),
  ),
  tax_name3: t.Optional(
    t.String({
      example: 'Tax 3',
      description: 'The default tax name associated with this product',
    }),
  ),
  tax_rate3: t.Optional(
    t.Number({
      format: 'double',
      example: 0,
      description: 'The default tax rate for this product',
    }),
  ),
  in_stock_quantity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
      default: 0,
    }),
  ),
  stock_notification: t.Optional(
    t.Boolean({
      description: 'Indicates whether stock notifications are enabled for this product',
      default: true,
    }),
  ),
  stock_notification_threshold: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The minimum quantity threshold for which stock notifications will be triggered',
      default: 0,
    }),
  ),
  max_quantity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum quantity that can be ordered for this product',
    }),
  ),
  product_image: t.Optional(
    t.String({ format: 'uri-reference', description: 'The URL of the product image' }),
  ),
  tax_id: t.Optional(
    t.String({
      example: '1',
      description:
        "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      default: '1',
    }),
  ),
  income_account_id: t.Optional(
    t.String({
      example: '42',
      description:
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const BankIntegrationSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'AS3df3A', description: 'The bank integration hashed id', readOnly: true }),
  ),
  bank_account_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1233434, description: 'The bank account id' }),
  ),
  bank_account_name: t.Optional(
    t.String({ example: 'My Checking Acc', description: 'The name of the account' }),
  ),
  bank_account_number: t.Optional(
    t.String({ example: '111 234 2332', description: 'The account number' }),
  ),
  bank_account_status: t.Optional(
    t.String({ example: 'ACTIVE', description: 'The status of the bank account' }),
  ),
  bank_account_type: t.Optional(
    t.String({ example: 'CREDITCARD', description: 'The type of account' }),
  ),
  balance: t.Optional(
    t.Number({ example: 1000000, description: 'The current bank balance if available' }),
  ),
  currency: t.Optional(t.String({ example: 'USD', description: 'iso_3166_3 code' })),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  auto_sync: t.Optional(
    t.Boolean({
      description:
        'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the bank integration was created, as a Unix timestamp in seconds',
    }),
  ),
  disabled_upstream: t.Optional(
    t.Boolean({
      description:
        'Whether the bank connection was disabled by the provider and needs to be reconnected',
    }),
  ),
  from_date: t.Optional(
    t.String({
      description:
        'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  integration_type: t.Optional(
    t.String({ description: 'The integration provider, YODLEE or NORDIGEN' }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ description: 'Whether the bank integration has been deleted' }),
  ),
  nickname: t.Optional(
    t.String({
      description:
        'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
    }),
  ),
  nordigen_institution_id: t.Optional(
    t.String({
      description:
        'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
    }),
  ),
  provider_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The Yodlee provider account id the integration was created from, 0 when not set',
    }),
  ),
  provider_name: t.Optional(
    t.String({
      description:
        'The name of the bank as reported by the bank data provider, an empty string when not set',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the bank integration was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export const CompanyTokenSchema = t.Object({
  name: t.Optional(t.String({ example: 'Token Name', description: 'The token name' })),
  token: t.Optional(
    t.String({ example: 'AS3df3jUUH765fhfd9KJuidj3JShjA', description: 'The token value' }),
  ),
  is_system: t.Optional(
    t.Boolean({
      example: true,
      description: 'Determines whether the token is created by the system rather than a user',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the API token was created, as a Unix timestamp in seconds',
    }),
  ),
  id: t.Optional(t.String({ description: 'The company token hashed id' })),
  is_deleted: t.Optional(t.Boolean({ description: 'Whether the company token has been deleted' })),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the API token was last changed, as a Unix timestamp in seconds',
    }),
  ),
  user_id: t.Optional(t.String({ description: 'The hashed id of the user the token belongs to' })),
})

export const PurchaseOrderSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique hashed identifier for the purchase order',
      readOnly: true,
    }),
  ),
  user_id: t.Optional(
    t.String({
      example: '',
      description: 'The unique hashed identifier for the user who created the purchase order',
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({
      example: '',
      description: 'The unique hashed identifier for the user assigned to the purchase order',
    }),
  ),
  vendor_id: t.Optional(
    t.String({
      example: '',
      description: 'The unique hashed identifier for the vendor associated with the purchase order',
    }),
  ),
  status_id: t.Optional(
    t.String({
      example: '',
      description: 'The status of the purchase order represented by a unique identifier',
    }),
  ),
  number: t.Optional(
    t.String({
      example: 'PO_101',
      description: 'The unique alpha-numeric purchase order number per company',
    }),
  ),
  terms: t.Optional(
    t.String({
      example: 'These are some purchase order terms. Valid for 14 days.',
      description: 'The terms and conditions for the purchase order',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'These are public notes which the vendor may see',
      description: 'Publicly visible notes associated with the purchase order',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'These are private notes, not to be disclosed to the vendor',
      description:
        'Privately visible notes associated with the purchase order, not disclosed to the vendor',
    }),
  ),
  footer: t.Optional(
    t.String({
      example: 'The text goes in the footer of the purchase order',
      description: 'The footer text of the purchase order',
    }),
  ),
  custom_value1: t.Optional(
    t.String({
      example: 'A custom value',
      description: 'First custom value field for additional information',
    }),
  ),
  custom_value2: t.Optional(
    t.String({
      example: 'A custom value',
      description: 'Second custom value field for additional information',
    }),
  ),
  custom_value3: t.Optional(
    t.String({
      example: 'A custom value',
      description: 'Third custom value field for additional information',
    }),
  ),
  custom_value4: t.Optional(
    t.String({
      example: 'A custom value',
      description: 'Fourth custom value field for additional information',
    }),
  ),
  tax_name1: t.Optional(
    t.String({
      example: 'GST',
      description: 'The name of the first tax applied to the purchase order',
    }),
  ),
  tax_name2: t.Optional(
    t.String({
      example: 'VAT',
      description: 'The name of the second tax applied to the purchase order',
    }),
  ),
  tax_rate1: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The rate of the first tax applied to the purchase order',
    }),
  ),
  tax_rate2: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The rate of the second tax applied to the purchase order',
    }),
  ),
  tax_name3: t.Optional(
    t.String({
      example: '',
      description: 'The name of the third tax applied to the purchase order',
    }),
  ),
  tax_rate3: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The rate of the third tax applied to the purchase order',
    }),
  ),
  total_taxes: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The total amount of taxes applied to the purchase order',
    }),
  ),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the purchase order',
    }),
  ),
  amount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The total amount of the purchase order before taxes and discounts',
    }),
  ),
  balance: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The balance due for the purchase order after accounting for payments',
    }),
  ),
  paid_to_date: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The total amount paid on the purchase order so far',
    }),
  ),
  discount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The discount amount or percentage applied to the purchase order',
    }),
  ),
  partial: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The partial or deposit amount for the purchase order',
    }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag indicating if the discount is a fixed amount or a percentage',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({
      example: false,
      description: 'Boolean flag indicating if the purchase order has been deleted',
    }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag indicating if the taxes used are inclusive or exclusive',
    }),
  ),
  date: t.Optional(
    t.Date({ example: '1994-07-30', description: 'The date the purchase order was created' }),
  ),
  last_sent_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The last date the purchase order was sent to the vendor, an empty string when not set',
    }),
  ),
  next_send_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'Not used: no reminders are sent for purchase orders, so this is normally an empty string',
    }),
  ),
  partial_due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The due date for the partial or deposit amount, an empty string when not set',
    }),
  ),
  due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The due date for the total amount of the purchase order, an empty string when not set',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  custom_surcharge1: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'First custom surcharge amount for the purchase order',
    }),
  ),
  custom_surcharge2: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'Second custom surcharge amount for the purchase order',
    }),
  ),
  custom_surcharge3: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'Third custom surcharge amount for the purchase order',
    }),
  ),
  custom_surcharge4: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'Fourth custom surcharge amount for the purchase order',
    }),
  ),
  custom_surcharge_tax1: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
    }),
  ),
  custom_surcharge_tax2: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
    }),
  ),
  custom_surcharge_tax3: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
    }),
  ),
  custom_surcharge_tax4: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
    }),
  ),
  client_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the client associated with this purchase order',
    }),
  ),
  currency_id: t.Optional(
    t.String({ example: '1', description: 'The unique identifier of the currency' }),
  ),
  design_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the design template used for this purchase order',
    }),
  ),
  exchange_rate: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The exchange rate used for currency conversion',
    }),
  ),
  invoice_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the related invoice',
    }),
  ),
  quote_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The unique identifier of the related quote' }),
  ),
  location_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The unique identifier of the location' }),
  ),
  po_number: t.Optional(
    t.String({ example: 'PO-2024-001', description: 'The purchase order number' }),
  ),
  project_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the project associated with this purchase order',
    }),
  ),
  reminder1_sent: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The date the first reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
    }),
  ),
  reminder2_sent: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The date the second reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
    }),
  ),
  reminder3_sent: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The date the third reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
    }),
  ),
  reminder_last_sent: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The date the most recent reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  tax_info: t.Optional(t.Object({}, { description: 'Calculated tax data for this entity' })),
  sync: t.Optional(
    t.Union([
      t.Object({}, { description: 'External accounting sync metadata for this entity' }),
      t.Null(),
    ]),
  ),
  entity_type: t.Optional(
    t.String({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  has_expenses: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  e_invoice: t.Optional(t.Object({}, { description: 'E-invoice configuration and data' })),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the purchase order was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  subscription_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The subscription associated with this purchase order',
    }),
  ),
  expense_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The expense created from this purchase order',
    }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the purchase order' }),
  ),
  invitations: t.Optional(
    t.Array(t.Object({}), { description: 'The invitations of the purchase order' }),
  ),
})

export const DocumentBulkRequestSchema = t.Object({
  ids: t.Array(t.String({ description: 'Document hashed ID.' }), { minItems: 1 }),
  action: t.UnionEnum(['archive', 'restore', 'delete', 'download'], { default: undefined }),
})

export const InvoiceInvitationSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The entity invitation hashed id',
      readOnly: true,
    }),
  ),
  client_contact_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The client contact hashed id' }),
  ),
  key: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz4343343566236gvbb',
      description: 'The invitation key',
      readOnly: true,
    }),
  ),
  link: t.ReadonlyOptional(
    t.String({
      example: 'https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb',
      description: 'The invitation link',
      readOnly: true,
    }),
  ),
  sent_date: t.ReadonlyOptional(
    t.String({
      description: 'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  viewed_date: t.ReadonlyOptional(
    t.String({
      description: 'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  opened_date: t.ReadonlyOptional(
    t.String({
      description: 'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the invitation was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  message_id: t.ReadonlyOptional(
    t.String({
      description:
        'The message id the mail provider returned for the last email sent for this invitation',
      readOnly: true,
    }),
  ),
  email_error: t.ReadonlyOptional(
    t.String({ example: 'The email error', description: 'The email error', readOnly: true }),
  ),
  email_status: t.ReadonlyOptional(t.String({ description: 'The email status', readOnly: true })),
  can_sign: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description:
        'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
      readOnly: true,
    }),
  ),
})

export const VendorContactSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the vendor contact',
      readOnly: true,
    }),
  ),
  first_name: t.Optional(
    t.String({ example: 'Harry', description: 'The first name of the contact' }),
  ),
  last_name: t.Optional(
    t.String({ example: 'Windsor', description: 'The last name of the contact' }),
  ),
  phone: t.Optional(
    t.String({ example: '555-123-1234', description: 'The contacts phone number' }),
  ),
  custom_value1: t.Optional(t.String({ example: '2022-10-10', description: 'A custom value' })),
  custom_value2: t.Optional(t.String({ example: '$1000', description: 'A custom value' })),
  custom_value3: t.Optional(t.String({ example: '', description: 'A custom value' })),
  custom_value4: t.Optional(t.String({ example: '', description: 'A custom value' })),
  email: t.Optional(
    t.String({ example: 'harry@windsor.com', description: 'The contact email address' }),
  ),
  password: t.Optional(
    t.String({ example: '*****', description: 'The hashed password of the contact' }),
  ),
  is_primary: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the contact is the primary contact for the vendor',
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  send_email: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag indicating whether to send emails to this contact',
    }),
  ),
  cc_only: t.Optional(
    t.Boolean({
      example: false,
      description:
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
    }),
  ),
  can_sign: t.Optional(
    t.Boolean({
      example: false,
      description:
        'When true this contact is permitted to electronically sign purchase order invitations.',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  last_login: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the contact last logged in to the vendor portal, as a Unix timestamp in seconds; 0 when never',
    }),
  ),
  link: t.Optional(t.String({ description: 'The vendor portal login link of the contact' })),
})

export const VendorRequestSchema = t.Object({
  name: t.String({ example: 'ABC Supply Company', description: 'Vendor name' }),
  address1: t.Optional(
    t.String({ example: '123 Main Street', description: 'Primary address line' }),
  ),
  address2: t.Optional(t.String({ example: 'Suite 100', description: 'Secondary address line' })),
  city: t.Optional(t.String({ example: 'New York', description: 'City' })),
  state: t.Optional(t.String({ example: 'NY', description: 'State or province' })),
  postal_code: t.Optional(t.String({ example: '10001', description: 'Postal code' })),
  country_id: t.Optional(t.String({ example: '1', description: 'Country ID' })),
  phone: t.Optional(t.String({ example: '+1-555-123-4567', description: 'Phone number' })),
  email: t.Optional(
    t.String({ format: 'email', example: 'contact@abcsupply.com', description: 'Email address' }),
  ),
  website: t.Optional(
    t.String({ format: 'uri', example: 'https://www.abcsupply.com', description: 'Website URL' }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Custom value 1', description: 'Custom field value 1' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Custom value 2', description: 'Custom field value 2' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Custom value 3', description: 'Custom field value 3' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Custom value 4', description: 'Custom field value 4' }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ example: false, description: 'Whether the vendor is deleted' }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1640995200,
      description: 'Timestamp when vendor was archived',
    }),
  ),
  contacts: t.Optional(
    t.Array(
      t.Object({
        first_name: t.Optional(t.String({ example: 'John' })),
        last_name: t.Optional(t.String({ example: 'Doe' })),
        email: t.Optional(t.String({ format: 'email', example: 'john.doe@abcsupply.com' })),
        phone: t.Optional(t.String({ example: '+1-555-123-4567' })),
        send_email: t.Optional(t.Boolean({ example: true })),
      }),
      { description: 'Array of vendor contacts' },
    ),
  ),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const CompanySettingsSchema = t.Object({
  currency_id: t.String({ example: '1', description: 'The default currency id' }),
  timezone_id: t.Optional(t.String({ example: '15', description: 'The timezone id' })),
  date_format_id: t.Optional(t.String({ example: '15', description: 'The date format id' })),
  military_time: t.Optional(t.Boolean({ example: true, description: 'Toggles 12/24 hour time' })),
  language_id: t.Optional(t.String({ example: '1', description: 'The language id' })),
  show_currency_code: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether the currency symbol or code is shown',
    }),
  ),
  payment_terms: t.Optional(
    t.String({
      example: '30',
      description:
        'The payment terms in days as a string: -1 sets no payment term, 0 sets payment due immediately. An empty string when not set',
    }),
  ),
  company_gateway_ids: t.Optional(
    t.String({ example: '1,2,3,4', description: 'A commad separate list of available gateways' }),
  ),
  custom_value1: t.Optional(t.String({ example: 'Custom Label', description: 'A Custom Label' })),
  custom_value2: t.Optional(t.String({ example: 'Custom Label', description: 'A Custom Label' })),
  custom_value3: t.Optional(t.String({ example: 'Custom Label', description: 'A Custom Label' })),
  custom_value4: t.Optional(t.String({ example: 'Custom Label', description: 'A Custom Label' })),
  default_task_rate: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The default task rate' }),
  ),
  send_reminders: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether reminders are sent' }),
  ),
  enable_client_portal_tasks: t.Optional(
    t.Boolean({ example: true, description: 'Show/hide the tasks panel in the client portal' }),
  ),
  email_style: t.Optional(
    t.UnionEnum(['plain', 'light', 'dark', 'custom'], {
      example: 'light',
      description: 'options include plain,light,dark,custom',
      default: undefined,
    }),
  ),
  reply_to_email: t.Optional(
    t.String({
      example: 'email@gmail.com',
      description: 'The reply to email address, an empty string when not set',
    }),
  ),
  bcc_email: t.Optional(
    t.String({
      example: 'email@gmail.com, contact@gmail.com',
      description: 'A comma separate list of BCC emails',
    }),
  ),
  disposition_notification_to: t.Optional(
    t.Union([t.Literal(''), t.String({ format: 'email' })], {
      example: 'email@gmail.com',
      description:
        'Address for read receipts. Sent as both the Disposition-Notification-To and Return-Receipt-To (Outlook) headers',
    }),
  ),
  pdf_email_attachment: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether to attach PDF as attachment' }),
  ),
  ubl_email_attachment: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether to attach UBL as attachment' }),
  ),
  email_style_custom: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The custom template' }),
  ),
  counter_number_applied: t.Optional(
    t.UnionEnum(['when_saved', 'when_sent', 'when_paid'], {
      example: 'when_sent',
      description: 'enum when the invoice number counter is set',
      default: undefined,
    }),
  ),
  quote_number_applied: t.Optional(
    t.UnionEnum(['when_saved', 'when_sent'], {
      example: 'when_sent',
      description: 'enum when the quote number counter is set',
      default: undefined,
    }),
  ),
  custom_message_dashboard: t.Optional(
    t.String({
      example: 'Please pay invoices immediately',
      description: 'A custom message which is displayed on the dashboard',
    }),
  ),
  custom_message_unpaid_invoice: t.Optional(
    t.String({
      example: 'Please pay invoices immediately',
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
    }),
  ),
  custom_message_paid_invoice: t.Optional(
    t.String({
      example: 'Thanks for paying this invoice!',
      description:
        'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
    }),
  ),
  custom_message_unapproved_quote: t.Optional(
    t.String({
      example: 'Please approve quote',
      description:
        'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
    }),
  ),
  lock_invoices: t.Optional(
    t.UnionEnum(['off', 'when_sent', 'when_paid', 'end_of_month'], {
      example: 'off',
      description: 'Toggles whether invoices are locked once sent and cannot be modified further',
      default: undefined,
    }),
  ),
  auto_archive_invoice: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether a invoice is archived immediately following payment',
    }),
  ),
  auto_archive_quote: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether a quote is archived after being converted to a invoice',
    }),
  ),
  auto_convert_quote: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether a quote is converted to a invoice when approved',
    }),
  ),
  inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining whether inclusive or exclusive taxes are used',
    }),
  ),
  translations: t.Optional(
    t.Object({}, { example: {}, description: 'JSON payload of customized translations' }),
  ),
  task_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the task number pattern',
    }),
  ),
  task_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for tasks',
    }),
  ),
  reminder_send_time: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 32400,
      description: 'Time from UTC +0 when the email will be sent to the client',
    }),
  ),
  expense_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the expense number pattern',
    }),
  ),
  expense_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for expenses',
    }),
  ),
  vendor_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the vendor number pattern',
    }),
  ),
  vendor_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for vendors',
    }),
  ),
  ticket_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the ticket number pattern',
    }),
  ),
  ticket_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for tickets',
    }),
  ),
  payment_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the payment number pattern',
    }),
  ),
  payment_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for payments',
    }),
  ),
  invoice_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the invoice number pattern',
    }),
  ),
  invoice_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for invoices',
    }),
  ),
  quote_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the quote number pattern',
    }),
  ),
  quote_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for quotes',
    }),
  ),
  client_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the client number pattern',
    }),
  ),
  client_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for clients',
    }),
  ),
  credit_number_pattern: t.Optional(
    t.String({
      example: '{$year}-{$counter}',
      description: 'Allows customisation of the credit number pattern',
    }),
  ),
  credit_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The incrementing counter for credits',
    }),
  ),
  reset_counter_frequency_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      example: 1,
      description:
        'How often the number counters are reset, as a frequency id string (see RecurringInvoice frequency_id). 0, the default, never resets them',
    }),
  ),
  reset_counter_date: t.Optional(
    t.String({
      example: '2019-01-01',
      description:
        'The explicit date which is used to reset counters, an empty string when not set',
    }),
  ),
  counter_padding: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Pads the counter with leading zeros',
    }),
  ),
  shared_invoice_quote_counter: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flags whether to share the counter for invoices and quotes',
    }),
  ),
  invoice_terms: t.Optional(
    t.String({ example: 'Invoice Terms are...', description: 'The default invoice terms' }),
  ),
  quote_terms: t.Optional(
    t.String({ example: 'Quote Terms are...', description: 'The default quote terms' }),
  ),
  invoice_taxes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of Taxes that can be applied to the invoice',
    }),
  ),
  invoice_design_id: t.Optional(
    t.String({ example: '1', description: 'The default design id (invoice, quote etc)' }),
  ),
  quote_design_id: t.Optional(
    t.String({ example: '1', description: 'The default design id (invoice, quote etc)' }),
  ),
  invoice_footer: t.Optional(t.String({ example: '1', description: 'The default invoice footer' })),
  invoice_labels: t.Optional(
    t.String({ example: '1', description: 'JSON string of invoice labels' }),
  ),
  tax_rate1: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The tax rate (float)' }),
  ),
  tax_name1: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  tax_rate2: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The tax rate (float)' }),
  ),
  tax_name2: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  tax_rate3: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The tax rate (float)' }),
  ),
  tax_name3: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  payment_type_id: t.Optional(
    t.String({ example: '1', description: 'The default payment type id' }),
  ),
  email_sending_method: t.Optional(
    t.UnionEnum(
      [
        'default',
        'gmail',
        'office365',
        'client_postmark',
        'client_mailgun',
        'mailgun',
        'client_brevo',
      ],
      {
        example: 'default',
        description: 'The email driver to use to send email',
        default: undefined,
      },
    ),
  ),
  gmail_sending_user_id: t.Optional(
    t.String({
      example: 'F76sd34D',
      description: 'The hashed_id of the user account to send email from',
    }),
  ),
  email_subject_invoice: t.Optional(t.String({ example: 'Your Invoice Subject', description: '' })),
  email_subject_quote: t.Optional(t.String({ example: 'Your Quote Subject', description: '' })),
  email_subject_payment: t.Optional(t.String({ example: 'Your Payment Subject', description: '' })),
  email_template_invoice: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for invoice emails' }),
  ),
  email_template_quote: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for quote emails' }),
  ),
  email_template_payment: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for payment emails' }),
  ),
  email_subject_reminder1: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Email subject for Reminder' }),
  ),
  email_subject_reminder2: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Email subject for Reminder' }),
  ),
  email_subject_reminder3: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Email subject for Reminder' }),
  ),
  email_subject_reminder_endless: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Email subject for endless reminders' }),
  ),
  email_template_reminder1: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for Reminder 1' }),
  ),
  email_template_reminder2: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for Reminder 2' }),
  ),
  email_template_reminder3: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for Reminder 3' }),
  ),
  email_template_reminder_endless: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'The full template for enless reminders' }),
  ),
  show_accept_invoice_terms: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether the terms dialogue is shown to the client',
    }),
  ),
  show_accept_quote_terms: t.Optional(
    t.Boolean({
      example: true,
      description: 'Toggles whether the terms dialogue is shown to the client',
    }),
  ),
  require_invoice_signature: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether a invoice signature is required' }),
  ),
  require_quote_signature: t.Optional(
    t.Boolean({ example: true, description: 'Toggles whether a quote signature is required' }),
  ),
  name: t.Optional(t.String({ example: 'Acme Co', description: 'The company name' })),
  company_logo: t.Optional(t.String({ example: 'logo.png', description: 'The company logo file' })),
  website: t.Optional(
    t.String({
      format: 'uri',
      example: 'https://www.acme.com',
      description: 'The company website URL',
    }),
  ),
  address1: t.Optional(
    t.String({ example: 'Suite 888', description: 'The company address line 1' }),
  ),
  address2: t.Optional(
    t.String({ example: '5 Jimbo Way', description: 'The company address line 2' }),
  ),
  city: t.Optional(t.String({ example: 'Sydney', description: 'The company city' })),
  state: t.Optional(t.String({ example: 'Florida', description: 'The company state' })),
  postal_code: t.Optional(
    t.String({ example: '90210', description: 'The company zip/postal code' }),
  ),
  phone: t.Optional(t.String({ example: '555-213-3948', description: 'The company phone' })),
  email: t.Optional(
    t.String({
      example: 'joe@acme.co',
      description: 'The company email, an empty string when not set',
    }),
  ),
  country_id: t.Optional(t.String({ example: '1', description: 'The country ID' })),
  vat_number: t.Optional(
    t.String({ example: '32 120 377 720', description: 'The company VAT/TAX ID number' }),
  ),
  page_size: t.Optional(t.String({ example: 'A4', description: 'The default page size' })),
  font_size: t.Optional(t.Number({ example: 9, description: 'The font size' })),
  primary_font: t.Optional(t.String({ example: 'roboto', description: 'The primary font' })),
  secondary_font: t.Optional(t.String({ example: 'roboto', description: 'The secondary font' })),
  hide_paid_to_date: t.Optional(
    t.Boolean({ example: false, description: 'Flags whether to hide the paid to date field' }),
  ),
  embed_documents: t.Optional(
    t.Boolean({ example: false, description: 'Toggled whether to embed documents in the PDF' }),
  ),
  all_pages_header: t.Optional(
    t.Boolean({ example: false, description: 'The header for the PDF' }),
  ),
  all_pages_footer: t.Optional(
    t.Boolean({ example: false, description: 'The footer for the PDF' }),
  ),
  document_email_attachment: t.Optional(
    t.Boolean({ example: false, description: 'Toggles whether to attach documents in the email' }),
  ),
  enable_client_portal_password: t.Optional(
    t.Boolean({ example: false, description: 'Toggles password protection of the client portal' }),
  ),
  enable_email_markup: t.Optional(
    t.Boolean({ example: false, description: 'Toggles the use of markdown in emails' }),
  ),
  enable_client_portal_dashboard: t.Optional(
    t.Boolean({
      example: false,
      description: 'Toggles whether the client dashboard is shown in the client portal',
    }),
  ),
  enable_client_portal: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Toggles whether the entire client portal is displayed to the client, or only the context',
    }),
  ),
  email_template_statement: t.Optional(
    t.String({ example: 'template matter', description: 'The body of the email for statements' }),
  ),
  email_subject_statement: t.Optional(
    t.String({ example: 'subject matter', description: 'The subject of the email for statements' }),
  ),
  signature_on_pdf: t.Optional(
    t.Boolean({
      example: false,
      description: 'Toggles whether the signature (if available) is displayed on the PDF',
    }),
  ),
  quote_footer: t.Optional(
    t.String({ example: 'the quote footer', description: 'The default quote footer' }),
  ),
  email_subject_custom1: t.Optional(
    t.String({ example: 'Custom Subject 1', description: 'Custom reminder template subject' }),
  ),
  email_subject_custom2: t.Optional(
    t.String({ example: 'Custom Subject 2', description: 'Custom reminder template subject' }),
  ),
  email_subject_custom3: t.Optional(
    t.String({ example: 'Custom Subject 3', description: 'Custom reminder template subject' }),
  ),
  email_template_custom1: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Custom reminder template body' }),
  ),
  email_template_custom2: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Custom reminder template body' }),
  ),
  email_template_custom3: t.Optional(
    t.String({ example: '<HTML></HTML>', description: 'Custom reminder template body' }),
  ),
  enable_reminder1: t.Optional(
    t.Boolean({ example: false, description: 'Toggles whether this reminder is enabled' }),
  ),
  enable_reminder2: t.Optional(
    t.Boolean({ example: false, description: 'Toggles whether this reminder is enabled' }),
  ),
  enable_reminder3: t.Optional(
    t.Boolean({ example: false, description: 'Toggles whether this reminder is enabled' }),
  ),
  num_days_reminder1: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 9, description: 'The Reminder interval' }),
  ),
  num_days_reminder2: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 9, description: 'The Reminder interval' }),
  ),
  num_days_reminder3: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 9, description: 'The Reminder interval' }),
  ),
  schedule_reminder1: t.Optional(
    t.UnionEnum(['after_invoice_date', 'before_due_date', 'after_due_date', ''], {
      example: 'after_invoice_date',
      description:
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      default: undefined,
    }),
  ),
  schedule_reminder2: t.Optional(
    t.UnionEnum(['after_invoice_date', 'before_due_date', 'after_due_date', ''], {
      example: 'after_invoice_date',
      description:
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      default: undefined,
    }),
  ),
  schedule_reminder3: t.Optional(
    t.UnionEnum(['after_invoice_date', 'before_due_date', 'after_due_date', ''], {
      example: 'after_invoice_date',
      description:
        "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
      default: undefined,
    }),
  ),
  late_fee_amount1: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The late fee amount for reminder 1' }),
  ),
  late_fee_amount2: t.Optional(
    t.Number({ format: 'float', example: 20, description: 'The late fee amount for reminder 2' }),
  ),
  late_fee_amount3: t.Optional(
    t.Number({ format: 'float', example: 100, description: 'The late fee amount for reminder 2' }),
  ),
  endless_reminder_frequency_id: t.Optional(
    t.String({ example: '1', description: 'The frequency id of the endless reminder' }),
  ),
  client_online_payment_notification: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if a client should receive the notification for a online payment',
    }),
  ),
  client_manual_payment_notification: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Determines if a client should receive the notification for a manually entered payment',
    }),
  ),
  enable_e_invoice: t.Optional(
    t.Boolean({ example: false, description: 'Determines if e-invoicing is enabled' }),
  ),
  default_expense_payment_type_id: t.Optional(
    t.String({ example: '0', description: 'The default payment type for expenses' }),
  ),
  e_invoice_type: t.Optional(t.String({ example: 'EN16931', description: 'The e-invoice type' })),
  mailgun_endpoint: t.Optional(
    t.UnionEnum(['api.mailgun.net', 'api.eu.mailgun.net'], {
      example: 'api.mailgun.net',
      description: 'The mailgun endpoint - used to determine whether US or EU endpoints are used',
      default: undefined,
    }),
  ),
  client_initiated_payments: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if clients can initiate payments directly from the client portal',
    }),
  ),
  client_initiated_payments_minimum: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The minimum amount a client can pay' }),
  ),
  sync_invoice_quote_columns: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
    }),
  ),
  show_task_item_description: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if the task item description is shown on the invoice',
    }),
  ),
  allow_billable_task_items: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if task items can be marked as billable',
    }),
  ),
  accept_client_input_quote_approval: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Determines if clients can approve quotes and also pass through a PO Number reference',
    }),
  ),
  custom_sending_email: t.Optional(
    t.String({
      example: 'bob@gmail.com',
      description:
        'The FROM address for emails sent through custom SMTP, Mailgun, Brevo or Postmark, an empty string uses the default',
    }),
  ),
  show_paid_stamp: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if the PAID stamp is shown on the invoice',
    }),
  ),
  show_shipping_address: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if the shipping address is shown on the invoice',
    }),
  ),
  company_logo_size: t.Optional(
    t.String({
      example: '65%',
      description:
        'The size of the company logo on the PDF as a CSS size, an empty string when not set',
    }),
  ),
  show_email_footer: t.Optional(
    t.Boolean({ example: false, description: 'Determines if the email footer is shown on emails' }),
  ),
  email_alignment: t.Optional(
    t.UnionEnum(['left', 'center', 'right'], {
      example: 'left',
      description: 'The alignment of the email body text, options include left / center / right',
      default: undefined,
    }),
  ),
  auto_bill_standard_invoices: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Determines if standard invoices are automatically billed when they are created or due',
    }),
  ),
  postmark_secret: t.Optional(
    t.String({ example: '123456', description: 'The Postmark secret API key' }),
  ),
  mailgun_secret: t.Optional(
    t.String({ example: '123456', description: 'The Mailgun secret API key' }),
  ),
  mailgun_domain: t.Optional(
    t.String({ example: 'sandbox123456.mailgun.org', description: 'The Mailgun domain' }),
  ),
  send_email_on_mark_paid: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if an email is sent when an invoice is marked as paid',
    }),
  ),
  vendor_portal_enable_uploads: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if vendors can upload files to the portal',
    }),
  ),
  besr_id: t.Optional(t.String({ example: '123456', description: 'The BESR ID' })),
  qr_iban: t.Optional(t.String({ example: 'CH123456', description: 'The IBAN for the QR code' })),
  email_subject_purchase_order: t.Optional(
    t.String({ example: 'Purchase Order', description: 'The email subject for purchase orders' }),
  ),
  email_template_purchase_order: t.Optional(
    t.String({
      example: 'Please see attached your purchase order.',
      description: 'The email template for purchase orders',
    }),
  ),
  require_purchase_order_signature: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if a signature is required on purchase orders',
    }),
  ),
  purchase_order_public_notes: t.Optional(
    t.String({
      example: 'Please see attached your purchase order.',
      description: 'The public notes for purchase orders',
    }),
  ),
  purchase_order_terms: t.Optional(
    t.String({
      example: 'Please see attached your purchase order.',
      description: 'The terms for purchase orders',
    }),
  ),
  purchase_order_footer: t.Optional(
    t.String({
      example: 'Please see attached your purchase order.',
      description: 'The footer for purchase orders',
    }),
  ),
  purchase_order_design_id: t.Optional(
    t.String({ example: 'hd677df', description: 'The design id for purchase orders' }),
  ),
  purchase_order_number_pattern: t.Optional(
    t.String({ example: 'PO-000000', description: 'The pattern for purchase order numbers' }),
  ),
  purchase_order_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The counter for purchase order numbers',
    }),
  ),
  page_numbering_alignment: t.Optional(
    t.UnionEnum(['L', 'C', 'R'], {
      example: 'C',
      description: 'The alignment for page numbering: L (left), C (center) or R (right)',
      default: undefined,
    }),
  ),
  page_numbering: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if page numbering is enabled on Document PDFs',
    }),
  ),
  auto_archive_invoice_cancelled: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if invoices are automatically archived when they are cancelled',
    }),
  ),
  email_from_name: t.Optional(
    t.String({
      example: 'Bob Smith',
      description: 'The FROM name for emails when using Custom emailers',
    }),
  ),
  show_all_tasks_client_portal: t.Optional(
    t.UnionEnum(['all', 'uninvoiced', 'invoiced'], {
      example: 'all',
      description: 'Determines if all tasks are shown on the client portal',
      default: undefined,
    }),
  ),
  entity_send_time: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 24,
      example: 9,
      description:
        "The hour (1 to 24) scheduled emails such as recurring invoices and reminders are sent at, in the client's time zone. 0 sends them at midnight UTC",
    }),
  ),
  shared_invoice_credit_counter: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if the invoice and credit counter are shared',
    }),
  ),
  reply_to_name: t.Optional(
    t.String({ example: 'Bob Smith', description: 'The reply to name for emails' }),
  ),
  hide_empty_columns_on_pdf: t.Optional(
    t.Boolean({ example: false, description: 'Determines if empty columns are hidden on PDFs' }),
  ),
  enable_reminder_endless: t.Optional(
    t.Boolean({ example: false, description: 'Determines if endless reminders are enabled' }),
  ),
  use_credits_payment: t.Optional(
    t.UnionEnum(['always', 'option', 'off'], {
      example: 'off',
      description: 'Determines if credits can be used as a payment method',
      default: undefined,
    }),
  ),
  recurring_invoice_number_pattern: t.Optional(
    t.String({ example: 'R-000000', description: 'The pattern for recurring invoice numbers' }),
  ),
  recurring_invoice_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The counter for recurring invoice numbers',
    }),
  ),
  client_portal_under_payment_minimum: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The minimum payment payment' }),
  ),
  auto_bill_date: t.Optional(
    t.UnionEnum(['on_send_date', 'on_due_date'], {
      example: 'on_send_date',
      description: 'Determines when the invoices are auto billed',
      default: undefined,
    }),
  ),
  primary_color: t.Optional(
    t.String({
      pattern: '^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$',
      example: '#ffffff',
      description: 'The primary color for the client portal / document highlights',
    }),
  ),
  secondary_color: t.Optional(
    t.String({
      pattern: '^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$',
      example: '#ffffff',
      description: 'The secondary color for the client portal / document highlights',
    }),
  ),
  client_portal_allow_under_payment: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if clients can pay invoices under the invoice amount due',
    }),
  ),
  client_portal_allow_over_payment: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if clients can pay invoices over the invoice amount',
    }),
  ),
  auto_bill: t.Optional(
    t.UnionEnum(['off', 'always', 'optin', 'optout'], {
      example: 'off',
      description: 'Determines how autobilling is applied for recurring invoices',
      default: undefined,
    }),
  ),
  client_portal_terms: t.Optional(
    t.String({
      example: 'Please see attached your invoice.',
      description: 'The terms which are displayed on the client portal',
    }),
  ),
  client_portal_privacy_policy: t.Optional(
    t.String({
      example: 'These are the terms of use for using the client portal.',
      description: 'The privacy policy which is displayed on the client portal',
    }),
  ),
  client_can_register: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if clients can register on the client portal',
    }),
  ),
  portal_design_id: t.Optional(
    t.String({ example: 'hd677df', description: 'The design id for the client portal' }),
  ),
  late_fee_endless_percent: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The late fee percentage for endless late fees',
    }),
  ),
  late_fee_endless_amount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The late fee amount for endless late fees',
    }),
  ),
  auto_email_invoice: t.Optional(
    t.Boolean({
      example: false,
      description: 'Determines if invoices are automatically emailed when they are created',
    }),
  ),
  email_signature: t.Optional(
    t.String({ example: 'Bob Smith', description: 'The email signature for emails' }),
  ),
  classification: t.Optional(
    t.String({ example: 'individual', description: 'The classification for the company' }),
  ),
  valid_until: t.Optional(
    t.String({ example: '30 days', description: 'Default validity period for quotes' }),
  ),
  credit_terms: t.Optional(
    t.String({ example: 'Credit note terms', description: 'Default terms for credit notes' }),
  ),
  credit_footer: t.Optional(
    t.String({ example: 'Credit note footer', description: 'Default footer for credit notes' }),
  ),
  global_tag_inheritance: t.Optional(
    t.Boolean({
      example: false,
      description:
        'When true, newly created records inherit matching global tags from related records',
    }),
  ),
  documents_public_by_default: t.Optional(
    t.Boolean({
      example: true,
      description: 'When true, newly uploaded documents are public by default',
    }),
  ),
  hidden_payment_types: t.Optional(
    t.String({
      example: '3,25',
      description: 'Comma separated payment type ids hidden from the manual payment type pickers',
    }),
  ),
  france_reporting_enabled: t.Optional(
    t.Boolean({
      example: false,
      description: 'When true, French tax reporting extras are enabled',
    }),
  ),
  france_reporting_schedule: t.Optional(
    t.String({
      example: 'ten_day',
      description: 'The French reporting schedule. ten_day or monthly',
    }),
  ),
  brevo_secret: t.Optional(t.String({ description: 'The Brevo API key used to send emails' })),
  client_portal_enable_uploads: t.Optional(
    t.Boolean({ description: 'Whether clients can upload documents in the client portal' }),
  ),
  credit_design_id: t.Optional(
    t.String({ description: 'The hashed id of the default credit design' }),
  ),
  delivery_note_design_id: t.Optional(
    t.String({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the delivery note PDF. When it is empty or not a template, the built-in layout is used',
    }),
  ),
  e_expense_forward_email: t.Optional(
    t.String({
      description:
        'Email address received e-expenses are forwarded to, for a processing service such as Yuki or WinAuditor',
    }),
  ),
  e_invoice_forward_email: t.Optional(
    t.String({
      description:
        'Email address sent e-invoices are forwarded to, for a processing service such as Yuki or WinAuditor',
    }),
  ),
  e_quote_type: t.Optional(
    t.String({ description: 'The e-quote standard, for example OrderX_Comfort' }),
  ),
  email_quote_subject_reminder1: t.Optional(
    t.String({
      description:
        'Subject line of the first quote reminder email. Empty uses the built-in default subject; template variables such as $number are replaced',
    }),
  ),
  email_quote_template_reminder1: t.Optional(
    t.String({
      description:
        'Body of the first quote reminder email. Empty uses the built-in default template; template variables such as $number are replaced',
    }),
  ),
  email_subject_credit: t.Optional(
    t.String({
      description:
        'Subject line of the email sent with a credit. Empty uses the built-in default subject; template variables such as $number are replaced',
    }),
  ),
  email_subject_payment_failed: t.Optional(
    t.String({
      description:
        'Subject line of the email sent when a payment fails. Empty uses the built-in default subject; template variables such as $number are replaced',
    }),
  ),
  email_subject_payment_partial: t.Optional(
    t.String({
      description:
        'Subject line of the email sent when a partial payment is received. Empty uses the built-in default subject; template variables such as $number are replaced',
    }),
  ),
  email_template_credit: t.Optional(
    t.String({
      description:
        'Body of the email sent with a credit. Empty uses the built-in default template; template variables such as $number are replaced',
    }),
  ),
  email_template_payment_failed: t.Optional(
    t.String({
      description:
        'Body of the email sent when a payment fails. Empty uses the built-in default template; template variables such as $number are replaced',
    }),
  ),
  email_template_payment_partial: t.Optional(
    t.String({
      description:
        'Body of the email sent when a partial payment is received. Empty uses the built-in default template; template variables such as $number are replaced',
    }),
  ),
  enable_client_profile_update: t.Optional(
    t.Boolean({
      description: "Whether contacts can edit the client's details in the client portal",
    }),
  ),
  enable_quote_reminder1: t.Optional(
    t.Boolean({ description: 'Whether the first quote reminder is sent' }),
  ),
  enable_rappen_rounding: t.Optional(
    t.Boolean({
      description: 'Whether invoice totals are rounded to the nearest 0.05 (Swiss Rappen rounding)',
    }),
  ),
  id_number: t.Optional(
    t.String({
      description: "The company's registration number, shown on documents as $company.id_number",
    }),
  ),
  late_fee_percent1: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The late fee added with the first reminder, as a percentage of the balance',
    }),
  ),
  late_fee_percent2: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The late fee added with the second reminder, as a percentage of the balance',
    }),
  ),
  late_fee_percent3: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The late fee added with the third reminder, as a percentage of the balance',
    }),
  ),
  merge_e_invoice_to_pdf: t.Optional(
    t.Boolean({ description: 'Whether the e-invoice XML is embedded in the PDF' }),
  ),
  page_layout: t.Optional(
    t.String({ description: 'The PDF page orientation, portrait or landscape' }),
  ),
  payment_email_all_contacts: t.Optional(
    t.Boolean({ description: 'Whether the payment email is sent to all contacts' }),
  ),
  payment_flow: t.Optional(
    t.String({ description: 'The client portal payment flow, smooth or default' }),
  ),
  payment_receipt_design_id: t.Optional(
    t.String({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the payment receipt PDF attached to the payment email. When it is empty or not a template, the built-in layout is used',
    }),
  ),
  payment_refund_design_id: t.Optional(
    t.String({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the refund receipt PDF attached to the refund email. When it is empty or not a template, the built-in layout is used',
    }),
  ),
  pdf_variables: t.Optional(
    t.Object({}, { description: 'The fields shown in each section of the PDF' }),
  ),
  portal_custom_css: t.Optional(t.String({ description: 'Custom CSS for the client portal' })),
  portal_custom_footer: t.Optional(
    t.String({ description: 'Custom footer HTML for the client portal' }),
  ),
  portal_custom_head: t.Optional(
    t.String({ description: 'Custom HTML added to the head of the client portal' }),
  ),
  portal_custom_js: t.Optional(
    t.String({ description: 'Custom JavaScript for the client portal' }),
  ),
  preference_product_notes_for_html_view: t.Optional(
    t.Boolean({
      description:
        'Whether the item description is shown instead of the item title in the HTML view of an invoice',
    }),
  ),
  project_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The incrementing counter for project numbers',
    }),
  ),
  project_number_pattern: t.Optional(
    t.String({ description: 'Allows customisation of the project number pattern' }),
  ),
  quote_late_fee_amount1: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Stored only: no late fee is added to quotes',
    }),
  ),
  quote_late_fee_percent1: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Stored only: no late fee is added to quotes',
    }),
  ),
  quote_num_days_reminder1: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of days before or after the date chosen by quote_schedule_reminder1 that the first quote reminder is sent',
    }),
  ),
  quote_schedule_reminder1: t.Optional(
    t.String({
      description:
        'When the first quote reminder is sent: before_valid_until_date, after_valid_until_date or after_quote_date',
    }),
  ),
  recurring_expense_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The incrementing counter for recurring expense numbers',
    }),
  ),
  recurring_expense_number_pattern: t.Optional(
    t.String({ description: 'Allows customisation of the recurring expense number pattern' }),
  ),
  recurring_number_prefix: t.Optional(
    t.String({
      description: 'A prefix added to the numbers of invoices generated by recurring invoices',
    }),
  ),
  recurring_quote_number_counter: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The incrementing counter for recurring quote numbers',
    }),
  ),
  recurring_quote_number_pattern: t.Optional(
    t.String({ description: 'Allows customisation of the recurring quote number pattern' }),
  ),
  ses_access_key: t.Optional(t.String({ description: 'The Amazon SES access key id' })),
  ses_from_address: t.Optional(
    t.String({ description: 'The Amazon SES sending address, must be verified in AWS' }),
  ),
  ses_region: t.Optional(t.String({ description: 'The Amazon SES region, for example us-east-1' })),
  ses_secret_key: t.Optional(t.String({ description: 'The Amazon SES secret key' })),
  ses_topic_arn: t.Optional(
    t.String({ description: 'The Amazon SES topic ARN, only needed for webhook tracking' }),
  ),
  show_pdfhtml_on_mobile: t.Optional(
    t.Boolean({
      description:
        'Whether the client portal shows invoices as HTML instead of the PDF on mobile devices',
    }),
  ),
  skip_automatic_email_with_peppol: t.Optional(
    t.Boolean({
      description:
        'Whether invoices generated by recurring invoices and sent through PEPPOL are not also emailed to the client',
    }),
  ),
  statement_design_id: t.Optional(
    t.String({
      description:
        'The hashed id of the template design (a design with is_template set) used to render the client statement PDF. When it is empty or not a template, the built-in layout is used',
    }),
  ),
  task_round_to_nearest: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The interval in seconds task times are rounded to',
    }),
  ),
  task_round_up: t.Optional(
    t.Boolean({ description: 'Whether task times are rounded up, otherwise down' }),
  ),
  unlock_invoice_documents_after_payment: t.Optional(
    t.Boolean({
      description:
        "Whether the invoice's documents are made public, and so visible to the client, once the invoice is paid",
    }),
  ),
  use_unapplied_payment: t.Optional(
    t.String({
      description:
        "Whether auto billing first uses the client's unapplied payments: always, option or off",
    }),
  ),
})

export const CompanyUserRefSchema = t.Object({
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the company user was created, as a Unix timestamp in seconds',
    }),
  ),
  ninja_portal_url: t.Optional(
    t.String({ description: 'The URL of the Invoice Ninja account portal' }),
  ),
  notifications: t.Optional(
    t.Object({}, { description: 'The notification preferences of the user in this company' }),
  ),
  permissions_updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
    }),
  ),
  permissions: t.Optional(
    t.String({
      example: 'create_invoice,create_client,view_client',
      description: 'The user permissions for this company in a comma separated list',
    }),
  ),
  settings: t.ReadonlyOptional(
    t.Object(
      {},
      {
        description:
          'Settings that are used for the flutter applications to store user preferences / metadata',
        readOnly: true,
      },
    ),
  ),
  react_settings: t.ReadonlyOptional(
    t.Object(
      {},
      { description: 'Dedicated settings object for the react web application', readOnly: true },
    ),
  ),
  flutter_settings: t.ReadonlyOptional(
    t.Object(
      {},
      {
        description:
          'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
        readOnly: true,
      },
    ),
  ),
  is_owner: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Determines whether the user owns this company',
      readOnly: true,
    }),
  ),
  is_admin: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Determines whether the user is the admin of this company',
      readOnly: true,
    }),
  ),
  is_locked: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Determines whether the users access to this company has been locked',
      readOnly: true,
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1231232312321,
      description: 'The last time the record was modified, format Unix Timestamp',
    }),
  ),
})

export const UserSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The hashed id of the user', readOnly: true }),
  ),
  first_name: t.Optional(t.String({ example: 'Brad', description: 'The first name of the user' })),
  last_name: t.Optional(t.String({ example: 'Pitt', description: 'The last name of the user' })),
  email: t.Optional(t.String({ example: 'brad@pitt.com', description: 'The users email address' })),
  phone: t.Optional(t.String({ example: '555-1233-23232', description: 'The users phone number' })),
  signature: t.Optional(
    t.String({ example: 'Have a nice day!', description: 'The users sign off signature' }),
  ),
  oauth_provider_id: t.ReadonlyOptional(
    t.String({ example: 'google', description: 'The oauth entity id', readOnly: true }),
  ),
  language_id: t.Optional(t.String({ example: '1', description: 'The language id of the user' })),
  verified_phone_number: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Boolean flag if the user has their phone verified. Required to settings up 2FA',
      readOnly: true,
    }),
  ),
  has_password: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the user has a password',
      readOnly: true,
    }),
  ),
  last_confirmed_email_address: t.ReadonlyOptional(
    t.String({
      example: 'bob@gmail.com',
      description: 'The last confirmed email address of the user',
      readOnly: true,
    }),
  ),
  custom_value1: t.Optional(t.String({ example: 'Custom value 1', description: 'A custom value' })),
  custom_value2: t.Optional(t.String({ example: '$1000', description: 'A custom value' })),
  custom_value3: t.Optional(t.String({ example: 'Custom value 3', description: 'A custom value' })),
  custom_value4: t.Optional(t.String({ example: 'Custom value 4', description: 'A custom value' })),
  is_deleted: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the user has been deleted',
      readOnly: true,
    }),
  ),
  google_2fa_secret: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description: 'Whether the user has two factor authentication enabled',
      readOnly: true,
    }),
  ),
  passkey_enabled: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Boolean flag if passkey auth is enabled for this user',
      readOnly: true,
    }),
  ),
  passkey_count: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of registered passkeys for this user',
      readOnly: true,
    }),
  ),
  company_user: t.Optional(CompanyUserRefSchema),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the user was created, as a Unix timestamp in seconds',
    }),
  ),
  email_verified_at: t.Optional(t.Unknown()),
  last_login: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
    }),
  ),
  oauth_user_token: t.Optional(
    t.String({
      description: 'Masked as *** when an OAuth token is stored, otherwise an empty string',
    }),
  ),
  referral_code: t.Optional(
    t.String({
      description: 'The code that new accounts sign up with to be counted as referred by this user',
    }),
  ),
  referral_meta: t.Optional(
    t.Object(
      {},
      {
        description: 'The number of accounts the user referred, by plan: free, pro and enterprise',
      },
    ),
  ),
  settings: t.Optional(
    t.Object(
      {},
      {
        description:
          "The user's settings, currently calendar_connection with the status and email of the connected calendar",
      },
    ),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the user was last changed, as a Unix timestamp in seconds',
    }),
  ),
  user_logged_in_notification: t.Optional(
    t.Boolean({
      description: 'Whether the user is emailed when they log in from a new IP address',
    }),
  ),
})

export const RecurringInvoiceSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the recurring invoice',
      readOnly: true,
    }),
  ),
  user_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The user hashed id' })),
  assigned_user_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The assigned user hashed id' }),
  ),
  client_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The client hashed id' })),
  status_id: t.Optional(t.String({ example: '4', description: 'The invoice status variable' })),
  frequency_id: t.Optional(
    t.String({ example: '4', description: 'The recurring invoice frequency' }),
  ),
  remaining_cycles: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 4,
      description: 'The number of invoices left to be generated',
    }),
  ),
  number: t.Optional(
    t.String({
      example: 'INV_101',
      description:
        'The recurringinvoice number - is a unique alpha numeric number per invoice per company',
    }),
  ),
  po_number: t.Optional(
    t.String({
      example: 'PO-1234',
      description: 'The purchase order associated with this recurring invoice',
    }),
  ),
  terms: t.Optional(
    t.String({ example: 'These are invoice terms', description: 'The invoice terms' }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'These are some public notes',
      description: 'The public notes of the invoice',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'These are some private notes',
      description: 'The private notes of the invoice',
    }),
  ),
  footer: t.Optional(t.String({ example: '', description: 'The invoice footer notes' })),
  custom_value1: t.Optional(
    t.String({ example: '2022-10-01', description: 'A custom field value' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Something custom', description: 'A custom field value' }),
  ),
  custom_value3: t.Optional(t.String({ example: '', description: 'A custom field value' })),
  custom_value4: t.Optional(t.String({ example: '', description: 'A custom field value' })),
  tax_name1: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_name2: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_rate1: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  tax_rate2: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  tax_name3: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_rate3: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  total_taxes: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The total taxes for the invoice' }),
  ),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  amount: t.Optional(t.Number({ format: 'float', example: 10, description: 'The invoice amount' })),
  balance: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The invoice balance' }),
  ),
  paid_to_date: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The amount paid on the invoice to date',
    }),
  ),
  discount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The invoice discount, can be an amount or a percentage',
    }),
  ),
  partial: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The deposit/partial amount' }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag determining if the discount is an amount or a percentage',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ example: true, description: 'Defines if the invoice has been deleted' }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Defines the type of taxes used as either inclusive or exclusive',
    }),
  ),
  date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The date of the recurring invoice, an empty string when not set',
    }),
  ),
  last_sent_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The date the last invoice was generated and sent, an empty string when not set',
    }),
  ),
  next_send_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The date the next invoice is generated, in the client time zone, an empty string when not set',
    }),
  ),
  partial_due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The due date for the deposit/partial amount, an empty string when not set',
    }),
  ),
  due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The due date of the recurring invoice, an empty string when not set. The generated invoices get their due date from due_date_days',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  custom_surcharge1: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'First Custom Surcharge' }),
  ),
  custom_surcharge2: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Second Custom Surcharge' }),
  ),
  custom_surcharge3: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Third Custom Surcharge' }),
  ),
  custom_surcharge4: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Fourth Custom Surcharge' }),
  ),
  custom_surcharge_tax1: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax2: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax3: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax4: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  location_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The client location id that this invoice relates to',
    }),
  ),
  auto_bill: t.Optional(
    t.String({ example: 'always', description: 'Auto-billing configuration setting' }),
  ),
  auto_bill_enabled: t.Optional(
    t.Boolean({ example: true, description: 'Flag indicating whether auto-billing is enabled' }),
  ),
  design_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the design template used for this recurring invoice',
    }),
  ),
  due_date_days: t.Optional(
    t.String({
      example: 'terms',
      description:
        "The day of the month the invoices are due, 'terms' to use the payment terms or 'on_receipt'",
    }),
  ),
  e_invoice: t.Optional(t.Object({}, { description: 'E-invoice configuration and data' })),
  exchange_rate: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The exchange rate used for currency conversion',
    }),
  ),
  project_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the project associated with this recurring invoice',
    }),
  ),
  vendor_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the vendor associated with this recurring invoice',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  entity_type: t.Optional(
    t.String({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  has_expenses: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the recurring invoice was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the recurring invoice' }),
  ),
  invitations: t.Optional(
    t.Array(t.Object({}), { description: 'The invitations of the recurring invoice' }),
  ),
  next_send_datetime: t.Optional(
    t.String({
      description:
        'The date and time the next invoice is generated, in UTC (YYYY-MM-DD HH:MM:SS), an empty string when not set',
    }),
  ),
  recurring_dates: t.Optional(
    t.Array(t.Object({}), {
      description:
        'The upcoming dates a new invoice is created on, only returned with ?show_dates=true; otherwise an empty array',
    }),
  ),
  subscription_id: t.Optional(
    t.String({
      description: 'The hashed id of the subscription that created the recurring invoice',
    }),
  ),
})

export const InvoiceSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The invoice hashed id', readOnly: true }),
  ),
  user_id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The user hashed id', readOnly: true }),
  ),
  assigned_user_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The assigned user hashed id' }),
  ),
  client_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The client hashed id' })),
  status_id: t.Optional(t.String({ example: '4', description: 'The invoice status variable' })),
  number: t.Optional(
    t.String({
      example: 'INV_101',
      description: 'The invoice number - is a unique alpha numeric number per invoice per company',
    }),
  ),
  po_number: t.Optional(
    t.String({
      example: 'PO-1234',
      description: 'The purchase order associated with this invoice',
    }),
  ),
  terms: t.Optional(
    t.String({ example: 'These are invoice terms', description: 'The invoice terms' }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'These are some public notes',
      description: 'The public notes of the invoice',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'These are some private notes',
      description: 'The private notes of the invoice',
    }),
  ),
  footer: t.Optional(t.String({ example: '', description: 'The invoice footer notes' })),
  custom_value1: t.Optional(
    t.String({ example: '2022-10-01', description: 'A custom field value' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Something custom', description: 'A custom field value' }),
  ),
  custom_value3: t.Optional(t.String({ example: '', description: 'A custom field value' })),
  custom_value4: t.Optional(t.String({ example: '', description: 'A custom field value' })),
  tax_name1: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_name2: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_rate1: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  tax_rate2: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  tax_name3: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_rate3: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  total_taxes: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The total taxes for the invoice' }),
  ),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  invitations: t.Optional(
    t.Array(InvoiceInvitationSchema, {
      description: 'An array of objects which define the invitations of the invoice',
    }),
  ),
  amount: t.Optional(t.Number({ format: 'float', example: 10, description: 'The invoice amount' })),
  balance: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The invoice balance' }),
  ),
  paid_to_date: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The amount paid on the invoice to date',
    }),
  ),
  discount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The invoice discount, can be an amount or a percentage',
    }),
  ),
  partial: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The deposit/partial amount' }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag determining if the discount is an amount or a percentage',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ example: true, description: 'Defines if the invoice has been deleted' }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Defines the type of taxes used as either inclusive or exclusive',
    }),
  ),
  date: t.Optional(t.Date({ example: '1994-07-30', description: 'The Invoice Date' })),
  last_sent_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The last date the invoice was sent out (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  next_send_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The next date a reminder is sent (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  partial_due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The due date for the deposit/partial amount (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The due date of the invoice (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  custom_surcharge1: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'First Custom Surcharge' }),
  ),
  custom_surcharge2: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Second Custom Surcharge' }),
  ),
  custom_surcharge3: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Third Custom Surcharge' }),
  ),
  custom_surcharge4: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Fourth Custom Surcharge' }),
  ),
  custom_surcharge_tax1: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax2: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax3: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax4: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  project_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The project associated with this invoice' }),
  ),
  auto_bill_enabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the invoice is set to auto bill',
    }),
  ),
  subscription_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The subscription associated with this invoice',
    }),
  ),
  location_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The client location id that this invoice relates to',
    }),
  ),
  design_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the design template used for this invoice',
    }),
  ),
  e_invoice: t.Optional(t.Object({}, { description: 'E-invoice configuration and data' })),
  recurring_id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description:
        'The hashed id of the recurring invoice that generated this invoice, an empty string when there is none',
      readOnly: true,
    }),
  ),
  documents: t.ReadonlyOptional(
    t.Array(DocumentSchema, {
      description: 'The documents attached to this invoice',
      readOnly: true,
    }),
  ),
  exchange_rate: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The exchange rate used for currency conversion',
    }),
  ),
  vendor_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the vendor associated with this invoice',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  tax_info: t.Optional(t.Object({}, { description: 'Calculated tax data for this entity' })),
  sync: t.Optional(
    t.Union([
      t.Object({}, { description: 'External accounting sync metadata for this entity' }),
      t.Null(),
    ]),
  ),
  entity_type: t.Optional(
    t.String({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  has_expenses: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the invoice was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  backup: t.Optional(t.Union([t.Object({}, { description: 'Invoice backup metadata' }), t.Null()])),
  reminder1_sent: t.Optional(
    t.String({ example: '2024-01-15', description: 'Date the first reminder was sent' }),
  ),
  reminder2_sent: t.Optional(
    t.String({ example: '2024-01-22', description: 'Date the second reminder was sent' }),
  ),
  reminder3_sent: t.Optional(
    t.String({ example: '2024-01-29', description: 'Date the third reminder was sent' }),
  ),
  reminder_last_sent: t.Optional(
    t.String({ example: '2024-01-29', description: 'Date the last reminder was sent' }),
  ),
  reminder_schedule: t.Optional(
    t.String({
      description:
        'A description of the reminder schedule, only returned with ?reminder_schedule=true',
    }),
  ),
  is_locked: t.Optional(
    t.Boolean({
      description:
        'Whether the invoice is locked by the lock_invoices setting, only returned with ?is_locked=true',
    }),
  ),
  schedule: t.Optional(
    t.Array(
      t.Object({
        date: t.Optional(
          t.String({ description: 'The payment date, formatted in the client date format' }),
        ),
        amount: t.Optional(
          t.String({ description: 'The formatted amount, or a percentage such as "50 %"' }),
        ),
        auto_bill: t.Optional(
          t.Boolean({ description: 'Whether the scheduled payment is auto billed' }),
        ),
      }),
      { description: 'The payment schedule, only returned with ?show_schedule=true' },
    ),
  ),
})

export const CreditInvitationSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The entity invitation hashed id',
      readOnly: true,
    }),
  ),
  client_contact_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The client contact hashed id' }),
  ),
  key: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz4343343566236gvbb',
      description: 'The invitation key',
      readOnly: true,
    }),
  ),
  link: t.ReadonlyOptional(
    t.String({
      example: 'https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb',
      description: 'The invitation link',
      readOnly: true,
    }),
  ),
  sent_date: t.ReadonlyOptional(
    t.String({
      description: 'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  viewed_date: t.ReadonlyOptional(
    t.String({
      description: 'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  opened_date: t.ReadonlyOptional(
    t.String({
      description: 'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  email_error: t.ReadonlyOptional(
    t.String({ example: 'The email error', description: 'The email error', readOnly: true }),
  ),
  email_status: t.ReadonlyOptional(t.String({ description: 'The email status', readOnly: true })),
  can_sign: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description:
        'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
      readOnly: true,
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the invitation was created, as a Unix timestamp in seconds',
    }),
  ),
  message_id: t.Optional(
    t.String({
      description:
        'The message id the mail provider returned for the last email sent for this invitation',
    }),
  ),
})

export const CreditSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique hashed ID of the credit',
      readOnly: true,
    }),
  ),
  user_id: t.Optional(
    t.String({
      example: '1a2b3c4d5e',
      description: 'The unique hashed ID of the user associated with the credit',
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({
      example: '6f7g8h9i0j',
      description: 'The unique hashed ID of the assigned user responsible for the credit',
    }),
  ),
  client_id: t.Optional(
    t.String({
      example: 'p1q2r3s4t5',
      description: 'The unique hashed ID of the client associated with the credit',
    }),
  ),
  status_id: t.Optional(
    t.String({ example: '3', description: 'The ID representing the current status of the credit' }),
  ),
  invoice_id: t.Optional(
    t.String({
      example: 'u1v2w3x4y5',
      description: 'The unique hashed ID of the linked invoice to which the credit is applied',
    }),
  ),
  number: t.Optional(
    t.String({
      example: 'QUOTE_101',
      description: 'The unique alphanumeric credit number per company',
    }),
  ),
  po_number: t.Optional(
    t.String({
      example: 'PO_12345',
      description: 'The purchase order number referred to by the credit',
    }),
  ),
  terms: t.Optional(
    t.String({ example: 'Net 30', description: 'The terms associated with the credit' }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'Thank you for your business.',
      description: 'Public notes for the credit',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'Client is requesting a discount.',
      description: 'Private notes for internal use, not visible to the client',
    }),
  ),
  footer: t.Optional(
    t.String({ example: 'Footer text goes here.', description: 'The footer text for the credit' }),
  ),
  custom_value1: t.Optional(
    t.String({
      example: 'Custom data 1',
      description: 'Custom value 1 for additional credit information',
    }),
  ),
  custom_value2: t.Optional(
    t.String({
      example: 'Custom data 2',
      description: 'Custom value 2 for additional credit information',
    }),
  ),
  custom_value3: t.Optional(
    t.String({
      example: 'Custom data 3',
      description: 'Custom value 3 for additional credit information',
    }),
  ),
  custom_value4: t.Optional(
    t.String({
      example: 'Custom data 4',
      description: 'Custom value 4 for additional credit information',
    }),
  ),
  tax_name1: t.Optional(
    t.String({ example: 'VAT', description: 'The name of the first tax applied to the credit' }),
  ),
  tax_name2: t.Optional(
    t.String({ example: 'GST', description: 'The name of the second tax applied to the credit' }),
  ),
  tax_rate1: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The rate of the first tax applied to the credit',
    }),
  ),
  tax_rate2: t.Optional(
    t.Number({
      format: 'float',
      example: 5,
      description: 'The rate of the second tax applied to the credit',
    }),
  ),
  tax_name3: t.Optional(
    t.String({ example: 'PST', description: 'The name of the third tax applied to the credit' }),
  ),
  tax_rate3: t.Optional(
    t.Number({
      format: 'float',
      example: 8,
      description: 'The rate of the third tax applied to the credit',
    }),
  ),
  total_taxes: t.Optional(
    t.Number({
      format: 'float',
      example: 23,
      description: 'The total amount of taxes for the credit',
    }),
  ),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the credit',
    }),
  ),
  invitations: t.Optional(
    t.Array(CreditInvitationSchema, {
      description: 'An array of objects which define the invitations of the credit',
    }),
  ),
  amount: t.Optional(
    t.Number({ format: 'float', example: 100, description: 'The total amount of the credit' }),
  ),
  balance: t.Optional(
    t.Number({
      format: 'float',
      example: 50,
      description: 'The outstanding balance of the credit',
    }),
  ),
  paid_to_date: t.Optional(
    t.Number({
      format: 'float',
      example: 50,
      description: 'The total amount paid to date for the credit',
    }),
  ),
  discount: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The discount applied to the credit' }),
  ),
  partial: t.Optional(
    t.Number({
      format: 'float',
      example: 20,
      description: 'The partial amount applied to the credit',
    }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the discount applied is a fixed amount or a percentage',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ example: false, description: 'Indicates whether the credit has been deleted' }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Indicates whether the tax rates applied to the credit are inclusive or exclusive',
    }),
  ),
  date: t.Optional(
    t.Date({ example: '1994-07-30', description: 'The date the credit was issued' }),
  ),
  last_sent_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The date the credit was last sent out, an empty string when not set',
    }),
  ),
  next_send_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'Not used: no reminders are sent for credits, so this is normally an empty string',
    }),
  ),
  partial_due_date: t.Optional(
    t.Date({
      example: '1994-07-30',
      description: 'The due date for the partial amount of the credit',
    }),
  ),
  due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The due date for the total amount of the credit, an empty string when not set',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'The timestamp of the last time the credit was updated',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'The timestamp of the last time the credit was archived',
    }),
  ),
  custom_surcharge1: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'First custom surcharge amount' }),
  ),
  custom_surcharge2: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Second Custom Surcharge' }),
  ),
  custom_surcharge3: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Third Custom Surcharge' }),
  ),
  custom_surcharge4: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Fourth Custom Surcharge' }),
  ),
  custom_surcharge_tax1: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax2: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax3: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax4: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  location_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The client location id that this invoice relates to',
    }),
  ),
  design_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the design template used for this credit',
    }),
  ),
  exchange_rate: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The exchange rate used for currency conversion',
    }),
  ),
  project_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the project associated with this credit',
    }),
  ),
  subscription_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the subscription associated with this credit',
    }),
  ),
  vendor_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the vendor associated with this credit',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  tax_info: t.Optional(t.Object({}, { description: 'Calculated tax data for this entity' })),
  sync: t.Optional(
    t.Union([
      t.Object({}, { description: 'External accounting sync metadata for this entity' }),
      t.Null(),
    ]),
  ),
  entity_type: t.Optional(
    t.String({ description: 'The entity type identifier returned by the API' }),
  ),
  has_tasks: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  has_expenses: t.Optional(
    t.Boolean({
      example: false,
      description: 'Deprecated. Always false in current API versions.',
      deprecated: true,
    }),
  ),
  e_invoice: t.Optional(t.Object({}, { description: 'E-invoice configuration and data' })),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the credit was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  backup: t.Optional(t.Union([t.Object({}, { description: 'Invoice backup metadata' }), t.Null()])),
  reminder1_sent: t.Optional(
    t.String({ example: '2024-01-15', description: 'Date the first reminder was sent' }),
  ),
  reminder2_sent: t.Optional(
    t.String({ example: '2024-01-22', description: 'Date the second reminder was sent' }),
  ),
  reminder3_sent: t.Optional(
    t.String({ example: '2024-01-29', description: 'Date the third reminder was sent' }),
  ),
  reminder_last_sent: t.Optional(
    t.String({ example: '2024-01-29', description: 'Date the last reminder was sent' }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the credit' }),
  ),
})

export const PaymentableSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'AS3df3A', description: 'The paymentable hashed id', readOnly: true }),
  ),
  invoice_id: t.Optional(t.String({ example: 'AS3df3A', description: 'The invoice hashed id' })),
  credit_id: t.Optional(t.String({ example: 'AS3df3A', description: 'The credit hashed id' })),
  refunded: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The amount that has been refunded for this payment',
    }),
  ),
  amount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The amount that has been applied to the payment',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  payment_id: t.Optional(
    t.String({ description: 'The hashed id of the payment this allocation belongs to' }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the payment allocation was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
})

export const PaymentSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The payment hashed id', readOnly: true }),
  ),
  client_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The client hashed id' })),
  invitation_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The invitation hashed id' }),
  ),
  client_contact_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The client contact hashed id' }),
  ),
  user_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The user hashed id' })),
  type_id: t.Optional(
    t.String({
      example: '1',
      description:
        'The payment type id (see PaymentType for the values), an empty string when not set',
    }),
  ),
  date: t.Optional(t.String({ example: '1-1-2014', description: 'The Payment date' })),
  transaction_reference: t.Optional(
    t.String({
      example: 'xcsSxcs124asd',
      description: 'The transaction reference as defined by the payment gateway',
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The assigned user hashed id' }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'The payment was refunded due to error',
      description: 'The private notes of the payment',
    }),
  ),
  is_manual: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flags whether the payment was made manually or processed via a gateway',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ example: true, description: 'Defines if the payment has been deleted' }),
  ),
  amount: t.Optional(t.Number({ example: 10, description: 'The amount of this payment' })),
  refunded: t.Optional(
    t.Number({ example: 10, description: 'The refunded amount of this payment' }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  company_gateway_id: t.Optional(t.String({ example: '3', description: 'The company gateway id' })),
  paymentables: t.Optional(
    t.Array(PaymentableSchema, {
      description: 'The invoices and credits this payment is applied to',
    }),
  ),
  invoices: t.Optional(t.Array(InvoicePaymentableSchema, { description: '' })),
  credits: t.Optional(t.Array(CreditPaymentableSchema, { description: '' })),
  number: t.Optional(
    t.String({
      example: 'PAY_101',
      description: 'The payment number - is a unique alpha numeric number per payment per company',
    }),
  ),
  custom_value1: t.Optional(
    t.String({
      example: 'Payment reference 123',
      description: 'Custom field for storing additional information',
    }),
  ),
  custom_value2: t.Optional(
    t.String({
      example: 'Approved by John',
      description: 'Custom field for storing additional information',
    }),
  ),
  custom_value3: t.Optional(
    t.String({
      example: 'Urgent payment',
      description: 'Custom field for storing additional information',
    }),
  ),
  custom_value4: t.Optional(
    t.String({
      example: 'Q1 2024',
      description: 'Custom field for storing additional information',
    }),
  ),
  exchange_currency_id: t.Optional(
    t.String({ example: '2', description: 'The unique identifier of the exchange currency' }),
  ),
  exchange_rate: t.Optional(
    t.Number({
      format: 'float',
      example: 1,
      description: 'The exchange rate used for currency conversion',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  applied: t.ReadonlyOptional(
    t.Number({
      format: 'float',
      example: 50,
      description: 'The amount of this payment already applied to invoices or credits',
      readOnly: true,
    }),
  ),
  transaction_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the related bank transaction',
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the payment was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  gateway_type_id: t.Optional(
    t.String({ example: '1', description: 'The payment gateway type id' }),
  ),
  status_id: t.Optional(t.String({ example: '4', description: 'The payment status id' })),
  project_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The project associated with this payment' }),
  ),
  vendor_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The vendor associated with this payment' }),
  ),
  currency_id: t.Optional(
    t.String({ example: '1', description: 'The currency id of the payment' }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the payment' }),
  ),
})

export const ExpenseSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The expense hashed id', readOnly: true }),
  ),
  user_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The user hashed id' })),
  assigned_user_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The assigned user hashed id' }),
  ),
  project_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The associated project_id' }),
  ),
  client_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The client hashed id' })),
  invoice_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The related invoice hashed id' }),
  ),
  bank_id: t.Optional(
    t.String({ example: '', description: 'The bank id related to this expense' }),
  ),
  invoice_currency_id: t.Optional(
    t.String({ example: '1', description: 'The currency id of the related invoice' }),
  ),
  currency_id: t.Optional(
    t.String({ example: '2', description: 'The currency id of the expense' }),
  ),
  payment_type_id: t.Optional(t.String({ example: '', description: 'The payment type id' })),
  recurring_expense_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The related recurring expense this expense was created from',
    }),
  ),
  private_notes: t.Optional(
    t.String({ example: '', description: 'The private notes of the expense' }),
  ),
  public_notes: t.Optional(
    t.String({ example: '', description: 'The public notes of the expense' }),
  ),
  transaction_reference: t.Optional(
    t.String({ example: '', description: 'The transaction references of the expense' }),
  ),
  custom_value1: t.Optional(t.String({ example: '', description: 'A custom value' })),
  custom_value2: t.Optional(t.String({ example: '', description: 'A custom value' })),
  custom_value3: t.Optional(t.String({ example: '', description: 'A custom value' })),
  custom_value4: t.Optional(t.String({ example: '', description: 'A custom value' })),
  tax_name1: t.Optional(t.String({ example: 'GST', description: 'Tax Name 1' })),
  tax_name2: t.Optional(t.String({ example: 'VAT', description: 'Tax Name 2' })),
  tax_name3: t.Optional(t.String({ example: 'IVA', description: 'Tax Name 3' })),
  tax_rate1: t.Optional(t.Number({ format: 'float', example: 10, description: 'Tax rate 1' })),
  tax_rate2: t.Optional(t.Number({ format: 'float', example: 10, description: 'Tax rate 2' })),
  tax_rate3: t.Optional(t.Number({ format: 'float', example: 10, description: 'Tax rate 3' })),
  amount: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The total expense amont' }),
  ),
  foreign_amount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The total foreign amount of the expense',
    }),
  ),
  exchange_rate: t.Optional(
    t.Number({
      format: 'float',
      example: 0.8,
      description: 'The exchange rate at the time of the expense',
    }),
  ),
  date: t.Optional(
    t.String({ example: '2022-12-01', description: 'The expense date format Y-m-d' }),
  ),
  payment_date: t.Optional(
    t.String({
      example: '2022-12-01',
      description: 'The date of payment for the expense, format Y-m-d',
    }),
  ),
  should_be_invoiced: t.Optional(
    t.Boolean({ example: true, description: 'Flag whether the expense should be invoiced' }),
  ),
  is_deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean determining whether the expense has been deleted',
    }),
  ),
  invoice_documents: t.Optional(
    t.Boolean({ example: true, description: 'Passing the expense documents over to the invoice' }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  calculate_tax_by_amount: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Flag indicating whether to calculate tax based on amount rather than percentage',
    }),
  ),
  category_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the expense category',
    }),
  ),
  number: t.Optional(
    t.String({ example: 'EXP-0001', description: 'The unique number assigned to this expense' }),
  ),
  tax_amount1: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The amount of the first tax' }),
  ),
  tax_amount2: t.Optional(
    t.Number({ format: 'float', example: 5, description: 'The amount of the second tax' }),
  ),
  tax_amount3: t.Optional(
    t.Number({ format: 'float', example: 2.5, description: 'The amount of the third tax' }),
  ),
  transaction_id: t.Optional(
    t.String({
      example: 'txn_1234567890',
      description: 'The unique identifier of the transaction',
    }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag indicating whether taxes are included in the price',
    }),
  ),
  vendor_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the vendor associated with this expense',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  expense_currency_id: t.Optional(
    t.String({
      example: '2',
      description: 'The currency id of the expense (alias of currency_id)',
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the expense was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  entity_type: t.Optional(
    t.String({ example: 'expense', description: 'The entity type identifier returned by the API' }),
  ),
  e_invoice: t.Optional(t.Object({}, { description: 'E-invoice configuration and data' })),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the expense' }),
  ),
})

export const ProjectSchema = t.Object({
  id: t.Readonly(
    t.String({ example: 'Opnel5aKBz', description: 'The project hashed id', readOnly: true }),
  ),
  user_id: t.String({ example: 'Opnel5aKBz', description: 'The user hashed id' }),
  assigned_user_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The assigned user identifier associated with the project',
    }),
  ),
  client_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The client identifier associated with the project',
    }),
  ),
  name: t.String({ example: 'New Project', description: 'The name of the project' }),
  task_rate: t.Number({
    format: 'float',
    example: 10,
    description: 'The default rate per task for the project',
  }),
  due_date: t.Optional(
    t.String({
      example: '2019-01-01',
      description: 'The due date for the project, an empty string when not set',
    }),
  ),
  private_notes: t.Optional(t.String({ description: 'Private notes associated with the project' })),
  budgeted_hours: t.Number({
    format: 'float',
    description: 'The number of budgeted hours for the project',
  }),
  custom_value1: t.Optional(t.String({ description: 'Custom value field 1' })),
  custom_value2: t.Optional(t.String({ description: 'Custom value field 2' })),
  custom_value3: t.Optional(t.String({ description: 'Custom value field 3' })),
  custom_value4: t.Optional(t.String({ description: 'Custom value field 4' })),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'The timestamp of the project creation',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'The timestamp of the last project update',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'The timestamp of the project deletion',
    }),
  ),
  public_notes: t.Optional(t.String({ description: 'Public notes associated with the project' })),
  is_deleted: t.Boolean({ description: 'A flag indicating if the project is deleted' }),
  number: t.Optional(t.String({ description: 'The project number' })),
  color: t.String({ description: 'The color associated with the project' }),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to the project' })),
  current_hours: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 12,
      description: 'Logged hours currently recorded against the project',
      readOnly: true,
    }),
  ),
  budgeted_amount: t.Optional(
    t.Number({
      format: 'float',
      example: 5000,
      description: 'The budgeted monetary amount for the project',
    }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the project' }),
  ),
})

export const TaskSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The hashed id of the task', readOnly: true }),
  ),
  user_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the user who created the task',
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The assigned user of the task' }),
  ),
  client_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The hashed if of the client' }),
  ),
  invoice_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the invoice associated with the task',
    }),
  ),
  project_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the project associated with the task',
    }),
  ),
  number: t.Optional(t.String({ example: 'TASK-123', description: 'The number of the task' })),
  time_log: t.Optional(
    t.String({
      example: '[[1,2],[3,4]]',
      description: 'An array of unix time stamps defining the start and end times of the task',
    }),
  ),
  is_running: t.Optional(
    t.Boolean({ example: true, description: 'Determines if the task is still running' }),
  ),
  is_deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the task has been deleted',
    }),
  ),
  description: t.Optional(
    t.String({ example: 'A wonder task to work on', description: 'The task description' }),
  ),
  duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3600,
      description: 'The task duration in seconds',
    }),
  ),
  due_date: t.Optional(
    t.String({
      example: '2024-01-31',
      description: 'The due date of the task, an empty string when not set',
    }),
  ),
  estimated_duration: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 7200,
        description: 'The estimated duration of the task in seconds, null when not set',
      }),
      t.Null(),
    ]),
  ),
  rate: t.Optional(t.Number({ example: 10, description: 'The task rate' })),
  custom_value1: t.Optional(t.String({ example: '2022-10-10', description: 'A custom value' })),
  custom_value2: t.Optional(t.String({ example: '$1100', description: 'A custom value' })),
  custom_value3: t.Optional(t.String({ example: 'I need help', description: 'A custom value' })),
  custom_value4: t.Optional(t.String({ example: 'INV-3343', description: 'A custom value' })),
  is_date_based: t.Optional(
    t.Boolean({ example: true, description: 'Boolean flag determining if the task is date based' }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  meta: t.Optional(
    t.Object(
      {},
      {
        description:
          'Calendar sync data: calendar_event_id, the id of the calendar event linked to the task. An empty object when there is none',
      },
    ),
  ),
  status_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The unique identifier of the task status' }),
  ),
  status_order: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Sort order for status display, null when the task has not been sorted',
      }),
      t.Null(),
    ]),
  ),
  status_sort_order: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Alternative sort order for status',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to the task' })),
  date: t.Optional(
    t.String({
      example: '2024-01-15',
      description:
        "The date the task's first time log starts (YYYY-MM-DD), an empty string when the task has no time log",
    }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the task' }),
  ),
  project: t.Optional(ProjectSchema),
})

export const VendorSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the vendor. This is a unique identifier for the vendor.',
      readOnly: true,
    }),
  ),
  user_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description:
        'The hashed id of the user who created the vendor. This is a unique identifier for the user.',
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description:
        'The hashed id of the assigned user to this vendor. This is a unique identifier for the user.',
    }),
  ),
  contacts: t.Optional(
    t.Array(VendorContactSchema, {
      description: 'An array of contacts associated with the vendor.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Harry cafe de wheels', description: 'The name of the vendor.' }),
  ),
  classification: t.Optional(
    t.String({ example: 'individual', description: 'The classification of the vendor.' }),
  ),
  website: t.Optional(
    t.String({ example: 'www.harry.com', description: 'The website of the vendor.' }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'Shhh, do not tell the vendor',
      description:
        'The private notes of the vendor. These notes are only visible to users with appropriate permissions.',
    }),
  ),
  address1: t.Optional(
    t.String({ example: '', description: "The first line of the vendor's address." }),
  ),
  address2: t.Optional(
    t.String({ example: '', description: "The second line of the vendor's address." }),
  ),
  city: t.Optional(t.String({ example: '', description: "The city of the vendor's address." })),
  state: t.Optional(t.String({ example: '', description: "The state of the vendor's address." })),
  postal_code: t.Optional(
    t.String({ example: '', description: "The postal code of the vendor's address." }),
  ),
  phone: t.Optional(
    t.String({ example: '555-3434-3434', description: 'The phone number of the vendor.' }),
  ),
  country_id: t.Optional(
    t.String({
      example: '',
      description: 'The country id of the vendor. This is a unique identifier for the country.',
    }),
  ),
  currency_id: t.Optional(
    t.String({
      example: '4',
      description: 'The currency id of the vendor. This is a unique identifier for the currency.',
    }),
  ),
  custom_value1: t.Optional(
    t.String({ example: '', description: 'The value of the first custom field for the vendor.' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: '', description: 'The value of the second custom field for the vendor.' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: '', description: 'The value of the third custom field for the vendor.' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: '', description: 'The value of the fourth custom field for the vendor.' }),
  ),
  vat_number: t.Optional(t.String({ example: '', description: 'The VAT number of the vendor.' })),
  id_number: t.Optional(t.String({ example: '', description: 'The ID number of the vendor.' })),
  number: t.Optional(t.String({ example: '11234', description: 'The number of the vendor' })),
  is_deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the vendor has been deleted',
    }),
  ),
  language_id: t.Optional(
    t.String({
      example: '1',
      description: 'The language id of the vendor. This is a unique identifier for the language.',
    }),
  ),
  last_login: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 134341234234,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      example: 'Bob the vendor',
      description: 'The display name of the vendor.',
      readOnly: true,
    }),
  ),
  is_tax_exempt: t.Optional(
    t.Boolean({
      example: false,
      description: 'Flag indicating whether the vendor is exempt from taxes',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'These are public notes visible to vendors',
      description: 'Notes that are visible to the vendor',
    }),
  ),
  routing_id: t.Optional(
    t.String({
      example: '0088:12345678901',
      description: 'The routing identifier for e-invoicing',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description:
        'When the vendor was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      readOnly: true,
    }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the vendor' }),
  ),
})

export const ActivitySchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The id field of the activity',
      readOnly: true,
    }),
  ),
  activity_type_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The activity type id' }),
  ),
  client_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The client hashed id' })),
  company_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The company hashed id' })),
  user_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The user hashed id' })),
  invoice_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The invoice hashed id' })),
  payment_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The payment hashed id' })),
  credit_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The credit hashed id' })),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 343421434,
      description: 'Unixtimestamp the last time the record was updated',
    }),
  ),
  expense_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The expense hashed id' })),
  is_system: t.Optional(
    t.Boolean({
      example: true,
      description: 'Defines is the activity was performed by the system',
    }),
  ),
  contact_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The contact hashed id' })),
  task_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The task hashed id' })),
  notes: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'Activity Notes' })),
  token_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed ID of the token who performed the action',
    }),
  ),
  ip: t.Optional(
    t.String({
      example: '192.168.1.252',
      description: 'The IP Address of the user who performed the action',
    }),
  ),
  user: t.Optional(UserSchema),
  client: t.Optional(ClientSchema),
  contact: t.Optional(ClientContactSchema),
  recurring_invoice: t.Optional(RecurringInvoiceSchema),
  invoice: t.Optional(InvoiceSchema),
  credit: t.Optional(CreditSchema),
  quote: t.Optional(QuoteSchema),
  payment: t.Optional(PaymentSchema),
  expense: t.Optional(ExpenseSchema),
  task: t.Optional(TaskSchema),
  purchase_order: t.Optional(PurchaseOrderSchema),
  vendor: t.Optional(VendorSchema),
  vendor_contact: t.Optional(VendorContactSchema),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the activity was created, as a Unix timestamp in seconds',
    }),
  ),
  purchase_order_id: t.Optional(
    t.String({
      description: 'The hashed id of the purchase order, an empty string when not related',
    }),
  ),
  quote_id: t.Optional(
    t.String({ description: 'The hashed id of the quote, an empty string when not related' }),
  ),
  recurring_expense_id: t.Optional(
    t.String({
      description: 'The hashed id of the recurring expense, an empty string when not related',
    }),
  ),
  recurring_invoice_id: t.Optional(
    t.String({
      description: 'The hashed id of the recurring invoice, an empty string when not related',
    }),
  ),
  vendor_contact_id: t.Optional(
    t.String({
      description: 'The hashed id of the vendor contact, an empty string when not related',
    }),
  ),
  vendor_id: t.Optional(
    t.String({ description: 'The hashed id of the vendor, an empty string when not related' }),
  ),
})

export const BTRulesSchema = t.Object({
  data_key: t.Optional(
    t.String({ example: 'description,amount', description: 'The key to search' }),
  ),
  operator: t.Optional(t.String({ example: '>', description: 'The operator flag of the search' })),
  value: t.Optional(t.String({ example: 'bob', description: 'The value to search for' })),
  search_key: t.Optional(
    t.String({
      description:
        'The transaction field a debit rule matches: description, amount, participant or participant_name. Credit rules match on value instead',
    }),
  ),
})

export const BankTransactionRuleSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'AS3df3A',
      description: 'The bank transaction rules hashed id',
      readOnly: true,
    }),
  ),
  name: t.Optional(t.String({ example: 'Rule 1', description: 'The name of the transaction' })),
  rules: t.Optional(
    t.Array(BTRulesSchema, {
      description: 'A mapped collection of the sub rules for the BankTransactionRule',
    }),
  ),
  auto_convert: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flags whether the rule converts the transaction automatically',
    }),
  ),
  matches_on_all: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flags whether all subrules are required for the match',
    }),
  ),
  applies_to: t.Optional(
    t.String({
      example: 'CREDIT',
      description: 'Flags whether the rule applies to a CREDIT or DEBIT',
    }),
  ),
  client_id: t.Optional(t.String({ example: 'AS3df3A', description: 'The client hashed id' })),
  vendor_id: t.Optional(t.String({ example: 'AS3df3A', description: 'The vendor hashed id' })),
  category_id: t.Optional(t.String({ example: 'AS3df3A', description: 'The category hashed id' })),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the bank transaction rule was created, as a Unix timestamp in seconds',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ description: 'Whether the bank transaction rule has been deleted' }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export const BankTransactionSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'AS3df3A', description: 'The bank integration hashed id', readOnly: true }),
  ),
  user_id: t.Optional(t.String({ example: 'AS3df3A', description: 'The user hashed id' })),
  transaction_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 343434,
      description: 'The id of the transaction rule',
    }),
  ),
  amount: t.Optional(t.Number({ example: 10, description: 'The transaction amount' })),
  currency_id: t.Optional(
    t.String({ example: '1', description: 'The currency ID of the currency' }),
  ),
  account_type: t.Optional(t.String({ example: 'creditCard', description: 'The account type' })),
  description: t.Optional(
    t.String({
      example: 'Potato purchases for kevin',
      description: 'The description of the transaction',
    }),
  ),
  category_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'The category id' }),
  ),
  category_type: t.Optional(
    t.String({ example: 'Expenses', description: 'The category description' }),
  ),
  base_type: t.Optional(t.String({ example: 'CREDIT', description: 'Either CREDIT or DEBIT' })),
  date: t.Optional(t.String({ example: '2022-09-01', description: 'The date of the transaction' })),
  bank_account_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The ID number of the bank account',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  bank_integration_id: t.Optional(
    t.String({
      example: 'AS3df3A',
      description:
        'The hashed id of the bank account (bank integration) the transaction was imported from',
    }),
  ),
  ninja_category_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the mapped Invoice Ninja expense category',
    }),
  ),
  status_id: t.Optional(t.String({ example: '1', description: 'The bank transaction status id' })),
  participant: t.Optional(
    t.String({
      example: 'DE89370400440532013000',
      description: 'The counterparty account identifier from the bank feed',
    }),
  ),
  participant_name: t.Optional(
    t.String({ example: 'ACME Supplies', description: 'The counterparty name from the bank feed' }),
  ),
  invoice_ids: t.Optional(
    t.String({
      example: 'JxboYBLegw,JxboYBLeXX',
      description: 'Comma-separated hashed invoice ids matched to this transaction',
    }),
  ),
  expense_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed expense id created from this transaction',
    }),
  ),
  payment_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed payment id matched to this transaction',
    }),
  ),
  vendor_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed vendor id matched to this transaction',
    }),
  ),
  bank_transaction_rule_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the rule that matched this transaction',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ example: false, description: 'Whether the bank transaction is deleted' }),
  ),
  nordigen_transaction_id: t.Optional(
    t.String({
      example: '20220101-abc123',
      description: 'The upstream Nordigen/GoCardless transaction id',
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the bank transaction was created, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'When the bank transaction was last changed, as a Unix timestamp in seconds',
      readOnly: true,
    }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description:
        'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      readOnly: true,
    }),
  ),
})

export const GatewaySchema = t.Object(
  {
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    key: t.Optional(t.String()),
    provider: t.Optional(t.String()),
    visible: t.Optional(t.Boolean()),
    sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    default_gateway_type_id: t.Optional(t.String()),
    site_url: t.Optional(t.String()),
    is_offsite: t.Optional(t.Boolean()),
    is_secure: t.Optional(t.Boolean()),
    fields: t.Optional(t.String()),
    updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    options: t.Optional(
      t.Union(
        [
          t.Record(
            t.String(),
            t.Object({
              refund: t.Optional(t.Boolean()),
              token_billing: t.Optional(t.Boolean()),
              webhooks: t.Optional(t.Array(t.String())),
            }),
          ),
          t.Array(t.Object({}), { maxItems: 0 }),
        ],
        {
          description:
            'Capabilities keyed by gateway type id; an empty array when none are defined',
        },
      ),
    ),
  },
  { description: 'Payment gateway provider details' },
)

export const FeesAndLimitsSchema = t.Object({
  min_limit: t.Optional(
    t.Number({
      format: 'float',
      example: 2,
      description: 'The minimum amount accepted for this gateway',
    }),
  ),
  max_limit: t.Optional(
    t.Number({
      format: 'float',
      example: 2,
      description: 'The maximum amount accepted for this gateway',
    }),
  ),
  fee_amount: t.Optional(
    t.Number({ format: 'float', example: 2, description: 'The gateway fee amount' }),
  ),
  fee_percent: t.Optional(
    t.Number({ format: 'float', example: 2, description: 'The gateway fee percentage' }),
  ),
  fee_tax_name1: t.Optional(t.String({ example: 'GST', description: 'Fee tax name' })),
  fee_tax_name2: t.Optional(t.String({ example: 'VAT', description: 'Fee tax name' })),
  fee_tax_name3: t.Optional(t.String({ example: 'CA Sales Tax', description: 'Fee tax name' })),
  fee_tax_rate1: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The tax rate' }),
  ),
  fee_tax_rate2: t.Optional(
    t.Number({ format: 'float', example: 17.5, description: 'The tax rate' }),
  ),
  fee_tax_rate3: t.Optional(
    t.Number({ format: 'float', example: 25, description: 'The tax rate' }),
  ),
  fee_cap: t.Optional(
    t.Number({
      format: 'float',
      example: 2,
      description: 'If set the fee amount will be no higher than this amount',
    }),
  ),
  adjust_fee_percent: t.Optional(
    t.Boolean({ example: true, description: 'Adjusts the fee to match the exact gateway fee.' }),
  ),
  is_enabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether this payment type is enabled on the gateway',
    }),
  ),
})

export const CompanyGatewaySchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the company gateway',
      readOnly: true,
    }),
  ),
  gateway_key: t.Optional(t.String({ example: '2', description: 'The gateway key (hash)' })),
  gateway: t.Optional(GatewaySchema),
  accepted_credit_cards: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 32,
      description: 'Bitmask representation of cards',
    }),
  ),
  require_billing_address: t.Optional(
    t.Boolean({
      example: true,
      description: 'Determines if the the billing address is required prior to payment.',
    }),
  ),
  require_shipping_address: t.Optional(
    t.Boolean({
      example: true,
      description: 'Determines if the the billing address is required prior to payment.',
    }),
  ),
  config: t.Optional(
    t.String({ example: 'dfadsfdsafsafd', description: 'The configuration map for the gateway' }),
  ),
  update_details: t.Optional(
    t.Boolean({
      example: true,
      description: 'Determines if the client details should be updated.',
    }),
  ),
  fees_and_limits: t.Optional(
    t.Record(t.String(), FeesAndLimitsSchema, {
      description: 'The fees and limits for the configured gateway, keyed by gateway type id',
    }),
  ),
  always_show_required_fields: t.Optional(
    t.Boolean({
      description:
        "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the gateway was created, as a Unix timestamp in seconds',
    }),
  ),
  custom_value1: t.Optional(
    t.String({
      description:
        'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    }),
  ),
  custom_value2: t.Optional(
    t.String({
      description:
        'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    }),
  ),
  custom_value3: t.Optional(
    t.String({
      description:
        'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    }),
  ),
  custom_value4: t.Optional(
    t.String({
      description:
        'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ description: 'Whether the company gateway has been deleted' }),
  ),
  label: t.Optional(
    t.String({
      description: "The name of this gateway configuration, defaults to the gateway's name",
    }),
  ),
  require_client_name: t.Optional(
    t.Boolean({
      description: 'Whether the client must enter the client name before paying with this gateway',
    }),
  ),
  require_client_phone: t.Optional(
    t.Boolean({
      description:
        'Whether the client must enter the client phone number before paying with this gateway',
    }),
  ),
  require_contact_email: t.Optional(
    t.Boolean({
      description:
        'Whether the client must enter the contact email before paying with this gateway',
    }),
  ),
  require_contact_name: t.Optional(
    t.Boolean({
      description: 'Whether the client must enter the contact name before paying with this gateway',
    }),
  ),
  require_custom_value1: t.Optional(
    t.Boolean({
      description:
        'Whether the client must fill in client custom field 1 before paying with this gateway',
    }),
  ),
  require_custom_value2: t.Optional(
    t.Boolean({
      description:
        'Whether the client must fill in client custom field 2 before paying with this gateway',
    }),
  ),
  require_custom_value3: t.Optional(
    t.Boolean({
      description:
        'Whether the client must fill in client custom field 3 before paying with this gateway',
    }),
  ),
  require_custom_value4: t.Optional(
    t.Boolean({
      description:
        'Whether the client must fill in client custom field 4 before paying with this gateway',
    }),
  ),
  require_cvv: t.Optional(
    t.Boolean({ description: "Whether the Authorize.net card form asks for the card's CVV" }),
  ),
  require_postal_code: t.Optional(
    t.Boolean({
      description: 'Whether the client must enter a postal code before paying with this gateway',
    }),
  ),
  require_zip: t.Optional(
    t.Boolean({
      description: 'Legacy flag, not used by the payment flow. require_postal_code is used instead',
    }),
  ),
  settings: t.Optional(
    t.Object({}, { description: 'Gateway settings that override the company settings' }),
  ),
  show_billing_address: t.Optional(
    t.Boolean({ description: 'Deprecated and not used. require_billing_address is used instead' }),
  ),
  show_shipping_address: t.Optional(
    t.Boolean({ description: 'Deprecated and not used. require_shipping_address is used instead' }),
  ),
  test_mode: t.Optional(t.Boolean({ description: 'Whether the gateway runs in test mode' })),
  token_billing: t.Optional(
    t.String({ description: 'When card details are saved: always, optin, optout or off' }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the gateway was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export const DesignSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'AS3df3A', description: 'The design hashed id', readOnly: true }),
  ),
  name: t.Optional(t.String({ example: 'Beauty', description: 'The design name' })),
  design: t.Optional(
    t.Object(
      {
        includes: t.Optional(
          t.String({
            description:
              'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          }),
        ),
        header: t.Optional(
          t.String({
            description:
              'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          }),
        ),
        body: t.Optional(
          t.String({
            description:
              'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          }),
        ),
        product: t.Optional(
          t.String({
            description:
              'Legacy product table section, kept for older designs. It is not used when the PDF is built',
          }),
        ),
        task: t.Optional(
          t.String({
            description:
              'Legacy task table section, kept for older designs. It is not used when the PDF is built',
          }),
        ),
        footer: t.Optional(
          t.String({
            description:
              'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
          }),
        ),
      },
      { description: 'The HTML sections of the design' },
    ),
  ),
  is_custom: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag to determine if the design is a custom user design',
    }),
  ),
  is_active: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag to determine if the design is available for use',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ example: true, description: 'Flag to determine if the design is deleted' }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 134341234234, description: 'Timestamp' }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 134341234234, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  entities: t.Optional(
    t.String({ description: 'A comma separated list of the entities the design can be used for' }),
  ),
  is_free: t.Optional(
    t.Boolean({
      description: 'Whether the design is one of the built-in free designs (ids 1 to 4)',
    }),
  ),
  is_template: t.Optional(
    t.Boolean({
      description:
        'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
    }),
  ),
})

export const LocationSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Kd5S2M', description: 'The location hashed id', readOnly: true }),
  ),
  name: t.Optional(t.String({ example: 'Warehouse A', description: 'The location name' })),
  address1: t.Optional(
    t.String({ example: '123 Business Street', description: 'The first line of the address' }),
  ),
  address2: t.Optional(
    t.String({ example: 'Suite 100', description: 'The second line of the address' }),
  ),
  city: t.Optional(t.String({ example: 'San Francisco', description: 'The city name' })),
  state: t.Optional(t.String({ example: 'CA', description: 'The state or region' })),
  postal_code: t.Optional(t.String({ example: '94107', description: 'The postal or zip code' })),
  country_id: t.Optional(
    t.String({ example: '840', description: 'The ID of the associated country' }),
  ),
  custom_value1: t.Optional(t.Union([t.String({ description: 'Custom field value 1' }), t.Null()])),
  custom_value2: t.Optional(t.Union([t.String({ description: 'Custom field value 2' }), t.Null()])),
  custom_value3: t.Optional(t.Union([t.String({ description: 'Custom field value 3' }), t.Null()])),
  custom_value4: t.Optional(t.Union([t.String({ description: 'Custom field value 4' }), t.Null()])),
  is_deleted: t.Optional(
    t.Boolean({ example: false, description: 'Indicates if the location has been deleted' }),
  ),
  is_shipping_location: t.Optional(
    t.Boolean({ example: true, description: 'Indicates if this is a shipping location' }),
  ),
  user_id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The user hashed id', readOnly: true }),
  ),
  client_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The client hashed id' })),
  vendor_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The vendor hashed id' })),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1623456789,
      description: 'Timestamp of when the location was created',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1623456999,
      description: 'Timestamp of when the location was last updated',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the location was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  tax_data: t.Optional(
    t.Object(
      {},
      {
        description:
          "Sales tax data the tax provider looked up for the location's address, an empty object when none",
      },
    ),
  ),
})

export const PaymentTermSchema = t.Object({
  num_days: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The payment term length in days',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'NET 1', description: 'The payment term length in string format' }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 134341234234, description: 'Timestamp' }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 134341234234, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 134341234234, description: 'Timestamp' }),
  ),
  id: t.Optional(t.String({ description: 'The payment term hashed id' })),
  is_deleted: t.Optional(t.Boolean({ description: 'Whether the payment term has been deleted' })),
})

export const ProductSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'eP01N', description: 'The hashed product ID.', readOnly: true }),
  ),
  user_id: t.ReadonlyOptional(
    t.String({
      example: 'n30m4',
      description: 'The hashed ID of the user that created this product.',
      readOnly: true,
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({
      example: 'pR0j3',
      description: 'The hashed ID of the user assigned to this product.',
    }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Custom value 1', description: 'Custom value field 1.' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Custom value 2', description: 'Custom value field 2.' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Custom value 3', description: 'Custom value field 3.' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Custom value 4', description: 'Custom value field 4.' }),
  ),
  product_key: t.Optional(t.String({ example: '1234', description: 'The product key.' })),
  notes: t.Optional(
    t.String({
      example: 'These are some notes about the product.',
      description: 'Notes about the product.',
    }),
  ),
  cost: t.Optional(
    t.Number({
      format: 'double',
      example: 10,
      description: 'The cost of the product. (Your purchase price for this product)',
    }),
  ),
  price: t.Optional(
    t.Number({
      format: 'double',
      example: 20,
      description: 'The price of the product that you are charging.',
    }),
  ),
  quantity: t.Optional(
    t.Number({
      format: 'double',
      example: 5,
      description: 'The quantity of the product. (used as a default)',
    }),
  ),
  tax_name1: t.Optional(t.String({ example: 'Tax 1', description: 'The name of tax 1.' })),
  tax_rate1: t.Optional(
    t.Number({ format: 'double', example: 10, description: 'The rate of tax 1.' }),
  ),
  tax_name2: t.Optional(t.String({ example: 'Tax 2', description: 'The name of tax 2.' })),
  tax_rate2: t.Optional(
    t.Number({ format: 'double', example: 5, description: 'The rate of tax 2.' }),
  ),
  tax_name3: t.Optional(t.String({ example: 'Tax 3', description: 'The name of tax 3.' })),
  tax_rate3: t.Optional(
    t.Number({ format: 'double', example: 0, description: 'The rate of tax 3.' }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      format: 'timestamp',
      maximum: 9007199254740991,
      example: 1647604800,
      description: 'The timestamp when the product was archived.',
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      format: 'timestamp',
      maximum: 9007199254740991,
      example: 1647604800,
      description: 'The timestamp when the product was created.',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      format: 'timestamp',
      maximum: 9007199254740991,
      example: 1647691496,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  is_deleted: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description: 'Boolean flag determining if the product has been deleted',
      readOnly: true,
    }),
  ),
  in_stock_quantity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The quantity of the product that is currently in stock',
      default: 0,
    }),
  ),
  stock_notification: t.Optional(
    t.Boolean({
      description: 'Indicates whether stock notifications are enabled for this product',
      default: true,
    }),
  ),
  stock_notification_threshold: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The minimum quantity threshold for which stock notifications will be triggered',
      default: 0,
    }),
  ),
  max_quantity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum quantity that can be ordered for this product',
    }),
  ),
  product_image: t.Optional(
    t.String({ format: 'uri-reference', description: 'The URL of the product image' }),
  ),
  tax_id: t.Optional(
    t.String({
      example: '1',
      description:
        "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      default: '1',
    }),
  ),
  income_account_id: t.Optional(
    t.String({
      example: '42',
      description:
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the product' }),
  ),
})

export const RecurringExpenseSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the recurring expense',
      readOnly: true,
    }),
  ),
  user_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the user who created the recurring expense',
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the user assigned to this recurring expense',
    }),
  ),
  client_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The hashed id of the client' }),
  ),
  invoice_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The hashed id of the invoice' }),
  ),
  bank_id: t.Optional(
    t.String({
      example: '22',
      description: 'The id of the bank associated with this recurring expense',
    }),
  ),
  invoice_currency_id: t.Optional(
    t.String({
      example: '1',
      description: 'The currency id of the invoice associated with this recurring expense',
    }),
  ),
  payment_type_id: t.Optional(t.String({ example: '1', description: 'The payment type id' })),
  private_notes: t.Optional(
    t.String({
      example: 'Private and confidential',
      description: 'The recurring expense private notes',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'This is the best client in the world',
      description: 'The recurring expense public notes',
    }),
  ),
  transaction_reference: t.Optional(
    t.String({
      example: 'EXP-1223-2333',
      description: 'The recurring expense transaction reference',
    }),
  ),
  custom_value1: t.Optional(t.String({ example: '$1000', description: 'Custom value field' })),
  custom_value2: t.Optional(t.String({ example: '2022-10-10', description: 'Custom value field' })),
  custom_value3: t.Optional(t.String({ example: 'short text', description: 'Custom value field' })),
  custom_value4: t.Optional(
    t.String({ example: 'very long text', description: 'Custom value field' }),
  ),
  tax_name1: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  tax_name2: t.Optional(t.String({ example: 'VAT', description: 'The tax name' })),
  tax_rate1: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  tax_rate2: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  tax_name3: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_rate3: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  amount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The total amount of the recurring expense',
    }),
  ),
  frequency_id: t.Optional(
    t.String({
      example: '1',
      description:
        'How often an expense is created, as a frequency id string (see RecurringInvoice frequency_id), an empty string when not set',
    }),
  ),
  remaining_cycles: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of remaining cycles for this recurring expense',
    }),
  ),
  foreign_amount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The foreign currency amount of the recurring expense',
    }),
  ),
  exchange_rate: t.Optional(
    t.Number({ format: 'float', example: 0.8, description: 'The exchange rate for the expernse' }),
  ),
  date: t.Optional(t.String({ example: '', description: 'The date of the expense' })),
  payment_date: t.Optional(t.String({ example: '', description: 'The date the expense was paid' })),
  should_be_invoiced: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the expense should be invoiced',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the recurring expense is deleted',
    }),
  ),
  last_sent_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The date the last expense was created, an empty string when not set',
    }),
  ),
  next_send_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The date the next expense is created, an empty string when not set',
    }),
  ),
  invoice_documents: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Boolean flag determining if the documents associated with this expense should be passed onto the invoice if it is converted to an invoice',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  calculate_tax_by_amount: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Flag indicating whether to calculate tax based on amount rather than percentage',
    }),
  ),
  category_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the expense category',
    }),
  ),
  currency_id: t.Optional(
    t.String({ example: '1', description: 'The unique identifier of the currency' }),
  ),
  number: t.Optional(
    t.String({
      example: 'RE-0001',
      description: 'The unique number assigned to this recurring expense',
    }),
  ),
  project_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the project associated with this recurring expense',
    }),
  ),
  tax_amount1: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The amount of the first tax' }),
  ),
  tax_amount2: t.Optional(
    t.Number({ format: 'float', example: 5, description: 'The amount of the second tax' }),
  ),
  tax_amount3: t.Optional(
    t.Number({ format: 'float', example: 2.5, description: 'The amount of the third tax' }),
  ),
  transaction_id: t.Optional(
    t.String({
      example: 'txn_1234567890',
      description: 'The unique identifier of the transaction',
    }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag indicating whether taxes are included in the price',
    }),
  ),
  vendor_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the vendor associated with this recurring expense',
    }),
  ),
  tags: t.Optional(t.Array(TagAssignmentSchema, { description: 'Tags assigned to this entity' })),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the recurring expense was created, as a Unix timestamp in seconds',
    }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the recurring expense' }),
  ),
  entity_type: t.Optional(
    t.String({ description: 'The type of the record, always "recurringExpense"' }),
  ),
  recurring_dates: t.Optional(
    t.Array(t.Object({}), {
      description:
        'The upcoming dates a new expense is created on, only returned with ?show_dates=true; otherwise an empty array',
    }),
  ),
  recurring_expense_currency_id: t.Optional(
    t.String({ description: 'Deprecated, always an empty string' }),
  ),
  status_id: t.Optional(
    t.String({
      description: 'The status of the recurring expense: 1 draft, 2 active, 3 paused, 4 completed',
    }),
  ),
})

export const SubscriptionSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'Unique identifier for the subscription',
      readOnly: true,
    }),
  ),
  user_id: t.Optional(
    t.String({
      example: 'Ua6Rw4pVbS',
      description: 'Unique identifier for the user associated with the subscription',
    }),
  ),
  frequency_id: t.Optional(
    t.String({ example: '1', description: 'integer const representation of the frequency' }),
  ),
  auto_bill: t.Optional(t.String({ example: 'always', description: 'enum setting' })),
  promo_code: t.Optional(
    t.String({
      example: 'PROMOCODE4U',
      description: 'Promotional code applied to the subscription',
    }),
  ),
  promo_discount: t.Optional(
    t.Number({
      example: 10,
      description: 'Discount percentage or amount applied to the subscription',
    }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({ example: true, description: 'Indicates whether the discount is a fixed amount' }),
  ),
  allow_cancellation: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the subscription can be cancelled',
    }),
  ),
  per_seat_enabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the subscription pricing is per seat',
    }),
  ),
  currency_id: t.Optional(
    t.String({
      example: '1',
      description:
        'Unique identifier for the currency used in the subscription, an empty string when not set',
    }),
  ),
  max_seats_limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'Maximum number of seats allowed for the subscription',
    }),
  ),
  trial_enabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the subscription has a trial period',
    }),
  ),
  trial_duration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 14,
      description: 'Duration of the trial period in days',
    }),
  ),
  allow_query_overrides: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether query overrides are allowed for the subscription',
    }),
  ),
  allow_plan_changes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether plan changes are allowed for the subscription',
    }),
  ),
  refund_period: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description: 'Number of days within which refunds can be requested',
    }),
  ),
  webhook_configuration: t.Optional(
    t.Object(
      {},
      {
        description:
          'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
      },
    ),
  ),
  is_deleted: t.Optional(
    t.Boolean({
      example: false,
      description: 'Indicates whether the subscription has been deleted',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 134341234234, description: 'Timestamp' }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 134341234234, description: 'Timestamp' }),
  ),
  assigned_user_id: t.Optional(
    t.String({
      description: 'The hashed id of the user the subscription is assigned to; empty if none',
    }),
  ),
  company_id: t.Optional(
    t.String({ description: 'The hashed id of the company the subscription belongs to' }),
  ),
  group_id: t.Optional(
    t.String({
      description: 'The hashed id of the group settings applied to clients who subscribe',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'The name of the subscription, shown in the billing portal' }),
  ),
  optional_product_ids: t.Optional(
    t.String({
      description: 'A comma separated list of the hashed ids of optional one-off products',
    }),
  ),
  optional_recurring_product_ids: t.Optional(
    t.String({
      description: 'A comma separated list of the hashed ids of optional recurring products',
    }),
  ),
  plan_map: t.Optional(t.String({ description: 'Deprecated, always an empty string' })),
  price: t.Optional(
    t.Number({
      description: 'The price charged in the billing portal when no promo code is applied',
    }),
  ),
  product_ids: t.Optional(
    t.String({ description: 'A comma separated list of the hashed ids of one-off products' }),
  ),
  promo_price: t.Optional(
    t.Number({
      description: 'The price charged in the billing portal once the promo_code is entered',
    }),
  ),
  purchase_page: t.Optional(
    t.String({ description: 'The client portal URL to purchase the subscription' }),
  ),
  recurring_product_ids: t.Optional(
    t.String({ description: 'A comma separated list of the hashed ids of recurring products' }),
  ),
  registration_required: t.Optional(
    t.Boolean({ description: 'Whether clients have to register before purchasing' }),
  ),
  remaining_cycles: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of billing cycles, -1 for endless',
    }),
  ),
  steps: t.Optional(
    t.String({
      description:
        'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
    }),
  ),
  use_inventory_management: t.Optional(
    t.Boolean({
      description:
        'Whether the billing portal checks product stock and blocks products that are out of stock',
    }),
  ),
})

export const SystemLogSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'AS3df3A', description: 'The account hashed id', readOnly: true }),
  ),
  user_id: t.Optional(t.String({ example: 'AS3df3A', description: 'The user_id hashed id' })),
  client_id: t.Optional(t.String({ example: 'AS3df3A', description: 'The client_id hashed id' })),
  event_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'The Log Type ID' }),
  ),
  category_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'The Category Type ID' }),
  ),
  type_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'The Type Type ID' }),
  ),
  log: t.Optional(
    t.Union([t.Object({}), t.Array(t.Unknown()), t.String()], {
      description: 'The log entry: an object, or a string for plain messages',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  company_id: t.Optional(
    t.String({ description: 'The hashed id of the company the log entry belongs to' }),
  ),
})

export const CompanySchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'WJxbojagwO',
      description: 'The unique hashed identifier for the company',
      readOnly: true,
    }),
  ),
  size_id: t.Optional(
    t.String({
      example: '2',
      description: "The unique identifier representing the company's size category",
    }),
  ),
  industry_id: t.Optional(
    t.String({
      example: '5',
      description: "The unique identifier representing the company's industry category",
    }),
  ),
  slack_webhook_url: t.Optional(
    t.String({
      example: 'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
      description: "The URL for the company's Slack webhook notifications",
    }),
  ),
  google_analytics_key: t.Optional(
    t.String({
      example: 'UA-123456789-1',
      description: "The company's Google Analytics tracking ID",
    }),
  ),
  portal_mode: t.Optional(
    t.String({
      example: 'subdomain',
      description:
        'The mode determining how client-facing URLs are structured (e.g., subdomain, domain, or iframe)',
    }),
  ),
  subdomain: t.Optional(
    t.String({
      example: 'acme',
      description:
        "The subdomain prefix for the company's domain (e.g., 'acme' in acme.domain.com)",
    }),
  ),
  portal_domain: t.Optional(
    t.String({
      example: 'https://subdomain.invoicing.co',
      description: 'The fully qualified domain used for client-facing URLs',
    }),
  ),
  enabled_tax_rates: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of tax rates used per entity',
    }),
  ),
  fill_products: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to auto-fill product descriptions based on the product key',
    }),
  ),
  convert_products: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to convert products between different types or units',
    }),
  ),
  update_products: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to update product descriptions when the description changes',
    }),
  ),
  show_product_details: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to display product details in the user interface',
    }),
  ),
  show_product_cost: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to display product cost is shown in the user interface',
    }),
  ),
  custom_fields: t.Optional(
    t.Object(
      {},
      {
        description:
          'A mapping of custom fields for various objects within the company\n\n**note** \nThe custom fields object is formatted as follows\n\n  key : value\n  entity(integer) : label|type\n\n  for example:\n  "company1": "Number|single_line_text",\n\n  This defines the first company custom field, with label Number which has a custom field type of a single text line\n\n  Supported entity types\n\n  invoice\n  product\n  client\n  contact\n  task\n  user\n  project\n  vendor \n  expense\n  payment     \n\n  Supported input types values\n\n  single_line_text\n  date\n  switch\n\n  For text areas, you only need to supply the label ie "TextArea", the | and type values are not required.\n  For the dropdown the data format is as follows:\n\n  label|your,drop,down,values,in,comma,separated,format\n',
      },
    ),
  ),
  enable_product_cost: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to show or hide the product cost field in the user interface',
    }),
  ),
  enable_product_quantity: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to show or hide the product quantity field in the user interface',
    }),
  ),
  default_quantity: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to use a default quantity for products',
    }),
  ),
  custom_surcharge_taxes1: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the first custom surcharge field',
    }),
  ),
  custom_surcharge_taxes2: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the second custom surcharge field',
    }),
  ),
  custom_surcharge_taxes3: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to apply taxes on custom surcharge amounts for the third custom surcharge field',
    }),
  ),
  custom_surcharge_taxes4: t.Optional(t.Unknown()),
  company_key: t.ReadonlyOptional(
    t.String({
      example: 'Vnb14bRlwiFjc5ckte6cfbygTRkn5IMQ',
      description: 'The static company key hash used to identify the Company',
      readOnly: true,
    }),
  ),
  client_can_register: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether clients can register for the client portal',
    }),
  ),
  enabled_modules: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2048,
      description:
        'Bitmask representation of the modules that are enabled in the application\n\n```\nself::ENTITY_RECURRING_INVOICE => 1,\nself::ENTITY_CREDIT => 2,\nself::ENTITY_QUOTE => 4,\nself::ENTITY_TASK => 8,\nself::ENTITY_EXPENSE => 16,\nself::ENTITY_PROJECT => 32,\nself::ENTITY_VENDOR => 64,\nself::ENTITY_TICKET => 128,\nself::ENTITY_PROPOSAL => 256,\nself::ENTITY_RECURRING_EXPENSE => 512,\nself::ENTITY_RECURRING_TASK => 1024,\nself::ENTITY_RECURRING_QUOTE => 2048,\n```\n\nThe default per_page value is 20.\n',
    }),
  ),
  first_day_of_week: t.Optional(
    t.String({ example: '1', description: 'The first day of the week for the company' }),
  ),
  first_month_of_year: t.Optional(
    t.String({ example: '1', description: 'The first month for the company financial year' }),
  ),
  enabled_item_tax_rates: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of tax rates used per item',
    }),
  ),
  is_large: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether the company is considered large',
    }),
  ),
  mark_expenses_invoiceable: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to mark expenses as invoiceable by default',
    }),
  ),
  mark_expenses_paid: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to mark expenses as paid by default',
    }),
  ),
  invoice_expense_documents: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to include expense documents on invoices by default',
    }),
  ),
  auto_start_tasks: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to auto-start tasks by default',
    }),
  ),
  invoice_task_timelog: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to include task time logs on invoices by default',
    }),
  ),
  invoice_task_documents: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to include task documents on invoices by default',
    }),
  ),
  show_tasks_table: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to show the tasks table on invoices by default',
    }),
  ),
  is_disabled: t.Optional(
    t.Boolean({ example: true, description: 'A flag determining whether the company is disabled' }),
  ),
  default_task_is_date_based: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to default tasks to be date-based',
    }),
  ),
  enable_product_discount: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to show or hide the product discount field in the user interface',
    }),
  ),
  calculate_expense_tax_by_amount: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to calculate expense taxes by amount',
    }),
  ),
  expense_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to include taxes in the expense amount',
    }),
  ),
  session_timeout: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 60,
      description: 'The session timeout for the company',
    }),
  ),
  oauth_password_required: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to require a password for `dangerous` actions when using OAuth',
    }),
  ),
  invoice_task_datelog: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to include task date logs on invoices by default',
    }),
  ),
  default_password_timeout: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 60,
      description: 'The default password timeout for the company',
    }),
  ),
  show_task_end_date: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to show the task end date on invoices by default',
    }),
  ),
  markdown_enabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether markdown is enabled for the company',
    }),
  ),
  report_include_drafts: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to include draft invoices in reports',
    }),
  ),
  client_registration_fields: t.Optional(
    t.Array(
      t.Object({
        key: t.Optional(
          t.String({
            example: 'first_name',
            description:
              'The client or contact field this entry controls, e.g. first_name, email, phone, password, name or address1',
          }),
        ),
        required: t.Optional(
          t.Boolean({ description: 'Whether the field must be filled in to register' }),
        ),
        visible: t.Optional(
          t.Boolean({ description: 'Whether the field is shown on the registration form' }),
        ),
      }),
      {
        description:
          'The fields of the client portal registration form, as a list of {key, required, visible} entries',
      },
    ),
  ),
  stop_on_unpaid_recurring: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to stop recurring invoices when they are unpaid',
    }),
  ),
  use_quote_terms_on_conversion: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to use quote terms on conversion to an invoice',
    }),
  ),
  enable_applying_payments: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to enable applying payments to invoices',
    }),
  ),
  track_inventory: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to track inventory for the company',
    }),
  ),
  inventory_notification_threshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 60,
      description: 'The inventory notification threshold for the company',
    }),
  ),
  stock_notification: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to send stock notifications for the company',
    }),
  ),
  matomo_url: t.Optional(
    t.String({
      example: 'https://matomo.example.com',
      description: 'The Matomo URL for the company',
    }),
  ),
  matomo_id: t.Optional(t.String({ example: '1', description: 'The Matomo ID for the company' })),
  enabled_expense_tax_rates: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of tax rates used per expense',
    }),
  ),
  invoice_task_project: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to include the project on invoices by default',
    }),
  ),
  report_include_deleted: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to include deleted invoices in reports',
    }),
  ),
  invoice_task_lock: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to lock tasks when invoiced',
    }),
  ),
  convert_payment_currency: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to convert the payment currency',
    }),
  ),
  convert_expense_currency: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to convert the expense currency',
    }),
  ),
  notify_vendor_when_paid: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to notify the vendor when an expense is paid',
    }),
  ),
  invoice_task_hours: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to include the task hours on invoices by default',
    }),
  ),
  calculate_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'A flag determining whether to calculate taxes for the company',
    }),
  ),
  tax_data: t.Optional(t.Object({}, { description: 'The tax data for the company' })),
  origin_tax_data: t.Optional(t.Object({}, { description: 'The origin tax data for the company' })),
  invoice_task_project_header: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to include the project header on invoices by default',
    }),
  ),
  invoice_task_item_description: t.Optional(
    t.Boolean({
      example: true,
      description:
        'A flag determining whether to include the item description on invoices by default',
    }),
  ),
  expense_mailbox: t.Optional(
    t.String({
      example: 'expenses@company.com',
      description: 'The email address for the expense mailbox',
    }),
  ),
  expense_mailbox_active: t.Optional(
    t.Boolean({ example: true, description: 'Whether the expense mailbox is active' }),
  ),
  inbound_mailbox_allow_company_users: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether company users are allowed to use the inbound mailbox',
    }),
  ),
  inbound_mailbox_allow_vendors: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether vendors are allowed to use the inbound mailbox',
    }),
  ),
  inbound_mailbox_allow_clients: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether clients are allowed to use the inbound mailbox',
    }),
  ),
  inbound_mailbox_allow_unknown: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether unknown senders are allowed to use the inbound mailbox',
    }),
  ),
  inbound_mailbox_whitelist: t.Optional(
    t.String({
      example: 'user1@example.com,user2@example.com',
      description: 'Comma-separated list of whitelisted email addresses for the inbound mailbox',
    }),
  ),
  inbound_mailbox_blacklist: t.Optional(
    t.String({
      example: 'spam@example.com,unwanted@example.com',
      description: 'Comma-separated list of blacklisted email addresses for the inbound mailbox',
    }),
  ),
  smtp_host: t.Optional(
    t.String({ example: 'smtp.gmail.com', description: 'The SMTP host for sending emails' }),
  ),
  smtp_port: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 587,
      description: 'The SMTP port for sending emails',
    }),
  ),
  smtp_encryption: t.Optional(
    t.Union([
      t.UnionEnum(['tls', 'ssl', ''], {
        example: 'tls',
        description:
          'The encryption used for the custom SMTP server, for example tls or ssl; tls is used when it is not set',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  smtp_local_domain: t.Optional(
    t.String({ example: 'company.com', description: 'The local domain for SMTP' }),
  ),
  smtp_verify_peer: t.Optional(
    t.Boolean({ example: true, description: 'Whether to verify the SMTP peer' }),
  ),
  e_invoice: t.Optional(t.Object({}, { description: 'E-invoice settings for the company' })),
  legal_entity_id: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1234,
        description:
          "The id of the company's legal entity on the Storecove e-invoicing network, null when the company is not registered",
      }),
      t.Null(),
    ]),
  ),
  convert_rate_to_client: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag indicating whether to convert rates to the client currency',
    }),
  ),
  enable_shop_api: t.Optional(
    t.Boolean({ example: true, description: 'Flag indicating whether the shop API is enabled' }),
  ),
  markdown_email_enabled: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag indicating whether markdown formatting is enabled in emails',
    }),
  ),
  use_comma_as_decimal_place: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag indicating whether to use comma as decimal separator instead of period',
    }),
  ),
  settings: t.Optional(CompanySettingsSchema),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Always 0: companies cannot be archived' }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the company was created, as a Unix timestamp in seconds',
    }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the company' }),
  ),
  enable_modules: t.Optional(
    t.Boolean({ description: 'Whether DocuNinja is enabled for the company' }),
  ),
  expense_amount_is_pretax: t.Optional(t.Boolean({ description: 'Deprecated, always true' })),
  google_analytics_url: t.Optional(
    t.String({ description: 'Deprecated, the Google Analytics key' }),
  ),
  has_e_invoice_certificate: t.Optional(
    t.Boolean({
      description:
        'Whether an e-invoicing certificate has been uploaded. The certificate itself is never returned',
    }),
  ),
  has_e_invoice_certificate_passphrase: t.Optional(
    t.Boolean({
      description:
        'Whether a passphrase for the e-invoicing certificate is stored. The passphrase itself is never returned',
    }),
  ),
  hide_empty_columns_on_pdf: t.Optional(
    t.Boolean({
      description: 'Deprecated, always false. The setting is settings.hide_empty_columns_on_pdf',
    }),
  ),
  quickbooks: t.Optional(t.Unknown()),
  smtp_password: t.Optional(
    t.String({
      description: 'Masked as ******** when an SMTP password is set, otherwise an empty string',
    }),
  ),
  smtp_username: t.Optional(
    t.String({
      description: 'Masked as ******** when an SMTP username is set, otherwise an empty string',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the company was last changed, as a Unix timestamp in seconds',
    }),
  ),
  use_credits_payment: t.Optional(
    t.String({
      description: "Deprecated, always 'always'. The setting is settings.use_credits_payment",
    }),
  ),
  activities: t.Optional(
    t.Array(ActivitySchema, {
      description: 'The activities of the company, returned with include=activities',
    }),
  ),
  bank_integrations: t.Optional(
    t.Array(BankIntegrationSchema, {
      description: 'The bank integrations of the company, returned with include=bank_integrations',
    }),
  ),
  bank_transaction_rules: t.Optional(
    t.Array(BankTransactionRuleSchema, {
      description:
        'The bank transaction rules of the company, returned with include=bank_transaction_rules',
    }),
  ),
  bank_transactions: t.Optional(
    t.Array(BankTransactionSchema, {
      description: 'The bank transactions of the company, returned with include=bank_transactions',
    }),
  ),
  clients: t.Optional(
    t.Array(ClientSchema, {
      description: 'The clients of the company, returned with include=clients',
    }),
  ),
  company_gateways: t.Optional(
    t.Array(CompanyGatewaySchema, {
      description: 'The payment gateways of the company, returned with include=company_gateways',
    }),
  ),
  credits: t.Optional(
    t.Array(CreditSchema, {
      description: 'The credits of the company, returned with include=credits',
    }),
  ),
  designs: t.Optional(
    t.Array(DesignSchema, {
      description: 'The designs of the company, returned with include=designs',
    }),
  ),
  expense_categories: t.Optional(
    t.Array(ExpenseCategorySchema, {
      description:
        'The expense categories of the company, returned with include=expense_categories',
    }),
  ),
  expenses: t.Optional(
    t.Array(ExpenseSchema, {
      description: 'The expenses of the company, returned with include=expenses',
    }),
  ),
  groups: t.Optional(
    t.Array(GroupSettingSchema, {
      description: 'The group settings of the company, returned with include=groups',
    }),
  ),
  invoices: t.Optional(
    t.Array(InvoiceSchema, {
      description: 'The invoices of the company, returned with include=invoices',
    }),
  ),
  locations: t.Optional(
    t.Array(LocationSchema, {
      description: 'The locations of the company, returned with include=locations',
    }),
  ),
  payment_terms: t.Optional(
    t.Array(PaymentTermSchema, {
      description: 'The payment terms of the company, returned with include=payment_terms',
    }),
  ),
  payments: t.Optional(
    t.Array(PaymentSchema, {
      description: 'The payments of the company, returned with include=payments',
    }),
  ),
  products: t.Optional(
    t.Array(ProductSchema, {
      description: 'The products of the company, returned with include=products',
    }),
  ),
  projects: t.Optional(
    t.Array(ProjectSchema, {
      description: 'The projects of the company, returned with include=projects',
    }),
  ),
  purchase_orders: t.Optional(
    t.Array(PurchaseOrderSchema, {
      description: 'The purchase orders of the company, returned with include=purchase_orders',
    }),
  ),
  quotes: t.Optional(
    t.Array(QuoteSchema, {
      description: 'The quotes of the company, returned with include=quotes',
    }),
  ),
  recurring_expenses: t.Optional(
    t.Array(RecurringExpenseSchema, {
      description:
        'The recurring expenses of the company, returned with include=recurring_expenses',
    }),
  ),
  recurring_invoices: t.Optional(
    t.Array(RecurringInvoiceSchema, {
      description:
        'The recurring invoices of the company, returned with include=recurring_invoices',
    }),
  ),
  subscriptions: t.Optional(
    t.Array(SubscriptionSchema, {
      description: 'The subscriptions of the company, returned with include=subscriptions',
    }),
  ),
  system_logs: t.Optional(
    t.Array(SystemLogSchema, {
      description: 'The system logs of the company, returned with include=system_logs',
    }),
  ),
  task_schedulers: t.Optional(
    t.Array(t.Object({}), {
      description: 'The task schedulers of the company, returned with include=task_schedulers',
    }),
  ),
  task_statuses: t.Optional(
    t.Array(TaskStatusSchema, {
      description: 'The task statuses of the company, returned with include=task_statuses',
    }),
  ),
  tasks: t.Optional(
    t.Array(TaskSchema, { description: 'The tasks of the company, returned with include=tasks' }),
  ),
  tax_rates: t.Optional(
    t.Array(TaxRateSchema, {
      description: 'The tax rates of the company, returned with include=tax_rates',
    }),
  ),
  tokens_hashed: t.Optional(
    t.Array(CompanyTokenSchema, {
      description:
        'The API tokens of the company with the token masked, returned with include=tokens_hashed',
    }),
  ),
  users: t.Optional(
    t.Array(t.Object({}), { description: 'The users of the company, returned with include=users' }),
  ),
  vendors: t.Optional(
    t.Array(VendorSchema, {
      description: 'The vendors of the company, returned with include=vendors',
    }),
  ),
  webhooks: t.Optional(
    t.Array(WebhookSchema, {
      description: 'The webhooks of the company, returned with include=webhooks',
    }),
  ),
})

export const CompanyLedgerSchema = t.Object({
  notes: t.Optional(
    t.String({
      example: 'Credit note for invoice #3212',
      description: 'The notes which reference this entry of the ledger',
    }),
  ),
  balance: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The client balance' }),
  ),
  adjustment: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The amount the client balance is adjusted by',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  activity_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The unhashed numeric id of the activity that created the entry',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Always 0: ledger entries cannot be archived',
    }),
  ),
  credit_id: t.Optional(
    t.String({ description: 'The credit hashed id, present when the entry belongs to a credit' }),
  ),
  invoice_id: t.Optional(
    t.String({
      description: 'The invoice hashed id, present when the entry belongs to an invoice',
    }),
  ),
  client_id: t.Optional(
    t.String({ description: 'The client hashed id, present when the entry belongs to a client' }),
  ),
  payment_id: t.Optional(
    t.String({ description: 'The payment hashed id, present when the entry belongs to a payment' }),
  ),
})

export const CompanyRequestSchema = t.Intersect(
  [
    CompanySchema,
    t.Object({
      e_invoice_certificate_passphrase: t.Optional(
        t.String({
          example: 'secret',
          description: 'The e-invoice certificate passphrase for the company',
        }),
      ),
      e_invoicing_token: t.Optional(
        t.String({
          example: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9',
          description: 'Authentication token for e-invoicing services',
        }),
      ),
    }),
  ],
  {
    description:
      'The company fields a request can send: the Company fields, plus inputs the API accepts but does not return',
  },
)

export const PurchaseOrderRequestSchema = t.Object({
  vendor_id: t.String({ example: 'D2J234DFA', description: 'The hashed ID of the vendor' }),
  date: t.Optional(t.Date({ example: '2024-01-01', description: 'Purchase order date' })),
  due_date: t.Optional(
    t.Date({ example: '2024-01-31', description: 'Due date for the purchase order' }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'Internal notes about this purchase order',
      description: 'Private notes for the purchase order',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'Please deliver to our warehouse',
      description: 'Public notes for the purchase order',
    }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Custom value 1', description: 'Custom field value 1' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Custom value 2', description: 'Custom field value 2' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Custom value 3', description: 'Custom field value 3' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Custom value 4', description: 'Custom field value 4' }),
  ),
  line_items: t.Optional(
    t.Array(
      t.Object({
        quantity: t.Optional(t.Number({ example: 10 })),
        cost: t.Optional(t.Number({ example: 25 })),
        product_key: t.Optional(t.String({ example: 'PROD_001' })),
        notes: t.Optional(t.String({ example: 'Office supplies' })),
        discount: t.Optional(t.Number({ example: 0 })),
        is_amount_discount: t.Optional(t.Boolean({ example: true })),
        tax_name1: t.Optional(t.String({ example: 'Sales Tax' })),
        tax_rate1: t.Optional(t.Number({ example: 8.5 })),
        tax_name2: t.Optional(t.String({ example: '' })),
        tax_rate2: t.Optional(t.Number({ example: 0 })),
        tax_name3: t.Optional(t.String({ example: '' })),
        tax_rate3: t.Optional(t.Number({ example: 0 })),
        sort_id: t.Optional(t.String({ example: '0' })),
        custom_value1: t.Optional(t.String({ example: 'Department: IT' })),
        custom_value2: t.Optional(t.String({ example: 'Priority: High' })),
        custom_value3: t.Optional(t.String({ example: 'Approved by Manager' })),
        custom_value4: t.Optional(t.String({ example: 'Budget Code: IT-2024' })),
        type_id: t.Optional(t.String({ example: '1' })),
        tax_id: t.Optional(t.String({ example: '1' })),
      }),
      { description: 'Array of line items for the purchase order' },
    ),
  ),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const BulkActionSchema = t.Array(t.Integer({ maximum: 9007199254740991, example: 0 }))

export const TaxRateRequestSchema = t.Object({
  name: t.String({ description: 'Unique among active tax rates in the authenticated company.' }),
  rate: t.Number(),
})

export const AccountSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'AS3df3A', description: 'The account hashed id', readOnly: true }),
  ),
  account_sms_verified: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the account phone number has been verified by SMS',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Always 0: accounts cannot be archived' }),
  ),
  can_trial: t.Optional(
    t.Boolean({
      description:
        'Whether the account can still start a free trial: it is less than 14 days old and has never had a plan or trial',
    }),
  ),
  current_version: t.Optional(
    t.String({ description: 'The version of Invoice Ninja this server runs' }),
  ),
  debug_enabled: t.Optional(
    t.Boolean({ description: 'Whether debug mode is enabled on this server' }),
  ),
  default_company_id: t.Optional(
    t.String({ description: 'The hashed id of the company the account opens by default' }),
  ),
  default_url: t.Optional(
    t.String({ description: 'The base URL of this Invoice Ninja installation (APP_URL)' }),
  ),
  disable_auto_update: t.Optional(
    t.Boolean({ description: 'Whether automatic self-updates are disabled on this server' }),
  ),
  docuninja_num_users: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of DocuNinja users included in the plan',
    }),
  ),
  e_invoice_quota: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of e-invoices the account can still send through the e-invoicing network',
    }),
  ),
  email_quota: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of emails the account may send per day, 0 when the account is flagged',
    }),
  ),
  emails_sent: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of emails the account has sent today',
    }),
  ),
  has_iap_plan: t.Optional(
    t.Boolean({
      description:
        'Whether the account pays for its plan through an in-app purchase (App Store or Google Play)',
    }),
  ),
  hosted_client_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum number of clients allowed on the hosted plan',
    }),
  ),
  hosted_company_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum number of companies allowed on the hosted plan',
    }),
  ),
  is_docker: t.Optional(
    t.Boolean({
      description: 'Whether this server runs the official Docker image (IS_DOCKER is set)',
    }),
  ),
  is_hosted: t.Optional(
    t.Boolean({
      description: 'Whether this is the hosted platform rather than a self-hosted installation',
    }),
  ),
  is_migrated: t.Optional(
    t.Boolean({
      description:
        'Whether the account was migrated from Invoice Ninja v4. Migrated accounts get no trial days',
    }),
  ),
  is_premium: t.Optional(
    t.Boolean({
      description:
        'Hosted only: whether the account is on a paid plan, not in a trial and more than a month old. Always false on self-hosted installations',
    }),
  ),
  is_scheduler_running: t.Optional(
    t.Boolean({
      description:
        'Whether the cron scheduler has run on this server. Always true on the hosted platform',
    }),
  ),
  key: t.Optional(
    t.String({ description: 'A random 32 character key generated when the account is created' }),
  ),
  latest_version: t.Optional(
    t.String({ description: 'The latest released version of Invoice Ninja' }),
  ),
  nordigen_enabled: t.Optional(
    t.Boolean({
      description: 'Whether the server is configured for Nordigen (GoCardless) bank integrations',
    }),
  ),
  num_users: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of users included in the plan',
    }),
  ),
  payment_id: t.Optional(
    t.String({
      description:
        'The hashed id of the payment for the current plan, an empty string when there is none',
    }),
  ),
  plan: t.Optional(
    t.String({
      description:
        'The active plan, for example pro or enterprise, an empty string when there is no plan or it has expired',
    }),
  ),
  plan_expires: t.Optional(
    t.String({
      description: 'The date the plan expires (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  plan_paid: t.Optional(
    t.String({
      description:
        'The date the current plan term was paid (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  plan_price: t.Optional(
    t.Number({
      description:
        'The price of the hosted plan per plan_term (month or year); 0 when there is no paid plan',
    }),
  ),
  plan_started: t.Optional(
    t.String({
      description: 'The date the plan started (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  plan_term: t.Optional(t.String({ description: 'The billing term of the plan, month or year' })),
  referral_code: t.Optional(
    t.String({
      description:
        'The referral code the account signed up with (the rc parameter), an empty string when none',
    }),
  ),
  report_errors: t.Optional(
    t.Boolean({ description: 'Whether errors are reported to Invoice Ninja' }),
  ),
  set_react_as_default_ap: t.Optional(
    t.Boolean({ description: 'Whether the React app is the default web app' }),
  ),
  tax_api_enabled: t.Optional(
    t.Boolean({ description: 'Whether the server is configured for the Zip-Tax sales tax API' }),
  ),
  trial_days_left: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of days left in the trial, always 0 on the hosted platform',
    }),
  ),
  trial_plan: t.Optional(
    t.String({
      description:
        'The plan being trialled, for example pro or enterprise, an empty string when there is no trial',
    }),
  ),
  trial_started: t.Optional(
    t.String({
      description: 'The date the trial started (YYYY-MM-DD), an empty string when not set',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the account was last changed, as a Unix timestamp in seconds',
    }),
  ),
  upload_extensions: t.Optional(
    t.String({
      description:
        'A comma separated list of the file extensions that can be uploaded as documents',
    }),
  ),
  user_agent: t.Optional(
    t.String({ description: 'The user agent of the browser the account was created with' }),
  ),
  utm_content: t.Optional(
    t.String({ description: 'The utm_content campaign parameter recorded at sign up' }),
  ),
  utm_medium: t.Optional(
    t.String({ description: 'The utm_medium campaign parameter recorded at sign up' }),
  ),
  utm_source: t.Optional(
    t.String({ description: 'The utm_source campaign parameter recorded at sign up' }),
  ),
  utm_term: t.Optional(
    t.String({ description: 'The utm_term campaign parameter recorded at sign up' }),
  ),
})

export const ClientContactRequestSchema = t.Object({
  first_name: t.Optional(
    t.String({ example: 'Sarah', description: 'The first name of the contact' }),
  ),
  last_name: t.Optional(
    t.String({ example: 'Johnson', description: 'The last name of the contact' }),
  ),
  phone: t.Optional(
    t.String({ example: '+1-555-123-4567', description: 'The phone number of the contact' }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Preferred Customer', description: 'A Custom field value' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'West Region', description: 'A Custom field value' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Referral: Jane Smith', description: 'A Custom field value' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Account #12345', description: 'A Custom field value' }),
  ),
  email: t.Optional(
    t.String({ example: 'sarah.johnson@example.com', description: 'The email of the contact' }),
  ),
  password: t.Optional(
    t.String({
      example: '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
      description: 'The hashed password of the contact',
    }),
  ),
  send_email: t.Optional(
    t.Boolean({
      example: true,
      description: 'Boolean flag that determines if this contact should receive emails',
    }),
  ),
  cc_only: t.Optional(
    t.Boolean({
      example: false,
      description:
        'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
    }),
  ),
  can_sign: t.Optional(
    t.Boolean({
      example: false,
      description: 'When true this contact is permitted to electronically sign invitations.',
    }),
  ),
})

export const ClientRequestSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the client',
      readOnly: true,
    }),
  ),
  contacts: t.Optional(
    t.Array(ClientContactRequestSchema, {
      description: 'A list of contacts associated with the client',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'Bob & Co Housekeeping',
      description: 'The name of the client company or organization',
    }),
  ),
  website: t.Optional(
    t.String({
      example: 'https://www.boandco-housekeeping.com',
      description: 'The website URL of the client company or organization',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'Client prefers email communication over phone calls',
      description: 'Notes that are only visible to the user who created the client',
    }),
  ),
  industry_id: t.Optional(
    t.Number({
      example: 5,
      description: 'The unique identifier of the industry the client operates in',
    }),
  ),
  size_id: t.Optional(
    t.Number({
      example: 2,
      description:
        'The unique identifier for the size category of the client company or organization',
    }),
  ),
  address1: t.Optional(
    t.String({ example: '123 Main St', description: "First line of the client's address" }),
  ),
  address2: t.Optional(
    t.String({ example: 'Apt 4B', description: "Second line of the client's address, if needed" }),
  ),
  city: t.Optional(
    t.String({ example: 'Beverly Hills', description: 'The city the client is located in' }),
  ),
  state: t.Optional(
    t.String({
      example: 'California',
      description: 'The state, province, or locality the client is located in',
    }),
  ),
  postal_code: t.Optional(
    t.String({ example: '90210', description: 'The postal code or ZIP code of the client' }),
  ),
  phone: t.Optional(
    t.String({ example: '555-3434-3434', description: "The client's phone number" }),
  ),
  country_id: t.Optional(CountryTypeSchema),
  custom_value1: t.Optional(
    t.String({
      example: 'Preferred contact: Email',
      description: 'A custom field for storing additional information',
    }),
  ),
  custom_value2: t.Optional(
    t.String({
      example: 'Account manager: John Doe',
      description: 'A custom field for storing additional information',
    }),
  ),
  custom_value3: t.Optional(
    t.String({
      example: 'VIP client: Yes',
      description: 'A custom field for storing additional information',
    }),
  ),
  custom_value4: t.Optional(
    t.String({
      example: 'Annual contract value: $50,000',
      description: 'A custom field for storing additional information',
    }),
  ),
  vat_number: t.Optional(
    t.String({
      example: 'VAT123456',
      description: "The client's VAT (Value Added Tax) number, if applicable",
    }),
  ),
  id_number: t.Optional(
    t.String({
      description:
        'A unique identification number for the client, such as a tax ID or business registration number',
    }),
  ),
  number: t.Optional(
    t.String({
      example: 'CL-0001',
      description:
        'A system-assigned unique number for the client, typically used for invoicing purposes',
    }),
  ),
  shipping_address1: t.Optional(
    t.String({
      example: '5 Wallaby Way',
      description: "First line of the client's shipping address",
    }),
  ),
  shipping_address2: t.Optional(
    t.String({
      example: 'Suite 5',
      description: "Second line of the client's shipping address, if needed",
    }),
  ),
  shipping_city: t.Optional(
    t.String({ example: 'Perth', description: "The city of the client's shipping address" }),
  ),
  shipping_state: t.Optional(
    t.String({
      example: 'Western Australia',
      description: "The state, province, or locality of the client's shipping address",
    }),
  ),
  shipping_postal_code: t.Optional(
    t.String({
      example: '6110',
      description: "The postal code or ZIP code of the client's shipping address",
    }),
  ),
  shipping_country_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 4,
      description:
        "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
    }),
  ),
  is_deleted: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description: 'A boolean value indicating whether the client has been deleted or not',
      readOnly: true,
    }),
  ),
  group_settings_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The group settings assigned to the client' }),
  ),
  routing_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz3489-dfkiu-2239-sdsd',
      description: 'The routing address id for e-invoicing for this client',
    }),
  ),
  is_tax_exempt: t.Optional(
    t.Boolean({
      example: false,
      description: 'Flag which defines if the client is exempt from taxes',
    }),
  ),
  has_valid_vat_number: t.Optional(
    t.Boolean({
      example: false,
      description: 'Flag which defines if the client has a valid VAT number',
    }),
  ),
  classification: t.Optional(
    t.String({ example: 'individual', description: 'The classification of the client' }),
  ),
  settings: t.Optional(ClientSettingsSchema),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const ChartDateRequestSchema = t.Object({
  date_range: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  start_date: t.Optional(t.Date()),
  end_date: t.Optional(t.Date()),
  include_drafts: t.Optional(t.Boolean()),
})

export const GenericBulkActionSchema = t.Object({
  action: t.Optional(
    t.String({
      example: 'archive',
      description: 'The action to perform ie. archive / restore / delete',
    }),
  ),
  ids: t.Optional(
    t.Array(
      t.String({
        example: '2J234DFA,D2J234DFA,D2J234DFA',
        description: 'string array of client hashed ids',
      }),
    ),
  ),
})

export const CreditInvitationRequestSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The entity invitation hashed id',
      readOnly: true,
    }),
  ),
  client_contact_id: t.String({
    example: 'Opnel5aKBz',
    description: 'The client contact hashed id',
  }),
  key: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz4343343566236gvbb',
      description: 'The invitation key',
      readOnly: true,
    }),
  ),
  link: t.ReadonlyOptional(
    t.String({
      example: 'https://www.example.com/invitations/Opnel5aKBz4343343566236gvbb',
      description: 'The invitation link',
      readOnly: true,
    }),
  ),
  sent_date: t.ReadonlyOptional(
    t.Date({ description: 'The invitation sent date', readOnly: true }),
  ),
  viewed_date: t.ReadonlyOptional(
    t.Date({ description: 'The invitation viewed date', readOnly: true }),
  ),
  opened_date: t.ReadonlyOptional(
    t.Date({ description: 'The invitation opened date', readOnly: true }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1434342123,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  email_error: t.ReadonlyOptional(
    t.String({ example: 'The email error', description: 'The email error', readOnly: true }),
  ),
  email_status: t.ReadonlyOptional(t.String({ description: 'The email status', readOnly: true })),
})

export const TagSchema = t.Object({
  id: t.Readonly(
    t.String({ example: 'Opnel5aKBz', description: 'The hashed tag id', readOnly: true }),
  ),
  entity_type: t.UnionEnum(
    [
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
    ],
    {
      example: 'App\\Models\\Task',
      description: 'The fully qualified class name this tag may be assigned to',
      default: undefined,
    },
  ),
  name: t.String({
    pattern: '^[^,]+$',
    maxLength: 191,
    example: 'Urgent',
    description:
      'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
  }),
  color: t.Union([
    t.String({
      pattern: '^#(?:[0-9a-fA-F]{3}){1,2}$',
      example: '#FF0000',
      description: 'The tag color as a 3 or 6 digit hex value, or null when unset',
    }),
    t.Null(),
  ]),
  is_deleted: t.Readonly(
    t.Boolean({
      example: false,
      description: 'A boolean flag determining if the tag has been deleted',
      readOnly: true,
    }),
  ),
  created_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1710410400,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1710410400,
      description: 'Timestamp',
      readOnly: true,
    }),
  ),
  archived_at: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, example: 0, description: 'Timestamp', readOnly: true }),
  ),
})

export const TagRequestSchema = t.Object({
  entity_type: t.UnionEnum(
    [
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
    ],
    {
      example: 'App\\Models\\Task',
      description: 'Required on create. Immutable after creation.',
      default: undefined,
    },
  ),
  name: t.String({
    pattern: '^[^,]+$',
    maxLength: 191,
    example: 'Urgent',
    description:
      'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
  }),
  color: t.Optional(
    t.Union([
      t.String({
        pattern: '^#(?:[0-9a-fA-F]{3}){1,2}$',
        example: '#FF0000',
        description: 'The tag color as a 3 or 6 digit hex value, or null to clear it.',
      }),
      t.Null(),
    ]),
  ),
})

export const TagBulkActionSchema = t.Object({
  ids: t.Array(t.String({ example: 'Opnel5aKBz' }), {
    description: 'Array of hashed tag IDs to action',
  }),
  action: t.Optional(
    t.UnionEnum(['archive', 'restore', 'delete'], {
      example: 'archive',
      description: 'Bulk action to perform. May be supplied in the query string or request body.',
      default: undefined,
    }),
  ),
})

export const ProjectBurnupRequestSchema = t.Object({
  date_range: t.Optional(t.Unknown()),
  start_date: t.Optional(t.Date()),
  end_date: t.Optional(t.Date()),
  include_drafts: t.Optional(t.Boolean()),
  bucket_type: t.Optional(t.UnionEnum(['daily', 'weekly', 'monthly'], { default: 'daily' })),
})

export const RecurringInvoiceRequestSchema = t.Object({
  client_id: t.String({ example: 'D2J234DFA', description: 'The hashed ID of the client' }),
  date: t.Optional(t.Date({ example: '2024-01-01', description: 'Recurring invoice date' })),
  due_date: t.Optional(
    t.Date({ example: '2024-01-31', description: 'Due date for the recurring invoice' }),
  ),
  frequency_id: t.String({ example: '1', description: 'Frequency ID for recurring invoice' }),
  remaining_cycles: t.Optional(
    t.String({ example: '5', description: 'Number of remaining cycles' }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'Internal notes about this recurring invoice',
      description: 'Private notes for the recurring invoice',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'Thank you for your business!',
      description: 'Public notes for the recurring invoice',
    }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Custom value 1', description: 'Custom field value 1' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Custom value 2', description: 'Custom field value 2' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Custom value 3', description: 'Custom field value 3' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Custom value 4', description: 'Custom field value 4' }),
  ),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const PaymentRequestSchema = t.Object({
  category_id: t.Optional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The unique identifier of the payment category',
    }),
  ),
  idempotency_key: t.Optional(
    t.String({
      example: 'key_1234567890abcdef',
      description: 'Unique key to ensure idempotent payment processing',
    }),
  ),
  client_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The client hashed id' })),
  client_contact_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The client contact hashed id' }),
  ),
  user_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The user hashed id' })),
  type_id: t.Optional(PaymentTypeSchema),
  date: t.Optional(t.Date({ example: '2024-01-01', description: 'The Payment date' })),
  transaction_reference: t.Optional(
    t.String({
      example: 'xcsSxcs124asd',
      description: 'The transaction reference as defined by the payment gateway',
    }),
  ),
  assigned_user_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The assigned user hashed id' }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'The payment was refunded due to error',
      description: 'The private notes of the payment',
    }),
  ),
  amount: t.Optional(t.Number({ example: 10, description: 'The amount of this payment' })),
  invoices: t.Optional(t.Array(InvoicePaymentableSchema, { description: '' })),
  credits: t.Optional(t.Array(CreditPaymentableSchema, { description: '' })),
  number: t.Optional(
    t.String({
      example: 'PAY_101',
      description: 'The payment number - is a unique alpha numeric number per payment per company',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const RecurringQuoteSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({
      example: 'Opnel5aKBz',
      description: 'The hashed id of the recurring quote',
      readOnly: true,
    }),
  ),
  user_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The user hashed id' })),
  assigned_user_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The assigned user hashed id' }),
  ),
  client_id: t.Optional(t.String({ example: 'Opnel5aKBz', description: 'The client hashed id' })),
  status_id: t.Optional(t.String({ example: '4', description: 'The quote status variable' })),
  frequency_id: t.Optional(
    t.String({ example: '4', description: 'The recurring quote frequency' }),
  ),
  remaining_cycles: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 4,
      description: 'The number of quotes left to be generated',
    }),
  ),
  number: t.Optional(
    t.String({
      example: 'INV_101',
      description:
        'The recurringquote number - is a unique alpha numeric number per quote per company',
    }),
  ),
  po_number: t.Optional(
    t.String({
      example: 'PO-1234',
      description: 'The purchase order associated with this recurring quote',
    }),
  ),
  terms: t.Optional(t.String({ example: 'These are quote terms', description: 'The quote terms' })),
  public_notes: t.Optional(
    t.String({
      example: 'These are some public notes',
      description: 'The public notes of the quote',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'These are some private notes',
      description: 'The private notes of the quote',
    }),
  ),
  footer: t.Optional(t.String({ example: '', description: 'The quote footer notes' })),
  custom_value1: t.Optional(
    t.String({ example: '2022-10-01', description: 'A custom field value' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Something custom', description: 'A custom field value' }),
  ),
  custom_value3: t.Optional(t.String({ example: '', description: 'A custom field value' })),
  custom_value4: t.Optional(t.String({ example: '', description: 'A custom field value' })),
  tax_name1: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_name2: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_rate1: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  tax_rate2: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  tax_name3: t.Optional(t.String({ example: '', description: 'The tax name' })),
  tax_rate3: t.Optional(t.Number({ format: 'float', example: 10, description: 'The tax rate' })),
  total_taxes: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The total taxes for the quote' }),
  ),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the quote',
    }),
  ),
  amount: t.Optional(t.Number({ format: 'float', example: 10, description: 'The quote amount' })),
  balance: t.Optional(t.Number({ format: 'float', example: 10, description: 'The quote balance' })),
  paid_to_date: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The amount paid on the quote to date' }),
  ),
  discount: t.Optional(
    t.Number({
      format: 'float',
      example: 10,
      description: 'The quote discount, can be an amount or a percentage',
    }),
  ),
  partial: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'The deposit/partial amount' }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag determining if the discount is an amount or a percentage',
    }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ example: true, description: 'Defines if the quote has been deleted' }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Defines the type of taxes used as either inclusive or exclusive',
    }),
  ),
  date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The date of the recurring quote, an empty string when not set',
    }),
  ),
  last_sent_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The date the last quote was generated and sent, an empty string when not set',
    }),
  ),
  next_send_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
    }),
  ),
  partial_due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description: 'The due date for the deposit/partial amount, an empty string when not set',
    }),
  ),
  due_date: t.Optional(
    t.String({
      example: '1994-07-30',
      description:
        'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  archived_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1434342123, description: 'Timestamp' }),
  ),
  custom_surcharge1: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'First Custom Surcharge' }),
  ),
  custom_surcharge2: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Second Custom Surcharge' }),
  ),
  custom_surcharge3: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Third Custom Surcharge' }),
  ),
  custom_surcharge4: t.Optional(
    t.Number({ format: 'float', example: 10, description: 'Fourth Custom Surcharge' }),
  ),
  custom_surcharge_tax1: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax2: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax3: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax4: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  auto_bill: t.Optional(
    t.String({
      description:
        "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
    }),
  ),
  auto_bill_enabled: t.Optional(
    t.Boolean({ description: 'True when auto_bill is always or optout' }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the recurring quote was created, as a Unix timestamp in seconds',
    }),
  ),
  design_id: t.Optional(
    t.String({
      description:
        'The hashed id of the design used to render the quotes this recurring quote generates',
    }),
  ),
  documents: t.Optional(
    t.Array(DocumentSchema, { description: 'The documents attached to the recurring quote' }),
  ),
  due_date_days: t.Optional(
    t.String({
      description:
        "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
    }),
  ),
  entity_type: t.Optional(
    t.String({ description: 'The type of the record, always "recurringQuote"' }),
  ),
  exchange_rate: t.Optional(
    t.Number({
      description: 'The exchange rate between the client currency and the company currency',
    }),
  ),
  has_expenses: t.Optional(
    t.Boolean({
      description:
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
    }),
  ),
  has_tasks: t.Optional(
    t.Boolean({
      description:
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
    }),
  ),
  invitations: t.Optional(
    t.Array(t.Object({}), { description: 'The invitations of the recurring quote' }),
  ),
  project_id: t.Optional(
    t.String({
      description: 'The hashed id of the project the recurring quote belongs to; empty if none',
    }),
  ),
  recurring_dates: t.Optional(
    t.Array(t.Object({}), { description: 'The upcoming dates quotes are generated on' }),
  ),
  subscription_id: t.Optional(
    t.String({ description: 'The hashed id of the subscription that created the recurring quote' }),
  ),
  vendor_id: t.Optional(
    t.String({
      description: 'The hashed id of the vendor linked to the recurring quote; empty if none',
    }),
  ),
})

export const ProjectRequestSchema = t.Object({
  name: t.String({ example: 'Website Redesign Project', description: 'Project name' }),
  client_id: t.String({ example: 'D2J234DFA', description: 'The hashed ID of the client' }),
  description: t.Optional(
    t.String({
      example: 'Complete redesign of company website',
      description: 'Project description',
    }),
  ),
  budgeted_hours: t.Optional(
    t.Number({ example: 120.5, description: 'Budgeted hours for the project' }),
  ),
  task_rate: t.Optional(
    t.Number({ example: 75, description: 'Hourly rate for tasks in this project' }),
  ),
  due_date: t.Optional(t.Date({ example: '2024-03-31', description: 'Due date for the project' })),
  custom_value1: t.Optional(
    t.String({ example: 'Custom value 1', description: 'Custom field value 1' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Custom value 2', description: 'Custom field value 2' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Custom value 3', description: 'Custom field value 3' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Custom value 4', description: 'Custom field value 4' }),
  ),
  is_deleted: t.Optional(
    t.Boolean({ example: false, description: 'Whether the project is deleted' }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1640995200,
      description: 'Timestamp when project was archived',
    }),
  ),
  color: t.Optional(t.String({ example: '#FF5733', description: 'Project color for UI display' })),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const ProductBulkActionSchema = t.Object({
  action: t.String({
    example: 'archive',
    description: 'The action to perform ie. archive / restore / delete / set_tax_id',
  }),
  ids: t.Array(
    t.String({
      example: '2J234DFA,D2J234DFA,D2J234DFA',
      description: 'string array of client hashed ids',
    }),
  ),
  tax_id: t.Optional(
    t.String({
      example: '1',
      description:
        "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
    }),
  ),
})

export const FillableInvoiceSchema = t.Object({
  assigned_user_id: t.Optional(
    t.String({ example: 'a1b2c3d4', description: "The assigned user's hashed ID" }),
  ),
  client_id: t.Optional(t.String({ example: 'x1y2z3a4', description: "The client's hashed ID" })),
  number: t.Optional(
    t.String({
      example: 'INV_101',
      description: 'The unique alphanumeric invoice number for each invoice per company',
    }),
  ),
  po_number: t.Optional(
    t.String({
      example: 'PO12345',
      description: 'The purchase order number associated with the invoice',
    }),
  ),
  terms: t.Optional(
    t.String({ example: 'Net 30', description: 'The terms and conditions for the invoice' }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'Thank you for your business.',
      description: 'Public notes visible to the client on the invoice',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'Client is a slow payer.',
      description: 'Private notes for internal use only',
    }),
  ),
  footer: t.Optional(
    t.String({
      example: 'Authorized Signature',
      description: 'The footer text displayed on the invoice',
    }),
  ),
  custom_value1: t.Optional(
    t.String({
      example: 'Project ABC',
      description: 'First custom value for additional information',
    }),
  ),
  custom_value2: t.Optional(
    t.String({
      example: 'Department XYZ',
      description: 'Second custom value for additional information',
    }),
  ),
  custom_value3: t.Optional(
    t.String({
      example: 'Location 123',
      description: 'Third custom value for additional information',
    }),
  ),
  custom_value4: t.Optional(
    t.String({
      example: 'Currency USD',
      description: 'Fourth custom value for additional information',
    }),
  ),
  tax_name1: t.Optional(
    t.String({ example: 'VAT', description: 'Name of the first tax applied to the invoice' }),
  ),
  tax_name2: t.Optional(
    t.String({ example: 'GST', description: 'Name of the second tax applied to the invoice' }),
  ),
  tax_rate1: t.Optional(
    t.Number({ example: 10, description: 'Rate of the first tax applied to the invoice' }),
  ),
  tax_rate2: t.Optional(
    t.Number({ example: 5, description: 'Rate of the second tax applied to the invoice' }),
  ),
  tax_name3: t.Optional(
    t.String({ example: 'PST', description: 'Name of the third tax applied to the invoice' }),
  ),
  tax_rate3: t.Optional(
    t.Number({ example: 8, description: 'Rate of the third tax applied to the invoice' }),
  ),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the invoice',
    }),
  ),
  discount: t.Optional(
    t.Number({ example: 10, description: 'The discount applied to the invoice' }),
  ),
  partial: t.Optional(
    t.Number({ example: 20, description: 'The partial amount applied to the invoice' }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether the discount applied is a fixed amount or a percentage',
    }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Indicates whether the tax rates applied to the invoice are inclusive or exclusive',
    }),
  ),
  date: t.Optional(
    t.String({ example: '1994-07-30', description: 'The date the invoice was issued' }),
  ),
  partial_due_date: t.Optional(
    t.String({ example: '1994-08-15', description: 'The due date for the partial payment' }),
  ),
  due_date: t.Optional(
    t.String({ example: '1994-08-30', description: 'The due date for the invoice' }),
  ),
  custom_surcharge1: t.Optional(
    t.Number({ example: 10, description: 'First custom surcharge applied to the invoice' }),
  ),
  custom_surcharge2: t.Optional(
    t.Number({ example: 15, description: 'Second custom surcharge applied to the invoice' }),
  ),
  custom_surcharge3: t.Optional(
    t.Number({ example: 5, description: 'Third custom surcharge applied to the invoice' }),
  ),
  custom_surcharge4: t.Optional(
    t.Number({ example: 20, description: 'Fourth custom surcharge applied to the invoice' }),
  ),
})

export const CreditRequestSchema = t.Object({
  user_id: t.Optional(t.String({ example: 'AxP7K9nY5z', description: 'The user hashed id' })),
  assigned_user_id: t.Optional(
    t.String({ example: 'Bw2M8vR4qL', description: 'The assigned user hashed id' }),
  ),
  client_id: t.String({ example: 'Ht5N9cX3jK', description: 'The client hashed id' }),
  number: t.Optional(
    t.String({
      example: 'INV-2024-0001',
      description: 'The credit number - is a unique alpha numeric number per credit per company',
    }),
  ),
  po_number: t.Optional(
    t.String({
      example: 'PO-2024-0123',
      description: 'The purchase order associated with this credit',
    }),
  ),
  terms: t.Optional(
    t.String({
      example: 'Net 30 - Payment is due within 30 days of credit date',
      description: 'The credit terms',
    }),
  ),
  public_notes: t.Optional(
    t.String({
      example: 'Thank you for your business. Please include credit number with payment.',
      description: 'The public notes of the credit',
    }),
  ),
  private_notes: t.Optional(
    t.String({
      example: 'Client requested expedited delivery - premium rates apply',
      description: 'The private notes of the credit',
    }),
  ),
  footer: t.Optional(
    t.String({
      example: 'Payment accepted via bank transfer or credit card',
      description: 'The credit footer notes',
    }),
  ),
  custom_value1: t.Optional(
    t.String({ example: 'Department: Sales', description: 'A custom field value' }),
  ),
  custom_value2: t.Optional(
    t.String({ example: 'Region: North America', description: 'A custom field value' }),
  ),
  custom_value3: t.Optional(
    t.String({ example: 'Contract: C-2024-156', description: 'A custom field value' }),
  ),
  custom_value4: t.Optional(
    t.String({ example: 'Priority: High', description: 'A custom field value' }),
  ),
  tax_name1: t.Optional(t.String({ example: 'VAT', description: 'The tax name' })),
  tax_name2: t.Optional(t.String({ example: 'GST', description: 'The tax name' })),
  tax_rate1: t.Optional(t.Number({ format: 'float', example: 20, description: 'The tax rate' })),
  tax_rate2: t.Optional(t.Number({ format: 'float', example: 5, description: 'The tax rate' })),
  tax_name3: t.Optional(t.String({ example: 'State Tax', description: 'The tax name' })),
  tax_rate3: t.Optional(t.Number({ format: 'float', example: 8.5, description: 'The tax rate' })),
  line_items: t.Optional(
    t.Array(InvoiceItemSchema, {
      description: 'An array of objects which define the line items of the credit',
    }),
  ),
  invitations: t.Optional(
    t.Array(CreditInvitationRequestSchema, {
      description: 'An array of objects which define the invitations of the credit',
    }),
  ),
  discount: t.Optional(
    t.Number({
      format: 'float',
      example: 15,
      description: 'The credit discount, can be an amount or a percentage',
    }),
  ),
  partial: t.Optional(
    t.Number({ format: 'float', example: 250, description: 'The deposit/partial amount' }),
  ),
  is_amount_discount: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag determining if the discount is an amount or a percentage',
    }),
  ),
  uses_inclusive_taxes: t.Optional(
    t.Boolean({
      example: true,
      description: 'Defines the type of taxes used as either inclusive or exclusive',
    }),
  ),
  date: t.Optional(t.Date({ example: '2024-03-15', description: 'The credit Date' })),
  partial_due_date: t.Optional(
    t.Date({ example: '2024-03-29', description: 'The due date for the deposit/partial amount' }),
  ),
  due_date: t.Optional(
    t.Date({ example: '2024-04-14', description: 'The due date of the credit' }),
  ),
  custom_surcharge1: t.Optional(
    t.Number({ format: 'float', example: 25, description: 'First Custom Surcharge' }),
  ),
  custom_surcharge2: t.Optional(
    t.Number({ format: 'float', example: 35, description: 'Second Custom Surcharge' }),
  ),
  custom_surcharge3: t.Optional(
    t.Number({ format: 'float', example: 45, description: 'Third Custom Surcharge' }),
  ),
  custom_surcharge4: t.Optional(
    t.Number({ format: 'float', example: 55, description: 'Fourth Custom Surcharge' }),
  ),
  custom_surcharge_tax1: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax2: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax3: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  custom_surcharge_tax4: t.Optional(
    t.Boolean({ example: true, description: 'Toggles charging taxes on custom surcharge amounts' }),
  ),
  project_id: t.Optional(
    t.String({ example: 'Opnel5aKBz', description: 'The project associated with this credit' }),
  ),
  tags: t.Optional(
    t.Array(t.String({ example: 'Opnel5aKBz' }), {
      description:
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
    }),
  ),
})

export const UserRefSchema = t.Object({
  id: t.ReadonlyOptional(
    t.String({ example: 'Opnel5aKBz', description: 'The hashed id of the user', readOnly: true }),
  ),
  first_name: t.Optional(t.String({ example: 'Brad', description: 'The first name of the user' })),
  last_name: t.Optional(t.String({ example: 'Pitt', description: 'The last name of the user' })),
  email: t.Optional(t.String({ example: 'brad@pitt.com', description: 'The users email address' })),
  phone: t.Optional(t.String({ example: '555-1233-23232', description: 'The users phone number' })),
  signature: t.Optional(
    t.String({ example: 'Have a nice day!', description: 'The users sign off signature' }),
  ),
  oauth_provider_id: t.ReadonlyOptional(
    t.String({ example: 'google', description: 'The oauth entity id', readOnly: true }),
  ),
  language_id: t.Optional(t.String({ example: '1', description: 'The language id of the user' })),
  verified_phone_number: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Boolean flag if the user has their phone verified. Required to settings up 2FA',
      readOnly: true,
    }),
  ),
  has_password: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the user has a password',
      readOnly: true,
    }),
  ),
  last_confirmed_email_address: t.ReadonlyOptional(
    t.String({
      example: 'bob@gmail.com',
      description: 'The last confirmed email address of the user',
      readOnly: true,
    }),
  ),
  custom_value1: t.Optional(t.String({ example: 'Custom value 1', description: 'A custom value' })),
  custom_value2: t.Optional(t.String({ example: '$1000', description: 'A custom value' })),
  custom_value3: t.Optional(t.String({ example: 'Custom value 3', description: 'A custom value' })),
  custom_value4: t.Optional(t.String({ example: 'Custom value 4', description: 'A custom value' })),
  is_deleted: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Boolean flag determining if the user has been deleted',
      readOnly: true,
    }),
  ),
  google_2fa_secret: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description: 'Whether the user has two factor authentication enabled',
      readOnly: true,
    }),
  ),
  passkey_enabled: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Boolean flag if passkey auth is enabled for this user',
      readOnly: true,
    }),
  ),
  passkey_count: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of registered passkeys for this user',
      readOnly: true,
    }),
  ),
  oauth_user_token: t.Optional(
    t.String({
      example: '***',
      description: 'Masked as *** when an OAuth token is stored, otherwise an empty string',
    }),
  ),
  user_logged_in_notification: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag indicating whether to send login notifications',
    }),
  ),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  company_user: t.Optional(
    t.Object(
      {},
      {
        description:
          'The company user of the user in the current company, returned with include=company_user',
      },
    ),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the user was created, as a Unix timestamp in seconds',
    }),
  ),
  email_verified_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
      }),
      t.Null(),
    ]),
  ),
  last_login: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
    }),
  ),
  referral_code: t.Optional(
    t.String({
      description: 'The code that new accounts sign up with to be counted as referred by this user',
    }),
  ),
  referral_meta: t.Optional(
    t.Object(
      {},
      {
        description: 'The number of accounts the user referred, by plan: free, pro and enterprise',
      },
    ),
  ),
  settings: t.Optional(
    t.Object(
      {},
      {
        description:
          "The user's settings, currently calendar_connection with the status and email of the connected calendar",
      },
    ),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the user was last changed, as a Unix timestamp in seconds',
    }),
  ),
})

export const UserRequestSchema = t.Intersect(
  [
    UserSchema,
    t.Object({
      avatar: t.Optional(
        t.String({ example: 'https://url.to.your/avatar.png', description: 'The users avatar' }),
      ),
      accepted_terms_version: t.Optional(
        t.String({
          example: '1.0.1',
          description: 'The version of the invoice ninja terms that has been accepted by the user',
        }),
      ),
      oauth_user_id: t.Optional(
        t.String({
          example: 'jkhasdf789as6f675sdf768sdfs',
          description: 'The provider id of the oauth entity',
        }),
      ),
    }),
  ],
  {
    description:
      'The user fields a request can send: the User fields, plus inputs the API accepts but does not return',
  },
)

export const CompanyUserSchema = t.Object({
  permissions: t.Optional(
    t.String({
      example: 'create_invoice,create_client,view_client',
      description: 'The user permissions for this company in a comma separated list',
    }),
  ),
  settings: t.ReadonlyOptional(
    t.Object(
      {},
      {
        description:
          'Settings that are used for the flutter applications to store user preferences / metadata',
        readOnly: true,
      },
    ),
  ),
  react_settings: t.ReadonlyOptional(
    t.Object(
      {},
      { description: 'Dedicated settings object for the react web application', readOnly: true },
    ),
  ),
  flutter_settings: t.ReadonlyOptional(
    t.Object(
      {},
      {
        description:
          'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
        readOnly: true,
      },
    ),
  ),
  is_owner: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Determines whether the user owns this company',
      readOnly: true,
    }),
  ),
  is_admin: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Determines whether the user is the admin of this company',
      readOnly: true,
    }),
  ),
  is_locked: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Determines whether the users access to this company has been locked',
      readOnly: true,
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1231232312321,
      description: 'The last time the record was modified, format Unix Timestamp',
    }),
  ),
  account: t.Optional(AccountSchema),
  company: t.Optional(CompanySchema),
  user: t.Optional(UserRefSchema),
  token: t.Optional(CompanyTokenSchema),
  archived_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the company user was created, as a Unix timestamp in seconds',
    }),
  ),
  ninja_portal_url: t.Optional(
    t.String({ description: 'The URL of the Invoice Ninja account portal' }),
  ),
  notifications: t.Optional(
    t.Object({}, { description: 'The notification preferences of the user in this company' }),
  ),
  permissions_updated_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
    }),
  ),
})

export const ExpenseRequestSchema = t.Intersect(
  [
    ExpenseSchema,
    t.Object({
      purchase_order_id: t.Optional(
        t.String({
          example: 'Opnel5aKBz',
          description: 'The unique identifier of the associated purchase order',
        }),
      ),
    }),
  ],
  {
    description:
      'The expense fields a request can send: the Expense fields, plus inputs the API accepts but does not return',
  },
)

export const InvoicePaymentScheduleRequestSchema = t.Object(
  {
    next_run: t.Date(),
    frequency_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
      }),
    ),
    remaining_cycles: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Required with frequency_id.' }),
    ),
    parameters: t.Optional(
      t.Object({
        auto_bill: t.Optional(t.Boolean({ default: false })),
        schedule: t.Optional(
          t.Array(
            t.Object({
              id: t.Integer({ maximum: 9007199254740991 }),
              date: t.Date(),
              amount: t.Number(),
              is_amount: t.Boolean(),
            }),
          ),
        ),
      }),
    ),
    schedule: t.Optional(
      t.Array(t.Object({ date: t.Date(), amount: t.Number(), is_amount: t.Boolean() }), {
        description:
          'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
      }),
    ),
  },
  {
    description:
      'Supply frequency_id with remaining_cycles, or explicit schedule entries. The server supplies parameters.invoice_id from the route and normalizes the schedule.',
  },
)

export const TaskSortRequestSchema = t.Object({
  status_ids: t.Optional(
    t.Array(t.String(), {
      example: ['Wpmbk5ezJn', 'Opnel5aKBz'],
      description:
        'Hashed task status ids in their new order; each status gets its position as status_order',
    }),
  ),
  task_ids: t.Record(t.String(), t.Array(t.String()), {
    example: { Wpmbk5ezJn: ['D2J234DFA', 'E3K345EFB'], Opnel5aKBz: ['F4L456FGC'] },
    description:
      'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
  }),
})

export const RecurringExpenseRequestSchema = t.Intersect(
  [
    RecurringExpenseSchema,
    t.Object({
      next_send_date_client: t.Optional(
        t.Date({
          example: '2024-12-31',
          description: 'The next scheduled send date for the client',
        }),
      ),
    }),
  ],
  {
    description:
      'The recurring expense fields a request can send: the RecurringExpense fields, plus inputs the API accepts but does not return',
  },
)

export const DocumentUpdateRequestSchema = t.Object({
  name: t.Optional(t.String()),
  is_public: t.Optional(t.Boolean()),
})

export const EntityEmailHistoryRequestSchema = t.Object({
  entity: t.UnionEnum(['invoice', 'quote', 'credit', 'recurring_invoice', 'purchase_order'], {
    default: undefined,
  }),
  entity_id: t.String({ description: 'Entity hashed ID belonging to the authenticated company.' }),
})
