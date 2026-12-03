import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CreditPaymentableSchema = type({
  'credit_id?': type('string').describe('The credit hashed id'),
  'amount?': type('string').describe('The credit amount'),
})

export type CreditPaymentable = typeof CreditPaymentableSchema.infer

export const GenericReportSchemaSchema = type({
  'date_range?': type('string').describe(
    'The string representation of the date range of data to be returned',
  ),
  'date_key?': type('string').describe('The date column to search between.'),
  'start_date?': type('string').describe('The start date to search between'),
  'end_date?': type('string').describe('The end date to search between'),
  'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
})

export type GenericReportSchema = typeof GenericReportSchemaSchema.infer

export const DocumentSchema = type({
  'id?': type('string').describe('The document hashed id'),
  'user_id?': type('string').describe('The user hashed id'),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  'project_id?': type('string').describe('The project associated with this document'),
  'vendor_id?': type('string').describe('The vendor associated with this documents'),
  'name?': type('string').describe('The document name'),
  'url?': type('string').describe('The document url'),
  'preview?': type('string').describe('The document preview url'),
  'type?': type('string').describe('The document type'),
  'disk?': type('string').describe('The document disk'),
  'hash?': type('string').describe('The document hashed'),
  'is_deleted?': type('boolean').describe('Flag to determine if the document is deleted'),
  'is_default?': type('boolean').describe('Flag to determine if the document is a default doc'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe(
    'When the document was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'height?': type('number.integer').describe('The image height in pixels, 0 for other files'),
  'is_public?': type('boolean').describe(
    'Whether the document is shared with the client in the client portal and on the PDF. Defaults to the documents_public_by_default setting',
  ),
  'link?': type('string').describe('The URL to download the document'),
  'size?': type('number.integer').describe('The file size in bytes'),
  'width?': type('number.integer').describe('The image width in pixels, 0 for other files'),
  'documentable_id?': type('string').describe(
    'The hashed id of the record the document is attached to',
  ),
  'documentable_type?': type('string').describe(
    'The type of the record the document is attached to, in snake case',
  ),
})

export type Document = typeof DocumentSchema.infer

export const GroupSettingSchema = type({
  'id?': type('string').describe('The group setting hashed id'),
  'name?': type('string').describe('The name of the group'),
  'settings?': type({}).describe('The settings object'),
  'archived_at?': type('number.integer').describe(
    'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'created_at?': type('number.integer').describe(
    'When the group setting was created, as a Unix timestamp in seconds',
  ),
  'documents?': type(DocumentSchema)
    .array()
    .describe('The documents attached to the group setting'),
  'is_deleted?': type('boolean').describe('Whether the group setting has been deleted'),
  'updated_at?': type('number.integer').describe(
    'When the group setting was last changed, as a Unix timestamp in seconds',
  ),
})

export type GroupSetting = typeof GroupSettingSchema.infer

export const InvoicePaymentableSchema = type({
  'invoice_id?': type('string').describe('______'),
  'amount?': type('string').describe('______'),
})

export type InvoicePaymentable = typeof InvoicePaymentableSchema.infer

export const TaskSchedulerSchema = type({
  'id?': type('string').describe('The scheduled task hashed id'),
  'name?': type('string').describe('The name the user gave the scheduled task'),
  'frequency_id?': type('string').describe(
    'How often the task runs, as a frequency id string: 1 daily, 2 weekly, 3 every two weeks, 4 every four weeks, 5 monthly, 6 every two months, 7 every three months, 8 every four months, 9 every six months, 10 yearly, 11 every two years, 12 every three years',
  ),
  'next_run?': type('string').describe(
    'The next date the task runs (YYYY-MM-DD), in the company time zone',
  ),
  'template?': type('string').describe(
    'What the task does: email_statement, email_record, email_report, invoice_outstanding_tasks or payment_schedule',
  ),
  'is_paused?': type('boolean').describe(
    'Whether the task is paused and skipped until it is resumed',
  ),
  'parameters?': type('unknown').describe(
    'The options for the template, for example clients, date_range and entity for email_statement, or report_name for email_report',
  ),
  'remaining_cycles?': type('number.integer').describe('The number of runs left, -1 for endless'),
  'is_deleted?': type('boolean').describe('Whether the scheduled task has been deleted'),
  'updated_at?': type('number.integer').describe(
    'When the scheduled task was last changed, as a Unix timestamp in seconds',
  ),
  'created_at?': type('number.integer').describe(
    'When the scheduled task was created, as a Unix timestamp in seconds',
  ),
  'archived_at?': type('number.integer').describe(
    'When the scheduled task was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
})

export type TaskScheduler = typeof TaskSchedulerSchema.infer

export const TaskSchedulerSchemaSchema = type({
  'paused?': type('boolean').describe('The scheduler paused state'),
  'repeat_every?': type('string').describe('Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)'),
  'start_from?': type('number.integer').describe(
    'Timestamp when we should start the scheduler, default is today',
  ),
  'job?': type('string').describe('Job, we can find list of available jobs in Scheduler model'),
  'date_range?': type('string').describe(
    'The string representation of the date range of data to be returned',
  ),
  'date_key?': type('string').describe('The date column to search between.'),
  'start_date?': type('string').describe('The start date to search between'),
  'end_date?': type('string').describe('The end date to search between'),
  'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
})

export type TaskSchedulerSchema = typeof TaskSchedulerSchemaSchema.infer

export const UpdateTaskSchedulerSchemaSchema = type({
  'paused?': type('boolean').describe('The scheduler paused state'),
  'repeat_every?': type('string').describe('Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)'),
  'start_from?': type('number.integer').describe(
    'Timestamp when we should start the scheduler, default is today',
  ),
  'job?': type('string').describe('Job, we can find list of available jobs in Scheduler model'),
  'date_range?': type('string').describe(
    'The string representation of the date range of data to be returned',
  ),
  'date_key?': type('string').describe('The date column to search between.'),
  'start_date?': type('string').describe('The start date to search between'),
  'end_date?': type('string').describe('The end date to search between'),
})

export type UpdateTaskSchedulerSchema = typeof UpdateTaskSchedulerSchemaSchema.infer

export const UpdateJobForASchedulerSchemaSchema = type({
  'job?': type('string').describe('Set action name, action names can be found in Scheduler Model'),
})

export type UpdateJobForASchedulerSchema = typeof UpdateJobForASchedulerSchemaSchema.infer

export const TaskStatusSchema = type({
  'id?': type('string').describe('The task status hashed id'),
  'name?': type('string').describe('The task status name'),
  'color?': type('string').describe('The task status color - hex value'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'is_deleted?': type('boolean').describe(
    'A boolean flag determining if the task status has been deleted',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'status_order?': type('number.integer | null').describe(
    'The sort order of the status, null when the statuses have not been sorted',
  ),
})

export type TaskStatus = typeof TaskStatusSchema.infer

export const TaxRateSchema = type({
  'id?': type('string').describe('Thie hashed id of the tax'),
  'name?': type('string').describe('The tax name'),
  'rate?': type('number').describe('The tax rate'),
  'is_deleted?': type('boolean').describe('Boolean flag determining if the tax has been deleted'),
  'archived_at?': type('number.integer').describe(
    'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'created_at?': type('number.integer').describe(
    'When the tax rate was created, as a Unix timestamp in seconds',
  ),
  'updated_at?': type('number.integer').describe(
    'When the tax rate was last changed, as a Unix timestamp in seconds',
  ),
})

export type TaxRate = typeof TaxRateSchema.infer

export const TemplateSchema = type({ 'html?': type('string').describe('The template HTML') })

export type Template = typeof TemplateSchema.infer

export const AuthenticationErrorSchema = type({
  'message?': type('string').describe('These credentials do not match our records / Invalid Token'),
})

export type AuthenticationError = typeof AuthenticationErrorSchema.infer

export const ValidationErrorSchema = type({
  'message?': type('string').describe('The error message'),
  'errors?': type({ 'value?': 'string[]' }),
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const AuthorizationErrorSchema = type({
  'message?': type('string').describe('Insufficient permissions for this resource.'),
  'errors?': type({ 'value?': 'string[]' }),
})

export type AuthorizationError = typeof AuthorizationErrorSchema.infer

export const RateLimiterErrorSchema = type({
  'message?': type('string').describe('Rate limit exceeded.'),
  'errors?': type({ 'value?': 'string[]' }),
})

export type RateLimiterError = typeof RateLimiterErrorSchema.infer

export const InvalidInputErrorSchema = type({
  'message?': type('string').describe('Invalid input'),
  'errors?': type({ 'value?': 'string[]' }),
})

export type InvalidInputError = typeof InvalidInputErrorSchema.infer

export const WebhookSchema = type({
  'id?': type('string').describe('The subscription hashed id'),
  'event_id?': type('string').describe('The subscription event id'),
  'target_url?': type('string').describe('The api endpoint'),
  'format?': type('string').describe('JSON or UBL'),
  'archived_at?': type('number.integer').describe(
    'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'company_id?': type('string').describe('The hashed id of the company the webhook belongs to'),
  'created_at?': type('number.integer').describe(
    'When the webhook was created, as a Unix timestamp in seconds',
  ),
  'headers?': type(type({ '[string]': 'string' }))
    .or(type('unknown[]').and(type('unknown[] <= 0')))
    .describe(
      'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
    ),
  'is_deleted?': type('boolean').describe('Whether the webhook has been deleted'),
  'rest_method?': type('string').describe(
    'The HTTP method used to call the target URL, post or put',
  ),
  'updated_at?': type('number.integer').describe(
    'When the webhook was last changed, as a Unix timestamp in seconds',
  ),
  'user_id?': type('string').describe('The hashed id of the user who created the webhook'),
})

export type Webhook = typeof WebhookSchema.infer

export const PaymentTypeSchema = type
  .enumerated(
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
  )
  .describe('The payment type used to complete this payment')

export type PaymentType = typeof PaymentTypeSchema.infer

export const CurrencyTypeSchema = type('number.integer').describe(
  'Available currency types:\n- 1: US Dollar\n- 2: British Pound\n- 3: Euro\n- 4: South African Rand\n- 5: Danish Krone\n- 6: Israeli Shekel\n- 7: Swedish Krona\n- 8: Kenyan Shilling\n- 9: Canadian Dollar\n- 10: Philippine Peso\n- 11: Indian Rupee\n- 12: Australian Dollar\n- 13: Singapore Dollar\n- 14: Norske Kroner\n- 15: New Zealand Dollar\n- 16: Vietnamese Dong\n- 17: Swiss Franc\n- 18: Guatemalan Quetzal\n- 19: Malaysian Ringgit\n- 20: Brazilian Real\n- 21: Thai Baht\n- 22: Nigerian Naira\n- 23: Argentine Peso\n- 24: Bangladeshi Taka\n- 25: United Arab Emirates Dirham\n- 26: Hong Kong Dollar\n- 27: Indonesian Rupiah\n- 28: Mexican Peso\n- 29: Egyptian Pound\n- 30: Colombian Peso\n- 31: West African Franc\n- 32: Chinese Renminbi\n- 33: Rwandan Franc\n- 34: Tanzanian Shilling\n- 35: Netherlands Antillean Guilder\n- 36: Trinidad and Tobago Dollar\n- 37: East Caribbean Dollar\n- 38: Ghanaian Cedi\n- 39: Bulgarian Lev\n- 40: Aruban Florin\n- 41: Turkish Lira\n- 42: Romanian New Leu\n- 43: Croatian Kuna\n- 44: Saudi Riyal\n- 45: Japanese Yen\n- 46: Maldivian Rufiyaa\n- 47: Costa Rican Colón\n- 48: Pakistani Rupee\n- 49: Polish Zloty\n- 50: Sri Lankan Rupee\n- 51: Czech Koruna\n- 52: Uruguayan Peso\n- 53: Namibian Dollar\n- 54: Tunisian Dinar\n- 55: Russian Ruble\n- 56: Mozambican Metical\n- 57: Omani Rial\n- 58: Ukrainian Hryvnia\n- 59: Macanese Pataca\n- 60: Taiwan New Dollar\n- 61: Dominican Peso\n- 62: Chilean Peso\n- 63: Icelandic Króna\n- 64: Papua New Guinean Kina\n- 65: Jordanian Dinar\n- 66: Myanmar Kyat\n- 67: Peruvian Sol\n- 68: Botswana Pula\n- 69: Hungarian Forint\n- 70: Ugandan Shilling\n- 71: Barbadian Dollar\n- 72: Brunei Dollar\n- 73: Georgian Lari\n- 74: Qatari Riyal\n- 75: Honduran Lempira\n- 76: Surinamese Dollar\n- 77: Bahraini Dinar\n- 78: Venezuelan Bolivars\n- 79: South Korean Won\n- 80: Moroccan Dirham\n- 81: Jamaican Dollar\n- 82: Angolan Kwanza\n- 83: Haitian Gourde\n- 84: Zambian Kwacha\n- 85: Nepalese Rupee\n- 86: CFP Franc\n- 87: Mauritian Rupee\n- 88: Cape Verdean Escudo\n- 89: Kuwaiti Dinar\n- 90: Algerian Dinar\n- 91: Macedonian Denar\n- 92: Fijian Dollar\n- 93: Bolivian Boliviano\n- 94: Albanian Lek\n- 95: Serbian Dinar\n- 96: Lebanese Pound\n- 97: Armenian Dram\n- 98: Azerbaijan Manat\n- 99: Bosnia and Herzegovina Convertible Mark\n- 100: Belarusian Ruble\n- 101: Gibraltar Pound\n- 102: Moldovan Leu\n- 103: Kazakhstani Tenge\n- 104: Ethiopian Birr\n- 105: Gambia Dalasi\n- 106: Paraguayan Guarani\n- 107: Malawi Kwacha\n- 108: Zimbabwean Dollar\n- 109: Cambodian Riel\n- 110: Vanuatu Vatu\n- 111: Cuban Peso\n- 112: Cayman Island Dollar\n- 113: Swazi lilangeni\n- 114: BZ Dollar\n- 115: Libyan Dinar\n- 116: Silver Troy Ounce\n- 117: Gold Troy Ounce\n- 118: Nicaraguan Córdoba\n- 119: Malagasy ariary\n- 120: Tongan Pa anga\n- 121: Lao kip\n- 122: Bhutan Ngultrum\n- 123: Mauritanian Ouguiya\n- 124: Bermudian Dollar\n- 125: Central African CFA Franc\n- 126: Congolese Franc\n- 127: Djiboutian Franc\n- 128: Eritrean Nakfa\n- 129: Falkland Islands Pound\n- 130: Guinean Franc\n- 131: Iraqi Dinar\n- 132: Lesotho Loti\n- 133: Mongolian Tugrik\n- 134: Seychellois Rupee\n- 135: Solomon Islands Dollar\n- 136: Somali Shilling\n- 137: South Sudanese Pound\n- 138: Sudanese Pound\n- 139: Tajikistani Somoni\n- 140: Turkmenistani Manat\n- 141: Uzbekistani Som\n- 142: Samoan Tala\n',
)

export type CurrencyType = typeof CurrencyTypeSchema.infer

export const LanguageTypeSchema = type('number.integer').describe(
  'Available language types:\n- 1: English - United States\n- 2: Italian\n- 3: German\n- 4: French\n- 5: Portuguese - Brazilian\n- 6: Dutch\n- 7: Spanish\n- 8: Norwegian\n- 9: Danish\n- 10: Japanese\n- 11: Swedish\n- 12: Spanish - Spain\n- 13: French - Canada\n- 14: Lithuanian\n- 15: Polish\n- 16: Czech\n- 17: Croatian\n- 18: Albanian\n- 19: Greek\n- 20: English - United Kingdom\n- 21: Portuguese - Portugal\n- 22: Slovenian\n- 23: Finnish\n- 24: Romanian\n- 25: Turkish - Turkey\n- 26: Thai\n- 27: Macedonian\n- 28: Chinese - Taiwan\n- 29: Russian (Russia)\n- 30: Arabic\n- 31: Persian\n- 32: Latvian\n- 33: Serbian\n- 34: Slovak\n- 35: Estonian\n- 36: Bulgarian\n- 37: Hebrew\n- 38: Khmer\n- 39: Hungarian\n- 40: French - Swiss\n- 41: Lao\n- 42: Vietnamese\n',
)

export type LanguageType = typeof LanguageTypeSchema.infer

export const TimezoneTypeSchema = type('number.integer').describe(
  'Available timezone types:\n- 1: Pacific/Midway\n- 2: Pacific/Pago_Pago\n- 3: Pacific/Honolulu\n- 4: America/Anchorage\n- 5: America/Los_Angeles\n- 6: America/Tijuana\n- 7: America/Phoenix\n- 8: America/Denver\n- 9: America/Chihuahua\n- 10: America/Mazatlan\n- 11: America/Mexico_City\n- 12: America/Monterrey\n- 13: America/Regina\n- 14: America/Chicago\n- 15: America/New_York\n- 16: America/Indiana/Indianapolis\n- 17: America/Bogota\n- 18: America/Lima\n- 19: America/Caracas\n- 20: America/Halifax\n- 21: America/La_Paz\n- 22: America/Santiago\n- 23: America/St_Johns\n- 24: America/Argentina/Buenos_Aires\n- 25: America/Godthab\n- 26: America/Sao_Paulo\n- 27: Atlantic/Stanley\n- 28: Atlantic/Azores\n- 29: Atlantic/Cape_Verde\n- 30: Africa/Casablanca\n- 31: Europe/Dublin\n- 32: Europe/Lisbon\n- 33: Europe/London\n- 34: Africa/Monrovia\n- 35: Europe/Amsterdam\n- 36: Europe/Belgrade\n- 37: Europe/Berlin\n- 38: Europe/Bratislava\n- 39: Europe/Brussels\n- 40: Europe/Budapest\n- 41: Europe/Copenhagen\n- 42: Europe/Ljubljana\n- 43: Europe/Madrid\n- 44: Europe/Paris\n- 45: Europe/Prague\n- 46: Europe/Rome\n- 47: Europe/Sarajevo\n- 48: Europe/Skopje\n- 49: Europe/Stockholm\n- 50: Europe/Vienna\n- 51: Europe/Warsaw\n- 52: Europe/Zagreb\n- 53: Europe/Athens\n- 54: Europe/Bucharest\n- 55: Africa/Cairo\n- 56: Africa/Harare\n- 57: Europe/Helsinki\n- 58: Asia/Jerusalem\n- 59: Europe/Kyiv\n- 60: Europe/Minsk\n- 61: Europe/Riga\n- 62: Europe/Sofia\n- 63: Europe/Tallinn\n- 64: Europe/Vilnius\n- 65: Europe/Istanbul\n- 66: Asia/Baghdad\n- 67: Asia/Kuwait\n- 68: Africa/Nairobi\n- 69: Asia/Riyadh\n- 70: Asia/Tehran\n- 71: Europe/Moscow\n- 72: Asia/Baku\n- 73: Europe/Volgograd\n- 74: Asia/Muscat\n- 75: Asia/Tbilisi\n- 76: Asia/Yerevan\n- 77: Asia/Kabul\n- 78: Asia/Karachi\n- 79: Asia/Tashkent\n- 80: Asia/Kolkata\n- 81: Asia/Kathmandu\n- 82: Asia/Yekaterinburg\n- 83: Asia/Almaty\n- 84: Asia/Dhaka\n- 85: Asia/Novosibirsk\n- 86: Asia/Bangkok\n- 87: Asia/Ho_Chi_Minh\n- 88: Asia/Jakarta\n- 89: Asia/Krasnoyarsk\n- 90: Asia/Chongqing\n- 91: Asia/Hong_Kong\n- 92: Asia/Kuala_Lumpur\n- 93: Australia/Perth\n- 94: Asia/Singapore\n- 95: Asia/Taipei\n- 96: Asia/Ulaanbaatar\n- 97: Asia/Urumqi\n- 98: Asia/Irkutsk\n- 99: Asia/Seoul\n- 100: Asia/Tokyo\n- 101: Australia/Adelaide\n- 102: Australia/Darwin\n- 103: Asia/Yakutsk\n- 104: Australia/Brisbane\n- 110: Australia/Sydney\n- 106: Pacific/Guam\n- 107: Australia/Hobart\n- 108: Australia/Melbourne\n- 109: Pacific/Port_Moresby\n- 111: Asia/Vladivostok\n- 112: Asia/Magadan\n- 113: Pacific/Auckland\n- 114: Pacific/Fiji\n- 115: Asia/Dubai\n',
)

export type TimezoneType = typeof TimezoneTypeSchema.infer

export const CountryTypeSchema = type('number.integer').describe(
  "Available country types:\n- 4: Afghanistan (AF/AFG)\n- 8: Albania (AL/ALB)\n- 10: Antarctica (AQ/ATA)\n- 12: Algeria (DZ/DZA)\n- 16: American Samoa (AS/ASM)\n- 20: Andorra (AD/AND)\n- 24: Angola (AO/AGO)\n- 28: Antigua and Barbuda (AG/ATG)\n- 31: Azerbaijan (AZ/AZE)\n- 32: Argentina (AR/ARG)\n- 36: Australia (AU/AUS)\n- 40: Austria (AT/AUT)\n- 44: Bahamas (BS/BHS)\n- 48: Bahrain (BH/BHR)\n- 50: Bangladesh (BD/BGD)\n- 51: Armenia (AM/ARM)\n- 52: Barbados (BB/BRB)\n- 56: Belgium (BE/BEL)\n- 60: Bermuda (BM/BMU)\n- 64: Bhutan (BT/BTN)\n- 68: Bolivia, Plurinational State of (BO/BOL)\n- 70: Bosnia and Herzegovina (BA/BIH)\n- 72: Botswana (BW/BWA)\n- 74: Bouvet Island (BV/BVT)\n- 76: Brazil (BR/BRA)\n- 84: Belize (BZ/BLZ)\n- 86: British Indian Ocean Territory (IO/IOT)\n- 90: Solomon Islands (SB/SLB)\n- 92: Virgin Islands, British (VG/VGB)\n- 96: Brunei Darussalam (BN/BRN)\n- 100: Bulgaria (BG/BGR)\n- 104: Myanmar (MM/MMR)\n- 108: Burundi (BI/BDI)\n- 112: Belarus (BY/BLR)\n- 116: Cambodia (KH/KHM)\n- 120: Cameroon (CM/CMR)\n- 124: Canada (CA/CAN)\n- 132: Cape Verde (CV/CPV)\n- 136: Cayman Islands (KY/CYM)\n- 140: Central African Republic (CF/CAF)\n- 144: Sri Lanka (LK/LKA)\n- 148: Chad (TD/TCD)\n- 152: Chile (CL/CHL)\n- 156: China (CN/CHN)\n- 158: Taiwan (TW/TWN)\n- 162: Christmas Island (CX/CXR)\n- 166: Cocos (Keeling) Islands (CC/CCK)\n- 170: Colombia (CO/COL)\n- 174: Comoros (KM/COM)\n- 175: Mayotte (YT/MYT)\n- 178: Congo (CG/COG)\n- 180: Congo, the Democratic Republic of the (CD/COD)\n- 184: Cook Islands (CK/COK)\n- 188: Costa Rica (CR/CRI)\n- 191: Croatia (HR/HRV)\n- 192: Cuba (CU/CUB)\n- 196: Cyprus (CY/CYP)\n- 203: Czech Republic (CZ/CZE)\n- 204: Benin (BJ/BEN)\n- 208: Denmark (DK/DNK)\n- 212: Dominica (DM/DMA)\n- 214: Dominican Republic (DO/DOM)\n- 218: Ecuador (EC/ECU)\n- 222: El Salvador (SV/SLV)\n- 226: Equatorial Guinea (GQ/GNQ)\n- 231: Ethiopia (ET/ETH)\n- 232: Eritrea (ER/ERI)\n- 233: Estonia (EE/EST)\n- 234: Faroe Islands (FO/FRO)\n- 238: Falkland Islands (Malvinas) (FK/FLK)\n- 239: South Georgia and the South Sandwich Islands (GS/SGS)\n- 242: Fiji (FJ/FJI)\n- 246: Finland (FI/FIN)\n- 248: Åland Islands (AX/ALA)\n- 250: France (FR/FRA)\n- 254: French Guiana (GF/GUF)\n- 258: French Polynesia (PF/PYF)\n- 260: French Southern Territories (TF/ATF)\n- 262: Djibouti (DJ/DJI)\n- 266: Gabon (GA/GAB)\n- 268: Georgia (GE/GEO)\n- 270: Gambia (GM/GMB)\n- 275: Palestine (PS/PSE)\n- 276: Germany (DE/DEU)\n- 288: Ghana (GH/GHA)\n- 292: Gibraltar (GI/GIB)\n- 296: Kiribati (KI/KIR)\n- 300: Greece (GR/GRC)\n- 304: Greenland (GL/GRL)\n- 308: Grenada (GD/GRD)\n- 312: Guadeloupe (GP/GLP)\n- 316: Guam (GU/GUM)\n- 320: Guatemala (GT/GTM)\n- 324: Guinea (GN/GIN)\n- 328: Guyana (GY/GUY)\n- 332: Haiti (HT/HTI)\n- 334: Heard Island and McDonald Islands (HM/HMD)\n- 336: Holy See (Vatican City State) (VA/VAT)\n- 340: Honduras (HN/HND)\n- 344: Hong Kong (HK/HKG)\n- 348: Hungary (HU/HUN)\n- 352: Iceland (IS/ISL)\n- 356: India (IN/IND)\n- 360: Indonesia (ID/IDN)\n- 364: Iran, Islamic Republic of (IR/IRN)\n- 368: Iraq (IQ/IRQ)\n- 372: Ireland (IE/IRL)\n- 376: Israel (IL/ISR)\n- 380: Italy (IT/ITA)\n- 384: Côte d'Ivoire (CI/CIV)\n- 388: Jamaica (JM/JAM)\n- 392: Japan (JP/JPN)\n- 398: Kazakhstan (KZ/KAZ)\n- 400: Jordan (JO/JOR)\n- 404: Kenya (KE/KEN)\n- 408: Korea, Democratic People's Republic of (KP/PRK)\n- 410: Korea, Republic of (KR/KOR)\n- 414: Kuwait (KW/KWT)\n- 417: Kyrgyzstan (KG/KGZ)\n- 418: Lao People's Democratic Republic (LA/LAO)\n- 422: Lebanon (LB/LBN)\n- 426: Lesotho (LS/LSO)\n- 428: Latvia (LV/LVA)\n- 430: Liberia (LR/LBR)\n- 434: Libya (LY/LBY)\n- 438: Liechtenstein (LI/LIE)\n- 440: Lithuania (LT/LTU)\n- 442: Luxembourg (LU/LUX)\n- 446: Macao (MO/MAC)\n- 450: Madagascar (MG/MDG)\n- 454: Malawi (MW/MWI)\n- 458: Malaysia (MY/MYS)\n- 462: Maldives (MV/MDV)\n- 466: Mali (ML/MLI)\n- 470: Malta (MT/MLT)\n- 474: Martinique (MQ/MTQ)\n- 478: Mauritania (MR/MRT)\n- 480: Mauritius (MU/MUS)\n- 484: Mexico (MX/MEX)\n- 492: Monaco (MC/MCO)\n- 496: Mongolia (MN/MNG)\n- 498: Moldova, Republic of (MD/MDA)\n- 499: Montenegro (ME/MNE)\n- 500: Montserrat (MS/MSR)\n- 504: Morocco (MA/MAR)\n- 508: Mozambique (MZ/MOZ)\n- 512: Oman (OM/OMN)\n- 516: Namibia (NA/NAM)\n- 520: Nauru (NR/NRU)\n- 524: Nepal (NP/NPL)\n- 528: Netherlands (NL/NLD)\n- 531: Curaçao (CW/CUW)\n- 533: Aruba (AW/ABW)\n- 534: Sint Maarten (Dutch part) (SX/SXM)\n- 535: Bonaire, Sint Eustatius and Saba (BQ/BES)\n- 540: New Caledonia (NC/NCL)\n- 548: Vanuatu (VU/VUT)\n- 554: New Zealand (NZ/NZL)\n- 558: Nicaragua (NI/NIC)\n- 562: Niger (NE/NER)\n- 566: Nigeria (NG/NGA)\n- 570: Niue (NU/NIU)\n- 574: Norfolk Island (NF/NFK)\n- 578: Norway (NO/NOR)\n- 580: Northern Mariana Islands (MP/MNP)\n- 581: United States Minor Outlying Islands (UM/UMI)\n- 583: Micronesia, Federated States of (FM/FSM)\n- 584: Marshall Islands (MH/MHL)\n- 585: Palau (PW/PLW)\n- 586: Pakistan (PK/PAK)\n- 591: Panama (PA/PAN)\n- 598: Papua New Guinea (PG/PNG)\n- 600: Paraguay (PY/PRY)\n- 604: Peru (PE/PER)\n- 608: Philippines (PH/PHL)\n- 612: Pitcairn (PN/PCN)\n- 616: Poland (PL/POL)\n- 620: Portugal (PT/PRT)\n- 624: Guinea-Bissau (GW/GNB)\n- 626: Timor-Leste (TL/TLS)\n- 630: Puerto Rico (PR/PRI)\n- 634: Qatar (QA/QAT)\n- 638: Réunion (RE/REU)\n- 642: Romania (RO/ROU)\n- 643: Russian Federation (RU/RUS)\n- 646: Rwanda (RW/RWA)\n- 652: Saint Barthélemy (BL/BLM)\n- 654: Saint Helena, Ascension and Tristan da Cunha (SH/SHN)\n- 659: Saint Kitts and Nevis (KN/KNA)\n- 660: Anguilla (AI/AIA)\n- 662: Saint Lucia (LC/LCA)\n- 663: Saint Martin (French part) (MF/MAF)\n- 666: Saint Pierre and Miquelon (PM/SPM)\n- 670: Saint Vincent and the Grenadines (VC/VCT)\n- 674: San Marino (SM/SMR)\n- 678: Sao Tome and Principe (ST/STP)\n- 682: Saudi Arabia (SA/SAU)\n- 686: Senegal (SN/SEN)\n- 688: Serbia (RS/SRB)\n- 690: Seychelles (SC/SYC)\n- 694: Sierra Leone (SL/SLE)\n- 702: Singapore (SG/SGP)\n- 703: Slovakia (SK/SVK)\n- 704: Viet Nam (VN/VNM)\n- 705: Slovenia (SI/SVN)\n- 706: Somalia (SO/SOM)\n- 710: South Africa (ZA/ZAF)\n- 716: Zimbabwe (ZW/ZWE)\n- 724: Spain (ES/ESP)\n- 728: South Sudan (SS/SSD)\n- 729: Sudan (SD/SDN)\n- 732: Western Sahara (EH/ESH)\n- 740: Suriname (SR/SUR)\n- 744: Svalbard and Jan Mayen (SJ/SJM)\n- 748: Swaziland (SZ/SWZ)\n- 752: Sweden (SE/SWE)\n- 756: Switzerland (CH/CHE)\n- 760: Syrian Arab Republic (SY/SYR)\n- 762: Tajikistan (TJ/TJK)\n- 764: Thailand (TH/THA)\n- 768: Togo (TG/TGO)\n- 772: Tokelau (TK/TKL)\n- 776: Tonga (TO/TON)\n- 780: Trinidad and Tobago (TT/TTO)\n- 784: United Arab Emirates (AE/ARE)\n- 788: Tunisia (TN/TUN)\n- 792: Turkey (TR/TUR)\n- 795: Turkmenistan (TM/TKM)\n- 796: Turks and Caicos Islands (TC/TCA)\n- 798: Tuvalu (TV/TUV)\n- 800: Uganda (UG/UGA)\n- 804: Ukraine (UA/UKR)\n- 807: Macedonia, the former Yugoslav Republic of (MK/MKD)\n- 818: Egypt (EG/EGY)\n- 826: United Kingdom (GB/GBR)\n- 831: Guernsey (GG/GGY)\n- 832: Jersey (JE/JEY)\n- 833: Isle of Man (IM/IMN)\n- 834: Tanzania, United Republic of (TZ/TZA)\n- 840: United States (US/USA)\n- 850: Virgin Islands, U.S. (VI/VIR)\n- 854: Burkina Faso (BF/BFA)\n- 858: Uruguay (UY/URY)\n- 860: Uzbekistan (UZ/UZB)\n- 862: Venezuela, Bolivarian Republic of (VE/VEN)\n- 876: Wallis and Futuna (WF/WLF)\n- 882: Samoa (WS/WSM)\n- 887: Yemen (YE/YEM)\n- 894: Zambia (ZM/ZMB)\n",
)

export type CountryType = typeof CountryTypeSchema.infer

export const PaginationSchema = type({
  'total?': type('number.integer').describe('The total number of items'),
  'count?': type('number.integer').describe('The number of items per page'),
  'per_page?': type('number.integer').describe('The number of items per page'),
  'current_page?': type('number.integer').describe('The current page number'),
  'total_pages?': type('number.integer').describe('The total number of pages'),
  'links?': type({}).describe('The pagination links'),
})

export type Pagination = typeof PaginationSchema.infer

export const MetaSchema = type({ 'pagination?': PaginationSchema })

export type Meta = typeof MetaSchema.infer

export const TaskRequestSchema = type({
  description: type('string').describe('Task description'),
  'client_id?': type('string').describe('The hashed ID of the client'),
  'project_id?': type('string').describe('The hashed ID of the project'),
  'time_log?': type('string').describe('Time logged for the task'),
  'status_id?': type('number.integer').describe('Status ID of the task'),
  'custom_value1?': type('string').describe('Custom field value 1'),
  'custom_value2?': type('string').describe('Custom field value 2'),
  'custom_value3?': type('string').describe('Custom field value 3'),
  'custom_value4?': type('string').describe('Custom field value 4'),
  'is_deleted?': type('boolean').describe('Whether the task is deleted'),
  'archived_at?': type('number.integer').describe('Timestamp when task was archived'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Due date for the task'),
  'estimated_duration?': type('number.integer').describe(
    'Estimated duration for the task in seconds',
  ),
  'priority?': type('number.integer').describe('Priority level of the task'),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type TaskRequest = typeof TaskRequestSchema.infer

export const LocationRequestSchema = type({
  'name?': type('string').describe('The location name'),
  'address1?': type('string').describe('The first line of the address'),
  'address2?': type('string').describe('The second line of the address'),
  'city?': type('string').describe('The city name'),
  'state?': type('string').describe('The state or region'),
  'postal_code?': type('string').describe('The postal or zip code'),
  'country_id?': type('string').describe('The ID of the associated country'),
  'custom_value1?': type('string | null').describe('Custom field value 1'),
  'custom_value2?': type('string | null').describe('Custom field value 2'),
  'custom_value3?': type('string | null').describe('Custom field value 3'),
  'custom_value4?': type('string | null').describe('Custom field value 4'),
  'is_shipping_location?': type('boolean').describe('Indicates if this is a shipping location'),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  'client_id?': type('string').describe('The client hashed id'),
  'vendor_id?': type('string').describe('The vendor hashed id'),
})

export type LocationRequest = typeof LocationRequestSchema.infer

export const InvoiceItemSchema = type({
  'quantity?': type('number').describe('The quantity of the product offered for this line item'),
  'cost?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The cost of the product offered for this line item'),
  'product_key?': type('string').describe(
    'The product key of the product offered for this line item (Referred to as Product in the product tab)',
  ),
  'tags?': type('string').describe(
    'A comma-separated snapshot of the product tag names for this line item',
  ),
  'product_cost?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The cost of the product offered for this line item (Referred to as Cost in the product tab)',
    ),
  'notes?': type('string').describe(
    'The notes/description for the product offered for this line item',
  ),
  'discount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The discount applied to the product offered for this line item'),
  'is_amount_discount?': type('boolean').describe(
    'Indicates whether the discount applied to the product offered for this line item is a fixed amount or a percentage',
  ),
  'is_optional?': type('boolean').describe(
    'Indicates whether this line item is an optional quote item that the client may select or decline',
  ),
  'tax_name1?': type('string').describe(
    'The name of the first tax applied to the product offered for this line item',
  ),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the first tax applied to the product offered for this line item'),
  'tax_name2?': type('string').describe(
    'The name of the second tax applied to the product offered for this line item',
  ),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the second tax applied to the product offered for this line item'),
  'tax_name3?': type('string').describe(
    'The name of the third tax applied to the product offered for this line item',
  ),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the third tax applied to the product offered for this line item'),
  'sort_id?': type('string').describe('Deprecated'),
  'line_total?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of the product offered for this line item'),
  'gross_line_total?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of the product offered for this line item before discounts'),
  'tax_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of tax applied to the product offered for this line item'),
  'custom_value1?': type('string').describe(
    'The first custom value of the product offered for this line item',
  ),
  'custom_value2?': type('string').describe(
    'The second custom value of the product offered for this line item',
  ),
  'custom_value3?': type('string').describe(
    'The third custom value of the product offered for this line item',
  ),
  'custom_value4?': type('string').describe(
    'The fourth custom value of the product offered for this line item',
  ),
  'type_id?': type('string').describe(
    '1 = product, 2 = service, 3 unpaid gateway fee, 4 paid gateway fee, 5 late fee, 6 expense',
  ),
  'tax_id?': type('string').describe(
    'The tax ID of the product: 1 product, 2 service, 3 digital, 4 shipping, 5 exempt, 5 reduced tax, 7 override, 8 zero rate, 9 reverse tax',
  ),
  'net_cost?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The cost of the line item net of inclusive taxes'),
  'date?': type('string').describe('The date of the line item, an empty string when not set'),
  'task_id?': type('string').describe(
    'The hashed id of the task this line item was created from, an empty string when there is none',
  ),
  'expense_id?': type('string').describe(
    'The hashed id of the expense this line item was created from, an empty string when there is none',
  ),
  'unit_code?': type('string').describe(
    'The UN/ECE Recommendation 20 unit code used in e-invoices',
  ),
  'income_account_id?': type('string').describe(
    'The id of the income account this line item is booked to in a connected accounting system such as QuickBooks, an empty string when not set',
  ),
})

export type InvoiceItem = typeof InvoiceItemSchema.infer

export const QuoteRequestSchema = type({
  client_id: type('string').describe('The hashed ID of the client'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Quote date'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Due date for the quote'),
  'private_notes?': type('string').describe('Private notes for the quote'),
  'public_notes?': type('string').describe('Public notes for the quote'),
  'custom_value1?': type('string').describe('Custom field value 1'),
  'custom_value2?': type('string').describe('Custom field value 2'),
  'custom_value3?': type('string').describe('Custom field value 3'),
  'custom_value4?': type('string').describe('Custom field value 4'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the quote'),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type QuoteRequest = typeof QuoteRequestSchema.infer

export const ErrorSchema = type({
  'message?': type('string').describe('Something terrible went wrong'),
  'code?': type('number.integer').describe('The HTTP error code, ie 5xx 4xx'),
})

export type Error = typeof ErrorSchema.infer

export const ClientGatewayTokenSchema = type({
  'id?': type('string').describe('The hashed id of the client gateway token'),
  'token?': type('string').describe('The payment token'),
  'company_gateway_id?': type('string').describe('The hashed id of the company gateway'),
  'is_default?': type('boolean').describe(
    'Flag determining if the token is the default payment method',
  ),
  'archived_at?': type('number.integer').describe(
    'When the client gateway token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'created_at?': type('number.integer').describe(
    'When the client gateway token was created, as a Unix timestamp in seconds',
  ),
  'gateway_customer_reference?': type('string').describe(
    'The id of the customer at the payment gateway, for example a Stripe customer id (cus_...)',
  ),
  'gateway_type_id?': type('string').describe('The gateway type id, for example 1 for credit card'),
  'is_deleted?': type('boolean').describe('Whether the client gateway token has been deleted'),
  'meta?': type('unknown').describe(
    'Details of the payment method, such as the card brand, last 4 digits and expiry',
  ),
  'updated_at?': type('number.integer').describe(
    'When the client gateway token was last changed, as a Unix timestamp in seconds',
  ),
})

export type ClientGatewayToken = typeof ClientGatewayTokenSchema.infer

export const ClientGatewayTokenRequestSchema = type(ClientGatewayTokenSchema)
  .and(
    type({
      'client_id?': type('string').describe('The hashed_id of the client'),
      'routing_number?': type('string').describe('THe bank account routing number'),
    }),
  )
  .describe(
    'The client gateway token fields a request can send: the ClientGatewayToken fields, plus inputs the API accepts but does not return',
  )

export type ClientGatewayTokenRequest = typeof ClientGatewayTokenRequestSchema.infer

export const ExpenseCategorySchema = type({
  'id?': type('string').describe('The expense hashed id'),
  'name?': type('string').describe('The expense category name'),
  'user_id?': type('string').describe('The user hashed id'),
  'is_deleted?': type('boolean').describe(
    'Flag determining whether the expense category has been deleted',
  ),
  'updated_at?': type('number.integer').describe('The updated at timestamp'),
  'created_at?': type('number.integer').describe('The created at timestamp'),
  'archived_at?': type('number.integer').describe(
    'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'color?': type('string').describe('The colour of the category as a hex code'),
})

export type ExpenseCategory = typeof ExpenseCategorySchema.infer

export const ClientContactSchema = type({
  'id?': type('string').describe('The hashed if of the contact'),
  'first_name?': type('string').describe('The first name of the contact'),
  'last_name?': type('string').describe('The last name of the contact'),
  'phone?': type('string').describe('The phone number of the contact'),
  'custom_value1?': type('string').describe('A Custom field value'),
  'custom_value2?': type('string').describe('A Custom field value'),
  'custom_value3?': type('string').describe('A Custom field value'),
  'custom_value4?': type('string').describe('A Custom field value'),
  'email?': type('string').describe('The email of the contact'),
  'password?': type('string').describe('The hashed password of the contact'),
  'contact_key?': type('string').describe('A unique identifier for the contact'),
  'is_primary?': type('boolean').describe(
    'Defines is this contact is the primary contact for the client',
  ),
  'is_locked?': type('boolean').describe(
    'Boolean value defines if the contact has been locked out.',
  ),
  'send_email?': type('boolean').describe(
    'Boolean value determines is this contact should receive emails',
  ),
  'cc_only?': type('boolean').describe(
    'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
  ),
  'can_sign?': type('boolean').describe(
    'When true this contact is permitted to electronically sign invitations (invoices, quotes, credits, purchase orders, recurring invoices).',
  ),
  'last_login?': type('number.integer').describe('Timestamp'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe(
    'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'link?': type('string').describe('The client portal login link of the contact'),
})

export type ClientContact = typeof ClientContactSchema.infer

export const ClientSettingsSchema = type({
  currency_id: type('string').describe('The default currency id'),
  'timezone_id?': type('string').describe('The timezone id'),
  'date_format_id?': type('string').describe('The date format id'),
  'military_time?': type('boolean').describe('Toggles 12/24 hour time'),
  'language_id?': type('string').describe('The language id'),
  'show_currency_code?': type('boolean').describe(
    'Toggles whether the currency symbol or code is shown',
  ),
  'payment_terms?': type('number.integer').describe(
    '-1 sets no payment term, 0 sets payment due immediately, positive integers indicates payment terms in days',
  ),
  'company_gateway_ids?': type('string').describe('A commad separate list of available gateways'),
  'custom_value1?': type('string').describe('A Custom Label'),
  'custom_value2?': type('string').describe('A Custom Label'),
  'custom_value3?': type('string').describe('A Custom Label'),
  'custom_value4?': type('string').describe('A Custom Label'),
  'default_task_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The default task rate'),
  'send_reminders?': type('boolean').describe('Toggles whether reminders are sent'),
  'enable_client_portal_tasks?': type('boolean').describe(
    'Show/hide the tasks panel in the client portal',
  ),
  'email_style?': type('string').describe('options include plain,light,dark,custom'),
  'reply_to_email?': type('string').describe('The reply to email address'),
  'bcc_email?': type('string').describe('A comma separate list of BCC emails'),
  'pdf_email_attachment?': type('boolean').describe('Toggles whether to attach PDF as attachment'),
  'ubl_email_attachment?': type('boolean').describe('Toggles whether to attach UBL as attachment'),
  'email_style_custom?': type('string').describe('The custom template'),
  'counter_number_applied?': type('string').describe(
    'enum when the invoice number counter is set, ie when_saved, when_sent, when_paid',
  ),
  'quote_number_applied?': type('string').describe(
    'enum when the quote number counter is set, ie when_saved, when_sent',
  ),
  'custom_message_dashboard?': type('string').describe(
    'A custom message which is displayed on the dashboard',
  ),
  'custom_message_unpaid_invoice?': type('string').describe(
    'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
  ),
  'custom_message_paid_invoice?': type('string').describe(
    'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
  ),
  'custom_message_unapproved_quote?': type('string').describe(
    'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
  ),
  'lock_invoices?': type('boolean').describe(
    'Toggles whether invoices are locked once sent and cannot be modified further',
  ),
  'auto_archive_invoice?': type('boolean').describe(
    'Toggles whether a invoice is archived immediately following payment',
  ),
  'auto_archive_quote?': type('boolean').describe(
    'Toggles whether a quote is archived after being converted to a invoice',
  ),
  'auto_convert_quote?': type('boolean').describe(
    'Toggles whether a quote is converted to a invoice when approved',
  ),
  'inclusive_taxes?': type('boolean').describe(
    'Boolean flag determining whether inclusive or exclusive taxes are used',
  ),
  'task_number_pattern?': type('string').describe(
    'Allows customisation of the task number pattern',
  ),
  'task_number_counter?': type('number.integer').describe('The incrementing counter for tasks'),
  'reminder_send_time?': type('number.integer').describe(
    'Time from UTC +0 when the email will be sent to the client',
  ),
  'expense_number_pattern?': type('string').describe(
    'Allows customisation of the expense number pattern',
  ),
  'expense_number_counter?': type('number.integer').describe(
    'The incrementing counter for expenses',
  ),
  'vendor_number_pattern?': type('string').describe(
    'Allows customisation of the vendor number pattern',
  ),
  'vendor_number_counter?': type('number.integer').describe('The incrementing counter for vendors'),
  'ticket_number_pattern?': type('string').describe(
    'Allows customisation of the ticket number pattern',
  ),
  'ticket_number_counter?': type('number.integer').describe('The incrementing counter for tickets'),
  'payment_number_pattern?': type('string').describe(
    'Allows customisation of the payment number pattern',
  ),
  'payment_number_counter?': type('number.integer').describe(
    'The incrementing counter for payments',
  ),
  'invoice_number_pattern?': type('string').describe(
    'Allows customisation of the invoice number pattern',
  ),
  'invoice_number_counter?': type('number.integer').describe(
    'The incrementing counter for invoices',
  ),
  'quote_number_pattern?': type('string').describe(
    'Allows customisation of the quote number pattern',
  ),
  'quote_number_counter?': type('number.integer').describe('The incrementing counter for quotes'),
  'client_number_pattern?': type('string').describe(
    'Allows customisation of the client number pattern',
  ),
  'client_number_counter?': type('number.integer').describe('The incrementing counter for clients'),
  'credit_number_pattern?': type('string').describe(
    'Allows customisation of the credit number pattern',
  ),
  'credit_number_counter?': type('number.integer').describe('The incrementing counter for credits'),
  'reset_counter_frequency_id?': type('number.integer').describe(
    'CONSTANT which is used to apply the frequency which the counters are reset',
  ),
  'reset_counter_date?': type('string').describe(
    'The explicit date which is used to reset counters',
  ),
  'counter_padding?': type('number.integer').describe('Pads the counter with leading zeros'),
  'shared_invoice_quote_counter?': type('boolean').describe(
    'Flags whether to share the counter for invoices and quotes',
  ),
  'invoice_terms?': type('string').describe('The default invoice terms'),
  'quote_terms?': type('string').describe('The default quote terms'),
  'invoice_taxes?': type('number').describe('Taxes can be applied to the invoice'),
  'invoice_design_id?': type('string').describe('The default design id (invoice, quote etc)'),
  'quote_design_id?': type('string').describe('The default design id (invoice, quote etc)'),
  'invoice_footer?': type('string').describe('The default invoice footer'),
  'invoice_labels?': type('string').describe('JSON string of invoice labels'),
  'tax_rate1?': type('number').describe('The tax rate (float)'),
  'tax_name1?': type('string').describe('The tax name'),
  'tax_rate2?': type('number').describe('The tax rate (float)'),
  'tax_name2?': type('string').describe('The tax name'),
  'tax_rate3?': type('number').describe('The tax rate (float)'),
  'tax_name3?': type('string').describe('The tax name'),
  'payment_type_id?': type('string').describe('The default payment type id'),
  'email_sending_method?': type('string').describe(
    'The email driver to use to send email, options include default, gmail',
  ),
  'gmail_sending_user_id?': type('string').describe(
    'The hashed_id of the user account to send email from',
  ),
  'email_subject_invoice?': type('string').describe(''),
  'email_subject_quote?': type('string').describe(''),
  'email_subject_payment?': type('string').describe(''),
  'email_template_invoice?': type('string').describe('The full template for invoice emails'),
  'email_template_quote?': type('string').describe('The full template for quote emails'),
  'email_template_payment?': type('string').describe('The full template for payment emails'),
  'email_subject_reminder1?': type('string').describe('Email subject for Reminder'),
  'email_subject_reminder2?': type('string').describe('Email subject for Reminder'),
  'email_subject_reminder3?': type('string').describe('Email subject for Reminder'),
  'email_subject_reminder_endless?': type('string').describe('Email subject for endless reminders'),
  'email_template_reminder1?': type('string').describe('The full template for Reminder 1'),
  'email_template_reminder2?': type('string').describe('The full template for Reminder 2'),
  'email_template_reminder3?': type('string').describe('The full template for Reminder 3'),
  'email_template_reminder_endless?': type('string').describe(
    'The full template for enless reminders',
  ),
  'show_accept_invoice_terms?': type('boolean').describe(
    'Toggles whether the terms dialogue is shown to the client',
  ),
  'show_accept_quote_terms?': type('boolean').describe(
    'Toggles whether the terms dialogue is shown to the client',
  ),
  'require_invoice_signature?': type('boolean').describe(
    'Toggles whether a invoice signature is required',
  ),
  'require_quote_signature?': type('boolean').describe(
    'Toggles whether a quote signature is required',
  ),
  'name?': type('string').describe('The company name'),
  'company_logo?': type({}).describe('The company logo file'),
  'website?': type('string').describe('The company website URL'),
  'address1?': type('string').describe('The company address line 1'),
  'address2?': type('string').describe('The company address line 2'),
  'city?': type('string').describe('The company city'),
  'state?': type('string').describe('The company state'),
  'postal_code?': type('string').describe('The company zip/postal code'),
  'phone?': type('string').describe('The company phone'),
  'email?': type('string').describe('The company email'),
  'country_id?': type('string').describe('The country ID'),
  'vat_number?': type('string').describe('The company VAT/TAX ID number'),
  'page_size?': type('string').describe('The default page size'),
  'font_size?': type('number').describe('The font size'),
  'primary_font?': type('string').describe('The primary font'),
  'secondary_font?': type('string').describe('The secondary font'),
  'hide_paid_to_date?': type('boolean').describe('Flags whether to hide the paid to date field'),
  'embed_documents?': type('boolean').describe('Toggled whether to embed documents in the PDF'),
  'all_pages_header?': type('boolean').describe('The header for the PDF'),
  'all_pages_footer?': type('boolean').describe('The footer for the PDF'),
  'document_email_attachment?': type('boolean').describe(
    'Toggles whether to attach documents in the email',
  ),
  'enable_client_portal_password?': type('boolean').describe(
    'Toggles password protection of the client portal',
  ),
  'enable_email_markup?': type('boolean').describe('Toggles the use of markdown in emails'),
  'enable_client_portal_dashboard?': type('boolean').describe(
    'Toggles whether the client dashboard is shown in the client portal',
  ),
  'enable_client_portal?': type('boolean').describe(
    'Toggles whether the entire client portal is displayed to the client, or only the context',
  ),
  'email_template_statement?': type('string').describe('The body of the email for statements'),
  'email_subject_statement?': type('string').describe('The subject of the email for statements'),
  'signature_on_pdf?': type('boolean').describe(
    'Toggles whether the signature (if available) is displayed on the PDF',
  ),
  'quote_footer?': type('string').describe('The default quote footer'),
  'email_subject_custom1?': type('string').describe('Custom reminder template subject'),
  'email_subject_custom2?': type('string').describe('Custom reminder template subject'),
  'email_subject_custom3?': type('string').describe('Custom reminder template subject'),
  'email_template_custom1?': type('string').describe('Custom reminder template body'),
  'email_template_custom2?': type('string').describe('Custom reminder template body'),
  'email_template_custom3?': type('string').describe('Custom reminder template body'),
  'enable_reminder1?': type('boolean').describe('Toggles whether this reminder is enabled'),
  'enable_reminder2?': type('boolean').describe('Toggles whether this reminder is enabled'),
  'enable_reminder3?': type('boolean').describe('Toggles whether this reminder is enabled'),
  'num_days_reminder1?': type('number').describe('The Reminder interval'),
  'num_days_reminder2?': type('number').describe('The Reminder interval'),
  'num_days_reminder3?': type('number').describe('The Reminder interval'),
  'schedule_reminder1?': type('string').describe(
    '(enum: after_invoice_date, before_due_date, after_due_date)',
  ),
  'schedule_reminder2?': type('string').describe(
    '(enum: after_invoice_date, before_due_date, after_due_date)',
  ),
  'schedule_reminder3?': type('string').describe(
    '(enum: after_invoice_date, before_due_date, after_due_date)',
  ),
  'late_fee_amount1?': type('number').describe('The late fee amount for reminder 1'),
  'late_fee_amount2?': type('number').describe('The late fee amount for reminder 2'),
  'late_fee_amount3?': type('number').describe('The late fee amount for reminder 2'),
  'endless_reminder_frequency_id?': type('string').describe(
    'The frequency id of the endless reminder',
  ),
  'client_online_payment_notification?': type('boolean').describe(
    'Determines if a client should receive the notification for a online payment',
  ),
  'client_manual_payment_notification?': type('boolean').describe(
    'Determines if a client should receive the notification for a manually entered payment',
  ),
  'enable_e_invoice?': type('boolean').describe('Determines if e-invoicing is enabled'),
  'default_expense_payment_type_id?': type('string').describe(
    'The default payment type for expenses',
  ),
  'e_invoice_type?': type('string').describe('The e-invoice type'),
  'mailgun_endpoint?': type('string').describe(
    'The mailgun endpoint - used to determine whether US or EU endpoints are used',
  ),
  'client_initiated_payments?': type('boolean').describe(
    'Determines if clients can initiate payments directly from the client portal',
  ),
  'client_initiated_payments_minimum?': type('number').describe(
    'The minimum amount a client can pay',
  ),
  'sync_invoice_quote_columns?': type('boolean').describe(
    'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
  ),
  'show_task_item_description?': type('boolean').describe(
    'Determines if the task item description is shown on the invoice',
  ),
  'allow_billable_task_items?': type('boolean').describe(
    'Determines if task items can be marked as billable',
  ),
  'accept_client_input_quote_approval?': type('boolean').describe(
    'Determines if clients can approve quotes and also pass through a PO Number reference',
  ),
  'custom_sending_email?': type('string').describe(
    'When using Mailgun or Postmark, the FROM email address can be customized using this setting.',
  ),
  'show_paid_stamp?': type('boolean').describe(
    'Determines if the PAID stamp is shown on the invoice',
  ),
  'show_shipping_address?': type('boolean').describe(
    'Determines if the shipping address is shown on the invoice',
  ),
  'company_logo_size?': type('number').describe(
    'The size of the company logo on the PDF - percentage value between 0 and 100',
  ),
  'show_email_footer?': type('boolean').describe(
    'Determines if the email footer is shown on emails',
  ),
  'email_alignment?': type('string').describe(
    'The alignment of the email body text, options include left / center / right',
  ),
  'auto_bill_standard_invoices?': type('boolean').describe(
    'Determines if standard invoices are automatically billed when they are created or due',
  ),
  'postmark_secret?': type('string').describe('The Postmark secret API key'),
  'mailgun_secret?': type('string').describe('The Mailgun secret API key'),
  'mailgun_domain?': type('string').describe('The Mailgun domain'),
  'send_email_on_mark_paid?': type('boolean').describe(
    'Determines if an email is sent when an invoice is marked as paid',
  ),
  'vendor_portal_enable_uploads?': type('boolean').describe(
    'Determines if vendors can upload files to the portal',
  ),
  'besr_id?': type('string').describe('The BESR ID'),
  'qr_iban?': type('string').describe('The IBAN for the QR code'),
  'email_subject_purchase_order?': type('string').describe('The email subject for purchase orders'),
  'email_template_purchase_order?': type('string').describe(
    'The email template for purchase orders',
  ),
  'require_purchase_order_signature?': type('boolean').describe(
    'Determines if a signature is required on purchase orders',
  ),
  'purchase_order_public_notes?': type('string').describe('The public notes for purchase orders'),
  'purchase_order_terms?': type('string').describe('The terms for purchase orders'),
  'purchase_order_footer?': type('string').describe('The footer for purchase orders'),
  'purchase_order_design_id?': type('string').describe('The design id for purchase orders'),
  'purchase_order_number_pattern?': type('string').describe(
    'The pattern for purchase order numbers',
  ),
  'purchase_order_number_counter?': type('number').describe(
    'The counter for purchase order numbers',
  ),
  'page_numbering_alignment?': type('string').describe(
    'The alignment for page numbering: options include left / center / right',
  ),
  'page_numbering?': type('boolean').describe(
    'Determines if page numbering is enabled on Document PDFs',
  ),
  'auto_archive_invoice_cancelled?': type('boolean').describe(
    'Determines if invoices are automatically archived when they are cancelled',
  ),
  'email_from_name?': type('string').describe(
    'The FROM name for emails when using Custom emailers',
  ),
  'show_all_tasks_client_portal?': type('boolean').describe(
    'Determines if all tasks are shown on the client portal',
  ),
  'entity_send_time?': type('number.integer').describe(
    'The time that emails are sent. The time is localized to the clients locale, integer values from 1 - 24',
  ),
  'shared_invoice_credit_counter?': type('boolean').describe(
    'Determines if the invoice and credit counter are shared',
  ),
  'reply_to_name?': type('string').describe('The reply to name for emails'),
  'hide_empty_columns_on_pdf?': type('boolean').describe(
    'Determines if empty columns are hidden on PDFs',
  ),
  'enable_reminder_endless?': type('boolean').describe(
    'Determines if endless reminders are enabled',
  ),
  'use_credits_payment?': type('boolean').describe(
    'Determines if credits can be used as a payment method',
  ),
  'recurring_invoice_number_pattern?': type('string').describe(
    'The pattern for recurring invoice numbers',
  ),
  'recurring_invoice_number_counter?': type('number').describe(
    'The counter for recurring invoice numbers',
  ),
  'client_portal_under_payment_minimum?': type('number').describe('The minimum payment payment'),
  'auto_bill_date?': type('string').describe(
    'Determines when the invoices are auto billed, options are on_send_date (when the invoice is sent) or on_due_date (when the invoice is due))',
  ),
  'primary_color?': type('string').describe(
    'The primary color for the client portal / document highlights',
  ),
  'secondary_color?': type('string').describe(
    'The secondary color for the client portal / document highlights',
  ),
  'client_portal_allow_under_payment?': type('boolean').describe(
    'Determines if clients can pay invoices under the invoice amount due',
  ),
  'client_portal_allow_over_payment?': type('boolean').describe(
    'Determines if clients can pay invoices over the invoice amount',
  ),
  'auto_bill?': type('string').describe(
    'Determines how autobilling is applied for recurring invoices. off (no auto billed), always (always auto bill), optin (The user must opt in to auto billing), optout (The user must opt out of auto billing',
  ),
  'client_portal_terms?': type('string').describe(
    'The terms which are displayed on the client portal',
  ),
  'client_portal_privacy_policy?': type('string').describe(
    'The privacy policy which is displayed on the client portal',
  ),
  'client_can_register?': type('boolean').describe(
    'Determines if clients can register on the client portal',
  ),
  'portal_design_id?': type('string').describe('The design id for the client portal'),
  'late_fee_endless_percent?': type('number').describe(
    'The late fee percentage for endless late fees',
  ),
  'late_fee_endless_amount?': type('number').describe('The late fee amount for endless late fees'),
  'auto_email_invoice?': type('boolean').describe(
    'Determines if invoices are automatically emailed when they are created',
  ),
  'email_signature?': type('string').describe('The email signature for emails'),
  'global_tag_inheritance?': type('boolean').describe(
    'When true, newly created records inherit matching global tags from related records',
  ),
  'documents_public_by_default?': type('boolean').describe(
    'When true, newly uploaded documents are public by default',
  ),
  'hidden_payment_types?': type('string').describe(
    'Comma separated payment type ids hidden from the manual payment type pickers',
  ),
  'france_reporting_enabled?': type('boolean').describe(
    'When true, French tax reporting extras are enabled',
  ),
  'france_reporting_schedule?': type('string').describe(
    'The French reporting schedule. ten_day or monthly',
  ),
  'entity?': type('string').describe(
    'The class of the entity the settings belong to, App\\Models\\Client',
  ),
  'industry_id?': type('string').describe(
    "Not used: a client's industry is stored in the client's own industry_id field. Kept in the settings for compatibility and usually empty",
  ),
  'size_id?': type('string').describe(
    "Not used: a client's size is stored in the client's own size_id field. Kept in the settings for compatibility and usually empty",
  ),
})

export type ClientSettings = typeof ClientSettingsSchema.infer

export const TagAssignmentSchema = type({
  id: type('string').describe('The hashed tag id'),
  name: type('string').describe('The tag name'),
  'color?': type('string | null').describe('The tag color as a hex value, or null when unset'),
}).describe('A tag assigned to an entity.')

export type TagAssignment = typeof TagAssignmentSchema.infer

export const ClientSchema = type({
  'id?': type('string').describe('The unique identifier of the client'),
  'contacts?': type(ClientContactSchema).array(),
  'user_id?': type('string').describe('The unique identifier of the user who created the client'),
  'assigned_user_id?': type('string').describe(
    'The unique identifier of the user who has been assigned the client',
  ),
  'name?': type('string').describe('The name of the client company or organization'),
  'website?': type('string').describe('The website URL of the client company or organization'),
  'private_notes?': type('string').describe(
    'Notes that are only visible to the user who created the client',
  ),
  'client_hash?': type('string').describe('A unique hash value for the client'),
  'industry_id?': type('string').describe(
    'The unique identifier of the industry the client operates in',
  ),
  'size_id?': type('string').describe(
    'The unique identifier for the size category of the client company or organization',
  ),
  'address1?': type('string').describe("First line of the client's address"),
  'address2?': type('string').describe("Second line of the client's address, if needed"),
  'city?': type('string').describe('The city the client is located in'),
  'state?': type('string').describe('The state, province, or locality the client is located in'),
  'postal_code?': type('string').describe('The postal code or ZIP code of the client'),
  'phone?': type('string').describe("The client's phone number"),
  'country_id?': type('string').describe(
    "The unique identifier of the client's country, as a string (see CountryType for the values)",
  ),
  'custom_value1?': type('string').describe('A custom field for storing additional information'),
  'custom_value2?': type('string').describe('A custom field for storing additional information'),
  'custom_value3?': type('string').describe('A custom field for storing additional information'),
  'custom_value4?': type('string').describe('A custom field for storing additional information'),
  'vat_number?': type('string').describe(
    "The client's VAT (Value Added Tax) number, if applicable",
  ),
  'id_number?': type('string').describe(
    'A unique identification number for the client, such as a tax ID or business registration number',
  ),
  'number?': type('string').describe(
    'A system-assigned unique number for the client, typically used for invoicing purposes',
  ),
  'shipping_address1?': type('string').describe("First line of the client's shipping address"),
  'shipping_address2?': type('string').describe(
    "Second line of the client's shipping address, if needed",
  ),
  'shipping_city?': type('string').describe("The city of the client's shipping address"),
  'shipping_state?': type('string').describe(
    "The state, province, or locality of the client's shipping address",
  ),
  'shipping_postal_code?': type('string').describe(
    "The postal code or ZIP code of the client's shipping address",
  ),
  'shipping_country_id?': type('string').describe(
    "The unique identifier of the country for the client's shipping address",
  ),
  'is_deleted?': type('boolean').describe(
    'A boolean value indicating whether the client has been deleted or not',
  ),
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The outstanding balance the client owes'),
  'paid_to_date?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount the client has paid to date'),
  'credit_balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The available credit balance for the client to use on future purchases'),
  'last_login?': type('number.integer').describe("The timestamp of the client's last login"),
  'created_at?': type('number.integer').describe('The timestamp when the client was created'),
  'updated_at?': type('number.integer').describe('The timestamp when the client was last updated'),
  'group_settings_id?': type('string').describe('The group settings assigned to the client'),
  'routing_id?': type('string').describe('The routing address id for e-invoicing for this client'),
  'is_tax_exempt?': type('boolean').describe(
    'Flag which defines if the client is exempt from taxes',
  ),
  'has_valid_vat_number?': type('boolean').describe(
    'Flag which defines if the client has a valid VAT number',
  ),
  'payment_balance?': type('number').describe(
    'Defines the payment balance the client has on file (pre payments / over payments / unapplied amounts)',
  ),
  'settings?': ClientSettingsSchema,
  'classification?': type('string').describe(
    'Classification or category label for organizational purposes',
  ),
  'public_notes?': type('string').describe('Notes that are visible to the client'),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'archived_at?': type('number.integer').describe(
    'When the client was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'display_name?': type('string').describe('The calculated display name of the client'),
  'tax_info?': type('unknown').describe('Calculated tax data for this entity'),
  'e_invoice?': type('unknown').describe('E-invoice configuration and data'),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the client'),
  'gateway_tokens?': type(type({})).array().describe('The saved payment methods of the client'),
  'locations?': type(type({})).array().describe('The additional addresses of the client'),
})

export type Client = typeof ClientSchema.infer

export const QuoteSchema = type({
  'id?': type('string').describe('The unique hashed identifier for the quote'),
  'user_id?': type('string').describe(
    'The unique hashed identifier for the user who created the quote',
  ),
  'assigned_user_id?': type('string').describe(
    'The unique hashed identifier for the user assigned to the quote',
  ),
  'client_id?': type('string').describe(
    'The unique hashed identifier for the client associated with the quote',
  ),
  'status_id?': type('string').describe(
    'The status of the quote represented by a unique identifier',
  ),
  'number?': type('string').describe(
    'The unique alpha-numeric quote number for the quote per company',
  ),
  'po_number?': type('string').describe('The purchase order number associated with the quote'),
  'terms?': type('string').describe('The terms and conditions for the quote'),
  'public_notes?': type('string').describe('Publicly visible notes associated with the quote'),
  'private_notes?': type('string').describe(
    'Privately visible notes associated with the quote, not disclosed to the client',
  ),
  'footer?': type('string').describe('The footer text of the quote'),
  'custom_value1?': type('string').describe('First custom value field for additional information'),
  'custom_value2?': type('string').describe('Second custom value field for additional information'),
  'custom_value3?': type('string').describe('Third custom value field for additional information'),
  'custom_value4?': type('string').describe('Fourth custom value field for additional information'),
  'tax_name1?': type('string').describe('The name of the first tax applied to the quote'),
  'tax_name2?': type('string').describe('The name of the second tax applied to the quote'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the first tax applied to the quote'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the second tax applied to the quote'),
  'tax_name3?': type('string').describe('The name of the third tax applied to the quote'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the third tax applied to the quote'),
  'total_taxes?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of taxes for the quote'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the quote'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of the quote before taxes and discounts'),
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The balance due for the quote after accounting for payments'),
  'paid_to_date?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount paid on the quote so far'),
  'discount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The discount amount or percentage applied to the quote'),
  'partial?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The partial or deposit amount for the quote'),
  'is_amount_discount?': type('boolean').describe(
    'Boolean flag indicating if the discount is a fixed amount or a percentage',
  ),
  'is_deleted?': type('boolean').describe('Boolean flag indicating if the quote has been deleted'),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Boolean flag indicating if the taxes used are inclusive or exclusive',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date the quote was created'),
  'last_sent_date?': type('string').describe(
    'The last date the quote was sent to the client, an empty string when not set',
  ),
  'next_send_date?': type('string').describe(
    'The next scheduled date for sending a reminder for the quote, an empty string when not set',
  ),
  'partial_due_date?': type('string').describe(
    'The due date for the partial or deposit amount, an empty string when not set',
  ),
  'due_date?': type('string').describe(
    'The due date for the total amount of the quote, an empty string when not set',
  ),
  'updated_at?': type('number.integer').describe('The timestamp of the last update to the quote'),
  'archived_at?': type('number.integer').describe('The timestamp of when the quote was archived'),
  'custom_surcharge1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('First custom surcharge amount for the quote'),
  'custom_surcharge2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Second custom surcharge amount for the quote'),
  'custom_surcharge3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Third custom surcharge amount for the quote'),
  'custom_surcharge4?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fourth custom surcharge amount for the quote'),
  'custom_surcharge_tax1?': type('boolean').describe(
    'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
  ),
  'custom_surcharge_tax2?': type('boolean').describe(
    'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
  ),
  'custom_surcharge_tax3?': type('boolean').describe(
    'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
  ),
  'custom_surcharge_tax4?': type('boolean').describe(
    'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
  ),
  'location_id?': type('string').describe('The client location id that this invoice relates to'),
  'design_id?': type('string').describe(
    'The unique identifier of the design template used for this quote',
  ),
  'exchange_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The exchange rate used for currency conversion'),
  'project_id?': type('string').describe(
    'The unique identifier of the project associated with this quote',
  ),
  'subscription_id?': type('string').describe(
    'The unique identifier of the subscription associated with this quote',
  ),
  'vendor_id?': type('string').describe(
    'The unique identifier of the vendor associated with this quote',
  ),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'tax_info?': type('unknown').describe('Calculated tax data for this entity'),
  'sync?': type('unknown | null').describe('External accounting sync metadata for this entity'),
  'entity_type?': type('string').describe('The entity type identifier returned by the API'),
  'has_tasks?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'has_expenses?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'e_invoice?': type('unknown').describe('E-invoice configuration and data'),
  'invoice_id?': type('string').describe('The hashed id of the invoice created from this quote'),
  'created_at?': type('number.integer').describe(
    'When the quote was created, as a Unix timestamp in seconds',
  ),
  'reminder1_sent?': type('string').describe('Date the first reminder was sent'),
  'reminder2_sent?': type('string').describe('Date the second reminder was sent'),
  'reminder3_sent?': type('string').describe('Date the third reminder was sent'),
  'reminder_last_sent?': type('string').describe('Date the last reminder was sent'),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the quote'),
  'invitations?': type(type({})).array().describe('The invitations of the quote'),
})

export type Quote = typeof QuoteSchema.infer

export const ChartForecastRequestSchema = type({
  'date_range?': 'unknown',
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'include_drafts?': 'boolean',
  'bucket_type?': "'daily' | 'weekly' | 'monthly'",
})

export type ChartForecastRequest = typeof ChartForecastRequestSchema.infer

export const DesignDefaultRequestSchema = type({
  entity: "'invoice' | 'quote' | 'credit' | 'purchase_order' | 'recurring_invoice'",
  design_id: type('string').describe('Design hashed ID.'),
  'settings_level?': "'company' | 'client' | 'group_settings'",
  'client_id?': type('string').describe(
    'Client hashed ID. Required when settings_level is client.',
  ),
  'group_settings_id?': type('string').describe(
    'Group settings hashed ID. Required when settings_level is group_settings.',
  ),
})

export type DesignDefaultRequest = typeof DesignDefaultRequestSchema.infer

export const InvoiceInvitationRequestSchema = type({
  'id?': type('string').describe('The entity invitation hashed id'),
  client_contact_id: type('string').describe('The client contact hashed id'),
  'key?': type('string').describe('The invitation key'),
  'link?': type('string').describe('The invitation link'),
  'sent_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The invitation sent date'),
  'viewed_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The invitation viewed date'),
  'opened_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The invitation opened date'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'email_error?': type('string').describe('The email error'),
  'email_status?': type('string').describe('The email status'),
})

export type InvoiceInvitationRequest = typeof InvoiceInvitationRequestSchema.infer

export const InvoiceRequestSchema = type({
  'user_id?': type('string').describe('The user hashed id'),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  client_id: type('string').describe('The client hashed id'),
  'location_id?': type('string').describe('The location id of the client this request related to'),
  'number?': type('string').describe(
    'The invoice number - is a unique alpha numeric number per invoice per company',
  ),
  'po_number?': type('string').describe('The purchase order associated with this invoice'),
  'terms?': type('string').describe('The invoice terms'),
  'public_notes?': type('string').describe('The public notes of the invoice'),
  'private_notes?': type('string').describe('The private notes of the invoice'),
  'footer?': type('string').describe('The invoice footer notes'),
  'custom_value1?': type('string').describe('A custom field value'),
  'custom_value2?': type('string').describe('A custom field value'),
  'custom_value3?': type('string').describe('A custom field value'),
  'custom_value4?': type('string').describe('A custom field value'),
  'tax_name1?': type('string').describe('The tax name'),
  'tax_name2?': type('string').describe('The tax name'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_name3?': type('string').describe('The tax name'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the invoice'),
  'invitations?': type(InvoiceInvitationRequestSchema)
    .array()
    .describe('An array of objects which define the invitations of the invoice'),
  'discount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The invoice discount, can be an amount or a percentage'),
  'partial?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The deposit/partial amount'),
  'is_amount_discount?': type('boolean').describe(
    'Flag determining if the discount is an amount or a percentage',
  ),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Defines the type of taxes used as either inclusive or exclusive',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Invoice Date'),
  'partial_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The due date for the deposit/partial amount'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The due date of the invoice'),
  'custom_surcharge1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('First Custom Surcharge'),
  'custom_surcharge2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Second Custom Surcharge'),
  'custom_surcharge3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Third Custom Surcharge'),
  'custom_surcharge4?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fourth Custom Surcharge'),
  'custom_surcharge_tax1?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax2?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax3?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax4?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'project_id?': type('string').describe('The project associated with this invoice'),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type InvoiceRequest = typeof InvoiceRequestSchema.infer

export const ProductRequestSchema = type({
  'assigned_user_id?': type('string').describe(
    'The hashed ID of the user assigned to this product.',
  ),
  'project_id?': type('string').describe(
    'The hashed ID of the project that this product is associated with.',
  ),
  'vendor_id?': type('string').describe(
    'The hashed ID of the vendor that this product is associated with.',
  ),
  'custom_value1?': type('string').describe('Custom value field 1.'),
  'custom_value2?': type('string').describe('Custom value field 2.'),
  'custom_value3?': type('string').describe('Custom value field 3.'),
  'custom_value4?': type('string').describe('Custom value field 4.'),
  'product_key?': type('string').describe('The product key.'),
  'notes?': type('string').describe('Notes about the product.'),
  'cost?': type('number').describe('The cost of the product.'),
  'price?': type('number').describe('The price of the product.'),
  'quantity?': type('number').describe('The quantity of the product.'),
  'tax_name1?': type('string').describe('The default tax name associated with this product'),
  'tax_rate1?': type('number').describe('The default tax rate for this product'),
  'tax_name2?': type('string').describe('The default tax name associated with this product'),
  'tax_rate2?': type('number').describe('The default tax rate for this product'),
  'tax_name3?': type('string').describe('The default tax name associated with this product'),
  'tax_rate3?': type('number').describe('The default tax rate for this product'),
  'in_stock_quantity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
  ),
  'stock_notification?': type('boolean').describe(
    'Indicates whether stock notifications are enabled for this product',
  ),
  'stock_notification_threshold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The minimum quantity threshold for which stock notifications will be triggered'),
  'max_quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum quantity that can be ordered for this product',
  ),
  'product_image?': type('string').describe('The URL of the product image'),
  'tax_id?': type('string').describe(
    "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
  ),
  'income_account_id?': type('string').describe(
    'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
  ),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type ProductRequest = typeof ProductRequestSchema.infer

export const BankIntegrationSchema = type({
  'id?': type('string').describe('The bank integration hashed id'),
  'bank_account_id?': type('number.integer').describe('The bank account id'),
  'bank_account_name?': type('string').describe('The name of the account'),
  'bank_account_number?': type('string').describe('The account number'),
  'bank_account_status?': type('string').describe('The status of the bank account'),
  'bank_account_type?': type('string').describe('The type of account'),
  'balance?': type('number').describe('The current bank balance if available'),
  'currency?': type('string').describe('iso_3166_3 code'),
  'archived_at?': type('number.integer').describe(
    'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'auto_sync?': type('boolean').describe(
    'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
  ),
  'created_at?': type('number.integer').describe(
    'When the bank integration was created, as a Unix timestamp in seconds',
  ),
  'disabled_upstream?': type('boolean').describe(
    'Whether the bank connection was disabled by the provider and needs to be reconnected',
  ),
  'from_date?': type('string').describe(
    'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
  ),
  'integration_type?': type('string').describe('The integration provider, YODLEE or NORDIGEN'),
  'is_deleted?': type('boolean').describe('Whether the bank integration has been deleted'),
  'nickname?': type('string').describe(
    'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
  ),
  'nordigen_institution_id?': type('string').describe(
    'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
  ),
  'provider_id?': type('number.integer').describe(
    'The Yodlee provider account id the integration was created from, 0 when not set',
  ),
  'provider_name?': type('string').describe(
    'The name of the bank as reported by the bank data provider, an empty string when not set',
  ),
  'updated_at?': type('number.integer').describe(
    'When the bank integration was last changed, as a Unix timestamp in seconds',
  ),
})

export type BankIntegration = typeof BankIntegrationSchema.infer

export const CompanyTokenSchema = type({
  'name?': type('string').describe('The token name'),
  'token?': type('string').describe('The token value'),
  'is_system?': type('boolean').describe(
    'Determines whether the token is created by the system rather than a user',
  ),
  'archived_at?': type('number.integer').describe(
    'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'created_at?': type('number.integer').describe(
    'When the API token was created, as a Unix timestamp in seconds',
  ),
  'id?': type('string').describe('The company token hashed id'),
  'is_deleted?': type('boolean').describe('Whether the company token has been deleted'),
  'updated_at?': type('number.integer').describe(
    'When the API token was last changed, as a Unix timestamp in seconds',
  ),
  'user_id?': type('string').describe('The hashed id of the user the token belongs to'),
})

export type CompanyToken = typeof CompanyTokenSchema.infer

export const PurchaseOrderSchema = type({
  'id?': type('string').describe('The unique hashed identifier for the purchase order'),
  'user_id?': type('string').describe(
    'The unique hashed identifier for the user who created the purchase order',
  ),
  'assigned_user_id?': type('string').describe(
    'The unique hashed identifier for the user assigned to the purchase order',
  ),
  'vendor_id?': type('string').describe(
    'The unique hashed identifier for the vendor associated with the purchase order',
  ),
  'status_id?': type('string').describe(
    'The status of the purchase order represented by a unique identifier',
  ),
  'number?': type('string').describe('The unique alpha-numeric purchase order number per company'),
  'terms?': type('string').describe('The terms and conditions for the purchase order'),
  'public_notes?': type('string').describe(
    'Publicly visible notes associated with the purchase order',
  ),
  'private_notes?': type('string').describe(
    'Privately visible notes associated with the purchase order, not disclosed to the vendor',
  ),
  'footer?': type('string').describe('The footer text of the purchase order'),
  'custom_value1?': type('string').describe('First custom value field for additional information'),
  'custom_value2?': type('string').describe('Second custom value field for additional information'),
  'custom_value3?': type('string').describe('Third custom value field for additional information'),
  'custom_value4?': type('string').describe('Fourth custom value field for additional information'),
  'tax_name1?': type('string').describe('The name of the first tax applied to the purchase order'),
  'tax_name2?': type('string').describe('The name of the second tax applied to the purchase order'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the first tax applied to the purchase order'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the second tax applied to the purchase order'),
  'tax_name3?': type('string').describe('The name of the third tax applied to the purchase order'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the third tax applied to the purchase order'),
  'total_taxes?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of taxes applied to the purchase order'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the purchase order'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of the purchase order before taxes and discounts'),
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The balance due for the purchase order after accounting for payments'),
  'paid_to_date?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount paid on the purchase order so far'),
  'discount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The discount amount or percentage applied to the purchase order'),
  'partial?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The partial or deposit amount for the purchase order'),
  'is_amount_discount?': type('boolean').describe(
    'Boolean flag indicating if the discount is a fixed amount or a percentage',
  ),
  'is_deleted?': type('boolean').describe(
    'Boolean flag indicating if the purchase order has been deleted',
  ),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Boolean flag indicating if the taxes used are inclusive or exclusive',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date the purchase order was created'),
  'last_sent_date?': type('string').describe(
    'The last date the purchase order was sent to the vendor, an empty string when not set',
  ),
  'next_send_date?': type('string').describe(
    'Not used: no reminders are sent for purchase orders, so this is normally an empty string',
  ),
  'partial_due_date?': type('string').describe(
    'The due date for the partial or deposit amount, an empty string when not set',
  ),
  'due_date?': type('string').describe(
    'The due date for the total amount of the purchase order, an empty string when not set',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'custom_surcharge1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('First custom surcharge amount for the purchase order'),
  'custom_surcharge2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Second custom surcharge amount for the purchase order'),
  'custom_surcharge3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Third custom surcharge amount for the purchase order'),
  'custom_surcharge4?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fourth custom surcharge amount for the purchase order'),
  'custom_surcharge_tax1?': type('boolean').describe(
    'Boolean flag indicating if taxes are charged on the first custom surcharge amount',
  ),
  'custom_surcharge_tax2?': type('boolean').describe(
    'Boolean flag indicating if taxes are charged on the second custom surcharge amount',
  ),
  'custom_surcharge_tax3?': type('boolean').describe(
    'Boolean flag indicating if taxes are charged on the third custom surcharge amount',
  ),
  'custom_surcharge_tax4?': type('boolean').describe(
    'Boolean flag indicating if taxes are charged on the fourth custom surcharge amount',
  ),
  'client_id?': type('string').describe(
    'The unique identifier of the client associated with this purchase order',
  ),
  'currency_id?': type('string').describe('The unique identifier of the currency'),
  'design_id?': type('string').describe(
    'The unique identifier of the design template used for this purchase order',
  ),
  'exchange_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The exchange rate used for currency conversion'),
  'invoice_id?': type('string').describe('The unique identifier of the related invoice'),
  'quote_id?': type('string').describe('The unique identifier of the related quote'),
  'location_id?': type('string').describe('The unique identifier of the location'),
  'po_number?': type('string').describe('The purchase order number'),
  'project_id?': type('string').describe(
    'The unique identifier of the project associated with this purchase order',
  ),
  'reminder1_sent?': type('string').describe(
    'The date the first reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
  ),
  'reminder2_sent?': type('string').describe(
    'The date the second reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
  ),
  'reminder3_sent?': type('string').describe(
    'The date the third reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
  ),
  'reminder_last_sent?': type('string').describe(
    'The date the most recent reminder was sent (YYYY-MM-DD). No reminders are sent for purchase orders, so this is normally an empty string',
  ),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'tax_info?': type('unknown').describe('Calculated tax data for this entity'),
  'sync?': type('unknown | null').describe('External accounting sync metadata for this entity'),
  'entity_type?': type('string').describe('The entity type identifier returned by the API'),
  'has_tasks?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'has_expenses?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'e_invoice?': type('unknown').describe('E-invoice configuration and data'),
  'created_at?': type('number.integer').describe(
    'When the purchase order was created, as a Unix timestamp in seconds',
  ),
  'subscription_id?': type('string').describe(
    'The subscription associated with this purchase order',
  ),
  'expense_id?': type('string').describe('The expense created from this purchase order'),
  'documents?': type(DocumentSchema)
    .array()
    .describe('The documents attached to the purchase order'),
  'invitations?': type(type({})).array().describe('The invitations of the purchase order'),
})

export type PurchaseOrder = typeof PurchaseOrderSchema.infer

export const DocumentBulkRequestSchema = type({
  ids: type(type(type('string').describe('Document hashed ID.')).array()).and(
    type('unknown[] >= 1'),
  ),
  action: "'archive' | 'restore' | 'delete' | 'download'",
})

export type DocumentBulkRequest = typeof DocumentBulkRequestSchema.infer

export const InvoiceInvitationSchema = type({
  'id?': type('string').describe('The entity invitation hashed id'),
  'client_contact_id?': type('string').describe('The client contact hashed id'),
  'key?': type('string').describe('The invitation key'),
  'link?': type('string').describe('The invitation link'),
  'sent_date?': type('string').describe(
    'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
  ),
  'viewed_date?': type('string').describe(
    'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
  ),
  'opened_date?': type('string').describe(
    'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'created_at?': type('number.integer').describe(
    'When the invitation was created, as a Unix timestamp in seconds',
  ),
  'message_id?': type('string').describe(
    'The message id the mail provider returned for the last email sent for this invitation',
  ),
  'email_error?': type('string').describe('The email error'),
  'email_status?': type('string').describe('The email status'),
  'can_sign?': type('boolean').describe(
    'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
  ),
})

export type InvoiceInvitation = typeof InvoiceInvitationSchema.infer

export const VendorContactSchema = type({
  'id?': type('string').describe('The hashed id of the vendor contact'),
  'first_name?': type('string').describe('The first name of the contact'),
  'last_name?': type('string').describe('The last name of the contact'),
  'phone?': type('string').describe('The contacts phone number'),
  'custom_value1?': type('string').describe('A custom value'),
  'custom_value2?': type('string').describe('A custom value'),
  'custom_value3?': type('string').describe('A custom value'),
  'custom_value4?': type('string').describe('A custom value'),
  'email?': type('string').describe('The contact email address'),
  'password?': type('string').describe('The hashed password of the contact'),
  'is_primary?': type('boolean').describe(
    'Boolean flag determining if the contact is the primary contact for the vendor',
  ),
  'created_at?': type('number.integer').describe('Timestamp'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'send_email?': type('boolean').describe('Flag indicating whether to send emails to this contact'),
  'cc_only?': type('boolean').describe(
    'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
  ),
  'can_sign?': type('boolean').describe(
    'When true this contact is permitted to electronically sign purchase order invitations.',
  ),
  'archived_at?': type('number.integer').describe(
    'When the contact was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'last_login?': type('number.integer').describe(
    'When the contact last logged in to the vendor portal, as a Unix timestamp in seconds; 0 when never',
  ),
  'link?': type('string').describe('The vendor portal login link of the contact'),
})

export type VendorContact = typeof VendorContactSchema.infer

export const VendorRequestSchema = type({
  name: type('string').describe('Vendor name'),
  'address1?': type('string').describe('Primary address line'),
  'address2?': type('string').describe('Secondary address line'),
  'city?': type('string').describe('City'),
  'state?': type('string').describe('State or province'),
  'postal_code?': type('string').describe('Postal code'),
  'country_id?': type('string').describe('Country ID'),
  'phone?': type('string').describe('Phone number'),
  'email?': type('string.email').describe('Email address'),
  'website?': type('string.url').describe('Website URL'),
  'custom_value1?': type('string').describe('Custom field value 1'),
  'custom_value2?': type('string').describe('Custom field value 2'),
  'custom_value3?': type('string').describe('Custom field value 3'),
  'custom_value4?': type('string').describe('Custom field value 4'),
  'is_deleted?': type('boolean').describe('Whether the vendor is deleted'),
  'archived_at?': type('number.integer').describe('Timestamp when vendor was archived'),
  'contacts?': type(
    type({
      'first_name?': 'string',
      'last_name?': 'string',
      'email?': 'string.email',
      'phone?': 'string',
      'send_email?': 'boolean',
    }),
  )
    .array()
    .describe('Array of vendor contacts'),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type VendorRequest = typeof VendorRequestSchema.infer

export const CompanySettingsSchema = type({
  currency_id: type('string').describe('The default currency id'),
  'timezone_id?': type('string').describe('The timezone id'),
  'date_format_id?': type('string').describe('The date format id'),
  'military_time?': type('boolean').describe('Toggles 12/24 hour time'),
  'language_id?': type('string').describe('The language id'),
  'show_currency_code?': type('boolean').describe(
    'Toggles whether the currency symbol or code is shown',
  ),
  'payment_terms?': type('string').describe(
    'The payment terms in days as a string: -1 sets no payment term, 0 sets payment due immediately. An empty string when not set',
  ),
  'company_gateway_ids?': type('string').describe('A commad separate list of available gateways'),
  'custom_value1?': type('string').describe('A Custom Label'),
  'custom_value2?': type('string').describe('A Custom Label'),
  'custom_value3?': type('string').describe('A Custom Label'),
  'custom_value4?': type('string').describe('A Custom Label'),
  'default_task_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The default task rate'),
  'send_reminders?': type('boolean').describe('Toggles whether reminders are sent'),
  'enable_client_portal_tasks?': type('boolean').describe(
    'Show/hide the tasks panel in the client portal',
  ),
  'email_style?': type("'plain' | 'light' | 'dark' | 'custom'").describe(
    'options include plain,light,dark,custom',
  ),
  'reply_to_email?': type('string').describe(
    'The reply to email address, an empty string when not set',
  ),
  'bcc_email?': type('string').describe('A comma separate list of BCC emails'),
  'disposition_notification_to?': type("'' | string.email").describe(
    'Address for read receipts. Sent as both the Disposition-Notification-To and Return-Receipt-To (Outlook) headers',
  ),
  'pdf_email_attachment?': type('boolean').describe('Toggles whether to attach PDF as attachment'),
  'ubl_email_attachment?': type('boolean').describe('Toggles whether to attach UBL as attachment'),
  'email_style_custom?': type('string').describe('The custom template'),
  'counter_number_applied?': type("'when_saved' | 'when_sent' | 'when_paid'").describe(
    'enum when the invoice number counter is set',
  ),
  'quote_number_applied?': type("'when_saved' | 'when_sent'").describe(
    'enum when the quote number counter is set',
  ),
  'custom_message_dashboard?': type('string').describe(
    'A custom message which is displayed on the dashboard',
  ),
  'custom_message_unpaid_invoice?': type('string').describe(
    'A custom message which is displayed in the client portal when a client is viewing a unpaid invoice.',
  ),
  'custom_message_paid_invoice?': type('string').describe(
    'A custom message which is displayed in the client portal when a client is viewing a paid invoice.',
  ),
  'custom_message_unapproved_quote?': type('string').describe(
    'A custom message which is displayed in the client portal when a client is viewing a unapproved quote.',
  ),
  'lock_invoices?': type("'off' | 'when_sent' | 'when_paid' | 'end_of_month'").describe(
    'Toggles whether invoices are locked once sent and cannot be modified further',
  ),
  'auto_archive_invoice?': type('boolean').describe(
    'Toggles whether a invoice is archived immediately following payment',
  ),
  'auto_archive_quote?': type('boolean').describe(
    'Toggles whether a quote is archived after being converted to a invoice',
  ),
  'auto_convert_quote?': type('boolean').describe(
    'Toggles whether a quote is converted to a invoice when approved',
  ),
  'inclusive_taxes?': type('boolean').describe(
    'Boolean flag determining whether inclusive or exclusive taxes are used',
  ),
  'translations?': type({}).describe('JSON payload of customized translations'),
  'task_number_pattern?': type('string').describe(
    'Allows customisation of the task number pattern',
  ),
  'task_number_counter?': type('number.integer').describe('The incrementing counter for tasks'),
  'reminder_send_time?': type('number.integer').describe(
    'Time from UTC +0 when the email will be sent to the client',
  ),
  'expense_number_pattern?': type('string').describe(
    'Allows customisation of the expense number pattern',
  ),
  'expense_number_counter?': type('number.integer').describe(
    'The incrementing counter for expenses',
  ),
  'vendor_number_pattern?': type('string').describe(
    'Allows customisation of the vendor number pattern',
  ),
  'vendor_number_counter?': type('number.integer').describe('The incrementing counter for vendors'),
  'ticket_number_pattern?': type('string').describe(
    'Allows customisation of the ticket number pattern',
  ),
  'ticket_number_counter?': type('number.integer').describe('The incrementing counter for tickets'),
  'payment_number_pattern?': type('string').describe(
    'Allows customisation of the payment number pattern',
  ),
  'payment_number_counter?': type('number.integer').describe(
    'The incrementing counter for payments',
  ),
  'invoice_number_pattern?': type('string').describe(
    'Allows customisation of the invoice number pattern',
  ),
  'invoice_number_counter?': type('number.integer').describe(
    'The incrementing counter for invoices',
  ),
  'quote_number_pattern?': type('string').describe(
    'Allows customisation of the quote number pattern',
  ),
  'quote_number_counter?': type('number.integer').describe('The incrementing counter for quotes'),
  'client_number_pattern?': type('string').describe(
    'Allows customisation of the client number pattern',
  ),
  'client_number_counter?': type('number.integer').describe('The incrementing counter for clients'),
  'credit_number_pattern?': type('string').describe(
    'Allows customisation of the credit number pattern',
  ),
  'credit_number_counter?': type('number.integer').describe('The incrementing counter for credits'),
  'reset_counter_frequency_id?': type('number.integer | string').describe(
    'How often the number counters are reset, as a frequency id string (see RecurringInvoice frequency_id). 0, the default, never resets them',
  ),
  'reset_counter_date?': type('string').describe(
    'The explicit date which is used to reset counters, an empty string when not set',
  ),
  'counter_padding?': type('number.integer').describe('Pads the counter with leading zeros'),
  'shared_invoice_quote_counter?': type('boolean').describe(
    'Flags whether to share the counter for invoices and quotes',
  ),
  'invoice_terms?': type('string').describe('The default invoice terms'),
  'quote_terms?': type('string').describe('The default quote terms'),
  'invoice_taxes?': type('number.integer').describe(
    'The number of Taxes that can be applied to the invoice',
  ),
  'invoice_design_id?': type('string').describe('The default design id (invoice, quote etc)'),
  'quote_design_id?': type('string').describe('The default design id (invoice, quote etc)'),
  'invoice_footer?': type('string').describe('The default invoice footer'),
  'invoice_labels?': type('string').describe('JSON string of invoice labels'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate (float)'),
  'tax_name1?': type('string').describe('The tax name'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate (float)'),
  'tax_name2?': type('string').describe('The tax name'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate (float)'),
  'tax_name3?': type('string').describe('The tax name'),
  'payment_type_id?': type('string').describe('The default payment type id'),
  'email_sending_method?': type(
    "'default' | 'gmail' | 'office365' | 'client_postmark' | 'client_mailgun' | 'mailgun' | 'client_brevo'",
  ).describe('The email driver to use to send email'),
  'gmail_sending_user_id?': type('string').describe(
    'The hashed_id of the user account to send email from',
  ),
  'email_subject_invoice?': type('string').describe(''),
  'email_subject_quote?': type('string').describe(''),
  'email_subject_payment?': type('string').describe(''),
  'email_template_invoice?': type('string').describe('The full template for invoice emails'),
  'email_template_quote?': type('string').describe('The full template for quote emails'),
  'email_template_payment?': type('string').describe('The full template for payment emails'),
  'email_subject_reminder1?': type('string').describe('Email subject for Reminder'),
  'email_subject_reminder2?': type('string').describe('Email subject for Reminder'),
  'email_subject_reminder3?': type('string').describe('Email subject for Reminder'),
  'email_subject_reminder_endless?': type('string').describe('Email subject for endless reminders'),
  'email_template_reminder1?': type('string').describe('The full template for Reminder 1'),
  'email_template_reminder2?': type('string').describe('The full template for Reminder 2'),
  'email_template_reminder3?': type('string').describe('The full template for Reminder 3'),
  'email_template_reminder_endless?': type('string').describe(
    'The full template for enless reminders',
  ),
  'show_accept_invoice_terms?': type('boolean').describe(
    'Toggles whether the terms dialogue is shown to the client',
  ),
  'show_accept_quote_terms?': type('boolean').describe(
    'Toggles whether the terms dialogue is shown to the client',
  ),
  'require_invoice_signature?': type('boolean').describe(
    'Toggles whether a invoice signature is required',
  ),
  'require_quote_signature?': type('boolean').describe(
    'Toggles whether a quote signature is required',
  ),
  'name?': type('string').describe('The company name'),
  'company_logo?': type('string').describe('The company logo file'),
  'website?': type('string.url').describe('The company website URL'),
  'address1?': type('string').describe('The company address line 1'),
  'address2?': type('string').describe('The company address line 2'),
  'city?': type('string').describe('The company city'),
  'state?': type('string').describe('The company state'),
  'postal_code?': type('string').describe('The company zip/postal code'),
  'phone?': type('string').describe('The company phone'),
  'email?': type('string').describe('The company email, an empty string when not set'),
  'country_id?': type('string').describe('The country ID'),
  'vat_number?': type('string').describe('The company VAT/TAX ID number'),
  'page_size?': type('string').describe('The default page size'),
  'font_size?': type('number').describe('The font size'),
  'primary_font?': type('string').describe('The primary font'),
  'secondary_font?': type('string').describe('The secondary font'),
  'hide_paid_to_date?': type('boolean').describe('Flags whether to hide the paid to date field'),
  'embed_documents?': type('boolean').describe('Toggled whether to embed documents in the PDF'),
  'all_pages_header?': type('boolean').describe('The header for the PDF'),
  'all_pages_footer?': type('boolean').describe('The footer for the PDF'),
  'document_email_attachment?': type('boolean').describe(
    'Toggles whether to attach documents in the email',
  ),
  'enable_client_portal_password?': type('boolean').describe(
    'Toggles password protection of the client portal',
  ),
  'enable_email_markup?': type('boolean').describe('Toggles the use of markdown in emails'),
  'enable_client_portal_dashboard?': type('boolean').describe(
    'Toggles whether the client dashboard is shown in the client portal',
  ),
  'enable_client_portal?': type('boolean').describe(
    'Toggles whether the entire client portal is displayed to the client, or only the context',
  ),
  'email_template_statement?': type('string').describe('The body of the email for statements'),
  'email_subject_statement?': type('string').describe('The subject of the email for statements'),
  'signature_on_pdf?': type('boolean').describe(
    'Toggles whether the signature (if available) is displayed on the PDF',
  ),
  'quote_footer?': type('string').describe('The default quote footer'),
  'email_subject_custom1?': type('string').describe('Custom reminder template subject'),
  'email_subject_custom2?': type('string').describe('Custom reminder template subject'),
  'email_subject_custom3?': type('string').describe('Custom reminder template subject'),
  'email_template_custom1?': type('string').describe('Custom reminder template body'),
  'email_template_custom2?': type('string').describe('Custom reminder template body'),
  'email_template_custom3?': type('string').describe('Custom reminder template body'),
  'enable_reminder1?': type('boolean').describe('Toggles whether this reminder is enabled'),
  'enable_reminder2?': type('boolean').describe('Toggles whether this reminder is enabled'),
  'enable_reminder3?': type('boolean').describe('Toggles whether this reminder is enabled'),
  'num_days_reminder1?': type('number.integer').describe('The Reminder interval'),
  'num_days_reminder2?': type('number.integer').describe('The Reminder interval'),
  'num_days_reminder3?': type('number.integer').describe('The Reminder interval'),
  'schedule_reminder1?': type(
    "'after_invoice_date' | 'before_due_date' | 'after_due_date' | ''",
  ).describe(
    "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
  ),
  'schedule_reminder2?': type(
    "'after_invoice_date' | 'before_due_date' | 'after_due_date' | ''",
  ).describe(
    "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
  ),
  'schedule_reminder3?': type(
    "'after_invoice_date' | 'before_due_date' | 'after_due_date' | ''",
  ).describe(
    "What the reminder's num_days count from: after_invoice_date, before_due_date or after_due_date. An empty string disables the reminder",
  ),
  'late_fee_amount1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The late fee amount for reminder 1'),
  'late_fee_amount2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The late fee amount for reminder 2'),
  'late_fee_amount3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The late fee amount for reminder 2'),
  'endless_reminder_frequency_id?': type('string').describe(
    'The frequency id of the endless reminder',
  ),
  'client_online_payment_notification?': type('boolean').describe(
    'Determines if a client should receive the notification for a online payment',
  ),
  'client_manual_payment_notification?': type('boolean').describe(
    'Determines if a client should receive the notification for a manually entered payment',
  ),
  'enable_e_invoice?': type('boolean').describe('Determines if e-invoicing is enabled'),
  'default_expense_payment_type_id?': type('string').describe(
    'The default payment type for expenses',
  ),
  'e_invoice_type?': type('string').describe('The e-invoice type'),
  'mailgun_endpoint?': type("'api.mailgun.net' | 'api.eu.mailgun.net'").describe(
    'The mailgun endpoint - used to determine whether US or EU endpoints are used',
  ),
  'client_initiated_payments?': type('boolean').describe(
    'Determines if clients can initiate payments directly from the client portal',
  ),
  'client_initiated_payments_minimum?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The minimum amount a client can pay'),
  'sync_invoice_quote_columns?': type('boolean').describe(
    'Determines if invoice and quote columns are synced for the PDF rendering, or if they use their own columns',
  ),
  'show_task_item_description?': type('boolean').describe(
    'Determines if the task item description is shown on the invoice',
  ),
  'allow_billable_task_items?': type('boolean').describe(
    'Determines if task items can be marked as billable',
  ),
  'accept_client_input_quote_approval?': type('boolean').describe(
    'Determines if clients can approve quotes and also pass through a PO Number reference',
  ),
  'custom_sending_email?': type('string').describe(
    'The FROM address for emails sent through custom SMTP, Mailgun, Brevo or Postmark, an empty string uses the default',
  ),
  'show_paid_stamp?': type('boolean').describe(
    'Determines if the PAID stamp is shown on the invoice',
  ),
  'show_shipping_address?': type('boolean').describe(
    'Determines if the shipping address is shown on the invoice',
  ),
  'company_logo_size?': type('string').describe(
    'The size of the company logo on the PDF as a CSS size, an empty string when not set',
  ),
  'show_email_footer?': type('boolean').describe(
    'Determines if the email footer is shown on emails',
  ),
  'email_alignment?': type("'left' | 'center' | 'right'").describe(
    'The alignment of the email body text, options include left / center / right',
  ),
  'auto_bill_standard_invoices?': type('boolean').describe(
    'Determines if standard invoices are automatically billed when they are created or due',
  ),
  'postmark_secret?': type('string').describe('The Postmark secret API key'),
  'mailgun_secret?': type('string').describe('The Mailgun secret API key'),
  'mailgun_domain?': type('string').describe('The Mailgun domain'),
  'send_email_on_mark_paid?': type('boolean').describe(
    'Determines if an email is sent when an invoice is marked as paid',
  ),
  'vendor_portal_enable_uploads?': type('boolean').describe(
    'Determines if vendors can upload files to the portal',
  ),
  'besr_id?': type('string').describe('The BESR ID'),
  'qr_iban?': type('string').describe('The IBAN for the QR code'),
  'email_subject_purchase_order?': type('string').describe('The email subject for purchase orders'),
  'email_template_purchase_order?': type('string').describe(
    'The email template for purchase orders',
  ),
  'require_purchase_order_signature?': type('boolean').describe(
    'Determines if a signature is required on purchase orders',
  ),
  'purchase_order_public_notes?': type('string').describe('The public notes for purchase orders'),
  'purchase_order_terms?': type('string').describe('The terms for purchase orders'),
  'purchase_order_footer?': type('string').describe('The footer for purchase orders'),
  'purchase_order_design_id?': type('string').describe('The design id for purchase orders'),
  'purchase_order_number_pattern?': type('string').describe(
    'The pattern for purchase order numbers',
  ),
  'purchase_order_number_counter?': type('number.integer').describe(
    'The counter for purchase order numbers',
  ),
  'page_numbering_alignment?': type("'L' | 'C' | 'R'").describe(
    'The alignment for page numbering: L (left), C (center) or R (right)',
  ),
  'page_numbering?': type('boolean').describe(
    'Determines if page numbering is enabled on Document PDFs',
  ),
  'auto_archive_invoice_cancelled?': type('boolean').describe(
    'Determines if invoices are automatically archived when they are cancelled',
  ),
  'email_from_name?': type('string').describe(
    'The FROM name for emails when using Custom emailers',
  ),
  'show_all_tasks_client_portal?': type("'all' | 'uninvoiced' | 'invoiced'").describe(
    'Determines if all tasks are shown on the client portal',
  ),
  'entity_send_time?': type('number.integer >= 0 & number.integer <= 24').describe(
    "The hour (1 to 24) scheduled emails such as recurring invoices and reminders are sent at, in the client's time zone. 0 sends them at midnight UTC",
  ),
  'shared_invoice_credit_counter?': type('boolean').describe(
    'Determines if the invoice and credit counter are shared',
  ),
  'reply_to_name?': type('string').describe('The reply to name for emails'),
  'hide_empty_columns_on_pdf?': type('boolean').describe(
    'Determines if empty columns are hidden on PDFs',
  ),
  'enable_reminder_endless?': type('boolean').describe(
    'Determines if endless reminders are enabled',
  ),
  'use_credits_payment?': type("'always' | 'option' | 'off'").describe(
    'Determines if credits can be used as a payment method',
  ),
  'recurring_invoice_number_pattern?': type('string').describe(
    'The pattern for recurring invoice numbers',
  ),
  'recurring_invoice_number_counter?': type('number.integer').describe(
    'The counter for recurring invoice numbers',
  ),
  'client_portal_under_payment_minimum?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The minimum payment payment'),
  'auto_bill_date?': type("'on_send_date' | 'on_due_date'").describe(
    'Determines when the invoices are auto billed',
  ),
  'primary_color?': type('string')
    .and(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .describe('The primary color for the client portal / document highlights'),
  'secondary_color?': type('string')
    .and(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .describe('The secondary color for the client portal / document highlights'),
  'client_portal_allow_under_payment?': type('boolean').describe(
    'Determines if clients can pay invoices under the invoice amount due',
  ),
  'client_portal_allow_over_payment?': type('boolean').describe(
    'Determines if clients can pay invoices over the invoice amount',
  ),
  'auto_bill?': type("'off' | 'always' | 'optin' | 'optout'").describe(
    'Determines how autobilling is applied for recurring invoices',
  ),
  'client_portal_terms?': type('string').describe(
    'The terms which are displayed on the client portal',
  ),
  'client_portal_privacy_policy?': type('string').describe(
    'The privacy policy which is displayed on the client portal',
  ),
  'client_can_register?': type('boolean').describe(
    'Determines if clients can register on the client portal',
  ),
  'portal_design_id?': type('string').describe('The design id for the client portal'),
  'late_fee_endless_percent?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The late fee percentage for endless late fees'),
  'late_fee_endless_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The late fee amount for endless late fees'),
  'auto_email_invoice?': type('boolean').describe(
    'Determines if invoices are automatically emailed when they are created',
  ),
  'email_signature?': type('string').describe('The email signature for emails'),
  'classification?': type('string').describe('The classification for the company'),
  'valid_until?': type('string').describe('Default validity period for quotes'),
  'credit_terms?': type('string').describe('Default terms for credit notes'),
  'credit_footer?': type('string').describe('Default footer for credit notes'),
  'global_tag_inheritance?': type('boolean').describe(
    'When true, newly created records inherit matching global tags from related records',
  ),
  'documents_public_by_default?': type('boolean').describe(
    'When true, newly uploaded documents are public by default',
  ),
  'hidden_payment_types?': type('string').describe(
    'Comma separated payment type ids hidden from the manual payment type pickers',
  ),
  'france_reporting_enabled?': type('boolean').describe(
    'When true, French tax reporting extras are enabled',
  ),
  'france_reporting_schedule?': type('string').describe(
    'The French reporting schedule. ten_day or monthly',
  ),
  'brevo_secret?': type('string').describe('The Brevo API key used to send emails'),
  'client_portal_enable_uploads?': type('boolean').describe(
    'Whether clients can upload documents in the client portal',
  ),
  'credit_design_id?': type('string').describe('The hashed id of the default credit design'),
  'delivery_note_design_id?': type('string').describe(
    'The hashed id of the template design (a design with is_template set) used to render the delivery note PDF. When it is empty or not a template, the built-in layout is used',
  ),
  'e_expense_forward_email?': type('string').describe(
    'Email address received e-expenses are forwarded to, for a processing service such as Yuki or WinAuditor',
  ),
  'e_invoice_forward_email?': type('string').describe(
    'Email address sent e-invoices are forwarded to, for a processing service such as Yuki or WinAuditor',
  ),
  'e_quote_type?': type('string').describe('The e-quote standard, for example OrderX_Comfort'),
  'email_quote_subject_reminder1?': type('string').describe(
    'Subject line of the first quote reminder email. Empty uses the built-in default subject; template variables such as $number are replaced',
  ),
  'email_quote_template_reminder1?': type('string').describe(
    'Body of the first quote reminder email. Empty uses the built-in default template; template variables such as $number are replaced',
  ),
  'email_subject_credit?': type('string').describe(
    'Subject line of the email sent with a credit. Empty uses the built-in default subject; template variables such as $number are replaced',
  ),
  'email_subject_payment_failed?': type('string').describe(
    'Subject line of the email sent when a payment fails. Empty uses the built-in default subject; template variables such as $number are replaced',
  ),
  'email_subject_payment_partial?': type('string').describe(
    'Subject line of the email sent when a partial payment is received. Empty uses the built-in default subject; template variables such as $number are replaced',
  ),
  'email_template_credit?': type('string').describe(
    'Body of the email sent with a credit. Empty uses the built-in default template; template variables such as $number are replaced',
  ),
  'email_template_payment_failed?': type('string').describe(
    'Body of the email sent when a payment fails. Empty uses the built-in default template; template variables such as $number are replaced',
  ),
  'email_template_payment_partial?': type('string').describe(
    'Body of the email sent when a partial payment is received. Empty uses the built-in default template; template variables such as $number are replaced',
  ),
  'enable_client_profile_update?': type('boolean').describe(
    "Whether contacts can edit the client's details in the client portal",
  ),
  'enable_quote_reminder1?': type('boolean').describe('Whether the first quote reminder is sent'),
  'enable_rappen_rounding?': type('boolean').describe(
    'Whether invoice totals are rounded to the nearest 0.05 (Swiss Rappen rounding)',
  ),
  'id_number?': type('string').describe(
    "The company's registration number, shown on documents as $company.id_number",
  ),
  'late_fee_percent1?': type('number.integer').describe(
    'The late fee added with the first reminder, as a percentage of the balance',
  ),
  'late_fee_percent2?': type('number.integer').describe(
    'The late fee added with the second reminder, as a percentage of the balance',
  ),
  'late_fee_percent3?': type('number.integer').describe(
    'The late fee added with the third reminder, as a percentage of the balance',
  ),
  'merge_e_invoice_to_pdf?': type('boolean').describe(
    'Whether the e-invoice XML is embedded in the PDF',
  ),
  'page_layout?': type('string').describe('The PDF page orientation, portrait or landscape'),
  'payment_email_all_contacts?': type('boolean').describe(
    'Whether the payment email is sent to all contacts',
  ),
  'payment_flow?': type('string').describe('The client portal payment flow, smooth or default'),
  'payment_receipt_design_id?': type('string').describe(
    'The hashed id of the template design (a design with is_template set) used to render the payment receipt PDF attached to the payment email. When it is empty or not a template, the built-in layout is used',
  ),
  'payment_refund_design_id?': type('string').describe(
    'The hashed id of the template design (a design with is_template set) used to render the refund receipt PDF attached to the refund email. When it is empty or not a template, the built-in layout is used',
  ),
  'pdf_variables?': type('unknown').describe('The fields shown in each section of the PDF'),
  'portal_custom_css?': type('string').describe('Custom CSS for the client portal'),
  'portal_custom_footer?': type('string').describe('Custom footer HTML for the client portal'),
  'portal_custom_head?': type('string').describe(
    'Custom HTML added to the head of the client portal',
  ),
  'portal_custom_js?': type('string').describe('Custom JavaScript for the client portal'),
  'preference_product_notes_for_html_view?': type('boolean').describe(
    'Whether the item description is shown instead of the item title in the HTML view of an invoice',
  ),
  'project_number_counter?': type('number.integer').describe(
    'The incrementing counter for project numbers',
  ),
  'project_number_pattern?': type('string').describe(
    'Allows customisation of the project number pattern',
  ),
  'quote_late_fee_amount1?': type('number.integer').describe(
    'Stored only: no late fee is added to quotes',
  ),
  'quote_late_fee_percent1?': type('number.integer').describe(
    'Stored only: no late fee is added to quotes',
  ),
  'quote_num_days_reminder1?': type('number.integer').describe(
    'The number of days before or after the date chosen by quote_schedule_reminder1 that the first quote reminder is sent',
  ),
  'quote_schedule_reminder1?': type('string').describe(
    'When the first quote reminder is sent: before_valid_until_date, after_valid_until_date or after_quote_date',
  ),
  'recurring_expense_number_counter?': type('number.integer').describe(
    'The incrementing counter for recurring expense numbers',
  ),
  'recurring_expense_number_pattern?': type('string').describe(
    'Allows customisation of the recurring expense number pattern',
  ),
  'recurring_number_prefix?': type('string').describe(
    'A prefix added to the numbers of invoices generated by recurring invoices',
  ),
  'recurring_quote_number_counter?': type('number.integer').describe(
    'The incrementing counter for recurring quote numbers',
  ),
  'recurring_quote_number_pattern?': type('string').describe(
    'Allows customisation of the recurring quote number pattern',
  ),
  'ses_access_key?': type('string').describe('The Amazon SES access key id'),
  'ses_from_address?': type('string').describe(
    'The Amazon SES sending address, must be verified in AWS',
  ),
  'ses_region?': type('string').describe('The Amazon SES region, for example us-east-1'),
  'ses_secret_key?': type('string').describe('The Amazon SES secret key'),
  'ses_topic_arn?': type('string').describe(
    'The Amazon SES topic ARN, only needed for webhook tracking',
  ),
  'show_pdfhtml_on_mobile?': type('boolean').describe(
    'Whether the client portal shows invoices as HTML instead of the PDF on mobile devices',
  ),
  'skip_automatic_email_with_peppol?': type('boolean').describe(
    'Whether invoices generated by recurring invoices and sent through PEPPOL are not also emailed to the client',
  ),
  'statement_design_id?': type('string').describe(
    'The hashed id of the template design (a design with is_template set) used to render the client statement PDF. When it is empty or not a template, the built-in layout is used',
  ),
  'task_round_to_nearest?': type('number.integer').describe(
    'The interval in seconds task times are rounded to',
  ),
  'task_round_up?': type('boolean').describe('Whether task times are rounded up, otherwise down'),
  'unlock_invoice_documents_after_payment?': type('boolean').describe(
    "Whether the invoice's documents are made public, and so visible to the client, once the invoice is paid",
  ),
  'use_unapplied_payment?': type('string').describe(
    "Whether auto billing first uses the client's unapplied payments: always, option or off",
  ),
})

export type CompanySettings = typeof CompanySettingsSchema.infer

export const CompanyUserRefSchema = type({
  'archived_at?': type('number.integer').describe(
    'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'created_at?': type('number.integer').describe(
    'When the company user was created, as a Unix timestamp in seconds',
  ),
  'ninja_portal_url?': type('string').describe('The URL of the Invoice Ninja account portal'),
  'notifications?': type('unknown').describe(
    'The notification preferences of the user in this company',
  ),
  'permissions_updated_at?': type('number.integer').describe(
    "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
  ),
  'permissions?': type('string').describe(
    'The user permissions for this company in a comma separated list',
  ),
  'settings?': type({}).describe(
    'Settings that are used for the flutter applications to store user preferences / metadata',
  ),
  'react_settings?': type({}).describe('Dedicated settings object for the react web application'),
  'flutter_settings?': type({}).describe(
    'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
  ),
  'is_owner?': type('boolean').describe('Determines whether the user owns this company'),
  'is_admin?': type('boolean').describe('Determines whether the user is the admin of this company'),
  'is_locked?': type('boolean').describe(
    'Determines whether the users access to this company has been locked',
  ),
  'updated_at?': type('number.integer').describe(
    'The last time the record was modified, format Unix Timestamp',
  ),
})

export type CompanyUserRef = typeof CompanyUserRefSchema.infer

export const UserSchema = type({
  'id?': type('string').describe('The hashed id of the user'),
  'first_name?': type('string').describe('The first name of the user'),
  'last_name?': type('string').describe('The last name of the user'),
  'email?': type('string').describe('The users email address'),
  'phone?': type('string').describe('The users phone number'),
  'signature?': type('string').describe('The users sign off signature'),
  'oauth_provider_id?': type('string').describe('The oauth entity id'),
  'language_id?': type('string').describe('The language id of the user'),
  'verified_phone_number?': type('boolean').describe(
    'Boolean flag if the user has their phone verified. Required to settings up 2FA',
  ),
  'has_password?': type('boolean').describe('Boolean flag determining if the user has a password'),
  'last_confirmed_email_address?': type('string').describe(
    'The last confirmed email address of the user',
  ),
  'custom_value1?': type('string').describe('A custom value'),
  'custom_value2?': type('string').describe('A custom value'),
  'custom_value3?': type('string').describe('A custom value'),
  'custom_value4?': type('string').describe('A custom value'),
  'is_deleted?': type('boolean').describe('Boolean flag determining if the user has been deleted'),
  'google_2fa_secret?': type('boolean').describe(
    'Whether the user has two factor authentication enabled',
  ),
  'passkey_enabled?': type('boolean').describe(
    'Boolean flag if passkey auth is enabled for this user',
  ),
  'passkey_count?': type('number.integer').describe(
    'The number of registered passkeys for this user',
  ),
  'company_user?': CompanyUserRefSchema,
  'archived_at?': type('number.integer').describe(
    'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'created_at?': type('number.integer').describe(
    'When the user was created, as a Unix timestamp in seconds',
  ),
  'email_verified_at?': type('unknown | null').describe(
    'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
  ),
  'last_login?': type('number.integer').describe(
    'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
  ),
  'oauth_user_token?': type('string').describe(
    'Masked as *** when an OAuth token is stored, otherwise an empty string',
  ),
  'referral_code?': type('string').describe(
    'The code that new accounts sign up with to be counted as referred by this user',
  ),
  'referral_meta?': type('unknown').describe(
    'The number of accounts the user referred, by plan: free, pro and enterprise',
  ),
  'settings?': type('unknown').describe(
    "The user's settings, currently calendar_connection with the status and email of the connected calendar",
  ),
  'updated_at?': type('number.integer').describe(
    'When the user was last changed, as a Unix timestamp in seconds',
  ),
  'user_logged_in_notification?': type('boolean').describe(
    'Whether the user is emailed when they log in from a new IP address',
  ),
})

export type User = typeof UserSchema.infer

export const RecurringInvoiceSchema = type({
  'id?': type('string').describe('The hashed id of the recurring invoice'),
  'user_id?': type('string').describe('The user hashed id'),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  'client_id?': type('string').describe('The client hashed id'),
  'status_id?': type('string').describe('The invoice status variable'),
  'frequency_id?': type('string').describe('The recurring invoice frequency'),
  'remaining_cycles?': type('number.integer').describe(
    'The number of invoices left to be generated',
  ),
  'number?': type('string').describe(
    'The recurringinvoice number - is a unique alpha numeric number per invoice per company',
  ),
  'po_number?': type('string').describe(
    'The purchase order associated with this recurring invoice',
  ),
  'terms?': type('string').describe('The invoice terms'),
  'public_notes?': type('string').describe('The public notes of the invoice'),
  'private_notes?': type('string').describe('The private notes of the invoice'),
  'footer?': type('string').describe('The invoice footer notes'),
  'custom_value1?': type('string').describe('A custom field value'),
  'custom_value2?': type('string').describe('A custom field value'),
  'custom_value3?': type('string').describe('A custom field value'),
  'custom_value4?': type('string').describe('A custom field value'),
  'tax_name1?': type('string').describe('The tax name'),
  'tax_name2?': type('string').describe('The tax name'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_name3?': type('string').describe('The tax name'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'total_taxes?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total taxes for the invoice'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the invoice'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The invoice amount'),
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The invoice balance'),
  'paid_to_date?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount paid on the invoice to date'),
  'discount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The invoice discount, can be an amount or a percentage'),
  'partial?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The deposit/partial amount'),
  'is_amount_discount?': type('boolean').describe(
    'Flag determining if the discount is an amount or a percentage',
  ),
  'is_deleted?': type('boolean').describe('Defines if the invoice has been deleted'),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Defines the type of taxes used as either inclusive or exclusive',
  ),
  'date?': type('string').describe(
    'The date of the recurring invoice, an empty string when not set',
  ),
  'last_sent_date?': type('string').describe(
    'The date the last invoice was generated and sent, an empty string when not set',
  ),
  'next_send_date?': type('string').describe(
    'The date the next invoice is generated, in the client time zone, an empty string when not set',
  ),
  'partial_due_date?': type('string').describe(
    'The due date for the deposit/partial amount, an empty string when not set',
  ),
  'due_date?': type('string').describe(
    'The due date of the recurring invoice, an empty string when not set. The generated invoices get their due date from due_date_days',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'custom_surcharge1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('First Custom Surcharge'),
  'custom_surcharge2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Second Custom Surcharge'),
  'custom_surcharge3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Third Custom Surcharge'),
  'custom_surcharge4?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fourth Custom Surcharge'),
  'custom_surcharge_tax1?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax2?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax3?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax4?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'location_id?': type('string').describe('The client location id that this invoice relates to'),
  'auto_bill?': type('string').describe('Auto-billing configuration setting'),
  'auto_bill_enabled?': type('boolean').describe('Flag indicating whether auto-billing is enabled'),
  'design_id?': type('string').describe(
    'The unique identifier of the design template used for this recurring invoice',
  ),
  'due_date_days?': type('string').describe(
    "The day of the month the invoices are due, 'terms' to use the payment terms or 'on_receipt'",
  ),
  'e_invoice?': type('unknown').describe('E-invoice configuration and data'),
  'exchange_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The exchange rate used for currency conversion'),
  'project_id?': type('string').describe(
    'The unique identifier of the project associated with this recurring invoice',
  ),
  'vendor_id?': type('string').describe(
    'The unique identifier of the vendor associated with this recurring invoice',
  ),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'entity_type?': type('string').describe('The entity type identifier returned by the API'),
  'has_tasks?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'has_expenses?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'created_at?': type('number.integer').describe(
    'When the recurring invoice was created, as a Unix timestamp in seconds',
  ),
  'documents?': type(DocumentSchema)
    .array()
    .describe('The documents attached to the recurring invoice'),
  'invitations?': type(type({})).array().describe('The invitations of the recurring invoice'),
  'next_send_datetime?': type('string').describe(
    'The date and time the next invoice is generated, in UTC (YYYY-MM-DD HH:MM:SS), an empty string when not set',
  ),
  'recurring_dates?': type(type({}))
    .array()
    .describe(
      'The upcoming dates a new invoice is created on, only returned with ?show_dates=true; otherwise an empty array',
    ),
  'subscription_id?': type('string').describe(
    'The hashed id of the subscription that created the recurring invoice',
  ),
})

export type RecurringInvoice = typeof RecurringInvoiceSchema.infer

export const InvoiceSchema = type({
  'id?': type('string').describe('The invoice hashed id'),
  'user_id?': type('string').describe('The user hashed id'),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  'client_id?': type('string').describe('The client hashed id'),
  'status_id?': type('string').describe('The invoice status variable'),
  'number?': type('string').describe(
    'The invoice number - is a unique alpha numeric number per invoice per company',
  ),
  'po_number?': type('string').describe('The purchase order associated with this invoice'),
  'terms?': type('string').describe('The invoice terms'),
  'public_notes?': type('string').describe('The public notes of the invoice'),
  'private_notes?': type('string').describe('The private notes of the invoice'),
  'footer?': type('string').describe('The invoice footer notes'),
  'custom_value1?': type('string').describe('A custom field value'),
  'custom_value2?': type('string').describe('A custom field value'),
  'custom_value3?': type('string').describe('A custom field value'),
  'custom_value4?': type('string').describe('A custom field value'),
  'tax_name1?': type('string').describe('The tax name'),
  'tax_name2?': type('string').describe('The tax name'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_name3?': type('string').describe('The tax name'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'total_taxes?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total taxes for the invoice'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the invoice'),
  'invitations?': type(InvoiceInvitationSchema)
    .array()
    .describe('An array of objects which define the invitations of the invoice'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The invoice amount'),
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The invoice balance'),
  'paid_to_date?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount paid on the invoice to date'),
  'discount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The invoice discount, can be an amount or a percentage'),
  'partial?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The deposit/partial amount'),
  'is_amount_discount?': type('boolean').describe(
    'Flag determining if the discount is an amount or a percentage',
  ),
  'is_deleted?': type('boolean').describe('Defines if the invoice has been deleted'),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Defines the type of taxes used as either inclusive or exclusive',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Invoice Date'),
  'last_sent_date?': type('string').describe(
    'The last date the invoice was sent out (YYYY-MM-DD), an empty string when not set',
  ),
  'next_send_date?': type('string').describe(
    'The next date a reminder is sent (YYYY-MM-DD), an empty string when not set',
  ),
  'partial_due_date?': type('string').describe(
    'The due date for the deposit/partial amount (YYYY-MM-DD), an empty string when not set',
  ),
  'due_date?': type('string').describe(
    'The due date of the invoice (YYYY-MM-DD), an empty string when not set',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'custom_surcharge1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('First Custom Surcharge'),
  'custom_surcharge2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Second Custom Surcharge'),
  'custom_surcharge3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Third Custom Surcharge'),
  'custom_surcharge4?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fourth Custom Surcharge'),
  'custom_surcharge_tax1?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax2?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax3?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax4?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'project_id?': type('string').describe('The project associated with this invoice'),
  'auto_bill_enabled?': type('boolean').describe(
    'Boolean flag determining if the invoice is set to auto bill',
  ),
  'subscription_id?': type('string').describe('The subscription associated with this invoice'),
  'location_id?': type('string').describe('The client location id that this invoice relates to'),
  'design_id?': type('string').describe(
    'The unique identifier of the design template used for this invoice',
  ),
  'e_invoice?': type('unknown').describe('E-invoice configuration and data'),
  'recurring_id?': type('string').describe(
    'The hashed id of the recurring invoice that generated this invoice, an empty string when there is none',
  ),
  'documents?': type(DocumentSchema).array().describe('The documents attached to this invoice'),
  'exchange_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The exchange rate used for currency conversion'),
  'vendor_id?': type('string').describe(
    'The unique identifier of the vendor associated with this invoice',
  ),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'tax_info?': type('unknown').describe('Calculated tax data for this entity'),
  'sync?': type('unknown | null').describe('External accounting sync metadata for this entity'),
  'entity_type?': type('string').describe('The entity type identifier returned by the API'),
  'has_tasks?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'has_expenses?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'created_at?': type('number.integer').describe(
    'When the invoice was created, as a Unix timestamp in seconds',
  ),
  'backup?': type('unknown | null').describe('Invoice backup metadata'),
  'reminder1_sent?': type('string').describe('Date the first reminder was sent'),
  'reminder2_sent?': type('string').describe('Date the second reminder was sent'),
  'reminder3_sent?': type('string').describe('Date the third reminder was sent'),
  'reminder_last_sent?': type('string').describe('Date the last reminder was sent'),
  'reminder_schedule?': type('string').describe(
    'A description of the reminder schedule, only returned with ?reminder_schedule=true',
  ),
  'is_locked?': type('boolean').describe(
    'Whether the invoice is locked by the lock_invoices setting, only returned with ?is_locked=true',
  ),
  'schedule?': type(
    type({
      'date?': type('string').describe('The payment date, formatted in the client date format'),
      'amount?': type('string').describe('The formatted amount, or a percentage such as "50 %"'),
      'auto_bill?': type('boolean').describe('Whether the scheduled payment is auto billed'),
    }),
  )
    .array()
    .describe('The payment schedule, only returned with ?show_schedule=true'),
})

export type Invoice = typeof InvoiceSchema.infer

export const CreditInvitationSchema = type({
  'id?': type('string').describe('The entity invitation hashed id'),
  'client_contact_id?': type('string').describe('The client contact hashed id'),
  'key?': type('string').describe('The invitation key'),
  'link?': type('string').describe('The invitation link'),
  'sent_date?': type('string').describe(
    'The invitation sent date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
  ),
  'viewed_date?': type('string').describe(
    'The invitation viewed date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
  ),
  'opened_date?': type('string').describe(
    'The invitation opened date (YYYY-MM-DD HH:MM:SS), an empty string when not set',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'email_error?': type('string').describe('The email error'),
  'email_status?': type('string').describe('The email status'),
  'can_sign?': type('boolean').describe(
    'Indicates whether the recipient contact may electronically sign this invitation. Mirrors the can_sign flag on the linked client contact at the time the invitation was issued.',
  ),
  'created_at?': type('number.integer').describe(
    'When the invitation was created, as a Unix timestamp in seconds',
  ),
  'message_id?': type('string').describe(
    'The message id the mail provider returned for the last email sent for this invitation',
  ),
})

export type CreditInvitation = typeof CreditInvitationSchema.infer

export const CreditSchema = type({
  'id?': type('string').describe('The unique hashed ID of the credit'),
  'user_id?': type('string').describe(
    'The unique hashed ID of the user associated with the credit',
  ),
  'assigned_user_id?': type('string').describe(
    'The unique hashed ID of the assigned user responsible for the credit',
  ),
  'client_id?': type('string').describe(
    'The unique hashed ID of the client associated with the credit',
  ),
  'status_id?': type('string').describe('The ID representing the current status of the credit'),
  'invoice_id?': type('string').describe(
    'The unique hashed ID of the linked invoice to which the credit is applied',
  ),
  'number?': type('string').describe('The unique alphanumeric credit number per company'),
  'po_number?': type('string').describe('The purchase order number referred to by the credit'),
  'terms?': type('string').describe('The terms associated with the credit'),
  'public_notes?': type('string').describe('Public notes for the credit'),
  'private_notes?': type('string').describe(
    'Private notes for internal use, not visible to the client',
  ),
  'footer?': type('string').describe('The footer text for the credit'),
  'custom_value1?': type('string').describe('Custom value 1 for additional credit information'),
  'custom_value2?': type('string').describe('Custom value 2 for additional credit information'),
  'custom_value3?': type('string').describe('Custom value 3 for additional credit information'),
  'custom_value4?': type('string').describe('Custom value 4 for additional credit information'),
  'tax_name1?': type('string').describe('The name of the first tax applied to the credit'),
  'tax_name2?': type('string').describe('The name of the second tax applied to the credit'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the first tax applied to the credit'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the second tax applied to the credit'),
  'tax_name3?': type('string').describe('The name of the third tax applied to the credit'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rate of the third tax applied to the credit'),
  'total_taxes?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of taxes for the credit'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the credit'),
  'invitations?': type(CreditInvitationSchema)
    .array()
    .describe('An array of objects which define the invitations of the credit'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of the credit'),
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The outstanding balance of the credit'),
  'paid_to_date?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount paid to date for the credit'),
  'discount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The discount applied to the credit'),
  'partial?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The partial amount applied to the credit'),
  'is_amount_discount?': type('boolean').describe(
    'Indicates whether the discount applied is a fixed amount or a percentage',
  ),
  'is_deleted?': type('boolean').describe('Indicates whether the credit has been deleted'),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Indicates whether the tax rates applied to the credit are inclusive or exclusive',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date the credit was issued'),
  'last_sent_date?': type('string').describe(
    'The date the credit was last sent out, an empty string when not set',
  ),
  'next_send_date?': type('string').describe(
    'Not used: no reminders are sent for credits, so this is normally an empty string',
  ),
  'partial_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The due date for the partial amount of the credit'),
  'due_date?': type('string').describe(
    'The due date for the total amount of the credit, an empty string when not set',
  ),
  'updated_at?': type('number.integer').describe(
    'The timestamp of the last time the credit was updated',
  ),
  'archived_at?': type('number.integer').describe(
    'The timestamp of the last time the credit was archived',
  ),
  'custom_surcharge1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('First custom surcharge amount'),
  'custom_surcharge2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Second Custom Surcharge'),
  'custom_surcharge3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Third Custom Surcharge'),
  'custom_surcharge4?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fourth Custom Surcharge'),
  'custom_surcharge_tax1?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax2?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax3?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax4?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'location_id?': type('string').describe('The client location id that this invoice relates to'),
  'design_id?': type('string').describe(
    'The unique identifier of the design template used for this credit',
  ),
  'exchange_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The exchange rate used for currency conversion'),
  'project_id?': type('string').describe(
    'The unique identifier of the project associated with this credit',
  ),
  'subscription_id?': type('string').describe(
    'The unique identifier of the subscription associated with this credit',
  ),
  'vendor_id?': type('string').describe(
    'The unique identifier of the vendor associated with this credit',
  ),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'tax_info?': type('unknown').describe('Calculated tax data for this entity'),
  'sync?': type('unknown | null').describe('External accounting sync metadata for this entity'),
  'entity_type?': type('string').describe('The entity type identifier returned by the API'),
  'has_tasks?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'has_expenses?': type('boolean').describe('Deprecated. Always false in current API versions.'),
  'e_invoice?': type('unknown').describe('E-invoice configuration and data'),
  'created_at?': type('number.integer').describe(
    'When the credit was created, as a Unix timestamp in seconds',
  ),
  'backup?': type('unknown | null').describe('Invoice backup metadata'),
  'reminder1_sent?': type('string').describe('Date the first reminder was sent'),
  'reminder2_sent?': type('string').describe('Date the second reminder was sent'),
  'reminder3_sent?': type('string').describe('Date the third reminder was sent'),
  'reminder_last_sent?': type('string').describe('Date the last reminder was sent'),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the credit'),
})

export type Credit = typeof CreditSchema.infer

export const PaymentableSchema = type({
  'id?': type('string').describe('The paymentable hashed id'),
  'invoice_id?': type('string').describe('The invoice hashed id'),
  'credit_id?': type('string').describe('The credit hashed id'),
  'refunded?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount that has been refunded for this payment'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount that has been applied to the payment'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'payment_id?': type('string').describe('The hashed id of the payment this allocation belongs to'),
  'archived_at?': type('number.integer').describe(
    'When the payment allocation was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
})

export type Paymentable = typeof PaymentableSchema.infer

export const PaymentSchema = type({
  'id?': type('string').describe('The payment hashed id'),
  'client_id?': type('string').describe('The client hashed id'),
  'invitation_id?': type('string').describe('The invitation hashed id'),
  'client_contact_id?': type('string').describe('The client contact hashed id'),
  'user_id?': type('string').describe('The user hashed id'),
  'type_id?': type('string').describe(
    'The payment type id (see PaymentType for the values), an empty string when not set',
  ),
  'date?': type('string').describe('The Payment date'),
  'transaction_reference?': type('string').describe(
    'The transaction reference as defined by the payment gateway',
  ),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  'private_notes?': type('string').describe('The private notes of the payment'),
  'is_manual?': type('boolean').describe(
    'Flags whether the payment was made manually or processed via a gateway',
  ),
  'is_deleted?': type('boolean').describe('Defines if the payment has been deleted'),
  'amount?': type('number').describe('The amount of this payment'),
  'refunded?': type('number').describe('The refunded amount of this payment'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'company_gateway_id?': type('string').describe('The company gateway id'),
  'paymentables?': type(PaymentableSchema)
    .array()
    .describe('The invoices and credits this payment is applied to'),
  'invoices?': type(InvoicePaymentableSchema).array().describe(''),
  'credits?': type(CreditPaymentableSchema).array().describe(''),
  'number?': type('string').describe(
    'The payment number - is a unique alpha numeric number per payment per company',
  ),
  'custom_value1?': type('string').describe('Custom field for storing additional information'),
  'custom_value2?': type('string').describe('Custom field for storing additional information'),
  'custom_value3?': type('string').describe('Custom field for storing additional information'),
  'custom_value4?': type('string').describe('Custom field for storing additional information'),
  'exchange_currency_id?': type('string').describe(
    'The unique identifier of the exchange currency',
  ),
  'exchange_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The exchange rate used for currency conversion'),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'applied?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of this payment already applied to invoices or credits'),
  'transaction_id?': type('string').describe('The hashed id of the related bank transaction'),
  'created_at?': type('number.integer').describe(
    'When the payment was created, as a Unix timestamp in seconds',
  ),
  'gateway_type_id?': type('string').describe('The payment gateway type id'),
  'status_id?': type('string').describe('The payment status id'),
  'project_id?': type('string').describe('The project associated with this payment'),
  'vendor_id?': type('string').describe('The vendor associated with this payment'),
  'currency_id?': type('string').describe('The currency id of the payment'),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the payment'),
})

export type Payment = typeof PaymentSchema.infer

export const ExpenseSchema = type({
  'id?': type('string').describe('The expense hashed id'),
  'user_id?': type('string').describe('The user hashed id'),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  'project_id?': type('string').describe('The associated project_id'),
  'client_id?': type('string').describe('The client hashed id'),
  'invoice_id?': type('string').describe('The related invoice hashed id'),
  'bank_id?': type('string').describe('The bank id related to this expense'),
  'invoice_currency_id?': type('string').describe('The currency id of the related invoice'),
  'currency_id?': type('string').describe('The currency id of the expense'),
  'payment_type_id?': type('string').describe('The payment type id'),
  'recurring_expense_id?': type('string').describe(
    'The related recurring expense this expense was created from',
  ),
  'private_notes?': type('string').describe('The private notes of the expense'),
  'public_notes?': type('string').describe('The public notes of the expense'),
  'transaction_reference?': type('string').describe('The transaction references of the expense'),
  'custom_value1?': type('string').describe('A custom value'),
  'custom_value2?': type('string').describe('A custom value'),
  'custom_value3?': type('string').describe('A custom value'),
  'custom_value4?': type('string').describe('A custom value'),
  'tax_name1?': type('string').describe('Tax Name 1'),
  'tax_name2?': type('string').describe('Tax Name 2'),
  'tax_name3?': type('string').describe('Tax Name 3'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Tax rate 1'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Tax rate 2'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Tax rate 3'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total expense amont'),
  'foreign_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total foreign amount of the expense'),
  'exchange_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The exchange rate at the time of the expense'),
  'date?': type('string').describe('The expense date format Y-m-d'),
  'payment_date?': type('string').describe('The date of payment for the expense, format Y-m-d'),
  'should_be_invoiced?': type('boolean').describe('Flag whether the expense should be invoiced'),
  'is_deleted?': type('boolean').describe(
    'Boolean determining whether the expense has been deleted',
  ),
  'invoice_documents?': type('boolean').describe(
    'Passing the expense documents over to the invoice',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'calculate_tax_by_amount?': type('boolean').describe(
    'Flag indicating whether to calculate tax based on amount rather than percentage',
  ),
  'category_id?': type('string').describe('The unique identifier of the expense category'),
  'number?': type('string').describe('The unique number assigned to this expense'),
  'tax_amount1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of the first tax'),
  'tax_amount2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of the second tax'),
  'tax_amount3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of the third tax'),
  'transaction_id?': type('string').describe('The unique identifier of the transaction'),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Flag indicating whether taxes are included in the price',
  ),
  'vendor_id?': type('string').describe(
    'The unique identifier of the vendor associated with this expense',
  ),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'expense_currency_id?': type('string').describe(
    'The currency id of the expense (alias of currency_id)',
  ),
  'created_at?': type('number.integer').describe(
    'When the expense was created, as a Unix timestamp in seconds',
  ),
  'entity_type?': type('string').describe('The entity type identifier returned by the API'),
  'e_invoice?': type('unknown').describe('E-invoice configuration and data'),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the expense'),
})

export type Expense = typeof ExpenseSchema.infer

export const ProjectSchema = type({
  id: type('string').describe('The project hashed id'),
  user_id: type('string').describe('The user hashed id'),
  'assigned_user_id?': type('string').describe(
    'The assigned user identifier associated with the project',
  ),
  'client_id?': type('string').describe('The client identifier associated with the project'),
  name: type('string').describe('The name of the project'),
  task_rate: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The default rate per task for the project'),
  'due_date?': type('string').describe(
    'The due date for the project, an empty string when not set',
  ),
  'private_notes?': type('string').describe('Private notes associated with the project'),
  budgeted_hours: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of budgeted hours for the project'),
  'custom_value1?': type('string').describe('Custom value field 1'),
  'custom_value2?': type('string').describe('Custom value field 2'),
  'custom_value3?': type('string').describe('Custom value field 3'),
  'custom_value4?': type('string').describe('Custom value field 4'),
  'created_at?': type('number.integer').describe('The timestamp of the project creation'),
  'updated_at?': type('number.integer').describe('The timestamp of the last project update'),
  'archived_at?': type('number.integer').describe('The timestamp of the project deletion'),
  'public_notes?': type('string').describe('Public notes associated with the project'),
  is_deleted: type('boolean').describe('A flag indicating if the project is deleted'),
  'number?': type('string').describe('The project number'),
  color: type('string').describe('The color associated with the project'),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to the project'),
  'current_hours?': type('number.integer').describe(
    'Logged hours currently recorded against the project',
  ),
  'budgeted_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The budgeted monetary amount for the project'),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the project'),
})

export type Project = typeof ProjectSchema.infer

export const TaskSchema = type({
  'id?': type('string').describe('The hashed id of the task'),
  'user_id?': type('string').describe('The hashed id of the user who created the task'),
  'assigned_user_id?': type('string').describe('The assigned user of the task'),
  'client_id?': type('string').describe('The hashed if of the client'),
  'invoice_id?': type('string').describe('The hashed id of the invoice associated with the task'),
  'project_id?': type('string').describe('The hashed id of the project associated with the task'),
  'number?': type('string').describe('The number of the task'),
  'time_log?': type('string').describe(
    'An array of unix time stamps defining the start and end times of the task',
  ),
  'is_running?': type('boolean').describe('Determines if the task is still running'),
  'is_deleted?': type('boolean').describe('Boolean flag determining if the task has been deleted'),
  'description?': type('string').describe('The task description'),
  'duration?': type('number.integer').describe('The task duration in seconds'),
  'due_date?': type('string').describe('The due date of the task, an empty string when not set'),
  'estimated_duration?': type('number.integer | null').describe(
    'The estimated duration of the task in seconds, null when not set',
  ),
  'rate?': type('number').describe('The task rate'),
  'custom_value1?': type('string').describe('A custom value'),
  'custom_value2?': type('string').describe('A custom value'),
  'custom_value3?': type('string').describe('A custom value'),
  'custom_value4?': type('string').describe('A custom value'),
  'is_date_based?': type('boolean').describe('Boolean flag determining if the task is date based'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'meta?': type('unknown').describe(
    'Calendar sync data: calendar_event_id, the id of the calendar event linked to the task. An empty object when there is none',
  ),
  'status_id?': type('string').describe('The unique identifier of the task status'),
  'status_order?': type('number.integer | null').describe(
    'Sort order for status display, null when the task has not been sorted',
  ),
  'status_sort_order?': type('number.integer').describe('Alternative sort order for status'),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to the task'),
  'date?': type('string').describe(
    "The date the task's first time log starts (YYYY-MM-DD), an empty string when the task has no time log",
  ),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the task'),
  'project?': ProjectSchema,
})

export type Task = typeof TaskSchema.infer

export const VendorSchema = type({
  'id?': type('string').describe(
    'The hashed id of the vendor. This is a unique identifier for the vendor.',
  ),
  'user_id?': type('string').describe(
    'The hashed id of the user who created the vendor. This is a unique identifier for the user.',
  ),
  'assigned_user_id?': type('string').describe(
    'The hashed id of the assigned user to this vendor. This is a unique identifier for the user.',
  ),
  'contacts?': type(VendorContactSchema)
    .array()
    .describe('An array of contacts associated with the vendor.'),
  'name?': type('string').describe('The name of the vendor.'),
  'classification?': type('string').describe('The classification of the vendor.'),
  'website?': type('string').describe('The website of the vendor.'),
  'private_notes?': type('string').describe(
    'The private notes of the vendor. These notes are only visible to users with appropriate permissions.',
  ),
  'address1?': type('string').describe("The first line of the vendor's address."),
  'address2?': type('string').describe("The second line of the vendor's address."),
  'city?': type('string').describe("The city of the vendor's address."),
  'state?': type('string').describe("The state of the vendor's address."),
  'postal_code?': type('string').describe("The postal code of the vendor's address."),
  'phone?': type('string').describe('The phone number of the vendor.'),
  'country_id?': type('string').describe(
    'The country id of the vendor. This is a unique identifier for the country.',
  ),
  'currency_id?': type('string').describe(
    'The currency id of the vendor. This is a unique identifier for the currency.',
  ),
  'custom_value1?': type('string').describe('The value of the first custom field for the vendor.'),
  'custom_value2?': type('string').describe('The value of the second custom field for the vendor.'),
  'custom_value3?': type('string').describe('The value of the third custom field for the vendor.'),
  'custom_value4?': type('string').describe('The value of the fourth custom field for the vendor.'),
  'vat_number?': type('string').describe('The VAT number of the vendor.'),
  'id_number?': type('string').describe('The ID number of the vendor.'),
  'number?': type('string').describe('The number of the vendor'),
  'is_deleted?': type('boolean').describe(
    'Boolean flag determining if the vendor has been deleted',
  ),
  'language_id?': type('string').describe(
    'The language id of the vendor. This is a unique identifier for the language.',
  ),
  'last_login?': type('number.integer').describe('Timestamp'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'display_name?': type('string').describe('The display name of the vendor.'),
  'is_tax_exempt?': type('boolean').describe(
    'Flag indicating whether the vendor is exempt from taxes',
  ),
  'public_notes?': type('string').describe('Notes that are visible to the vendor'),
  'routing_id?': type('string').describe('The routing identifier for e-invoicing'),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'archived_at?': type('number.integer').describe(
    'When the vendor was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the vendor'),
})

export type Vendor = typeof VendorSchema.infer

export const ActivitySchema = type({
  'id?': type('string').describe('The id field of the activity'),
  'activity_type_id?': type('string').describe('The activity type id'),
  'client_id?': type('string').describe('The client hashed id'),
  'company_id?': type('string').describe('The company hashed id'),
  'user_id?': type('string').describe('The user hashed id'),
  'invoice_id?': type('string').describe('The invoice hashed id'),
  'payment_id?': type('string').describe('The payment hashed id'),
  'credit_id?': type('string').describe('The credit hashed id'),
  'updated_at?': type('number.integer').describe(
    'Unixtimestamp the last time the record was updated',
  ),
  'expense_id?': type('string').describe('The expense hashed id'),
  'is_system?': type('boolean').describe('Defines is the activity was performed by the system'),
  'contact_id?': type('string').describe('The contact hashed id'),
  'task_id?': type('string').describe('The task hashed id'),
  'notes?': type('string').describe('Activity Notes'),
  'token_id?': type('string').describe('The hashed ID of the token who performed the action'),
  'ip?': type('string').describe('The IP Address of the user who performed the action'),
  'user?': UserSchema,
  'client?': ClientSchema,
  'contact?': ClientContactSchema,
  'recurring_invoice?': RecurringInvoiceSchema,
  'invoice?': InvoiceSchema,
  'credit?': CreditSchema,
  'quote?': QuoteSchema,
  'payment?': PaymentSchema,
  'expense?': ExpenseSchema,
  'task?': TaskSchema,
  'purchase_order?': PurchaseOrderSchema,
  'vendor?': VendorSchema,
  'vendor_contact?': VendorContactSchema,
  'created_at?': type('number.integer').describe(
    'When the activity was created, as a Unix timestamp in seconds',
  ),
  'purchase_order_id?': type('string').describe(
    'The hashed id of the purchase order, an empty string when not related',
  ),
  'quote_id?': type('string').describe(
    'The hashed id of the quote, an empty string when not related',
  ),
  'recurring_expense_id?': type('string').describe(
    'The hashed id of the recurring expense, an empty string when not related',
  ),
  'recurring_invoice_id?': type('string').describe(
    'The hashed id of the recurring invoice, an empty string when not related',
  ),
  'vendor_contact_id?': type('string').describe(
    'The hashed id of the vendor contact, an empty string when not related',
  ),
  'vendor_id?': type('string').describe(
    'The hashed id of the vendor, an empty string when not related',
  ),
})

export type Activity = typeof ActivitySchema.infer

export const BTRulesSchema = type({
  'data_key?': type('string').describe('The key to search'),
  'operator?': type('string').describe('The operator flag of the search'),
  'value?': type('string').describe('The value to search for'),
  'search_key?': type('string').describe(
    'The transaction field a debit rule matches: description, amount, participant or participant_name. Credit rules match on value instead',
  ),
})

export type BTRules = typeof BTRulesSchema.infer

export const BankTransactionRuleSchema = type({
  'id?': type('string').describe('The bank transaction rules hashed id'),
  'name?': type('string').describe('The name of the transaction'),
  'rules?': type(BTRulesSchema)
    .array()
    .describe('A mapped collection of the sub rules for the BankTransactionRule'),
  'auto_convert?': type('boolean').describe(
    'Flags whether the rule converts the transaction automatically',
  ),
  'matches_on_all?': type('boolean').describe(
    'Flags whether all subrules are required for the match',
  ),
  'applies_to?': type('string').describe('Flags whether the rule applies to a CREDIT or DEBIT'),
  'client_id?': type('string').describe('The client hashed id'),
  'vendor_id?': type('string').describe('The vendor hashed id'),
  'category_id?': type('string').describe('The category hashed id'),
  'archived_at?': type('number.integer').describe(
    'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'created_at?': type('number.integer').describe(
    'When the bank transaction rule was created, as a Unix timestamp in seconds',
  ),
  'is_deleted?': type('boolean').describe('Whether the bank transaction rule has been deleted'),
  'updated_at?': type('number.integer').describe(
    'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
  ),
})

export type BankTransactionRule = typeof BankTransactionRuleSchema.infer

export const BankTransactionSchema = type({
  'id?': type('string').describe('The bank integration hashed id'),
  'user_id?': type('string').describe('The user hashed id'),
  'transaction_id?': type('number.integer').describe('The id of the transaction rule'),
  'amount?': type('number').describe('The transaction amount'),
  'currency_id?': type('string').describe('The currency ID of the currency'),
  'account_type?': type('string').describe('The account type'),
  'description?': type('string').describe('The description of the transaction'),
  'category_id?': type('number.integer').describe('The category id'),
  'category_type?': type('string').describe('The category description'),
  'base_type?': type('string').describe('Either CREDIT or DEBIT'),
  'date?': type('string').describe('The date of the transaction'),
  'bank_account_id?': type('number.integer').describe('The ID number of the bank account'),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'bank_integration_id?': type('string').describe(
    'The hashed id of the bank account (bank integration) the transaction was imported from',
  ),
  'ninja_category_id?': type('string').describe(
    'The hashed id of the mapped Invoice Ninja expense category',
  ),
  'status_id?': type('string').describe('The bank transaction status id'),
  'participant?': type('string').describe('The counterparty account identifier from the bank feed'),
  'participant_name?': type('string').describe('The counterparty name from the bank feed'),
  'invoice_ids?': type('string').describe(
    'Comma-separated hashed invoice ids matched to this transaction',
  ),
  'expense_id?': type('string').describe('The hashed expense id created from this transaction'),
  'payment_id?': type('string').describe('The hashed payment id matched to this transaction'),
  'vendor_id?': type('string').describe('The hashed vendor id matched to this transaction'),
  'bank_transaction_rule_id?': type('string').describe(
    'The hashed id of the rule that matched this transaction',
  ),
  'is_deleted?': type('boolean').describe('Whether the bank transaction is deleted'),
  'nordigen_transaction_id?': type('string').describe(
    'The upstream Nordigen/GoCardless transaction id',
  ),
  'created_at?': type('number.integer').describe(
    'When the bank transaction was created, as a Unix timestamp in seconds',
  ),
  'updated_at?': type('number.integer').describe(
    'When the bank transaction was last changed, as a Unix timestamp in seconds',
  ),
  'archived_at?': type('number.integer').describe(
    'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
})

export type BankTransaction = typeof BankTransactionSchema.infer

export const GatewaySchema = type({
  'id?': 'string',
  'name?': 'string',
  'key?': 'string',
  'provider?': 'string',
  'visible?': 'boolean',
  'sort_order?': 'number.integer',
  'default_gateway_type_id?': 'string',
  'site_url?': 'string',
  'is_offsite?': 'boolean',
  'is_secure?': 'boolean',
  'fields?': 'string',
  'updated_at?': 'number.integer',
  'created_at?': 'number.integer',
  'options?': type(
    type({
      '[string]': type({
        'refund?': 'boolean',
        'token_billing?': 'boolean',
        'webhooks?': 'string[]',
      }),
    }),
  )
    .or(type(type(type({})).array()).and(type('unknown[] <= 0')))
    .describe('Capabilities keyed by gateway type id; an empty array when none are defined'),
}).describe('Payment gateway provider details')

export type Gateway = typeof GatewaySchema.infer

export const FeesAndLimitsSchema = type({
  'min_limit?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The minimum amount accepted for this gateway'),
  'max_limit?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The maximum amount accepted for this gateway'),
  'fee_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The gateway fee amount'),
  'fee_percent?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The gateway fee percentage'),
  'fee_tax_name1?': type('string').describe('Fee tax name'),
  'fee_tax_name2?': type('string').describe('Fee tax name'),
  'fee_tax_name3?': type('string').describe('Fee tax name'),
  'fee_tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'fee_tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'fee_tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'fee_cap?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('If set the fee amount will be no higher than this amount'),
  'adjust_fee_percent?': type('boolean').describe(
    'Adjusts the fee to match the exact gateway fee.',
  ),
  'is_enabled?': type('boolean').describe('Whether this payment type is enabled on the gateway'),
})

export type FeesAndLimits = typeof FeesAndLimitsSchema.infer

export const CompanyGatewaySchema = type({
  'id?': type('string').describe('The hashed id of the company gateway'),
  'gateway_key?': type('string').describe('The gateway key (hash)'),
  'gateway?': GatewaySchema.describe('The gateway provider details, when included'),
  'accepted_credit_cards?': type('number.integer').describe('Bitmask representation of cards'),
  'require_billing_address?': type('boolean').describe(
    'Determines if the the billing address is required prior to payment.',
  ),
  'require_shipping_address?': type('boolean').describe(
    'Determines if the the billing address is required prior to payment.',
  ),
  'config?': type('string').describe('The configuration map for the gateway'),
  'update_details?': type('boolean').describe(
    'Determines if the client details should be updated.',
  ),
  'fees_and_limits?': type({ '[string]': FeesAndLimitsSchema }).describe(
    'The fees and limits for the configured gateway, keyed by gateway type id',
  ),
  'always_show_required_fields?': type('boolean').describe(
    "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
  ),
  'archived_at?': type('number.integer').describe(
    'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'created_at?': type('number.integer').describe(
    'When the gateway was created, as a Unix timestamp in seconds',
  ),
  'custom_value1?': type('string').describe(
    'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
  ),
  'custom_value2?': type('string').describe(
    'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
  ),
  'custom_value3?': type('string').describe(
    'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
  ),
  'custom_value4?': type('string').describe(
    'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
  ),
  'is_deleted?': type('boolean').describe('Whether the company gateway has been deleted'),
  'label?': type('string').describe(
    "The name of this gateway configuration, defaults to the gateway's name",
  ),
  'require_client_name?': type('boolean').describe(
    'Whether the client must enter the client name before paying with this gateway',
  ),
  'require_client_phone?': type('boolean').describe(
    'Whether the client must enter the client phone number before paying with this gateway',
  ),
  'require_contact_email?': type('boolean').describe(
    'Whether the client must enter the contact email before paying with this gateway',
  ),
  'require_contact_name?': type('boolean').describe(
    'Whether the client must enter the contact name before paying with this gateway',
  ),
  'require_custom_value1?': type('boolean').describe(
    'Whether the client must fill in client custom field 1 before paying with this gateway',
  ),
  'require_custom_value2?': type('boolean').describe(
    'Whether the client must fill in client custom field 2 before paying with this gateway',
  ),
  'require_custom_value3?': type('boolean').describe(
    'Whether the client must fill in client custom field 3 before paying with this gateway',
  ),
  'require_custom_value4?': type('boolean').describe(
    'Whether the client must fill in client custom field 4 before paying with this gateway',
  ),
  'require_cvv?': type('boolean').describe(
    "Whether the Authorize.net card form asks for the card's CVV",
  ),
  'require_postal_code?': type('boolean').describe(
    'Whether the client must enter a postal code before paying with this gateway',
  ),
  'require_zip?': type('boolean').describe(
    'Legacy flag, not used by the payment flow. require_postal_code is used instead',
  ),
  'settings?': type('unknown').describe('Gateway settings that override the company settings'),
  'show_billing_address?': type('boolean').describe(
    'Deprecated and not used. require_billing_address is used instead',
  ),
  'show_shipping_address?': type('boolean').describe(
    'Deprecated and not used. require_shipping_address is used instead',
  ),
  'test_mode?': type('boolean').describe('Whether the gateway runs in test mode'),
  'token_billing?': type('string').describe(
    'When card details are saved: always, optin, optout or off',
  ),
  'updated_at?': type('number.integer').describe(
    'When the gateway was last changed, as a Unix timestamp in seconds',
  ),
})

export type CompanyGateway = typeof CompanyGatewaySchema.infer

export const DesignSchema = type({
  'id?': type('string').describe('The design hashed id'),
  'name?': type('string').describe('The design name'),
  'design?': type({
    'includes?': type('string').describe(
      'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
    ),
    'header?': type('string').describe(
      'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
    ),
    'body?': type('string').describe(
      'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
    ),
    'product?': type('string').describe(
      'Legacy product table section, kept for older designs. It is not used when the PDF is built',
    ),
    'task?': type('string').describe(
      'Legacy task table section, kept for older designs. It is not used when the PDF is built',
    ),
    'footer?': type('string').describe(
      'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
    ),
  }).describe('The HTML sections of the design'),
  'is_custom?': type('boolean').describe('Flag to determine if the design is a custom user design'),
  'is_active?': type('boolean').describe('Flag to determine if the design is available for use'),
  'is_deleted?': type('boolean').describe('Flag to determine if the design is deleted'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe(
    'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'entities?': type('string').describe(
    'A comma separated list of the entities the design can be used for',
  ),
  'is_free?': type('boolean').describe(
    'Whether the design is one of the built-in free designs (ids 1 to 4)',
  ),
  'is_template?': type('boolean').describe(
    'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
  ),
})

export type Design = typeof DesignSchema.infer

export const LocationSchema = type({
  'id?': type('string').describe('The location hashed id'),
  'name?': type('string').describe('The location name'),
  'address1?': type('string').describe('The first line of the address'),
  'address2?': type('string').describe('The second line of the address'),
  'city?': type('string').describe('The city name'),
  'state?': type('string').describe('The state or region'),
  'postal_code?': type('string').describe('The postal or zip code'),
  'country_id?': type('string').describe('The ID of the associated country'),
  'custom_value1?': type('string | null').describe('Custom field value 1'),
  'custom_value2?': type('string | null').describe('Custom field value 2'),
  'custom_value3?': type('string | null').describe('Custom field value 3'),
  'custom_value4?': type('string | null').describe('Custom field value 4'),
  'is_deleted?': type('boolean').describe('Indicates if the location has been deleted'),
  'is_shipping_location?': type('boolean').describe('Indicates if this is a shipping location'),
  'user_id?': type('string').describe('The user hashed id'),
  'client_id?': type('string').describe('The client hashed id'),
  'vendor_id?': type('string').describe('The vendor hashed id'),
  'created_at?': type('number.integer').describe('Timestamp of when the location was created'),
  'updated_at?': type('number.integer').describe('Timestamp of when the location was last updated'),
  'archived_at?': type('number.integer').describe(
    'When the location was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'tax_data?': type('unknown').describe(
    "Sales tax data the tax provider looked up for the location's address, an empty object when none",
  ),
})

export type Location = typeof LocationSchema.infer

export const PaymentTermSchema = type({
  'num_days?': type('number.integer').describe('The payment term length in days'),
  'name?': type('string').describe('The payment term length in string format'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'id?': type('string').describe('The payment term hashed id'),
  'is_deleted?': type('boolean').describe('Whether the payment term has been deleted'),
})

export type PaymentTerm = typeof PaymentTermSchema.infer

export const ProductSchema = type({
  'id?': type('string').describe('The hashed product ID.'),
  'user_id?': type('string').describe('The hashed ID of the user that created this product.'),
  'assigned_user_id?': type('string').describe(
    'The hashed ID of the user assigned to this product.',
  ),
  'custom_value1?': type('string').describe('Custom value field 1.'),
  'custom_value2?': type('string').describe('Custom value field 2.'),
  'custom_value3?': type('string').describe('Custom value field 3.'),
  'custom_value4?': type('string').describe('Custom value field 4.'),
  'product_key?': type('string').describe('The product key.'),
  'notes?': type('string').describe('Notes about the product.'),
  'cost?': type('number').describe(
    'The cost of the product. (Your purchase price for this product)',
  ),
  'price?': type('number').describe('The price of the product that you are charging.'),
  'quantity?': type('number').describe('The quantity of the product. (used as a default)'),
  'tax_name1?': type('string').describe('The name of tax 1.'),
  'tax_rate1?': type('number').describe('The rate of tax 1.'),
  'tax_name2?': type('string').describe('The name of tax 2.'),
  'tax_rate2?': type('number').describe('The rate of tax 2.'),
  'tax_name3?': type('string').describe('The name of tax 3.'),
  'tax_rate3?': type('number').describe('The rate of tax 3.'),
  'archived_at?': type('number.integer').describe('The timestamp when the product was archived.'),
  'created_at?': type('number.integer').describe('The timestamp when the product was created.'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'is_deleted?': type('boolean').describe(
    'Boolean flag determining if the product has been deleted',
  ),
  'in_stock_quantity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The quantity of the product that is currently in stock'),
  'stock_notification?': type('boolean').describe(
    'Indicates whether stock notifications are enabled for this product',
  ),
  'stock_notification_threshold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The minimum quantity threshold for which stock notifications will be triggered'),
  'max_quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum quantity that can be ordered for this product',
  ),
  'product_image?': type('string').describe('The URL of the product image'),
  'tax_id?': type('string').describe(
    "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
  ),
  'income_account_id?': type('string').describe(
    'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
  ),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the product'),
})

export type Product = typeof ProductSchema.infer

export const RecurringExpenseSchema = type({
  'id?': type('string').describe('The hashed id of the recurring expense'),
  'user_id?': type('string').describe(
    'The hashed id of the user who created the recurring expense',
  ),
  'assigned_user_id?': type('string').describe(
    'The hashed id of the user assigned to this recurring expense',
  ),
  'client_id?': type('string').describe('The hashed id of the client'),
  'invoice_id?': type('string').describe('The hashed id of the invoice'),
  'bank_id?': type('string').describe('The id of the bank associated with this recurring expense'),
  'invoice_currency_id?': type('string').describe(
    'The currency id of the invoice associated with this recurring expense',
  ),
  'payment_type_id?': type('string').describe('The payment type id'),
  'private_notes?': type('string').describe('The recurring expense private notes'),
  'public_notes?': type('string').describe('The recurring expense public notes'),
  'transaction_reference?': type('string').describe('The recurring expense transaction reference'),
  'custom_value1?': type('string').describe('Custom value field'),
  'custom_value2?': type('string').describe('Custom value field'),
  'custom_value3?': type('string').describe('Custom value field'),
  'custom_value4?': type('string').describe('Custom value field'),
  'tax_name1?': type('string').describe('The tax name'),
  'tax_name2?': type('string').describe('The tax name'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_name3?': type('string').describe('The tax name'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total amount of the recurring expense'),
  'frequency_id?': type('string').describe(
    'How often an expense is created, as a frequency id string (see RecurringInvoice frequency_id), an empty string when not set',
  ),
  'remaining_cycles?': type('number.integer').describe(
    'The number of remaining cycles for this recurring expense',
  ),
  'foreign_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The foreign currency amount of the recurring expense'),
  'exchange_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The exchange rate for the expernse'),
  'date?': type('string').describe('The date of the expense'),
  'payment_date?': type('string').describe('The date the expense was paid'),
  'should_be_invoiced?': type('boolean').describe(
    'Boolean flag determining if the expense should be invoiced',
  ),
  'is_deleted?': type('boolean').describe(
    'Boolean flag determining if the recurring expense is deleted',
  ),
  'last_sent_date?': type('string').describe(
    'The date the last expense was created, an empty string when not set',
  ),
  'next_send_date?': type('string').describe(
    'The date the next expense is created, an empty string when not set',
  ),
  'invoice_documents?': type('boolean').describe(
    'Boolean flag determining if the documents associated with this expense should be passed onto the invoice if it is converted to an invoice',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'calculate_tax_by_amount?': type('boolean').describe(
    'Flag indicating whether to calculate tax based on amount rather than percentage',
  ),
  'category_id?': type('string').describe('The unique identifier of the expense category'),
  'currency_id?': type('string').describe('The unique identifier of the currency'),
  'number?': type('string').describe('The unique number assigned to this recurring expense'),
  'project_id?': type('string').describe(
    'The unique identifier of the project associated with this recurring expense',
  ),
  'tax_amount1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of the first tax'),
  'tax_amount2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of the second tax'),
  'tax_amount3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of the third tax'),
  'transaction_id?': type('string').describe('The unique identifier of the transaction'),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Flag indicating whether taxes are included in the price',
  ),
  'vendor_id?': type('string').describe(
    'The unique identifier of the vendor associated with this recurring expense',
  ),
  'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
  'created_at?': type('number.integer').describe(
    'When the recurring expense was created, as a Unix timestamp in seconds',
  ),
  'documents?': type(DocumentSchema)
    .array()
    .describe('The documents attached to the recurring expense'),
  'entity_type?': type('string').describe('The type of the record, always "recurringExpense"'),
  'recurring_dates?': type(type({}))
    .array()
    .describe(
      'The upcoming dates a new expense is created on, only returned with ?show_dates=true; otherwise an empty array',
    ),
  'recurring_expense_currency_id?': type('string').describe('Deprecated, always an empty string'),
  'status_id?': type('string').describe(
    'The status of the recurring expense: 1 draft, 2 active, 3 paused, 4 completed',
  ),
})

export type RecurringExpense = typeof RecurringExpenseSchema.infer

export const SubscriptionSchema = type({
  'id?': type('string').describe('Unique identifier for the subscription'),
  'user_id?': type('string').describe(
    'Unique identifier for the user associated with the subscription',
  ),
  'frequency_id?': type('string').describe('integer const representation of the frequency'),
  'auto_bill?': type('string').describe('enum setting'),
  'promo_code?': type('string').describe('Promotional code applied to the subscription'),
  'promo_discount?': type('number').describe(
    'Discount percentage or amount applied to the subscription',
  ),
  'is_amount_discount?': type('boolean').describe(
    'Indicates whether the discount is a fixed amount',
  ),
  'allow_cancellation?': type('boolean').describe(
    'Indicates whether the subscription can be cancelled',
  ),
  'per_seat_enabled?': type('boolean').describe(
    'Indicates whether the subscription pricing is per seat',
  ),
  'currency_id?': type('string').describe(
    'Unique identifier for the currency used in the subscription, an empty string when not set',
  ),
  'max_seats_limit?': type('number.integer').describe(
    'Maximum number of seats allowed for the subscription',
  ),
  'trial_enabled?': type('boolean').describe(
    'Indicates whether the subscription has a trial period',
  ),
  'trial_duration?': type('number.integer').describe('Duration of the trial period in days'),
  'allow_query_overrides?': type('boolean').describe(
    'Indicates whether query overrides are allowed for the subscription',
  ),
  'allow_plan_changes?': type('boolean').describe(
    'Indicates whether plan changes are allowed for the subscription',
  ),
  'refund_period?': type('number.integer').describe(
    'Number of days within which refunds can be requested',
  ),
  'webhook_configuration?': type('unknown').describe(
    'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
  ),
  'is_deleted?': type('boolean').describe('Indicates whether the subscription has been deleted'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'assigned_user_id?': type('string').describe(
    'The hashed id of the user the subscription is assigned to; empty if none',
  ),
  'company_id?': type('string').describe(
    'The hashed id of the company the subscription belongs to',
  ),
  'group_id?': type('string').describe(
    'The hashed id of the group settings applied to clients who subscribe',
  ),
  'name?': type('string').describe('The name of the subscription, shown in the billing portal'),
  'optional_product_ids?': type('string').describe(
    'A comma separated list of the hashed ids of optional one-off products',
  ),
  'optional_recurring_product_ids?': type('string').describe(
    'A comma separated list of the hashed ids of optional recurring products',
  ),
  'plan_map?': type('string').describe('Deprecated, always an empty string'),
  'price?': type('number').describe(
    'The price charged in the billing portal when no promo code is applied',
  ),
  'product_ids?': type('string').describe(
    'A comma separated list of the hashed ids of one-off products',
  ),
  'promo_price?': type('number').describe(
    'The price charged in the billing portal once the promo_code is entered',
  ),
  'purchase_page?': type('string').describe('The client portal URL to purchase the subscription'),
  'recurring_product_ids?': type('string').describe(
    'A comma separated list of the hashed ids of recurring products',
  ),
  'registration_required?': type('boolean').describe(
    'Whether clients have to register before purchasing',
  ),
  'remaining_cycles?': type('number.integer').describe(
    'The number of billing cycles, -1 for endless',
  ),
  'steps?': type('string').describe(
    'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
  ),
  'use_inventory_management?': type('boolean').describe(
    'Whether the billing portal checks product stock and blocks products that are out of stock',
  ),
})

export type Subscription = typeof SubscriptionSchema.infer

export const SystemLogSchema = type({
  'id?': type('string').describe('The account hashed id'),
  'user_id?': type('string').describe('The user_id hashed id'),
  'client_id?': type('string').describe('The client_id hashed id'),
  'event_id?': type('number.integer').describe('The Log Type ID'),
  'category_id?': type('number.integer').describe('The Category Type ID'),
  'type_id?': type('number.integer').describe('The Type Type ID'),
  'log?': type('unknown | unknown[] | string').describe(
    'The log entry: an object, or a string for plain messages',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'company_id?': type('string').describe('The hashed id of the company the log entry belongs to'),
})

export type SystemLog = typeof SystemLogSchema.infer

export const CompanySchema = type({
  'id?': type('string').describe('The unique hashed identifier for the company'),
  'size_id?': type('string').describe(
    "The unique identifier representing the company's size category",
  ),
  'industry_id?': type('string').describe(
    "The unique identifier representing the company's industry category",
  ),
  'slack_webhook_url?': type('string').describe(
    "The URL for the company's Slack webhook notifications",
  ),
  'google_analytics_key?': type('string').describe("The company's Google Analytics tracking ID"),
  'portal_mode?': type('string').describe(
    'The mode determining how client-facing URLs are structured (e.g., subdomain, domain, or iframe)',
  ),
  'subdomain?': type('string').describe(
    "The subdomain prefix for the company's domain (e.g., 'acme' in acme.domain.com)",
  ),
  'portal_domain?': type('string').describe(
    'The fully qualified domain used for client-facing URLs',
  ),
  'enabled_tax_rates?': type('number.integer').describe('The number of tax rates used per entity'),
  'fill_products?': type('boolean').describe(
    'A flag determining whether to auto-fill product descriptions based on the product key',
  ),
  'convert_products?': type('boolean').describe(
    'A flag determining whether to convert products between different types or units',
  ),
  'update_products?': type('boolean').describe(
    'A flag determining whether to update product descriptions when the description changes',
  ),
  'show_product_details?': type('boolean').describe(
    'A flag determining whether to display product details in the user interface',
  ),
  'show_product_cost?': type('boolean').describe(
    'A flag determining whether to display product cost is shown in the user interface',
  ),
  'custom_fields?': type({}).describe(
    'A mapping of custom fields for various objects within the company\n\n**note** \nThe custom fields object is formatted as follows\n\n  key : value\n  entity(integer) : label|type\n\n  for example:\n  "company1": "Number|single_line_text",\n\n  This defines the first company custom field, with label Number which has a custom field type of a single text line\n\n  Supported entity types\n\n  invoice\n  product\n  client\n  contact\n  task\n  user\n  project\n  vendor \n  expense\n  payment     \n\n  Supported input types values\n\n  single_line_text\n  date\n  switch\n\n  For text areas, you only need to supply the label ie "TextArea", the | and type values are not required.\n  For the dropdown the data format is as follows:\n\n  label|your,drop,down,values,in,comma,separated,format\n',
  ),
  'enable_product_cost?': type('boolean').describe(
    'A flag determining whether to show or hide the product cost field in the user interface',
  ),
  'enable_product_quantity?': type('boolean').describe(
    'A flag determining whether to show or hide the product quantity field in the user interface',
  ),
  'default_quantity?': type('boolean').describe(
    'A flag determining whether to use a default quantity for products',
  ),
  'custom_surcharge_taxes1?': type('boolean').describe(
    'A flag determining whether to apply taxes on custom surcharge amounts for the first custom surcharge field',
  ),
  'custom_surcharge_taxes2?': type('boolean').describe(
    'A flag determining whether to apply taxes on custom surcharge amounts for the second custom surcharge field',
  ),
  'custom_surcharge_taxes3?': type('boolean').describe(
    'A flag determining whether to apply taxes on custom surcharge amounts for the third custom surcharge field',
  ),
  'custom_surcharge_taxes4?': type('unknown').describe(
    'A flag determining whether to apply taxes on custom surcharge amounts for the fourth custom',
  ),
  'company_key?': type('string').describe(
    'The static company key hash used to identify the Company',
  ),
  'client_can_register?': type('boolean').describe(
    'A flag determining whether clients can register for the client portal',
  ),
  'enabled_modules?': type('number.integer').describe(
    'Bitmask representation of the modules that are enabled in the application\n\n```\nself::ENTITY_RECURRING_INVOICE => 1,\nself::ENTITY_CREDIT => 2,\nself::ENTITY_QUOTE => 4,\nself::ENTITY_TASK => 8,\nself::ENTITY_EXPENSE => 16,\nself::ENTITY_PROJECT => 32,\nself::ENTITY_VENDOR => 64,\nself::ENTITY_TICKET => 128,\nself::ENTITY_PROPOSAL => 256,\nself::ENTITY_RECURRING_EXPENSE => 512,\nself::ENTITY_RECURRING_TASK => 1024,\nself::ENTITY_RECURRING_QUOTE => 2048,\n```\n\nThe default per_page value is 20.\n',
  ),
  'first_day_of_week?': type('string').describe('The first day of the week for the company'),
  'first_month_of_year?': type('string').describe('The first month for the company financial year'),
  'enabled_item_tax_rates?': type('number.integer').describe(
    'The number of tax rates used per item',
  ),
  'is_large?': type('boolean').describe(
    'A flag determining whether the company is considered large',
  ),
  'mark_expenses_invoiceable?': type('boolean').describe(
    'A flag determining whether to mark expenses as invoiceable by default',
  ),
  'mark_expenses_paid?': type('boolean').describe(
    'A flag determining whether to mark expenses as paid by default',
  ),
  'invoice_expense_documents?': type('boolean').describe(
    'A flag determining whether to include expense documents on invoices by default',
  ),
  'auto_start_tasks?': type('boolean').describe(
    'A flag determining whether to auto-start tasks by default',
  ),
  'invoice_task_timelog?': type('boolean').describe(
    'A flag determining whether to include task time logs on invoices by default',
  ),
  'invoice_task_documents?': type('boolean').describe(
    'A flag determining whether to include task documents on invoices by default',
  ),
  'show_tasks_table?': type('boolean').describe(
    'A flag determining whether to show the tasks table on invoices by default',
  ),
  'is_disabled?': type('boolean').describe('A flag determining whether the company is disabled'),
  'default_task_is_date_based?': type('boolean').describe(
    'A flag determining whether to default tasks to be date-based',
  ),
  'enable_product_discount?': type('boolean').describe(
    'A flag determining whether to show or hide the product discount field in the user interface',
  ),
  'calculate_expense_tax_by_amount?': type('boolean').describe(
    'A flag determining whether to calculate expense taxes by amount',
  ),
  'expense_inclusive_taxes?': type('boolean').describe(
    'A flag determining whether to include taxes in the expense amount',
  ),
  'session_timeout?': type('number.integer').describe('The session timeout for the company'),
  'oauth_password_required?': type('boolean').describe(
    'A flag determining whether to require a password for `dangerous` actions when using OAuth',
  ),
  'invoice_task_datelog?': type('boolean').describe(
    'A flag determining whether to include task date logs on invoices by default',
  ),
  'default_password_timeout?': type('number.integer').describe(
    'The default password timeout for the company',
  ),
  'show_task_end_date?': type('boolean').describe(
    'A flag determining whether to show the task end date on invoices by default',
  ),
  'markdown_enabled?': type('boolean').describe(
    'A flag determining whether markdown is enabled for the company',
  ),
  'report_include_drafts?': type('boolean').describe(
    'A flag determining whether to include draft invoices in reports',
  ),
  'client_registration_fields?': type(
    type({
      'key?': type('string').describe(
        'The client or contact field this entry controls, e.g. first_name, email, phone, password, name or address1',
      ),
      'required?': type('boolean').describe('Whether the field must be filled in to register'),
      'visible?': type('boolean').describe('Whether the field is shown on the registration form'),
    }),
  )
    .array()
    .describe(
      'The fields of the client portal registration form, as a list of {key, required, visible} entries',
    ),
  'stop_on_unpaid_recurring?': type('boolean').describe(
    'A flag determining whether to stop recurring invoices when they are unpaid',
  ),
  'use_quote_terms_on_conversion?': type('boolean').describe(
    'A flag determining whether to use quote terms on conversion to an invoice',
  ),
  'enable_applying_payments?': type('boolean').describe(
    'A flag determining whether to enable applying payments to invoices',
  ),
  'track_inventory?': type('boolean').describe(
    'A flag determining whether to track inventory for the company',
  ),
  'inventory_notification_threshold?': type('number.integer').describe(
    'The inventory notification threshold for the company',
  ),
  'stock_notification?': type('boolean').describe(
    'A flag determining whether to send stock notifications for the company',
  ),
  'matomo_url?': type('string').describe('The Matomo URL for the company'),
  'matomo_id?': type('string').describe('The Matomo ID for the company'),
  'enabled_expense_tax_rates?': type('number.integer').describe(
    'The number of tax rates used per expense',
  ),
  'invoice_task_project?': type('boolean').describe(
    'A flag determining whether to include the project on invoices by default',
  ),
  'report_include_deleted?': type('boolean').describe(
    'A flag determining whether to include deleted invoices in reports',
  ),
  'invoice_task_lock?': type('boolean').describe(
    'A flag determining whether to lock tasks when invoiced',
  ),
  'convert_payment_currency?': type('boolean').describe(
    'A flag determining whether to convert the payment currency',
  ),
  'convert_expense_currency?': type('boolean').describe(
    'A flag determining whether to convert the expense currency',
  ),
  'notify_vendor_when_paid?': type('boolean').describe(
    'A flag determining whether to notify the vendor when an expense is paid',
  ),
  'invoice_task_hours?': type('boolean').describe(
    'A flag determining whether to include the task hours on invoices by default',
  ),
  'calculate_taxes?': type('boolean').describe(
    'A flag determining whether to calculate taxes for the company',
  ),
  'tax_data?': type({}).describe('The tax data for the company'),
  'origin_tax_data?': type({}).describe('The origin tax data for the company'),
  'invoice_task_project_header?': type('boolean').describe(
    'A flag determining whether to include the project header on invoices by default',
  ),
  'invoice_task_item_description?': type('boolean').describe(
    'A flag determining whether to include the item description on invoices by default',
  ),
  'expense_mailbox?': type('string').describe('The email address for the expense mailbox'),
  'expense_mailbox_active?': type('boolean').describe('Whether the expense mailbox is active'),
  'inbound_mailbox_allow_company_users?': type('boolean').describe(
    'Whether company users are allowed to use the inbound mailbox',
  ),
  'inbound_mailbox_allow_vendors?': type('boolean').describe(
    'Whether vendors are allowed to use the inbound mailbox',
  ),
  'inbound_mailbox_allow_clients?': type('boolean').describe(
    'Whether clients are allowed to use the inbound mailbox',
  ),
  'inbound_mailbox_allow_unknown?': type('boolean').describe(
    'Whether unknown senders are allowed to use the inbound mailbox',
  ),
  'inbound_mailbox_whitelist?': type('string').describe(
    'Comma-separated list of whitelisted email addresses for the inbound mailbox',
  ),
  'inbound_mailbox_blacklist?': type('string').describe(
    'Comma-separated list of blacklisted email addresses for the inbound mailbox',
  ),
  'smtp_host?': type('string').describe('The SMTP host for sending emails'),
  'smtp_port?': type('number.integer').describe('The SMTP port for sending emails'),
  'smtp_encryption?': type("'tls' | 'ssl' | '' | null").describe(
    'The encryption used for the custom SMTP server, for example tls or ssl; tls is used when it is not set',
  ),
  'smtp_local_domain?': type('string').describe('The local domain for SMTP'),
  'smtp_verify_peer?': type('boolean').describe('Whether to verify the SMTP peer'),
  'e_invoice?': type('unknown').describe('E-invoice settings for the company'),
  'legal_entity_id?': type('number.integer | null').describe(
    "The id of the company's legal entity on the Storecove e-invoicing network, null when the company is not registered",
  ),
  'convert_rate_to_client?': type('boolean').describe(
    'Flag indicating whether to convert rates to the client currency',
  ),
  'enable_shop_api?': type('boolean').describe('Flag indicating whether the shop API is enabled'),
  'markdown_email_enabled?': type('boolean').describe(
    'Flag indicating whether markdown formatting is enabled in emails',
  ),
  'use_comma_as_decimal_place?': type('boolean').describe(
    'Flag indicating whether to use comma as decimal separator instead of period',
  ),
  'settings?': CompanySettingsSchema,
  'archived_at?': type('number.integer').describe('Always 0: companies cannot be archived'),
  'created_at?': type('number.integer').describe(
    'When the company was created, as a Unix timestamp in seconds',
  ),
  'documents?': type(DocumentSchema).array().describe('The documents attached to the company'),
  'enable_modules?': type('boolean').describe('Whether DocuNinja is enabled for the company'),
  'expense_amount_is_pretax?': type('boolean').describe('Deprecated, always true'),
  'google_analytics_url?': type('string').describe('Deprecated, the Google Analytics key'),
  'has_e_invoice_certificate?': type('boolean').describe(
    'Whether an e-invoicing certificate has been uploaded. The certificate itself is never returned',
  ),
  'has_e_invoice_certificate_passphrase?': type('boolean').describe(
    'Whether a passphrase for the e-invoicing certificate is stored. The passphrase itself is never returned',
  ),
  'hide_empty_columns_on_pdf?': type('boolean').describe(
    'Deprecated, always false. The setting is settings.hide_empty_columns_on_pdf',
  ),
  'quickbooks?': type('unknown | null').describe(
    'The QuickBooks Online connection and sync settings without the access and refresh tokens, null when QuickBooks is not connected',
  ),
  'smtp_password?': type('string').describe(
    'Masked as ******** when an SMTP password is set, otherwise an empty string',
  ),
  'smtp_username?': type('string').describe(
    'Masked as ******** when an SMTP username is set, otherwise an empty string',
  ),
  'updated_at?': type('number.integer').describe(
    'When the company was last changed, as a Unix timestamp in seconds',
  ),
  'use_credits_payment?': type('string').describe(
    "Deprecated, always 'always'. The setting is settings.use_credits_payment",
  ),
  'activities?': type(ActivitySchema)
    .array()
    .describe('The activities of the company, returned with include=activities'),
  'bank_integrations?': type(BankIntegrationSchema)
    .array()
    .describe('The bank integrations of the company, returned with include=bank_integrations'),
  'bank_transaction_rules?': type(BankTransactionRuleSchema)
    .array()
    .describe(
      'The bank transaction rules of the company, returned with include=bank_transaction_rules',
    ),
  'bank_transactions?': type(BankTransactionSchema)
    .array()
    .describe('The bank transactions of the company, returned with include=bank_transactions'),
  'clients?': type(ClientSchema)
    .array()
    .describe('The clients of the company, returned with include=clients'),
  'company_gateways?': type(CompanyGatewaySchema)
    .array()
    .describe('The payment gateways of the company, returned with include=company_gateways'),
  'credits?': type(CreditSchema)
    .array()
    .describe('The credits of the company, returned with include=credits'),
  'designs?': type(DesignSchema)
    .array()
    .describe('The designs of the company, returned with include=designs'),
  'expense_categories?': type(ExpenseCategorySchema)
    .array()
    .describe('The expense categories of the company, returned with include=expense_categories'),
  'expenses?': type(ExpenseSchema)
    .array()
    .describe('The expenses of the company, returned with include=expenses'),
  'groups?': type(GroupSettingSchema)
    .array()
    .describe('The group settings of the company, returned with include=groups'),
  'invoices?': type(InvoiceSchema)
    .array()
    .describe('The invoices of the company, returned with include=invoices'),
  'locations?': type(LocationSchema)
    .array()
    .describe('The locations of the company, returned with include=locations'),
  'payment_terms?': type(PaymentTermSchema)
    .array()
    .describe('The payment terms of the company, returned with include=payment_terms'),
  'payments?': type(PaymentSchema)
    .array()
    .describe('The payments of the company, returned with include=payments'),
  'products?': type(ProductSchema)
    .array()
    .describe('The products of the company, returned with include=products'),
  'projects?': type(ProjectSchema)
    .array()
    .describe('The projects of the company, returned with include=projects'),
  'purchase_orders?': type(PurchaseOrderSchema)
    .array()
    .describe('The purchase orders of the company, returned with include=purchase_orders'),
  'quotes?': type(QuoteSchema)
    .array()
    .describe('The quotes of the company, returned with include=quotes'),
  'recurring_expenses?': type(RecurringExpenseSchema)
    .array()
    .describe('The recurring expenses of the company, returned with include=recurring_expenses'),
  'recurring_invoices?': type(RecurringInvoiceSchema)
    .array()
    .describe('The recurring invoices of the company, returned with include=recurring_invoices'),
  'subscriptions?': type(SubscriptionSchema)
    .array()
    .describe('The subscriptions of the company, returned with include=subscriptions'),
  'system_logs?': type(SystemLogSchema)
    .array()
    .describe('The system logs of the company, returned with include=system_logs'),
  'task_schedulers?': type(type({}))
    .array()
    .describe('The task schedulers of the company, returned with include=task_schedulers'),
  'task_statuses?': type(TaskStatusSchema)
    .array()
    .describe('The task statuses of the company, returned with include=task_statuses'),
  'tasks?': type(TaskSchema)
    .array()
    .describe('The tasks of the company, returned with include=tasks'),
  'tax_rates?': type(TaxRateSchema)
    .array()
    .describe('The tax rates of the company, returned with include=tax_rates'),
  'tokens_hashed?': type(CompanyTokenSchema)
    .array()
    .describe(
      'The API tokens of the company with the token masked, returned with include=tokens_hashed',
    ),
  'users?': type(type({}))
    .array()
    .describe('The users of the company, returned with include=users'),
  'vendors?': type(VendorSchema)
    .array()
    .describe('The vendors of the company, returned with include=vendors'),
  'webhooks?': type(WebhookSchema)
    .array()
    .describe('The webhooks of the company, returned with include=webhooks'),
})

export type Company = typeof CompanySchema.infer

export const CompanyLedgerSchema = type({
  'notes?': type('string').describe('The notes which reference this entry of the ledger'),
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The client balance'),
  'adjustment?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount the client balance is adjusted by'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'activity_id?': type('number.integer').describe(
    'The unhashed numeric id of the activity that created the entry',
  ),
  'archived_at?': type('number.integer').describe('Always 0: ledger entries cannot be archived'),
  'credit_id?': type('string').describe(
    'The credit hashed id, present when the entry belongs to a credit',
  ),
  'invoice_id?': type('string').describe(
    'The invoice hashed id, present when the entry belongs to an invoice',
  ),
  'client_id?': type('string').describe(
    'The client hashed id, present when the entry belongs to a client',
  ),
  'payment_id?': type('string').describe(
    'The payment hashed id, present when the entry belongs to a payment',
  ),
})

export type CompanyLedger = typeof CompanyLedgerSchema.infer

export const CompanyRequestSchema = type(CompanySchema)
  .and(
    type({
      'e_invoice_certificate_passphrase?': type('string').describe(
        'The e-invoice certificate passphrase for the company',
      ),
      'e_invoicing_token?': type('string').describe(
        'Authentication token for e-invoicing services',
      ),
    }),
  )
  .describe(
    'The company fields a request can send: the Company fields, plus inputs the API accepts but does not return',
  )

export type CompanyRequest = typeof CompanyRequestSchema.infer

export const PurchaseOrderRequestSchema = type({
  vendor_id: type('string').describe('The hashed ID of the vendor'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Purchase order date'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Due date for the purchase order'),
  'private_notes?': type('string').describe('Private notes for the purchase order'),
  'public_notes?': type('string').describe('Public notes for the purchase order'),
  'custom_value1?': type('string').describe('Custom field value 1'),
  'custom_value2?': type('string').describe('Custom field value 2'),
  'custom_value3?': type('string').describe('Custom field value 3'),
  'custom_value4?': type('string').describe('Custom field value 4'),
  'line_items?': type(
    type({
      'quantity?': 'number',
      'cost?': 'number',
      'product_key?': 'string',
      'notes?': 'string',
      'discount?': 'number',
      'is_amount_discount?': 'boolean',
      'tax_name1?': 'string',
      'tax_rate1?': 'number',
      'tax_name2?': 'string',
      'tax_rate2?': 'number',
      'tax_name3?': 'string',
      'tax_rate3?': 'number',
      'sort_id?': 'string',
      'custom_value1?': 'string',
      'custom_value2?': 'string',
      'custom_value3?': 'string',
      'custom_value4?': 'string',
      'type_id?': 'string',
      'tax_id?': 'string',
    }),
  )
    .array()
    .describe('Array of line items for the purchase order'),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type PurchaseOrderRequest = typeof PurchaseOrderRequestSchema.infer

export const BulkActionSchema = type('number.integer[]')

export type BulkAction = typeof BulkActionSchema.infer

export const TaxRateRequestSchema = type({
  name: type('string').describe('Unique among active tax rates in the authenticated company.'),
  rate: 'number',
})

export type TaxRateRequest = typeof TaxRateRequestSchema.infer

export const AccountSchema = type({
  'id?': type('string').describe('The account hashed id'),
  'account_sms_verified?': type('boolean').describe(
    'Whether the account phone number has been verified by SMS',
  ),
  'archived_at?': type('number.integer').describe('Always 0: accounts cannot be archived'),
  'can_trial?': type('boolean').describe(
    'Whether the account can still start a free trial: it is less than 14 days old and has never had a plan or trial',
  ),
  'current_version?': type('string').describe('The version of Invoice Ninja this server runs'),
  'debug_enabled?': type('boolean').describe('Whether debug mode is enabled on this server'),
  'default_company_id?': type('string').describe(
    'The hashed id of the company the account opens by default',
  ),
  'default_url?': type('string').describe(
    'The base URL of this Invoice Ninja installation (APP_URL)',
  ),
  'disable_auto_update?': type('boolean').describe(
    'Whether automatic self-updates are disabled on this server',
  ),
  'docuninja_num_users?': type('number.integer').describe(
    'The number of DocuNinja users included in the plan',
  ),
  'e_invoice_quota?': type('number.integer').describe(
    'The number of e-invoices the account can still send through the e-invoicing network',
  ),
  'email_quota?': type('number.integer').describe(
    'The number of emails the account may send per day, 0 when the account is flagged',
  ),
  'emails_sent?': type('number.integer').describe(
    'The number of emails the account has sent today',
  ),
  'has_iap_plan?': type('boolean').describe(
    'Whether the account pays for its plan through an in-app purchase (App Store or Google Play)',
  ),
  'hosted_client_count?': type('number.integer').describe(
    'The maximum number of clients allowed on the hosted plan',
  ),
  'hosted_company_count?': type('number.integer').describe(
    'The maximum number of companies allowed on the hosted plan',
  ),
  'is_docker?': type('boolean').describe(
    'Whether this server runs the official Docker image (IS_DOCKER is set)',
  ),
  'is_hosted?': type('boolean').describe(
    'Whether this is the hosted platform rather than a self-hosted installation',
  ),
  'is_migrated?': type('boolean').describe(
    'Whether the account was migrated from Invoice Ninja v4. Migrated accounts get no trial days',
  ),
  'is_premium?': type('boolean').describe(
    'Hosted only: whether the account is on a paid plan, not in a trial and more than a month old. Always false on self-hosted installations',
  ),
  'is_scheduler_running?': type('boolean').describe(
    'Whether the cron scheduler has run on this server. Always true on the hosted platform',
  ),
  'key?': type('string').describe(
    'A random 32 character key generated when the account is created',
  ),
  'latest_version?': type('string').describe('The latest released version of Invoice Ninja'),
  'nordigen_enabled?': type('boolean').describe(
    'Whether the server is configured for Nordigen (GoCardless) bank integrations',
  ),
  'num_users?': type('number.integer').describe('The number of users included in the plan'),
  'payment_id?': type('string').describe(
    'The hashed id of the payment for the current plan, an empty string when there is none',
  ),
  'plan?': type('string').describe(
    'The active plan, for example pro or enterprise, an empty string when there is no plan or it has expired',
  ),
  'plan_expires?': type('string').describe(
    'The date the plan expires (YYYY-MM-DD), an empty string when not set',
  ),
  'plan_paid?': type('string').describe(
    'The date the current plan term was paid (YYYY-MM-DD), an empty string when not set',
  ),
  'plan_price?': type('number').describe(
    'The price of the hosted plan per plan_term (month or year); 0 when there is no paid plan',
  ),
  'plan_started?': type('string').describe(
    'The date the plan started (YYYY-MM-DD), an empty string when not set',
  ),
  'plan_term?': type('string').describe('The billing term of the plan, month or year'),
  'referral_code?': type('string').describe(
    'The referral code the account signed up with (the rc parameter), an empty string when none',
  ),
  'report_errors?': type('boolean').describe('Whether errors are reported to Invoice Ninja'),
  'set_react_as_default_ap?': type('boolean').describe(
    'Whether the React app is the default web app',
  ),
  'tax_api_enabled?': type('boolean').describe(
    'Whether the server is configured for the Zip-Tax sales tax API',
  ),
  'trial_days_left?': type('number.integer').describe(
    'The number of days left in the trial, always 0 on the hosted platform',
  ),
  'trial_plan?': type('string').describe(
    'The plan being trialled, for example pro or enterprise, an empty string when there is no trial',
  ),
  'trial_started?': type('string').describe(
    'The date the trial started (YYYY-MM-DD), an empty string when not set',
  ),
  'updated_at?': type('number.integer').describe(
    'When the account was last changed, as a Unix timestamp in seconds',
  ),
  'upload_extensions?': type('string').describe(
    'A comma separated list of the file extensions that can be uploaded as documents',
  ),
  'user_agent?': type('string').describe(
    'The user agent of the browser the account was created with',
  ),
  'utm_content?': type('string').describe('The utm_content campaign parameter recorded at sign up'),
  'utm_medium?': type('string').describe('The utm_medium campaign parameter recorded at sign up'),
  'utm_source?': type('string').describe('The utm_source campaign parameter recorded at sign up'),
  'utm_term?': type('string').describe('The utm_term campaign parameter recorded at sign up'),
})

export type Account = typeof AccountSchema.infer

export const ClientContactRequestSchema = type({
  'first_name?': type('string').describe('The first name of the contact'),
  'last_name?': type('string').describe('The last name of the contact'),
  'phone?': type('string').describe('The phone number of the contact'),
  'custom_value1?': type('string').describe('A Custom field value'),
  'custom_value2?': type('string').describe('A Custom field value'),
  'custom_value3?': type('string').describe('A Custom field value'),
  'custom_value4?': type('string').describe('A Custom field value'),
  'email?': type('string').describe('The email of the contact'),
  'password?': type('string').describe('The hashed password of the contact'),
  'send_email?': type('boolean').describe(
    'Boolean flag that determines if this contact should receive emails',
  ),
  'cc_only?': type('boolean').describe(
    'When true this contact is only included as a CC recipient on outgoing emails and is not addressed directly.',
  ),
  'can_sign?': type('boolean').describe(
    'When true this contact is permitted to electronically sign invitations.',
  ),
})

export type ClientContactRequest = typeof ClientContactRequestSchema.infer

export const ClientRequestSchema = type({
  'id?': type('string').describe('The unique identifier of the client'),
  'contacts?': type(ClientContactRequestSchema)
    .array()
    .describe('A list of contacts associated with the client'),
  'name?': type('string').describe('The name of the client company or organization'),
  'website?': type('string').describe('The website URL of the client company or organization'),
  'private_notes?': type('string').describe(
    'Notes that are only visible to the user who created the client',
  ),
  'industry_id?': type('number').describe(
    'The unique identifier of the industry the client operates in',
  ),
  'size_id?': type('number').describe(
    'The unique identifier for the size category of the client company or organization',
  ),
  'address1?': type('string').describe("First line of the client's address"),
  'address2?': type('string').describe("Second line of the client's address, if needed"),
  'city?': type('string').describe('The city the client is located in'),
  'state?': type('string').describe('The state, province, or locality the client is located in'),
  'postal_code?': type('string').describe('The postal code or ZIP code of the client'),
  'phone?': type('string').describe("The client's phone number"),
  'country_id?': CountryTypeSchema.describe(
    "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
  ),
  'custom_value1?': type('string').describe('A custom field for storing additional information'),
  'custom_value2?': type('string').describe('A custom field for storing additional information'),
  'custom_value3?': type('string').describe('A custom field for storing additional information'),
  'custom_value4?': type('string').describe('A custom field for storing additional information'),
  'vat_number?': type('string').describe(
    "The client's VAT (Value Added Tax) number, if applicable",
  ),
  'id_number?': type('string').describe(
    'A unique identification number for the client, such as a tax ID or business registration number',
  ),
  'number?': type('string').describe(
    'A system-assigned unique number for the client, typically used for invoicing purposes',
  ),
  'shipping_address1?': type('string').describe("First line of the client's shipping address"),
  'shipping_address2?': type('string').describe(
    "Second line of the client's shipping address, if needed",
  ),
  'shipping_city?': type('string').describe("The city of the client's shipping address"),
  'shipping_state?': type('string').describe(
    "The state, province, or locality of the client's shipping address",
  ),
  'shipping_postal_code?': type('string').describe(
    "The postal code or ZIP code of the client's shipping address",
  ),
  'shipping_country_id?': type('number.integer').describe(
    "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
  ),
  'is_deleted?': type('boolean').describe(
    'A boolean value indicating whether the client has been deleted or not',
  ),
  'group_settings_id?': type('string').describe('The group settings assigned to the client'),
  'routing_id?': type('string').describe('The routing address id for e-invoicing for this client'),
  'is_tax_exempt?': type('boolean').describe(
    'Flag which defines if the client is exempt from taxes',
  ),
  'has_valid_vat_number?': type('boolean').describe(
    'Flag which defines if the client has a valid VAT number',
  ),
  'classification?': type('string').describe('The classification of the client'),
  'settings?': ClientSettingsSchema,
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type ClientRequest = typeof ClientRequestSchema.infer

export const ChartDateRequestSchema = type({
  'date_range?':
    "'last7_days' | 'last30_days' | 'last365_days' | 'this_month' | 'last_month' | 'this_quarter' | 'last_quarter' | 'this_year' | 'last_year' | 'all_time' | 'custom'",
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'include_drafts?': 'boolean',
})

export type ChartDateRequest = typeof ChartDateRequestSchema.infer

export const GenericBulkActionSchema = type({
  'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
  'ids?': type(type('string').describe('string array of client hashed ids')).array(),
})

export type GenericBulkAction = typeof GenericBulkActionSchema.infer

export const CreditInvitationRequestSchema = type({
  'id?': type('string').describe('The entity invitation hashed id'),
  client_contact_id: type('string').describe('The client contact hashed id'),
  'key?': type('string').describe('The invitation key'),
  'link?': type('string').describe('The invitation link'),
  'sent_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The invitation sent date'),
  'viewed_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The invitation viewed date'),
  'opened_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The invitation opened date'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'email_error?': type('string').describe('The email error'),
  'email_status?': type('string').describe('The email status'),
})

export type CreditInvitationRequest = typeof CreditInvitationRequestSchema.infer

export const TagSchema = type({
  id: type('string').describe('The hashed tag id'),
  entity_type: type
    .enumerated(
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
    )
    .describe('The fully qualified class name this tag may be assigned to'),
  name: type('string')
    .and(/^[^,]+$/)
    .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
    .describe(
      'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
    ),
  color: type(type('string').and(/^#(?:[0-9a-fA-F]{3}){1,2}$/))
    .or('null')
    .describe('The tag color as a 3 or 6 digit hex value, or null when unset'),
  is_deleted: type('boolean').describe('A boolean flag determining if the tag has been deleted'),
  'created_at?': type('number.integer').describe('Timestamp'),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
})

export type Tag = typeof TagSchema.infer

export const TagRequestSchema = type({
  entity_type: type
    .enumerated(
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
    )
    .describe('Required on create. Immutable after creation.'),
  name: type('string')
    .and(/^[^,]+$/)
    .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
    .describe(
      'The tag name. Commas are not allowed. Unique per company and entity type, including archived tags.',
    ),
  'color?': type(type('string').and(/^#(?:[0-9a-fA-F]{3}){1,2}$/))
    .or('null')
    .describe('The tag color as a 3 or 6 digit hex value, or null to clear it.'),
})

export type TagRequest = typeof TagRequestSchema.infer

export const TagBulkActionSchema = type({
  ids: type('string[]').describe('Array of hashed tag IDs to action'),
  'action?': type("'archive' | 'restore' | 'delete'").describe(
    'Bulk action to perform. May be supplied in the query string or request body.',
  ),
})

export type TagBulkAction = typeof TagBulkActionSchema.infer

export const ProjectBurnupRequestSchema = type({
  'date_range?': 'unknown',
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'include_drafts?': 'boolean',
  'bucket_type?': "'daily' | 'weekly' | 'monthly'",
})

export type ProjectBurnupRequest = typeof ProjectBurnupRequestSchema.infer

export const RecurringInvoiceRequestSchema = type({
  client_id: type('string').describe('The hashed ID of the client'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Recurring invoice date'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Due date for the recurring invoice'),
  frequency_id: type('string').describe('Frequency ID for recurring invoice'),
  'remaining_cycles?': type('string').describe('Number of remaining cycles'),
  'private_notes?': type('string').describe('Private notes for the recurring invoice'),
  'public_notes?': type('string').describe('Public notes for the recurring invoice'),
  'custom_value1?': type('string').describe('Custom field value 1'),
  'custom_value2?': type('string').describe('Custom field value 2'),
  'custom_value3?': type('string').describe('Custom field value 3'),
  'custom_value4?': type('string').describe('Custom field value 4'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the invoice'),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type RecurringInvoiceRequest = typeof RecurringInvoiceRequestSchema.infer

export const PaymentRequestSchema = type({
  'category_id?': type('string').describe('The unique identifier of the payment category'),
  'idempotency_key?': type('string').describe('Unique key to ensure idempotent payment processing'),
  'client_id?': type('string').describe('The client hashed id'),
  'client_contact_id?': type('string').describe('The client contact hashed id'),
  'user_id?': type('string').describe('The user hashed id'),
  'type_id?': PaymentTypeSchema,
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Payment date'),
  'transaction_reference?': type('string').describe(
    'The transaction reference as defined by the payment gateway',
  ),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  'private_notes?': type('string').describe('The private notes of the payment'),
  'amount?': type('number').describe('The amount of this payment'),
  'invoices?': type(InvoicePaymentableSchema).array().describe(''),
  'credits?': type(CreditPaymentableSchema).array().describe(''),
  'number?': type('string').describe(
    'The payment number - is a unique alpha numeric number per payment per company',
  ),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type PaymentRequest = typeof PaymentRequestSchema.infer

export const RecurringQuoteSchema = type({
  'id?': type('string').describe('The hashed id of the recurring quote'),
  'user_id?': type('string').describe('The user hashed id'),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  'client_id?': type('string').describe('The client hashed id'),
  'status_id?': type('string').describe('The quote status variable'),
  'frequency_id?': type('string').describe('The recurring quote frequency'),
  'remaining_cycles?': type('number.integer').describe('The number of quotes left to be generated'),
  'number?': type('string').describe(
    'The recurringquote number - is a unique alpha numeric number per quote per company',
  ),
  'po_number?': type('string').describe('The purchase order associated with this recurring quote'),
  'terms?': type('string').describe('The quote terms'),
  'public_notes?': type('string').describe('The public notes of the quote'),
  'private_notes?': type('string').describe('The private notes of the quote'),
  'footer?': type('string').describe('The quote footer notes'),
  'custom_value1?': type('string').describe('A custom field value'),
  'custom_value2?': type('string').describe('A custom field value'),
  'custom_value3?': type('string').describe('A custom field value'),
  'custom_value4?': type('string').describe('A custom field value'),
  'tax_name1?': type('string').describe('The tax name'),
  'tax_name2?': type('string').describe('The tax name'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_name3?': type('string').describe('The tax name'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'total_taxes?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total taxes for the quote'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the quote'),
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The quote amount'),
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The quote balance'),
  'paid_to_date?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount paid on the quote to date'),
  'discount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The quote discount, can be an amount or a percentage'),
  'partial?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The deposit/partial amount'),
  'is_amount_discount?': type('boolean').describe(
    'Flag determining if the discount is an amount or a percentage',
  ),
  'is_deleted?': type('boolean').describe('Defines if the quote has been deleted'),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Defines the type of taxes used as either inclusive or exclusive',
  ),
  'date?': type('string').describe('The date of the recurring quote, an empty string when not set'),
  'last_sent_date?': type('string').describe(
    'The date the last quote was generated and sent, an empty string when not set',
  ),
  'next_send_date?': type('string').describe(
    'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
  ),
  'partial_due_date?': type('string').describe(
    'The due date for the deposit/partial amount, an empty string when not set',
  ),
  'due_date?': type('string').describe(
    'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
  ),
  'updated_at?': type('number.integer').describe('Timestamp'),
  'archived_at?': type('number.integer').describe('Timestamp'),
  'custom_surcharge1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('First Custom Surcharge'),
  'custom_surcharge2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Second Custom Surcharge'),
  'custom_surcharge3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Third Custom Surcharge'),
  'custom_surcharge4?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fourth Custom Surcharge'),
  'custom_surcharge_tax1?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax2?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax3?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax4?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'auto_bill?': type('string').describe(
    "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
  ),
  'auto_bill_enabled?': type('boolean').describe('True when auto_bill is always or optout'),
  'created_at?': type('number.integer').describe(
    'When the recurring quote was created, as a Unix timestamp in seconds',
  ),
  'design_id?': type('string').describe(
    'The hashed id of the design used to render the quotes this recurring quote generates',
  ),
  'documents?': type(DocumentSchema)
    .array()
    .describe('The documents attached to the recurring quote'),
  'due_date_days?': type('string').describe(
    "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
  ),
  'entity_type?': type('string').describe('The type of the record, always "recurringQuote"'),
  'exchange_rate?': type('number').describe(
    'The exchange rate between the client currency and the company currency',
  ),
  'has_expenses?': type('boolean').describe(
    'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
  ),
  'has_tasks?': type('boolean').describe(
    'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
  ),
  'invitations?': type(type({})).array().describe('The invitations of the recurring quote'),
  'project_id?': type('string').describe(
    'The hashed id of the project the recurring quote belongs to; empty if none',
  ),
  'recurring_dates?': type(type({})).array().describe('The upcoming dates quotes are generated on'),
  'subscription_id?': type('string').describe(
    'The hashed id of the subscription that created the recurring quote',
  ),
  'vendor_id?': type('string').describe(
    'The hashed id of the vendor linked to the recurring quote; empty if none',
  ),
})

export type RecurringQuote = typeof RecurringQuoteSchema.infer

export const ProjectRequestSchema = type({
  name: type('string').describe('Project name'),
  client_id: type('string').describe('The hashed ID of the client'),
  'description?': type('string').describe('Project description'),
  'budgeted_hours?': type('number').describe('Budgeted hours for the project'),
  'task_rate?': type('number').describe('Hourly rate for tasks in this project'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Due date for the project'),
  'custom_value1?': type('string').describe('Custom field value 1'),
  'custom_value2?': type('string').describe('Custom field value 2'),
  'custom_value3?': type('string').describe('Custom field value 3'),
  'custom_value4?': type('string').describe('Custom field value 4'),
  'is_deleted?': type('boolean').describe('Whether the project is deleted'),
  'archived_at?': type('number.integer').describe('Timestamp when project was archived'),
  'color?': type('string').describe('Project color for UI display'),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type ProjectRequest = typeof ProjectRequestSchema.infer

export const ProductBulkActionSchema = type({
  action: type('string').describe(
    'The action to perform ie. archive / restore / delete / set_tax_id',
  ),
  ids: type(type('string').describe('string array of client hashed ids')).array(),
  'tax_id?': type('string').describe(
    "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
  ),
})

export type ProductBulkAction = typeof ProductBulkActionSchema.infer

export const FillableInvoiceSchema = type({
  'assigned_user_id?': type('string').describe("The assigned user's hashed ID"),
  'client_id?': type('string').describe("The client's hashed ID"),
  'number?': type('string').describe(
    'The unique alphanumeric invoice number for each invoice per company',
  ),
  'po_number?': type('string').describe('The purchase order number associated with the invoice'),
  'terms?': type('string').describe('The terms and conditions for the invoice'),
  'public_notes?': type('string').describe('Public notes visible to the client on the invoice'),
  'private_notes?': type('string').describe('Private notes for internal use only'),
  'footer?': type('string').describe('The footer text displayed on the invoice'),
  'custom_value1?': type('string').describe('First custom value for additional information'),
  'custom_value2?': type('string').describe('Second custom value for additional information'),
  'custom_value3?': type('string').describe('Third custom value for additional information'),
  'custom_value4?': type('string').describe('Fourth custom value for additional information'),
  'tax_name1?': type('string').describe('Name of the first tax applied to the invoice'),
  'tax_name2?': type('string').describe('Name of the second tax applied to the invoice'),
  'tax_rate1?': type('number').describe('Rate of the first tax applied to the invoice'),
  'tax_rate2?': type('number').describe('Rate of the second tax applied to the invoice'),
  'tax_name3?': type('string').describe('Name of the third tax applied to the invoice'),
  'tax_rate3?': type('number').describe('Rate of the third tax applied to the invoice'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the invoice'),
  'discount?': type('number').describe('The discount applied to the invoice'),
  'partial?': type('number').describe('The partial amount applied to the invoice'),
  'is_amount_discount?': type('boolean').describe(
    'Indicates whether the discount applied is a fixed amount or a percentage',
  ),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Indicates whether the tax rates applied to the invoice are inclusive or exclusive',
  ),
  'date?': type('string').describe('The date the invoice was issued'),
  'partial_due_date?': type('string').describe('The due date for the partial payment'),
  'due_date?': type('string').describe('The due date for the invoice'),
  'custom_surcharge1?': type('number').describe('First custom surcharge applied to the invoice'),
  'custom_surcharge2?': type('number').describe('Second custom surcharge applied to the invoice'),
  'custom_surcharge3?': type('number').describe('Third custom surcharge applied to the invoice'),
  'custom_surcharge4?': type('number').describe('Fourth custom surcharge applied to the invoice'),
})

export type FillableInvoice = typeof FillableInvoiceSchema.infer

export const CreditRequestSchema = type({
  'user_id?': type('string').describe('The user hashed id'),
  'assigned_user_id?': type('string').describe('The assigned user hashed id'),
  client_id: type('string').describe('The client hashed id'),
  'number?': type('string').describe(
    'The credit number - is a unique alpha numeric number per credit per company',
  ),
  'po_number?': type('string').describe('The purchase order associated with this credit'),
  'terms?': type('string').describe('The credit terms'),
  'public_notes?': type('string').describe('The public notes of the credit'),
  'private_notes?': type('string').describe('The private notes of the credit'),
  'footer?': type('string').describe('The credit footer notes'),
  'custom_value1?': type('string').describe('A custom field value'),
  'custom_value2?': type('string').describe('A custom field value'),
  'custom_value3?': type('string').describe('A custom field value'),
  'custom_value4?': type('string').describe('A custom field value'),
  'tax_name1?': type('string').describe('The tax name'),
  'tax_name2?': type('string').describe('The tax name'),
  'tax_rate1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_rate2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'tax_name3?': type('string').describe('The tax name'),
  'tax_rate3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The tax rate'),
  'line_items?': type(InvoiceItemSchema)
    .array()
    .describe('An array of objects which define the line items of the credit'),
  'invitations?': type(CreditInvitationRequestSchema)
    .array()
    .describe('An array of objects which define the invitations of the credit'),
  'discount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The credit discount, can be an amount or a percentage'),
  'partial?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The deposit/partial amount'),
  'is_amount_discount?': type('boolean').describe(
    'Flag determining if the discount is an amount or a percentage',
  ),
  'uses_inclusive_taxes?': type('boolean').describe(
    'Defines the type of taxes used as either inclusive or exclusive',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The credit Date'),
  'partial_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The due date for the deposit/partial amount'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The due date of the credit'),
  'custom_surcharge1?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('First Custom Surcharge'),
  'custom_surcharge2?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Second Custom Surcharge'),
  'custom_surcharge3?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Third Custom Surcharge'),
  'custom_surcharge4?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fourth Custom Surcharge'),
  'custom_surcharge_tax1?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax2?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax3?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'custom_surcharge_tax4?': type('boolean').describe(
    'Toggles charging taxes on custom surcharge amounts',
  ),
  'project_id?': type('string').describe('The project associated with this credit'),
  'tags?': type('string[]').describe(
    'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
  ),
})

export type CreditRequest = typeof CreditRequestSchema.infer

export const UserRefSchema = type({
  'id?': type('string').describe('The hashed id of the user'),
  'first_name?': type('string').describe('The first name of the user'),
  'last_name?': type('string').describe('The last name of the user'),
  'email?': type('string').describe('The users email address'),
  'phone?': type('string').describe('The users phone number'),
  'signature?': type('string').describe('The users sign off signature'),
  'oauth_provider_id?': type('string').describe('The oauth entity id'),
  'language_id?': type('string').describe('The language id of the user'),
  'verified_phone_number?': type('boolean').describe(
    'Boolean flag if the user has their phone verified. Required to settings up 2FA',
  ),
  'has_password?': type('boolean').describe('Boolean flag determining if the user has a password'),
  'last_confirmed_email_address?': type('string').describe(
    'The last confirmed email address of the user',
  ),
  'custom_value1?': type('string').describe('A custom value'),
  'custom_value2?': type('string').describe('A custom value'),
  'custom_value3?': type('string').describe('A custom value'),
  'custom_value4?': type('string').describe('A custom value'),
  'is_deleted?': type('boolean').describe('Boolean flag determining if the user has been deleted'),
  'google_2fa_secret?': type('boolean').describe(
    'Whether the user has two factor authentication enabled',
  ),
  'passkey_enabled?': type('boolean').describe(
    'Boolean flag if passkey auth is enabled for this user',
  ),
  'passkey_count?': type('number.integer').describe(
    'The number of registered passkeys for this user',
  ),
  'oauth_user_token?': type('string').describe(
    'Masked as *** when an OAuth token is stored, otherwise an empty string',
  ),
  'user_logged_in_notification?': type('boolean').describe(
    'Flag indicating whether to send login notifications',
  ),
  'archived_at?': type('number.integer').describe(
    'When the user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'company_user?': type('unknown').describe(
    'The company user of the user in the current company, returned with include=company_user',
  ),
  'created_at?': type('number.integer').describe(
    'When the user was created, as a Unix timestamp in seconds',
  ),
  'email_verified_at?': type('number.integer | null').describe(
    'When the user verified their email address, as a Unix timestamp in seconds; null when not verified',
  ),
  'last_login?': type('number.integer').describe(
    'When the user last logged in, as a Unix timestamp in seconds; 0 when never',
  ),
  'referral_code?': type('string').describe(
    'The code that new accounts sign up with to be counted as referred by this user',
  ),
  'referral_meta?': type('unknown').describe(
    'The number of accounts the user referred, by plan: free, pro and enterprise',
  ),
  'settings?': type('unknown').describe(
    "The user's settings, currently calendar_connection with the status and email of the connected calendar",
  ),
  'updated_at?': type('number.integer').describe(
    'When the user was last changed, as a Unix timestamp in seconds',
  ),
})

export type UserRef = typeof UserRefSchema.infer

export const UserRequestSchema = type(UserSchema)
  .and(
    type({
      'avatar?': type('string').describe('The users avatar'),
      'accepted_terms_version?': type('string').describe(
        'The version of the invoice ninja terms that has been accepted by the user',
      ),
      'oauth_user_id?': type('string').describe('The provider id of the oauth entity'),
    }),
  )
  .describe(
    'The user fields a request can send: the User fields, plus inputs the API accepts but does not return',
  )

export type UserRequest = typeof UserRequestSchema.infer

export const CompanyUserSchema = type({
  'permissions?': type('string').describe(
    'The user permissions for this company in a comma separated list',
  ),
  'settings?': type({}).describe(
    'Settings that are used for the flutter applications to store user preferences / metadata',
  ),
  'react_settings?': type({}).describe('Dedicated settings object for the react web application'),
  'flutter_settings?': type({}).describe(
    'Dedicated settings object for the flutter applications, updated with PUT /api/v1/company_users/{user}/flutter_settings',
  ),
  'is_owner?': type('boolean').describe('Determines whether the user owns this company'),
  'is_admin?': type('boolean').describe('Determines whether the user is the admin of this company'),
  'is_locked?': type('boolean').describe(
    'Determines whether the users access to this company has been locked',
  ),
  'updated_at?': type('number.integer').describe(
    'The last time the record was modified, format Unix Timestamp',
  ),
  'account?': AccountSchema,
  'company?': CompanySchema,
  'user?': UserRefSchema,
  'token?': CompanyTokenSchema,
  'archived_at?': type('number.integer').describe(
    'When the company user was archived, as a Unix timestamp in seconds; 0 when it is not archived',
  ),
  'created_at?': type('number.integer').describe(
    'When the company user was created, as a Unix timestamp in seconds',
  ),
  'ninja_portal_url?': type('string').describe('The URL of the Invoice Ninja account portal'),
  'notifications?': type('unknown').describe(
    'The notification preferences of the user in this company',
  ),
  'permissions_updated_at?': type('number.integer').describe(
    "When the user's permissions in this company were last changed, as a Unix timestamp in seconds",
  ),
})

export type CompanyUser = typeof CompanyUserSchema.infer

export const ExpenseRequestSchema = type(ExpenseSchema)
  .and(
    type({
      'purchase_order_id?': type('string').describe(
        'The unique identifier of the associated purchase order',
      ),
    }),
  )
  .describe(
    'The expense fields a request can send: the Expense fields, plus inputs the API accepts but does not return',
  )

export type ExpenseRequest = typeof ExpenseRequestSchema.infer

export const InvoicePaymentScheduleRequestSchema = type({
  next_run: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'frequency_id?': type('number.integer').describe(
    'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
  ),
  'remaining_cycles?': type('number.integer').describe('Required with frequency_id.'),
  'parameters?': type({
    'auto_bill?': 'boolean',
    'schedule?': type(
      type({
        id: 'number.integer',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        amount: 'number',
        is_amount: 'boolean',
      }),
    ).array(),
  }),
  'schedule?': type(
    type({
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      amount: 'number',
      is_amount: 'boolean',
    }),
  )
    .array()
    .describe(
      'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
    ),
}).describe(
  'Supply frequency_id with remaining_cycles, or explicit schedule entries. The server supplies parameters.invoice_id from the route and normalizes the schedule.',
)

export type InvoicePaymentScheduleRequest = typeof InvoicePaymentScheduleRequestSchema.infer

export const TaskSortRequestSchema = type({
  'status_ids?': type('string[]').describe(
    'Hashed task status ids in their new order; each status gets its position as status_order',
  ),
  task_ids: type({ '[string]': 'string[]' }).describe(
    'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
  ),
})

export type TaskSortRequest = typeof TaskSortRequestSchema.infer

export const RecurringExpenseRequestSchema = type(RecurringExpenseSchema)
  .and(
    type({
      'next_send_date_client?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The next scheduled send date for the client'),
    }),
  )
  .describe(
    'The recurring expense fields a request can send: the RecurringExpense fields, plus inputs the API accepts but does not return',
  )

export type RecurringExpenseRequest = typeof RecurringExpenseRequestSchema.infer

export const DocumentUpdateRequestSchema = type({ 'name?': 'string', 'is_public?': 'boolean' })

export type DocumentUpdateRequest = typeof DocumentUpdateRequestSchema.infer

export const EntityEmailHistoryRequestSchema = type({
  entity: "'invoice' | 'quote' | 'credit' | 'recurring_invoice' | 'purchase_order'",
  entity_id: type('string').describe('Entity hashed ID belonging to the authenticated company.'),
})

export type EntityEmailHistoryRequest = typeof EntityEmailHistoryRequestSchema.infer

export const XAPISECRETParamsSchema = type('string')
export const XRequestedWithParamsSchema = type('string')
export const XAPITOKENParamsSchema = type('string')
export const XAPIPASSWORDParamsSchema = type('string')
export const BankIntegrationIncludeParamsSchema = type('string')
export const ClientIncludeParamsSchema = type('string')
export const ActivityIncludeParamsSchema = type('string')
export const LoginIncludeParamsSchema = type('string')
export const PerPageMetaParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PageMetaParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const IncludeParamsSchema = type('string')
export const IncludeStaticParamsSchema = type('string')
export const ClearCacheParamsSchema = type('string')
export const IndexParamsSchema = type('string')
export const ApiVersionParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const SortClientsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortInvoicesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortQuotesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortPaymentsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortProductsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortRecurringInvoicesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortLocationsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortProjectsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortCreditsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortVendorsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortTasksParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortPurchaseOrdersParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortBankIntegrationsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortBankTransactionsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortBankTransactionRulesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortCompanyGatewaysParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortDesignsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortDocumentsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortExpenseCategoriesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortExpensesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortGroupSettingsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortPaymentTermsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortRecurringExpensesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortRecurringQuotesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortSubscriptionsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortSystemLogsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortTaskStatusesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortTaxRatesParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortTokensParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortUsersParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SortWebhooksParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const StatusParamsSchema = type('string')
export const ClientIdParamsSchema = type('string')
export const CreatedAtParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const UpdatedAtParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const IsDeletedParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const VendorIdParamsSchema = type('string')
export const FilterDeletedClientsParamsSchema = type('string')

export const XMINIMUMCLIENTVERSIONHeaderSchema = type('string')
export const XRateLimitRemainingHeaderSchema = type('number.integer')
export const XRateLimitLimitHeaderSchema = type('number.integer')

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
  query: {
    '~standard': type({
      'include?': 'string',
      'include_static?': 'string',
      'clear_cache?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-api-secret?': 'string',
      'x-api-token': 'string',
      'x-requested-with': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      email: type('string').describe('The users email address.'),
      'password?': type('string').describe(
        'The user password. Optional when performing passkey passwordless login.',
      ),
      'one_time_password?': type('string').describe('The one time password if 2FA is enabled'),
      'passkey_challenge_token?': type('string').describe(
        'Challenge token returned by passkey login options or second-factor challenge.',
      ),
      'passkey_authentication?': type('unknown').describe('WebAuthn assertion payload.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CompanyUserSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const getApiV1ActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ActivitySchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const getApiV1ActivitiesDownloadEntityActivityIdHandler = defineHandler({
  param: { '~standard': type({ activity_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1ActivitiesEntityHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      'data?': type(
        type({
          'user?': 'unknown',
          'invoice?': 'unknown',
          'client?': 'unknown',
          'activity_type_id?': 'number.integer',
          'id?': 'string',
          'hashed_id?': 'string',
          'notes?': 'string',
          'created_at?': 'number.integer',
          'ip?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postApiV1ActivitiesNotesHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ 'data?': ActivitySchema })['~standard'] },
})

export const postApiV1PasskeysLoginOptionsHandler = defineHandler({
  json: { '~standard': type({ email: 'string' })['~standard'] },
})

export const getApiV1SettingsPasskeysHandler = defineHandler({
  header: { '~standard': type({ 'x-api-token': 'string' })['~standard'] },
})

export const postApiV1SettingsPasskeysHandler = defineHandler({
  header: { '~standard': type({ 'x-api-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ challenge_token: 'string', credential: 'unknown', 'name?': 'string' })[
      '~standard'
    ],
  },
})

export const postApiV1SettingsPasskeysOptionsHandler = defineHandler({
  header: { '~standard': type({ 'x-api-token': 'string' })['~standard'] },
})

export const deleteApiV1SettingsPasskeysPasskeyHandler = defineHandler({
  param: { '~standard': type({ passkey: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-api-token': 'string' })['~standard'] },
})

export const postApiV1RefreshHandler = defineHandler({
  query: {
    '~standard': type({
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include?': 'string',
      'include_static?': 'string',
      'clear_cache?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'updated_at?': type('number.integer').describe(
        'Return only data changed since this Unix timestamp; 0 or absent returns everything',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CompanyUserSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1YodleeRefreshHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': CreditSchema['~standard'] },
})

export const getApiV1BankIntegrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(BankIntegrationSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1BankIntegrationsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': BankIntegrationSchema['~standard'] },
  response: { '~standard': type({ 'data?': BankIntegrationSchema })['~standard'] },
})

export const getApiV1BankIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankIntegrationSchema })['~standard'] },
})

export const putApiV1BankIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': BankIntegrationSchema['~standard'] },
  response: { '~standard': type({ 'data?': BankIntegrationSchema })['~standard'] },
})

export const deleteApiV1BankIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankIntegrationSchema })['~standard'] },
})

export const getApiV1BankIntegrationsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankIntegrationSchema })['~standard'] },
})

export const getApiV1BankIntegrationsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankIntegrationSchema })['~standard'] },
})

export const postApiV1BankIntegrationsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(BankIntegrationSchema).array() })['~standard'] },
})

export const postApiV1BankIntegrationsRefreshAccountsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': BankIntegrationSchema['~standard'] },
})

export const postApiV1BankIntegrationsRemoveAccountAccIdHandler = defineHandler({
  param: { '~standard': type({ acc_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': BankIntegrationSchema['~standard'] },
})

export const postApiV1BankIntegrationsGetTransactionsAccIdHandler = defineHandler({
  param: { '~standard': type({ acc_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': BankIntegrationSchema['~standard'] },
})

export const getApiV1BankTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(BankTransactionSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1BankTransactionsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': BankTransactionSchema['~standard'] },
  response: { '~standard': type({ 'data?': BankTransactionSchema })['~standard'] },
})

export const getApiV1BankTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankTransactionSchema })['~standard'] },
})

export const putApiV1BankTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': BankTransactionSchema['~standard'] },
  response: { '~standard': type({ 'data?': BankTransactionSchema })['~standard'] },
})

export const deleteApiV1BankTransactionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankTransactionSchema })['~standard'] },
})

export const getApiV1BankTransactionsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankTransactionSchema })['~standard'] },
})

export const getApiV1BankTransactionsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankTransactionSchema })['~standard'] },
})

export const postApiV1BankTransactionsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(BankTransactionSchema).array() })['~standard'] },
})

export const postApiV1BankTransactionsMatchHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      transactions: type(
        type({
          id: type('string').describe('The hashed id of the bank transaction'),
          'invoice_ids?': type('string | null').describe(
            'Comma separated hashed invoice ids to pay with a credit transaction',
          ),
          'payment_id?': type('string | null').describe(
            'The hashed id of an existing payment to link',
          ),
          'expense_id?': type('string | null').describe(
            'Comma separated hashed ids of existing expenses to link to a debit transaction',
          ),
          'vendor_id?': type('string | null').describe(
            'The hashed vendor id for the expense created from a debit transaction',
          ),
          'ninja_category_id?': type('string | null').describe(
            'The hashed expense category id for the created expense',
          ),
          'client_id?': type('string | null').describe(
            'The hashed client id for the created expense',
          ),
          'project_id?': type('string | null').describe(
            'The hashed project id for the created expense',
          ),
          'should_be_invoiced?': type('boolean').describe(
            'Whether the created expense should be invoiced',
          ),
        }),
      ).array(),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(BankTransactionSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const getApiV1BankTransactionRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(BankTransactionRuleSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1BankTransactionRulesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': BankTransactionRuleSchema['~standard'] },
  response: { '~standard': type({ 'data?': BankTransactionRuleSchema })['~standard'] },
})

export const getApiV1BankTransactionRulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankTransactionRuleSchema })['~standard'] },
})

export const putApiV1BankTransactionRulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': BankTransactionRuleSchema['~standard'] },
  response: { '~standard': type({ 'data?': BankTransactionRuleSchema })['~standard'] },
})

export const deleteApiV1BankTransactionRulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankTransactionRuleSchema })['~standard'] },
})

export const getApiV1BankTransactionRulesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankTransactionRuleSchema })['~standard'] },
})

export const getApiV1BankTransactionRulesCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': BankTransactionRuleSchema })['~standard'] },
})

export const postApiV1BankTransactionRulesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: {
    '~standard': type({ 'data?': type(BankTransactionRuleSchema).array() })['~standard'],
  },
})

export const postApiV1ChartsTotalsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'date_range?': type(
        "'last7_days' | 'last30_days' | 'last365_days' | 'this_month' | 'last_month' | 'this_quarter' | 'last_quarter' | 'this_year' | 'last_year' | 'all_time' | 'custom'",
      ).describe(
        'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
      ),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'currencies?': type({ '[string]': 'string' }),
      'start_date?': 'string',
      'end_date?': 'string',
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    )['~standard'],
  },
})

export const postApiV1ChartsTotalsV2Handler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      'currencies?': type({ '[string]': 'string' }),
      'start_date?': 'string',
      'end_date?': 'string',
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    )['~standard'],
  },
})

export const postApiV1ChartsChartSummaryV2Handler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({ 'start_date?': 'string', 'end_date?': 'string' }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    )['~standard'],
  },
})

export const postApiV1ChartsCalculatedFieldsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type('number')['~standard'] },
})

export const getApiV1ClientGatewayTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ClientGatewayTokenSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1ClientGatewayTokensHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ClientGatewayTokenRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ClientGatewayTokenSchema })['~standard'] },
})

export const getApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ClientGatewayTokenSchema })['~standard'] },
})

export const putApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ClientGatewayTokenRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ClientGatewayTokenSchema })['~standard'] },
})

export const deleteApiV1ClientGatewayTokensIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ClientGatewayTokenSchema })['~standard'] },
})

export const getApiV1ClientGatewayTokensIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ClientGatewayTokenSchema })['~standard'] },
})

export const getApiV1ClientGatewayTokensCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ClientGatewayTokenSchema })['~standard'] },
})

export const getApiV1CompaniesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CompanySchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1CompaniesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(CompanyUserSchema).array() })['~standard'] },
})

export const getApiV1CompaniesCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanySchema })['~standard'] },
})

export const getApiV1CompaniesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanySchema })['~standard'] },
})

export const putApiV1CompaniesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': CompanyRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': CompanySchema })['~standard'] },
})

export const deleteApiV1CompaniesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanySchema })['~standard'] },
})

export const getApiV1CompaniesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanySchema })['~standard'] },
})

export const postApiV1CompaniesIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanySchema })['~standard'] },
})

export const postApiV1CompaniesCompanyDefaultHandler = defineHandler({
  param: { '~standard': type({ company: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanySchema })['~standard'] },
})

export const postApiV1CompaniesCurrentHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanySchema })['~standard'] },
})

export const getApiV1CompanyGatewaysHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CompanyGatewaySchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1CompanyGatewaysHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': CompanyGatewaySchema['~standard'] },
  response: { '~standard': type({ 'data?': CompanyGatewaySchema })['~standard'] },
})

export const getApiV1CompanyGatewaysCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyGatewaySchema })['~standard'] },
})

export const getApiV1CompanyGatewaysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyGatewaySchema })['~standard'] },
})

export const putApiV1CompanyGatewaysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': CompanyGatewaySchema['~standard'] },
  response: { '~standard': type({ 'data?': CompanyGatewaySchema })['~standard'] },
})

export const deleteApiV1CompanyGatewaysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyGatewaySchema })['~standard'] },
})

export const getApiV1CompanyGatewaysIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyGatewaySchema })['~standard'] },
})

export const postApiV1CompanyGatewaysBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(CompanyGatewaySchema).array() })['~standard'] },
})

export const getApiV1CompanyLedgerHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CompanyLedgerSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1ConnectedAccountHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'include_static?': 'string',
      'clear_cache?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getApiV1DesignsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(DesignSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1DesignsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': DesignSchema['~standard'] },
  response: { '~standard': type({ 'data?': DesignSchema })['~standard'] },
})

export const getApiV1DesignsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': DesignSchema })['~standard'] },
})

export const putApiV1DesignsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': DesignSchema['~standard'] },
  response: { '~standard': type({ 'data?': DesignSchema })['~standard'] },
})

export const deleteApiV1DesignsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': DesignSchema })['~standard'] },
})

export const getApiV1DesignsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': DesignSchema })['~standard'] },
})

export const getApiV1DesignsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': DesignSchema })['~standard'] },
})

export const postApiV1DesignsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(DesignSchema).array() })['~standard'] },
})

export const getApiV1DocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(DocumentSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1EmailsHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'subject?': type('string').describe('The email subject'),
      'body?': type('string').describe('The email body'),
      entity: type('string').describe('The entity name'),
      entity_id: type('string').describe('The entity_id'),
      'cc_email?': type('string').describe("The email address of a user to be CC'd on the email"),
      template: type(
        "'email_template_invoice' | 'email_template_quote' | 'email_template_credit' | 'email_template_payment' | 'email_template_payment_partial' | 'email_template_statement' | 'email_template_reminder1' | 'email_template_reminder2' | 'email_template_reminder3' | 'email_template_reminder_endless' | 'email_template_custom1' | 'email_template_custom2' | 'email_template_custom3' | 'email_template_purchase_order' | 'email_quote_template_reminder1'",
      ).describe('The template required'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const getApiV1ExpenseCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ExpenseCategorySchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1ExpenseCategoriesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ExpenseCategorySchema['~standard'] },
  response: { '~standard': type({ 'data?': ExpenseCategorySchema })['~standard'] },
})

export const getApiV1ExpenseCategoriesCreateHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExpenseCategorySchema })['~standard'] },
})

export const getApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExpenseCategorySchema })['~standard'] },
})

export const putApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ExpenseCategorySchema['~standard'] },
  response: { '~standard': type({ 'data?': ExpenseCategorySchema })['~standard'] },
})

export const deleteApiV1ExpenseCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExpenseCategorySchema })['~standard'] },
})

export const getApiV1ExpenseCategoriesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExpenseCategorySchema })['~standard'] },
})

export const postApiV1ExpenseCategoriesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(ExpenseCategorySchema).array() })['~standard'] },
})

export const getApiV1ExpensesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ExpenseSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1ExpensesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ExpenseRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ExpenseSchema })['~standard'] },
})

export const getApiV1ExpensesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExpenseSchema })['~standard'] },
})

export const putApiV1ExpensesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ExpenseRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ExpenseSchema })['~standard'] },
})

export const deleteApiV1ExpensesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExpenseSchema })['~standard'] },
})

export const getApiV1ExpensesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExpenseSchema })['~standard'] },
})

export const getApiV1ExpensesCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExpenseSchema })['~standard'] },
})

export const postApiV1ExpensesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(ExpenseSchema).array() })['~standard'] },
})

export const postApiV1ExpensesIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ExpenseSchema })['~standard'] },
})

export const postApiV1ExportHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  response: { '~standard': type({ 'message?': 'string', 'url?': 'string' })['~standard'] },
})

export const getApiV1GroupSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(GroupSettingSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1GroupSettingsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GroupSettingSchema['~standard'] },
  response: { '~standard': type({ 'data?': GroupSettingSchema })['~standard'] },
})

export const getApiV1GroupSettingsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': GroupSettingSchema })['~standard'] },
})

export const getApiV1GroupSettingsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': GroupSettingSchema })['~standard'] },
})

export const putApiV1GroupSettingsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GroupSettingSchema['~standard'] },
  response: { '~standard': type({ 'data?': GroupSettingSchema })['~standard'] },
})

export const deleteApiV1GroupSettingsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': GroupSettingSchema })['~standard'] },
})

export const getApiV1GroupSettingsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': GroupSettingSchema })['~standard'] },
})

export const postApiV1GroupSettingsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(GroupSettingSchema).array() })['~standard'] },
})

export const postApiV1GroupSettingsIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': GroupSettingSchema })['~standard'] },
})

export const postApiV1PreimportHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      import_type: type('string').describe('The type of import being performed'),
      'files[invoice]?': type('File').describe('CSV file for invoices'),
      'files[client]?': type('File').describe('CSV file for clients'),
      'files[product]?': type('File').describe('CSV file for products'),
      'files[payment]?': type('File').describe('CSV file for payments'),
      'files[vendor]?': type('File').describe('CSV file for vendors'),
      'files[expense]?': type('File').describe('CSV file for expenses'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'hash?': type('string').describe(
        'Unique reference to the uploaded file(s), required for the subsequent import call.',
      ),
      'mappings?': type({
        '[string]': type({
          'available?': type('string[]').describe('System fields available for mapping.'),
          'headers?': type('string[][]').describe(
            'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
          ),
          'hints?': type('number.integer | null')
            .array()
            .describe(
              'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
            ),
        }),
      }).describe(
        'An object keyed by entity type containing field mapping data for each uploaded CSV.',
      ),
    })['~standard'],
  },
})

export const postApiV1ImportHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      hash: type('string').describe(
        'The unique file reference returned by the preimport endpoint.',
      ),
      import_type: type('string').describe('The source format of the import.'),
      'skip_header?': type('boolean').describe(
        'When true, the first row of the CSV is treated as a header row and skipped during import.',
      ),
      column_map: type({
        '[string]': type({
          'mapping?': type({ '[string]': 'string' }).describe(
            'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
          ),
        }),
      }).describe(
        'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ImportJsonHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
})

export const postApiV1ConfirmPurchaseHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1ProcessWebhookHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1ClaimLicenseHandler = defineHandler({
  query: { '~standard': type({ license_key: 'string', product_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
})

export const postApiV1LogoutHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string', 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1CompaniesPurgeCompanyHandler = defineHandler({
  param: { '~standard': type({ company: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1CompaniesPurgeSaveSettingsCompanyHandler = defineHandler({
  param: { '~standard': type({ company: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1OneTimeTokenHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: {
    '~standard': type({
      context: type('string').describe(
        'What the token is for, stored with it and returned when it is redeemed',
      ),
      'platform?': type("'flutter_native' | 'flutter_web' | 'react' | null").describe(
        'The client app requesting the token',
      ),
      'institution_id?': type('string').describe(
        'Bank institution id, for bank integration tokens',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'hash?': 'string' })['~standard'] },
})

export const getApiV1PaymentTermsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(PaymentTermSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1PaymentTermsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': PaymentTermSchema['~standard'] },
  response: { '~standard': type({ 'data?': PaymentTermSchema })['~standard'] },
})

export const getApiV1PaymentTermsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PaymentTermSchema })['~standard'] },
})

export const getApiV1PaymentTermsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PaymentTermSchema })['~standard'] },
})

export const putApiV1PaymentTermsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': PaymentTermSchema['~standard'] },
  response: { '~standard': type({ 'data?': PaymentTermSchema })['~standard'] },
})

export const deleteApiV1PaymentTermsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PaymentTermSchema })['~standard'] },
})

export const getApiV1PaymentTermsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PaymentTermSchema })['~standard'] },
})

export const postApiV1PaymentTermsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(PaymentTermSchema).array() })['~standard'] },
})

export const getApiV1PingHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'company_name?': 'string', 'user_name?': 'string' })['~standard'],
  },
})

export const getApiV1HealthCheckHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'system_health?': 'boolean',
      'extensions?': 'unknown[]',
      'php_version?': type({
        'minimum_php_version?': 'string',
        'current_php_version?': 'string',
        'current_php_cli_version?': 'string',
        'is_okay?': 'boolean',
        'memory_limit?': 'string',
      }),
      'env_writable?': 'boolean',
      'simple_db_check?': 'boolean',
      'cache_enabled?': 'boolean',
      'phantom_enabled?': 'boolean',
      'exec?': 'boolean',
      'open_basedir?': 'boolean',
      'mail_mailer?': 'string',
      'flutter_renderer?': 'string',
      'pdf_engine?': 'string',
      'queue?': 'string',
      'queue_data?': type({
        'failed?': 'number.integer',
        'pending?': 'number.integer',
        'last_error?': 'string',
      }),
      'jobs_pending?': 'number.integer',
      'trailing_slash?': 'boolean',
      'file_permissions?': 'string',
      'exchange_rate_api_not_configured?': 'boolean',
      'api_version?': 'string',
      'is_docker?': 'boolean',
      'pending_migrations?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1LastErrorHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'last_error?': 'string' })['~standard'] },
})

export const postApiV1PostmarkWebhookHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': CreditSchema['~standard'] },
})

export const postApiV1PreviewHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'entity?': type("'invoice' | 'quote' | 'credit' | 'recurring_invoice'").describe(
        'The entity type to render',
      ),
      'entity_id?': type('string').describe(
        'The hashed id of the entity to render; -1 or absent renders a blank entity',
      ),
      'design?': type({}).describe(
        'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
      ),
    })['~standard'],
  },
})

export const postApiV1PreviewPurchaseOrderHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'entity?': type("'purchase_order'").describe('The entity type to render'),
      'entity_id?': type('string').describe(
        'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
      ),
      'design?': type({}).describe(
        'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
      ),
    })['~standard'],
  },
})

export const getApiV1RecurringExpensesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(RecurringExpenseSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1RecurringExpensesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': RecurringExpenseRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': RecurringExpenseSchema })['~standard'] },
})

export const getApiV1RecurringExpensesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringExpenseSchema })['~standard'] },
})

export const putApiV1RecurringExpensesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': RecurringExpenseRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': RecurringExpenseSchema })['~standard'] },
})

export const deleteApiV1RecurringExpensesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringExpenseSchema })['~standard'] },
})

export const getApiV1RecurringExpensesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringExpenseSchema })['~standard'] },
})

export const getApiV1RecurringExpensesCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringExpenseSchema })['~standard'] },
})

export const postApiV1RecurringExpensesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(RecurringExpenseSchema).array() })['~standard'] },
})

export const postApiV1RecurringExpensesIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringExpenseSchema })['~standard'] },
})

export const getApiV1RecurringQuotesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(RecurringQuoteSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1RecurringQuotesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': RecurringQuoteSchema['~standard'] },
  response: { '~standard': type({ 'data?': RecurringQuoteSchema })['~standard'] },
})

export const getApiV1RecurringQuotesCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringQuoteSchema })['~standard'] },
})

export const getApiV1RecurringQuotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringQuoteSchema })['~standard'] },
})

export const putApiV1RecurringQuotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': RecurringQuoteSchema['~standard'] },
  response: { '~standard': type({ 'data?': RecurringQuoteSchema })['~standard'] },
})

export const deleteApiV1RecurringQuotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringQuoteSchema })['~standard'] },
})

export const getApiV1RecurringQuotesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringQuoteSchema })['~standard'] },
})

export const postApiV1RecurringQuotesIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringQuoteSchema })['~standard'] },
})

export const postApiV1RecurringQuotesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(RecurringQuoteSchema).array() })['~standard'] },
})

export const postApiV1ReportsContactsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsClientsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsCreditsHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsExpensesHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsInvoiceItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsProductSalesHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsProfitlossHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsQuoteItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsQuotesHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsRecurringInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsActivitiesHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsClientContactsHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsArDetailReportHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsArSummaryReportHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsClientBalanceReportHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsClientSalesReportHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsTaxSummaryReportHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsTaxPeriodReportHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsUserSalesReportHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsProjectsHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: { '~standard': GenericReportSchemaSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsPreviewHashHandler = defineHandler({
  param: { '~standard': type({ hash: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
})

export const postApiV1ExportsPreviewHashHandler = defineHandler({
  param: { '~standard': type({ hash: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
})

export const postApiV1SelfUpdateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-api-token': 'string',
      'x-api-password': 'string',
      'x-requested-with': 'string',
    })['~standard'],
  },
})

export const postApiV1SelfUpdateCheckVersionHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const getApiV1StaticsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'industries?': type(TagAssignmentSchema).array(),
      'countries?': type(
        type({
          'id?': 'string',
          'capital?': 'string | null',
          'citizenship?': 'string',
          'country_code?': 'string',
          'currency?': 'string | null',
          'currency_code?': 'string | null',
          'currency_sub_unit?': 'string | null',
          'full_name?': 'string | null',
          'iso_3166_2?': 'string',
          'iso_3166_3?': 'string',
          'name?': 'string',
          'region_code?': 'string',
          'sub_region_code?': 'string',
          'eea?': 'boolean',
          'swap_postal_code?': 'boolean',
          'swap_currency_symbol?': 'boolean',
          'thousand_separator?': 'string',
          'decimal_separator?': 'string',
        }),
      ).array(),
      'payment_types?': type(
        type({ 'id?': 'string', 'name?': 'string', 'gateway_type_id?': 'number.integer | null' }),
      ).array(),
      'languages?': type(type({ 'id?': 'string', 'name?': 'string', 'locale?': 'string' })).array(),
      'currencies?': type(
        type({
          'id?': 'string',
          'name?': 'string',
          'symbol?': 'string',
          'precision?': 'number.integer',
          'thousand_separator?': 'string',
          'decimal_separator?': 'string',
          'code?': 'string',
          'swap_currency_symbol?': 'boolean',
          'exchange_rate?': 'number.integer',
        }),
      ).array(),
      'sizes?': type(TagAssignmentSchema).array(),
      'datetime_formats?': type(
        type({
          'id?': 'string',
          'format?': 'string',
          'format_moment?': 'string',
          'format_dart?': 'string',
        }),
      ).array(),
      'gateways?': type(
        type({
          'id?': 'string',
          'name?': 'string',
          'key?': 'string',
          'provider?': 'string',
          'visible?': 'boolean',
          'sort_order?': 'number.integer',
          'site_url?': 'string | null',
          'is_offsite?': 'boolean',
          'is_secure?': 'boolean',
          'fields?': 'string',
          'default_gateway_type_id?': 'string',
          'created_at?': 'number.integer',
          'updated_at?': 'number.integer',
          'options?': 'unknown',
        }),
      ).array(),
      'timezones?': type(
        type({
          'id?': 'string',
          'name?': 'string',
          'location?': 'string',
          'utc_offset?': 'number.integer',
        }),
      ).array(),
      'date_formats?': type(
        type({
          'id?': 'string',
          'format?': 'string',
          'format_moment?': 'string',
          'format_dart?': 'string',
        }),
      ).array(),
      'templates?': type({
        'invoice?': type({ 'subject?': 'string', 'body?': 'string' }),
        'quote?': type({ 'subject?': 'string', 'body?': 'string' }),
        'payment?': type({ 'subject?': 'string', 'body?': 'string' }),
        'payment_failed?': type({ 'subject?': 'string', 'body?': 'string' }),
        'quote_reminder1?': type({ 'subject?': 'string', 'body?': 'string' }),
        'reminder1?': type({ 'subject?': 'string', 'body?': 'string' }),
        'reminder2?': type({ 'subject?': 'string', 'body?': 'string' }),
        'reminder3?': type({ 'subject?': 'string', 'body?': 'string' }),
        'reminder_endless?': type({ 'subject?': 'string', 'body?': 'string' }),
        'statement?': type({ 'subject?': 'string', 'body?': 'string' }),
        'purchase_order?': type({ 'subject?': 'string', 'body?': 'string' }),
        'partial_payment?': type({ 'subject?': 'string', 'body?': 'string' }),
      }),
      'bulk_updates?': type({
        'client?': 'string[]',
        'expense?': 'string[]',
        'recurring_invoice?': 'string[]',
        'task?': 'string[]',
      }),
      'license_key?': type('string | false').describe(
        'Self-hosted only: the configured license key, or false when none is set',
      ),
    })['~standard'],
  },
})

export const getApiV1SubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(SubscriptionSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1SubscriptionsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': type({ 'data?': SubscriptionSchema })['~standard'] },
})

export const getApiV1SubscriptionsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': SubscriptionSchema })['~standard'] },
})

export const getApiV1SubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': SubscriptionSchema })['~standard'] },
})

export const putApiV1SubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': type({ 'data?': SubscriptionSchema })['~standard'] },
})

export const deleteApiV1SubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': SubscriptionSchema })['~standard'] },
})

export const getApiV1SubscriptionsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': SubscriptionSchema })['~standard'] },
})

export const postApiV1SubscriptionsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(SubscriptionSchema).array() })['~standard'] },
})

export const getApiV1SchedulerHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1SupportMessagesSendHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({ 'message?': type('string').describe('The support message') })['~standard'],
  },
  response: { '~standard': type(type('string').describe('Server response')).array()['~standard'] },
})

export const getApiV1SystemLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(SystemLogSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const getApiV1SystemLogsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': SystemLogSchema['~standard'] },
})

export const getApiV1TaskSchedulersHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': type(TaskSchedulerSchema).array() })['~standard'] },
})

export const postApiV1TaskSchedulersHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-secret?': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TaskSchedulerSchemaSchema['~standard'] },
  response: { '~standard': type({ 'data?': TaskSchedulerSchema })['~standard'] },
})

export const getApiV1TaskSchedulersCreateHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskSchedulerSchema })['~standard'] },
})

export const getApiV1TaskSchedulersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': TaskSchedulerSchema })['~standard'] },
})

export const putApiV1TaskSchedulersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-secret?': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TaskSchedulerSchemaSchema['~standard'] },
  response: { '~standard': type({ 'data?': TaskSchedulerSchema })['~standard'] },
})

export const deleteApiV1TaskSchedulersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': TaskSchedulerSchema })['~standard'] },
})

export const getApiV1TaskSchedulersIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': TaskSchedulerSchema })['~standard'] },
})

export const postApiV1TaskSchedulersBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(TaskSchedulerSchema).array() })['~standard'] },
})

export const getApiV1TaskStatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskStatusSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1TaskStatusesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TaskStatusSchema['~standard'] },
  response: { '~standard': type({ 'data?': TaskStatusSchema })['~standard'] },
})

export const getApiV1TaskStatusesCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskStatusSchema })['~standard'] },
})

export const getApiV1TaskStatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskStatusSchema })['~standard'] },
})

export const putApiV1TaskStatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TaskStatusSchema['~standard'] },
  response: { '~standard': type({ 'data?': TaskStatusSchema })['~standard'] },
})

export const deleteApiV1TaskStatusesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskStatusSchema })['~standard'] },
})

export const getApiV1TaskStatusesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskStatusSchema })['~standard'] },
})

export const postApiV1TaskStatusesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(TaskStatusSchema).array() })['~standard'] },
})

export const getApiV1TaxRatesHandler = defineHandler({
  query: {
    '~standard': type({
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaxRateSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1TaxRatesHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TaxRateRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': TaxRateSchema })['~standard'] },
})

export const getApiV1TaxRatesCreateHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaxRateSchema })['~standard'] },
})

export const getApiV1TaxRatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaxRateSchema })['~standard'] },
})

export const putApiV1TaxRatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TaxRateSchema['~standard'] },
  response: { '~standard': type({ 'data?': TaxRateSchema })['~standard'] },
})

export const deleteApiV1TaxRatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaxRateSchema })['~standard'] },
})

export const getApiV1TaxRatesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaxRateSchema })['~standard'] },
})

export const postApiV1TaxRatesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(TaxRateSchema).array() })['~standard'] },
})

export const postApiV1TemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'subject?': type('string').describe('The email template subject'),
      'body?': type('string').describe('The email template body'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'subject?': 'string',
      'body?': 'string',
      'wrapper?': 'string',
      'raw_body?': 'string',
      'raw_subject?': 'string',
    })['~standard'],
  },
})

export const postApiV1TemplatesPreviewHashHandler = defineHandler({
  param: { '~standard': type({ hash: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
})

export const postApiV1SearchHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      'clients?': type(
        type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
      ).array(),
      'client_contacts?': type(
        type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
      ).array(),
      'invoices?': type(
        type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
      ).array(),
      'projects?': type(
        type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
      ).array(),
      'settings?': type(
        type({
          'name?': 'string',
          'heading?': 'string',
          'type?': 'string',
          'id?': 'string',
          'path?': 'string',
          'keywords?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getApiV1TokensHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CompanyTokenSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1TokensHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': CompanyTokenSchema['~standard'] },
  response: { '~standard': type({ 'data?': CompanyTokenSchema })['~standard'] },
})

export const getApiV1TokensIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyTokenSchema })['~standard'] },
})

export const putApiV1TokensIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': CompanyTokenSchema['~standard'] },
  response: { '~standard': type({ 'data?': CompanyTokenSchema })['~standard'] },
})

export const deleteApiV1TokensIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyTokenSchema })['~standard'] },
})

export const getApiV1TokensIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyTokenSchema })['~standard'] },
})

export const getApiV1TokensCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyTokenSchema })['~standard'] },
})

export const postApiV1TokensBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(CompanyTokenSchema).array() })['~standard'] },
})

export const getApiV1UsersHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(UserSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1UsersHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': UserRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': UserSchema })['~standard'] },
})

export const getApiV1UsersCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserSchema })['~standard'] },
})

export const getApiV1UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': UserSchema })['~standard'] },
})

export const putApiV1UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': UserRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': UserSchema })['~standard'] },
})

export const postApiV1UsersBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(UserSchema).array() })['~standard'] },
})

export const deleteApiV1UsersUserDetachFromCompanyHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1UsersUserInviteHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1UserUserReconfirmHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getApiV1WebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(WebhookSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1WebhooksHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': type({ 'data?': WebhookSchema })['~standard'] },
})

export const getApiV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': WebhookSchema })['~standard'] },
})

export const putApiV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': type({ 'data?': WebhookSchema })['~standard'] },
})

export const deleteApiV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': WebhookSchema })['~standard'] },
})

export const getApiV1WebhooksIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': WebhookSchema })['~standard'] },
})

export const getApiV1WebhooksCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': WebhookSchema })['~standard'] },
})

export const postApiV1WebhooksBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(WebhookSchema).array() })['~standard'] },
})

export const postApiV1ReportsVendorsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsPurchaseOrdersHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsPurchaseOrderItemsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsRecurringInvoiceItemsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsLocationsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ReportsClientLocationsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getApiV1SubscriptionsStepsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'App\\Livewire\\BillingPortal\\Authentication\\Login?': type({
        'id?': 'string',
        'dependencies?': type(type({})).array(),
      }),
      'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin?': type({
        'id?': 'string',
        'dependencies?': type(type({})).array(),
      }),
      'App\\Livewire\\BillingPortal\\Authentication\\Register?': type({
        'id?': 'string',
        'dependencies?': type(type({})).array(),
      }),
      'App\\Livewire\\BillingPortal\\Cart\\Cart?': type({
        'id?': 'string',
        'dependencies?': type(type({})).array(),
      }),
    })['~standard'],
  },
})

export const postApiV1RefreshReactHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({ 'created_at?': 'number.integer', 'updated_at?': 'number.integer' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'data?': type(CompanyUserSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1LoginPrecheckHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({ 'email?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'methods?': 'string[]', 'secret_required?': 'boolean' })['~standard'],
  },
})

export const postApiV1CompanyGatewaysCompanyGatewayCloneHandler = defineHandler({
  param: { '~standard': type({ company_gateway: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyGatewaySchema })['~standard'] },
})

export const postApiV1WebhooksWebhookRetryHandler = defineHandler({
  param: { '~standard': type({ webhook: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({ 'entity?': 'string', 'entity_id?': 'string' })['~standard'] },
  response: { '~standard': type({ 'data?': WebhookSchema })['~standard'] },
})

export const postApiV1FiltersEntityHandler = defineHandler({
  param: { '~standard': type({ entity: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const postApiV1LivePreviewHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'entity?': 'string',
      'entity_id?': 'string',
      'client_id?': 'string',
      'line_items?': type(
        type({
          'product_key?': 'string',
          'notes?': 'string',
          'cost?': 'number.integer',
          'quantity?': 'number.integer',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getApiV1CompaniesCompanyLogoHandler = defineHandler({
  param: { '~standard': type({ company: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const getApiV1DocumentsDocumentDownloadHandler = defineHandler({
  param: { '~standard': type({ document: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const putApiV1CompanyUsersUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'company_user?': type({ 'notifications?': type({ 'email?': 'string[]' }) }),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CompanyUserRefSchema })['~standard'] },
})

export const putApiV1CompanyUsersUserFlutterSettingsHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': type({ flutter_settings: 'unknown' })['~standard'] },
  response: { '~standard': type({ 'data?': UserSchema })['~standard'] },
})

export const getApiV1CreditsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(CreditSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1CreditsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': CreditRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': CreditSchema })['~standard'] },
})

export const getApiV1CreditsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CreditSchema })['~standard'] },
})

export const putApiV1CreditsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': CreditRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': CreditSchema })['~standard'] },
})

export const deleteApiV1CreditsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CreditSchema })['~standard'] },
})

export const getApiV1CreditsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CreditSchema })['~standard'] },
})

export const getApiV1CreditsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CreditSchema })['~standard'] },
})

export const postApiV1CreditsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(CreditSchema).array() })['~standard'] },
})

export const getApiV1CreditInvitationKeyDownloadHandler = defineHandler({
  param: { '~standard': type({ invitation_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1CreditsIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': CreditSchema })['~standard'] },
})

export const getApiV1CreditsCreditActionHandler = defineHandler({
  param: {
    '~standard': type({
      credit: 'string',
      action:
        "'mark_paid' | 'clone_to_credit' | 'mark_sent' | 'archive' | 'restore' | 'delete' | 'email' | 'send_email' | 'download'",
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': CreditSchema })['~standard'] },
})

export const getApiV1DocumentsDocumentHandler = defineHandler({
  param: { '~standard': type({ document: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': DocumentSchema })['~standard'] },
})

export const putApiV1DocumentsDocumentHandler = defineHandler({
  param: { '~standard': type({ document: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': DocumentUpdateRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': DocumentSchema })['~standard'] },
})

export const deleteApiV1DocumentsDocumentHandler = defineHandler({
  param: { '~standard': type({ document: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getApiV1DocumentsDocumentEditHandler = defineHandler({
  param: { '~standard': type({ document: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': DocumentSchema })['~standard'] },
})

export const postApiV1DocumentsBulkHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': DocumentBulkRequestSchema['~standard'] },
  response: {
    '~standard': type(type({ data: type(DocumentSchema).array(), 'meta?': MetaSchema })).or(
      type({ message: 'string' }),
    )['~standard'],
  },
})

export const getApiV1TagsHandler = defineHandler({
  query: {
    '~standard': type({
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      entity_type: "'task' | 'project'",
      'filter?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TagSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1TagsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TagRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': TagSchema })['~standard'] },
})

export const getApiV1TagsCreateHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TagSchema })['~standard'] },
})

export const getApiV1TagsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TagSchema })['~standard'] },
})

export const putApiV1TagsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
      ),
      'color?': type(type('string').and(/^#(?:[0-9a-fA-F]{3}){1,2}$/)).or('null'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TagSchema })['~standard'] },
})

export const deleteApiV1TagsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TagSchema })['~standard'] },
})

export const getApiV1TagsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TagSchema })['~standard'] },
})

export const postApiV1TagsBulkHandler = defineHandler({
  query: { '~standard': type({ action: "'archive' | 'restore' | 'delete'" })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TagBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(TagSchema).array() })['~standard'] },
})

export const getApiV1LocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(LocationSchema).array() })['~standard'] },
})

export const postApiV1LocationsHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': LocationRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': LocationSchema })['~standard'] },
})

export const getApiV1LocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': LocationSchema })['~standard'] },
})

export const putApiV1LocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': LocationRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': LocationSchema })['~standard'] },
})

export const deleteApiV1LocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': LocationSchema })['~standard'] },
})

export const getApiV1LocationsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': LocationSchema })['~standard'] },
})

export const getApiV1LocationsCreateHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': LocationSchema })['~standard'] },
})

export const postApiV1LocationsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(LocationSchema).array() })['~standard'] },
})

export const getApiV1RecurringInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'client_id?': 'string',
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': 'string',
      'vendor_id?': 'string',
      'filter?': 'string',
      'client_status?': 'string',
      'number?': 'string',
      'product_key?': 'string',
      'next_send_between?': 'string',
      'frequency_id?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(RecurringInvoiceSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1RecurringInvoicesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': RecurringInvoiceRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': RecurringInvoiceSchema })['~standard'] },
})

export const getApiV1RecurringInvoicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringInvoiceSchema })['~standard'] },
})

export const putApiV1RecurringInvoicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': RecurringInvoiceRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': RecurringInvoiceSchema })['~standard'] },
})

export const deleteApiV1RecurringInvoicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringInvoiceSchema })['~standard'] },
})

export const getApiV1RecurringInvoicesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringInvoiceSchema })['~standard'] },
})

export const getApiV1RecurringInvoicesCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringInvoiceSchema })['~standard'] },
})

export const postApiV1RecurringInvoicesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'action?': type('string').describe(
        'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
      ),
      'ids?': type(
        type('string').describe(
          "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
        ),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(RecurringInvoiceSchema).array() })['~standard'] },
})

export const postApiV1RecurringInvoicesIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': RecurringInvoiceSchema })['~standard'] },
})

export const getApiV1TasksHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(TaskSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1TasksHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TaskRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': TaskSchema })['~standard'] },
})

export const getApiV1TasksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskSchema })['~standard'] },
})

export const putApiV1TasksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TaskRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': TaskSchema })['~standard'] },
})

export const deleteApiV1TasksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskSchema })['~standard'] },
})

export const getApiV1TasksIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskSchema })['~standard'] },
})

export const getApiV1TasksCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskSchema })['~standard'] },
})

export const postApiV1TasksBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(TaskSchema).array() })['~standard'] },
})

export const postApiV1TasksIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': TaskSchema })['~standard'] },
})

export const postApiV1TasksSortHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': TaskSortRequestSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1DesignsSetDefaultHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': DesignDefaultRequestSchema['~standard'] },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getApiV1QuotesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': 'string',
      'client_id?': 'string',
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': 'string',
      'vendor_id?': 'string',
      'filter?': 'string',
      'client_status?': 'string',
      'number?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(QuoteSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1QuotesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': QuoteRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': QuoteSchema })['~standard'] },
})

export const getApiV1QuotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': QuoteSchema })['~standard'] },
})

export const putApiV1QuotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': QuoteRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': QuoteSchema })['~standard'] },
})

export const deleteApiV1QuotesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': QuoteSchema })['~standard'] },
})

export const getApiV1QuotesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': QuoteSchema })['~standard'] },
})

export const getApiV1QuotesCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': QuoteSchema })['~standard'] },
})

export const postApiV1QuotesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'action?': type('string').describe(
        'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
      ),
      'ids?': type(
        type('string').describe(
          "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
        ),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(QuoteSchema).array() })['~standard'] },
})

export const getApiV1QuotesIdActionHandler = defineHandler({
  param: { '~standard': type({ id: 'string', action: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': QuoteSchema })['~standard'] },
})

export const getApiV1QuoteInvitationKeyDownloadHandler = defineHandler({
  param: { '~standard': type({ invitation_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1QuotesIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': QuoteSchema })['~standard'] },
})

export const getApiV1InvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': 'string',
      'client_id?': 'string',
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': 'string',
      'vendor_id?': 'string',
      'client_status?': 'string',
      'number?': 'string',
      'filter?': 'string',
      'without_deleted_clients?': 'string',
      'overdue?': 'string',
      'payable?': 'string',
      'private_notes?': 'string',
      'date?': 'string',
      'date_range?': 'string',
      'status_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(InvoiceSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1InvoicesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': InvoiceRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const getApiV1InvoicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const putApiV1InvoicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': InvoiceRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const deleteApiV1InvoicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const getApiV1InvoicesIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const getApiV1InvoicesCreateHandler = defineHandler({
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const postApiV1InvoicesBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'email_type?': type('string').describe(
        'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
      ),
      'action?': type('string').describe(
        'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
      ),
      'ids?': type(
        type('string').describe(
          "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
        ),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': type(InvoiceSchema).array() })['~standard'] },
})

export const getApiV1InvoicesIdActionHandler = defineHandler({
  param: { '~standard': type({ id: 'string', action: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const getApiV1InvoiceInvitationKeyDownloadHandler = defineHandler({
  param: { '~standard': type({ invitation_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const getApiV1InvoicesIdDownloadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const getApiV1InvoicesIdDeliveryNoteHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1InvoicesIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const postApiV1InvoicesInvoicePaymentScheduleHandler = defineHandler({
  param: { '~standard': type({ invoice: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': InvoicePaymentScheduleRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const deleteApiV1InvoicesInvoicePaymentScheduleHandler = defineHandler({
  param: { '~standard': type({ invoice: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': InvoiceSchema })['~standard'] },
})

export const postApiV1InvoicesUpdateRemindersHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const getApiV1ProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ProjectSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1ProjectsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ProjectRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ProjectSchema })['~standard'] },
})

export const getApiV1ProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectSchema })['~standard'] },
})

export const putApiV1ProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ProjectRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ProjectSchema })['~standard'] },
})

export const deleteApiV1ProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectSchema })['~standard'] },
})

export const getApiV1ProjectsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectSchema })['~standard'] },
})

export const getApiV1ProjectsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectSchema })['~standard'] },
})

export const postApiV1ProjectsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(ProjectSchema).array() })['~standard'] },
})

export const postApiV1ProjectsIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProjectSchema })['~standard'] },
})

export const getApiV1VendorsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(VendorSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1VendorsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': VendorRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': VendorSchema })['~standard'] },
})

export const getApiV1VendorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': VendorSchema })['~standard'] },
})

export const putApiV1VendorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': VendorRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': VendorSchema })['~standard'] },
})

export const deleteApiV1VendorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': VendorSchema })['~standard'] },
})

export const getApiV1VendorsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': VendorSchema })['~standard'] },
})

export const getApiV1VendorsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': VendorSchema })['~standard'] },
})

export const postApiV1VendorsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(VendorSchema).array() })['~standard'] },
})

export const postApiV1VendorsIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': VendorSchema })['~standard'] },
})

export const getApiV1PaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': 'string',
      'client_id?': 'string',
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': 'string',
      'vendor_id?': 'string',
      'filter?': 'string',
      'number?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(PaymentSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1PaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'email_receipt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': PaymentRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': PaymentSchema })['~standard'] },
})

export const getApiV1PaymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PaymentSchema })['~standard'] },
})

export const putApiV1PaymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': PaymentRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': PaymentSchema })['~standard'] },
})

export const deleteApiV1PaymentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PaymentSchema })['~standard'] },
})

export const getApiV1PaymentsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PaymentSchema })['~standard'] },
})

export const getApiV1PaymentsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PaymentSchema })['~standard'] },
})

export const postApiV1PaymentsRefundHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': PaymentSchema['~standard'] },
  response: { '~standard': type({ 'data?': PaymentSchema })['~standard'] },
})

export const postApiV1PaymentsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(PaymentSchema).array() })['~standard'] },
})

export const postApiV1PaymentsIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PaymentSchema })['~standard'] },
})

export const postApiV1EmailsClientHistoryClientHandler = defineHandler({
  param: { '~standard': type({ client: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postApiV1EmailsEntityHistoryHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': EntityEmailHistoryRequestSchema['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getApiV1ClientsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': 'string',
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': 'string',
      'name?': 'string',
      'balance?': 'string',
      'between_balance?': 'string',
      'email?': 'string',
      'id_number?': 'string',
      'number?': 'string',
      'filter?': 'string',
      'group?': 'string',
      'client_id?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ClientSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1ClientsHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ClientRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ClientSchema })['~standard'] },
})

export const getApiV1ClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ClientSchema })['~standard'] },
})

export const putApiV1ClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ClientRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ClientSchema })['~standard'] },
})

export const deleteApiV1ClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ClientSchema })['~standard'] },
})

export const getApiV1ClientsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ClientSchema })['~standard'] },
})

export const getApiV1ClientsCreateHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ClientSchema })['~standard'] },
})

export const postApiV1ClientsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(ClientSchema).array() })['~standard'] },
})

export const postApiV1ClientsIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents[]?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('File').describe('The file contents')).array(),
        )
        .describe(
          "Array of files to upload. The files should be sent with the key name 'documents[]'.\n\nSupported file types:\n- PDF (.pdf)\n- Word (.doc, .docx)\n- Excel (.xls, .xlsx)\n- Images (.jpg, .jpeg, .png)\n- Text (.txt)\n\nMaximum file size: 20MB per file\n",
        ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ClientSchema })['~standard'] },
})

export const postApiV1ClientsIdPurgeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-api-token': 'string',
      'x-requested-with': 'string',
      'x-api-password': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string' })['~standard'] },
})

export const postApiV1ClientsIdMergeableClientHashedIdMergeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', mergeable_client_hashed_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-api-token': 'string',
      'x-requested-with': 'string',
      'x-api-password': 'string',
    })['~standard'],
  },
})

export const postApiV1ClientStatementHandler = defineHandler({
  query: {
    '~standard': type({
      'index?': 'string',
      'include?': 'string',
      'send_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'start_date?': type('string').describe(
        'The start date of the statement period - format Y-m-d',
      ),
      'end_date?': type('string').describe('The start date of the statement period - format Y-m-d'),
      'client_id?': type('string').describe('The hashed ID of the client'),
      'show_payments_table?': type('boolean').describe(
        'Flag which determines if the payments table is shown',
      ),
      'show_credits_table?': type('boolean').describe(
        'Flag which determines if the credits table is shown',
      ),
      'show_aging_table?': type('boolean').describe(
        'Flag which determines if the aging table is shown',
      ),
    })['~standard'],
  },
})

export const postApiV1ReactivateEmailBounceIdHandler = defineHandler({
  param: { '~standard': type({ bounce_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1ClientsClientUpdateTaxDataHandler = defineHandler({
  param: { '~standard': type({ client: 'string' })['~standard'] },
  query: { '~standard': type({ 'index?': 'string', 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1ClientsClientDocumentsHandler = defineHandler({
  param: { '~standard': type({ client: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(DocumentSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1ClientsClientShowSettingsHandler = defineHandler({
  param: { '~standard': type({ client: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'group_settings?': type(type({})).array(),
      'client_settings?': type(type({})).array(),
    })['~standard'],
  },
})

export const getApiV1ClientsClientVatStatusHandler = defineHandler({
  param: { '~standard': type({ client: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'message?': 'string | null' })['~standard'] },
})

export const getApiV1PurchaseOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(PurchaseOrderSchema).array(), 'meta?': MetaSchema })[
      '~standard'
    ],
  },
})

export const postApiV1PurchaseOrdersHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': PurchaseOrderRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': PurchaseOrderSchema })['~standard'] },
})

export const getApiV1PurchaseOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PurchaseOrderSchema })['~standard'] },
})

export const putApiV1PurchaseOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': PurchaseOrderRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': PurchaseOrderSchema })['~standard'] },
})

export const deleteApiV1PurchaseOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PurchaseOrderSchema })['~standard'] },
})

export const getApiV1PurchaseOrdersIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PurchaseOrderSchema })['~standard'] },
})

export const getApiV1PurchaseOrdersCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PurchaseOrderSchema })['~standard'] },
})

export const postApiV1PurchaseOrdersBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': GenericBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(PurchaseOrderSchema).array() })['~standard'] },
})

export const getApiV1PurchaseOrdersIdActionHandler = defineHandler({
  param: { '~standard': type({ id: 'string', action: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': PurchaseOrderSchema })['~standard'] },
})

export const postApiV1PurchaseOrdersIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('File').describe('Array of binary documents for upload')).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': PurchaseOrderSchema })['~standard'] },
})

export const getApiV1PurchaseOrderInvitationKeyDownloadHandler = defineHandler({
  param: { '~standard': type({ invitation_key: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
})

export const postApiV1ChartsChartSummaryHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ChartDateRequestSchema['~standard'] },
  response: {
    '~standard': type({ 'start_date?': 'string', 'end_date?': 'string' }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    )['~standard'],
  },
})

export const postApiV1ChartsEntityTotalsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      entity: type(
        "'clients' | 'invoices' | 'quotes' | 'credits' | 'payments' | 'recurring_invoices' | 'purchase_orders' | 'expenses' | 'recurring_expenses'",
      ).describe(
        'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({ '[string]': type({ 'amount?': 'string', 'count?': 'number.integer' }) }),
    })['~standard'],
  },
})

export const postApiV1ChartsAnalyticsSummaryHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ChartDateRequestSchema['~standard'] },
  response: {
    '~standard': type({ 'start_date?': 'string', 'end_date?': 'string' }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    )['~standard'],
  },
})

export const postApiV1ChartsAnalyticsTotalsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ChartDateRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'currencies?': type({ '[string]': 'string' }),
      'start_date?': 'string',
      'end_date?': 'string',
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    )['~standard'],
  },
})

export const postApiV1ChartsCashflowForecastHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ChartForecastRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'bucket_type?': 'string',
      'buckets?': type(
        type({
          'period?': 'string',
          'period_start?': 'string',
          'period_end?': 'string',
          'inflows?': 'unknown',
          'outflows?': 'unknown',
          'net?': 'number',
          'weighted_net?': 'number',
          'confidence?': 'number',
        }),
      ).array(),
      'totals?': type({
        'total_inflows?': 'number',
        'weighted_inflows?': 'number',
        'total_outflows?': 'number',
        'net?': 'number',
        'weighted_net?': 'number',
      }),
    })['~standard'],
  },
})

export const postApiV1ChartsClientPaymentAnalyticsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ChartDateRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'company_summary?': type({
        'avg_payment_days?': 'number',
        'stddev_payment_days?': 'number',
        'total_invoices?': 'number',
        'late_payment_ratio?': 'number',
      }),
      'thresholds?': type({
        'avg_days?': type({ 'green?': 'number', 'yellow?': 'number' }),
        'stddev?': type({ 'green?': 'number', 'yellow?': 'number' }),
        'late_rate?': type({ 'green?': 'number', 'yellow?': 'number' }),
        'data_points?': type({ 'green?': 'number', 'yellow?': 'number' }),
      }),
      'clients?': type(type({})).array(),
    })['~standard'],
  },
})

export const postApiV1ChartsProjectAnalyticsProjectHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ChartDateRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'budget_summary?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'client_id?': 'string',
          'budgeted_hours?': 'number',
          'current_hours?': 'number',
          'task_rate?': 'number',
          'due_date?': 'unknown | null',
          'total_tasks?': 'number',
          'invoiced_tasks?': 'number',
          'uninvoiced_tasks?': 'number',
          'running_tasks?': 'number',
          'utilization?': 'number',
          'hours_remaining?': 'number',
          'budgeted_amount?': 'number',
          'actual_amount?': 'number',
          'remaining_budget?': 'number',
          'budget_utilization?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'budget_vs_actual?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'budgeted_amount?': 'number',
          'actual_amount?': 'number',
          'labor_value?': 'number',
          'expense_amount?': 'number',
          'remaining_budget?': 'number',
          'budget_utilization?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'estimated_vs_logged_hours?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'estimated_hours?': 'number',
          'logged_hours?': 'number',
          'billable_hours?': 'number',
          'remaining_hours?': 'number',
          'task_estimated_hours?': 'number',
          'remaining_estimated_hours?': 'number',
          'unestimated_active_task_count?': 'number',
          'active_tasks_over_estimate_count?': 'number',
          'utilization?': 'number',
        }),
      ).array(),
      'invoice_progress?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'completion_percentage?': 'number',
          'work_value?': 'number',
          'invoiced_amount?': 'number',
          'paid_amount?': 'number',
          'outstanding_amount?': 'number',
          'unbilled_amount?': 'number',
          'invoice_progress?': 'number',
          'paid_progress?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'forecast_completion?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'average_daily_velocity?': 'number',
          'remaining_hours?': 'number',
          'forecast_finish_date?': 'string',
          'due_date?': 'unknown | null',
          'schedule_variance_days?': 'unknown | null',
        }),
      ).array(),
      'project_health?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'health_score?': 'number',
          'health_status?': 'string',
          'indicators?': 'unknown',
        }),
      ).array(),
      'team_contribution?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'team_contribution?': type(type({})).array(),
        }),
      ).array(),
      'time_distribution?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'time_distribution?': type(type({})).array(),
        }),
      ).array(),
      'unbilled_hours?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'unbilled_hours?': 'number',
          'unbilled_amount?': 'number',
          'uninvoiced_tasks?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'velocity_trend?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'velocity_trend?': type(type({})).array(),
        }),
      ).array(),
      'timeline_variance?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'due_date?': 'unknown | null',
          'forecast_finish_date?': 'string',
          'completion_percentage?': 'number',
          'ideal_progress_percentage?': 'unknown | null',
          'schedule_variance_days?': 'unknown | null',
        }),
      ).array(),
      'expense_breakdown?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'expense_breakdown?': type(type({})).array(),
        }),
      ).array(),
      'cumulative_spend?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'cumulative_spend?': type(type({})).array(),
        }),
      ).array(),
      'profitability?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'client_id?': 'string',
          'invoiced_amount?': 'number',
          'expense_amount?': 'number',
          'net_margin?': 'number',
          'margin_ratio?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'metadata?': type({
        'project_count?': 'number',
        'include_drafts?': 'boolean',
        'generated_at?': 'string',
        'can_view_financials?': 'boolean',
      }),
    })['~standard'],
  },
})

export const postApiV1ChartsProjectBurnupProjectHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ProjectBurnupRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'bucket_type?': 'string',
      'project?': type({
        'id?': 'string',
        'name?': 'string',
        'client_id?': 'string',
        'start_date?': 'string',
        'due_date?': 'unknown | null',
        'budgeted_hours?': 'number',
        'task_estimated_hours?': 'number',
        'task_rate?': 'number',
        'budgeted_amount?': 'number',
        'currency_id?': 'string',
      }),
      'markers?': type({
        'due_date?': 'unknown | null',
        'budgeted_hours?': 'number',
        'task_estimated_hours?': 'number',
        'budgeted_amount?': 'number',
      }),
      'series?': type(
        type({
          'period?': 'string',
          'date?': 'string',
          'period_start?': 'string',
          'period_end?': 'string',
          'logged_hours?': 'number',
          'billable_hours?': 'number',
          'task_value?': 'number',
          'invoiced_amount?': 'number',
          'paid_to_date?': 'number',
          'outstanding_amount?': 'number',
          'expense_amount?': 'number',
          'net_invoiced_amount?': 'number',
          'net_paid_amount?': 'number',
          'task_log_count?': 'number',
          'invoice_count?': 'number',
          'expense_count?': 'number',
          'cumulative_logged_hours?': 'number',
          'cumulative_billable_hours?': 'number',
          'cumulative_task_value?': 'number',
          'cumulative_invoiced_amount?': 'number',
          'cumulative_paid_to_date?': 'number',
          'cumulative_outstanding_amount?': 'number',
          'cumulative_expense_amount?': 'number',
          'cumulative_net_invoiced_amount?': 'number',
          'cumulative_net_paid_amount?': 'number',
          'budgeted_hours?': 'number',
          'task_estimated_hours?': 'number',
          'budgeted_amount?': 'number',
          'ideal_hours?': 'number',
          'ideal_amount?': 'number',
        }),
      ).array(),
      'totals?': type({
        'logged_hours?': 'number',
        'billable_hours?': 'number',
        'task_value?': 'number',
        'invoiced_amount?': 'number',
        'paid_to_date?': 'number',
        'outstanding_amount?': 'number',
        'expense_amount?': 'number',
        'net_invoiced_amount?': 'number',
        'net_paid_amount?': 'number',
      }),
      'metadata?': type({ 'can_view_financials?': 'boolean', 'unestimated_task_count?': 'number' }),
    })['~standard'],
  },
})

export const getApiV1ProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'index?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': 'string',
      'client_id?': 'string',
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': 'string',
      'vendor_id?': 'string',
      'filter?': 'string',
      'product_key?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(ProductSchema).array(), 'meta?': MetaSchema })['~standard'],
  },
})

export const postApiV1ProductsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ProductRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ProductSchema })['~standard'] },
})

export const getApiV1ProductsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProductSchema })['~standard'] },
})

export const putApiV1ProductsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ProductRequestSchema['~standard'] },
  response: { '~standard': type({ 'data?': ProductSchema })['~standard'] },
})

export const deleteApiV1ProductsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProductSchema })['~standard'] },
})

export const getApiV1ProductsIdEditHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProductSchema })['~standard'] },
})

export const getApiV1ProductsCreateHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProductSchema })['~standard'] },
})

export const postApiV1ProductsBulkHandler = defineHandler({
  query: { '~standard': type({ 'index?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  json: { '~standard': ProductBulkActionSchema['~standard'] },
  response: { '~standard': type({ 'data?': type(ProductSchema).array() })['~standard'] },
})

export const postApiV1ProductsIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-api-token': 'string', 'x-requested-with': 'string' })['~standard'],
  },
  form: {
    '~standard': type({
      '_method?': 'string',
      'documents?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
    })['~standard'],
  },
  response: { '~standard': type({ 'data?': ProductSchema })['~standard'] },
})

export const getWebcronHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-with': 'string' })['~standard'] },
})
