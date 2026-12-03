import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LocationTypeEnumSchema = z.literal('Point')

export type LocationTypeEnum = z.infer<typeof LocationTypeEnumSchema>

export const LocationSchema = z.object({
  coordinates: z.array(z.number()).length(2),
  type: LocationTypeEnumSchema,
})

export type Location = z.infer<typeof LocationSchema>

export const NestedAddressSchema = z.object({
  apartment_number: z.string().max(100).nullable().exactOptional(),
  city: z.string().max(100).exactOptional(),
  country: z.string().max(100).exactOptional(),
  country_code: z.string().max(2).exactOptional(),
  formatted_address: z.string().max(250).exactOptional(),
  geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  google_place_id: z.string().max(250).exactOptional(),
  house_number: z.string().max(100).exactOptional(),
  location: LocationSchema.nullable().exactOptional(),
  point_of_interest: z.string().max(100).exactOptional(),
  postal_code: z.string().max(100).exactOptional(),
  raw_address: z.string().max(250).exactOptional(),
  state: z.string().max(100).exactOptional(),
  street: z.string().max(200).exactOptional(),
})

export type NestedAddress = z.infer<typeof NestedAddressSchema>

export const AccountBillingMethodEnumSchema = z.enum([
  'braintree',
  'free',
  'invoice',
  'stripe',
  'trial',
])

export type AccountBillingMethodEnum = z.infer<typeof AccountBillingMethodEnumSchema>

export const CountryCodeEnumSchema = z.enum([
  'AW',
  'AF',
  'AO',
  'AI',
  'AX',
  'AL',
  'AD',
  'AE',
  'AR',
  'AM',
  'AS',
  'AQ',
  'TF',
  'AG',
  'AU',
  'AT',
  'AZ',
  'BI',
  'BE',
  'BJ',
  'BQ',
  'BF',
  'BD',
  'BG',
  'BH',
  'BS',
  'BA',
  'BL',
  'BY',
  'BZ',
  'BM',
  'BO',
  'BR',
  'BB',
  'BN',
  'BT',
  'BV',
  'BW',
  'CF',
  'CA',
  'CC',
  'CH',
  'CL',
  'CN',
  'CI',
  'CM',
  'CD',
  'CG',
  'CK',
  'CO',
  'KM',
  'CV',
  'CR',
  'CU',
  'CW',
  'CX',
  'KY',
  'CY',
  'CZ',
  'DE',
  'DJ',
  'DM',
  'DK',
  'DO',
  'DZ',
  'EC',
  'EG',
  'ER',
  'EH',
  'ES',
  'EE',
  'ET',
  'FI',
  'FJ',
  'FK',
  'FR',
  'FO',
  'FM',
  'GA',
  'GB',
  'GE',
  'GG',
  'GH',
  'GI',
  'GN',
  'GP',
  'GM',
  'GW',
  'GQ',
  'GR',
  'GD',
  'GL',
  'GT',
  'GF',
  'GU',
  'GY',
  'HK',
  'HM',
  'HN',
  'HR',
  'HT',
  'HU',
  'ID',
  'IM',
  'IN',
  'IO',
  'IE',
  'IR',
  'IQ',
  'IS',
  'IL',
  'IT',
  'JM',
  'JE',
  'JO',
  'JP',
  'KZ',
  'KE',
  'KG',
  'KH',
  'KI',
  'KN',
  'KR',
  'KW',
  'LA',
  'LB',
  'LR',
  'LY',
  'LC',
  'LI',
  'LK',
  'LS',
  'LT',
  'LU',
  'LV',
  'MO',
  'MF',
  'MA',
  'MC',
  'MD',
  'MG',
  'MV',
  'MX',
  'MH',
  'MK',
  'ML',
  'MT',
  'MM',
  'ME',
  'MN',
  'MP',
  'MZ',
  'MR',
  'MS',
  'MQ',
  'MU',
  'MW',
  'MY',
  'YT',
  'NA',
  'NC',
  'NE',
  'NF',
  'NG',
  'NI',
  'NU',
  'NL',
  'NO',
  'NP',
  'NR',
  'NZ',
  'OM',
  'PK',
  'PA',
  'PN',
  'PE',
  'PH',
  'PW',
  'PG',
  'PL',
  'PR',
  'KP',
  'PT',
  'PY',
  'PS',
  'PF',
  'QA',
  'RE',
  'RO',
  'RU',
  'RW',
  'SA',
  'SD',
  'SN',
  'SG',
  'GS',
  'SH',
  'SJ',
  'SB',
  'SL',
  'SV',
  'SM',
  'SO',
  'PM',
  'RS',
  'SS',
  'ST',
  'SR',
  'SK',
  'SI',
  'SE',
  'SZ',
  'SX',
  'SC',
  'SY',
  'TC',
  'TD',
  'TG',
  'TH',
  'TJ',
  'TK',
  'TM',
  'TL',
  'TO',
  'TT',
  'TN',
  'TR',
  'TV',
  'TW',
  'TZ',
  'UG',
  'UA',
  'UM',
  'UY',
  'US',
  'UZ',
  'VA',
  'VC',
  'VE',
  'VG',
  'VI',
  'VN',
  'VU',
  'WF',
  'WS',
  'YE',
  'ZA',
  'ZM',
  'ZW',
])

export type CountryCodeEnum = z.infer<typeof CountryCodeEnumSchema>

export const BlankEnumSchema = z.literal('')

export type BlankEnum = z.infer<typeof BlankEnumSchema>

export const DateFormatEnumSchema = z.enum(['DD.MM.YYYY', 'YYYY-MM-DD', 'DD/MM/YYYY', 'MM/DD/YYYY'])

export type DateFormatEnum = z.infer<typeof DateFormatEnumSchema>

export const DistanceUnitsEnumSchema = z.enum(['kilometers', 'miles'])

export type DistanceUnitsEnum = z.infer<typeof DistanceUnitsEnumSchema>

export const FeatureAddressAutosuggestProviderEnumSchema = z.enum([
  'google',
  'heremaps',
  'regio',
  'janaseta',
])

export type FeatureAddressAutosuggestProviderEnum = z.infer<
  typeof FeatureAddressAutosuggestProviderEnumSchema
>

export const LanguageEnumSchema = z.enum([
  'af',
  'ar',
  'ar-dz',
  'ast',
  'az',
  'bg',
  'be',
  'bn',
  'br',
  'bs',
  'ca',
  'cs',
  'cy',
  'da',
  'de',
  'dsb',
  'el',
  'en',
  'en-au',
  'en-gb',
  'eo',
  'es',
  'es-ar',
  'es-co',
  'es-mx',
  'es-ni',
  'es-ve',
  'et',
  'eu',
  'fa',
  'fi',
  'fr',
  'fy',
  'ga',
  'gd',
  'gl',
  'he',
  'hi',
  'hr',
  'hsb',
  'hu',
  'hy',
  'ia',
  'id',
  'ig',
  'io',
  'is',
  'it',
  'ja',
  'ka',
  'kab',
  'kk',
  'km',
  'kn',
  'ko',
  'ky',
  'lb',
  'lt',
  'lv',
  'mk',
  'ml',
  'mn',
  'mr',
  'my',
  'nb',
  'ne',
  'nl',
  'nn',
  'os',
  'pa',
  'pl',
  'pt',
  'pt-br',
  'ro',
  'ru',
  'sk',
  'sl',
  'sq',
  'sr',
  'sr-latn',
  'sv',
  'sw',
  'ta',
  'te',
  'tg',
  'th',
  'tk',
  'tr',
  'tt',
  'udm',
  'uk',
  'ur',
  'uz',
  'vi',
  'zh-hans',
  'zh-hant',
])

export type LanguageEnum = z.infer<typeof LanguageEnumSchema>

export const ObjectiveEnumSchema = z.enum(['vehicles', 'transport_time', 'completion_time'])

export type ObjectiveEnum = z.infer<typeof ObjectiveEnumSchema>

export const AccountStateEnumSchema = z.enum([
  'active',
  'deactive',
  'trial_expired',
  'payment_overdue',
])

export type AccountStateEnum = z.infer<typeof AccountStateEnumSchema>

export const TaskExpiryStateEnumSchema = z.enum(['cancelled', 'completed'])

export type TaskExpiryStateEnum = z.infer<typeof TaskExpiryStateEnumSchema>

export const TimeFormatEnumSchema = z.enum(['HH:mm', 'h:mm A'])

export type TimeFormatEnum = z.infer<typeof TimeFormatEnumSchema>

export const TimezoneEnumSchema = z.enum([
  'Africa/Abidjan',
  'Africa/Accra',
  'Africa/Addis_Ababa',
  'Africa/Algiers',
  'Africa/Asmara',
  'Africa/Bamako',
  'Africa/Bangui',
  'Africa/Banjul',
  'Africa/Bissau',
  'Africa/Blantyre',
  'Africa/Brazzaville',
  'Africa/Bujumbura',
  'Africa/Cairo',
  'Africa/Casablanca',
  'Africa/Ceuta',
  'Africa/Conakry',
  'Africa/Dakar',
  'Africa/Dar_es_Salaam',
  'Africa/Djibouti',
  'Africa/Douala',
  'Africa/El_Aaiun',
  'Africa/Freetown',
  'Africa/Gaborone',
  'Africa/Harare',
  'Africa/Johannesburg',
  'Africa/Juba',
  'Africa/Kampala',
  'Africa/Khartoum',
  'Africa/Kigali',
  'Africa/Kinshasa',
  'Africa/Lagos',
  'Africa/Libreville',
  'Africa/Lome',
  'Africa/Luanda',
  'Africa/Lubumbashi',
  'Africa/Lusaka',
  'Africa/Malabo',
  'Africa/Maputo',
  'Africa/Maseru',
  'Africa/Mbabane',
  'Africa/Mogadishu',
  'Africa/Monrovia',
  'Africa/Nairobi',
  'Africa/Ndjamena',
  'Africa/Niamey',
  'Africa/Nouakchott',
  'Africa/Ouagadougou',
  'Africa/Porto-Novo',
  'Africa/Sao_Tome',
  'Africa/Tripoli',
  'Africa/Tunis',
  'Africa/Windhoek',
  'America/Adak',
  'America/Anchorage',
  'America/Anguilla',
  'America/Antigua',
  'America/Araguaina',
  'America/Argentina/Buenos_Aires',
  'America/Argentina/Catamarca',
  'America/Argentina/Cordoba',
  'America/Argentina/Jujuy',
  'America/Argentina/La_Rioja',
  'America/Argentina/Mendoza',
  'America/Argentina/Rio_Gallegos',
  'America/Argentina/Salta',
  'America/Argentina/San_Juan',
  'America/Argentina/San_Luis',
  'America/Argentina/Tucuman',
  'America/Argentina/Ushuaia',
  'America/Aruba',
  'America/Asuncion',
  'America/Atikokan',
  'America/Bahia',
  'America/Bahia_Banderas',
  'America/Barbados',
  'America/Belem',
  'America/Belize',
  'America/Blanc-Sablon',
  'America/Boa_Vista',
  'America/Bogota',
  'America/Boise',
  'America/Cambridge_Bay',
  'America/Campo_Grande',
  'America/Cancun',
  'America/Caracas',
  'America/Cayenne',
  'America/Cayman',
  'America/Chicago',
  'America/Chihuahua',
  'America/Costa_Rica',
  'America/Creston',
  'America/Cuiaba',
  'America/Curacao',
  'America/Danmarkshavn',
  'America/Dawson',
  'America/Dawson_Creek',
  'America/Denver',
  'America/Detroit',
  'America/Dominica',
  'America/Edmonton',
  'America/Eirunepe',
  'America/El_Salvador',
  'America/Fort_Nelson',
  'America/Fortaleza',
  'America/Glace_Bay',
  'America/Goose_Bay',
  'America/Grand_Turk',
  'America/Grenada',
  'America/Guadeloupe',
  'America/Guatemala',
  'America/Guayaquil',
  'America/Guyana',
  'America/Halifax',
  'America/Havana',
  'America/Hermosillo',
  'America/Indiana/Indianapolis',
  'America/Indiana/Knox',
  'America/Indiana/Marengo',
  'America/Indiana/Petersburg',
  'America/Indiana/Tell_City',
  'America/Indiana/Vevay',
  'America/Indiana/Vincennes',
  'America/Indiana/Winamac',
  'America/Inuvik',
  'America/Iqaluit',
  'America/Jamaica',
  'America/Juneau',
  'America/Kentucky/Louisville',
  'America/Kentucky/Monticello',
  'America/Kralendijk',
  'America/La_Paz',
  'America/Lima',
  'America/Los_Angeles',
  'America/Lower_Princes',
  'America/Maceio',
  'America/Managua',
  'America/Manaus',
  'America/Marigot',
  'America/Martinique',
  'America/Matamoros',
  'America/Mazatlan',
  'America/Menominee',
  'America/Merida',
  'America/Metlakatla',
  'America/Mexico_City',
  'America/Miquelon',
  'America/Moncton',
  'America/Monterrey',
  'America/Montevideo',
  'America/Montserrat',
  'America/Nassau',
  'America/New_York',
  'America/Nipigon',
  'America/Nome',
  'America/Noronha',
  'America/North_Dakota/Beulah',
  'America/North_Dakota/Center',
  'America/North_Dakota/New_Salem',
  'America/Nuuk',
  'America/Ojinaga',
  'America/Panama',
  'America/Pangnirtung',
  'America/Paramaribo',
  'America/Phoenix',
  'America/Port-au-Prince',
  'America/Port_of_Spain',
  'America/Porto_Velho',
  'America/Puerto_Rico',
  'America/Punta_Arenas',
  'America/Rainy_River',
  'America/Rankin_Inlet',
  'America/Recife',
  'America/Regina',
  'America/Resolute',
  'America/Rio_Branco',
  'America/Santarem',
  'America/Santiago',
  'America/Santo_Domingo',
  'America/Sao_Paulo',
  'America/Scoresbysund',
  'America/Sitka',
  'America/St_Barthelemy',
  'America/St_Johns',
  'America/St_Kitts',
  'America/St_Lucia',
  'America/St_Thomas',
  'America/St_Vincent',
  'America/Swift_Current',
  'America/Tegucigalpa',
  'America/Thule',
  'America/Thunder_Bay',
  'America/Tijuana',
  'America/Toronto',
  'America/Tortola',
  'America/Vancouver',
  'America/Whitehorse',
  'America/Winnipeg',
  'America/Yakutat',
  'America/Yellowknife',
  'Antarctica/Casey',
  'Antarctica/Davis',
  'Antarctica/DumontDUrville',
  'Antarctica/Macquarie',
  'Antarctica/Mawson',
  'Antarctica/McMurdo',
  'Antarctica/Palmer',
  'Antarctica/Rothera',
  'Antarctica/Syowa',
  'Antarctica/Troll',
  'Antarctica/Vostok',
  'Arctic/Longyearbyen',
  'Asia/Aden',
  'Asia/Almaty',
  'Asia/Amman',
  'Asia/Anadyr',
  'Asia/Aqtau',
  'Asia/Aqtobe',
  'Asia/Ashgabat',
  'Asia/Atyrau',
  'Asia/Baghdad',
  'Asia/Bahrain',
  'Asia/Baku',
  'Asia/Bangkok',
  'Asia/Barnaul',
  'Asia/Beirut',
  'Asia/Bishkek',
  'Asia/Brunei',
  'Asia/Chita',
  'Asia/Choibalsan',
  'Asia/Colombo',
  'Asia/Damascus',
  'Asia/Dhaka',
  'Asia/Dili',
  'Asia/Dubai',
  'Asia/Dushanbe',
  'Asia/Famagusta',
  'Asia/Gaza',
  'Asia/Hebron',
  'Asia/Ho_Chi_Minh',
  'Asia/Hong_Kong',
  'Asia/Hovd',
  'Asia/Irkutsk',
  'Asia/Jakarta',
  'Asia/Jayapura',
  'Asia/Jerusalem',
  'Asia/Kabul',
  'Asia/Kamchatka',
  'Asia/Karachi',
  'Asia/Kathmandu',
  'Asia/Khandyga',
  'Asia/Kolkata',
  'Asia/Krasnoyarsk',
  'Asia/Kuala_Lumpur',
  'Asia/Kuching',
  'Asia/Kuwait',
  'Asia/Macau',
  'Asia/Magadan',
  'Asia/Makassar',
  'Asia/Manila',
  'Asia/Muscat',
  'Asia/Nicosia',
  'Asia/Novokuznetsk',
  'Asia/Novosibirsk',
  'Asia/Omsk',
  'Asia/Oral',
  'Asia/Phnom_Penh',
  'Asia/Pontianak',
  'Asia/Pyongyang',
  'Asia/Qatar',
  'Asia/Qostanay',
  'Asia/Qyzylorda',
  'Asia/Riyadh',
  'Asia/Sakhalin',
  'Asia/Samarkand',
  'Asia/Seoul',
  'Asia/Shanghai',
  'Asia/Singapore',
  'Asia/Srednekolymsk',
  'Asia/Taipei',
  'Asia/Tashkent',
  'Asia/Tbilisi',
  'Asia/Tehran',
  'Asia/Thimphu',
  'Asia/Tokyo',
  'Asia/Tomsk',
  'Asia/Ulaanbaatar',
  'Asia/Urumqi',
  'Asia/Ust-Nera',
  'Asia/Vientiane',
  'Asia/Vladivostok',
  'Asia/Yakutsk',
  'Asia/Yangon',
  'Asia/Yekaterinburg',
  'Asia/Yerevan',
  'Atlantic/Azores',
  'Atlantic/Bermuda',
  'Atlantic/Canary',
  'Atlantic/Cape_Verde',
  'Atlantic/Faroe',
  'Atlantic/Madeira',
  'Atlantic/Reykjavik',
  'Atlantic/South_Georgia',
  'Atlantic/St_Helena',
  'Atlantic/Stanley',
  'Australia/Adelaide',
  'Australia/Brisbane',
  'Australia/Broken_Hill',
  'Australia/Darwin',
  'Australia/Eucla',
  'Australia/Hobart',
  'Australia/Lindeman',
  'Australia/Lord_Howe',
  'Australia/Melbourne',
  'Australia/Perth',
  'Australia/Sydney',
  'Canada/Atlantic',
  'Canada/Central',
  'Canada/Eastern',
  'Canada/Mountain',
  'Canada/Newfoundland',
  'Canada/Pacific',
  'Europe/Amsterdam',
  'Europe/Andorra',
  'Europe/Astrakhan',
  'Europe/Athens',
  'Europe/Belgrade',
  'Europe/Berlin',
  'Europe/Bratislava',
  'Europe/Brussels',
  'Europe/Bucharest',
  'Europe/Budapest',
  'Europe/Busingen',
  'Europe/Chisinau',
  'Europe/Copenhagen',
  'Europe/Dublin',
  'Europe/Gibraltar',
  'Europe/Guernsey',
  'Europe/Helsinki',
  'Europe/Isle_of_Man',
  'Europe/Istanbul',
  'Europe/Jersey',
  'Europe/Kaliningrad',
  'Europe/Kiev',
  'Europe/Kirov',
  'Europe/Lisbon',
  'Europe/Ljubljana',
  'Europe/London',
  'Europe/Luxembourg',
  'Europe/Madrid',
  'Europe/Malta',
  'Europe/Mariehamn',
  'Europe/Minsk',
  'Europe/Monaco',
  'Europe/Moscow',
  'Europe/Oslo',
  'Europe/Paris',
  'Europe/Podgorica',
  'Europe/Prague',
  'Europe/Riga',
  'Europe/Rome',
  'Europe/Samara',
  'Europe/San_Marino',
  'Europe/Sarajevo',
  'Europe/Saratov',
  'Europe/Simferopol',
  'Europe/Skopje',
  'Europe/Sofia',
  'Europe/Stockholm',
  'Europe/Tallinn',
  'Europe/Tirane',
  'Europe/Ulyanovsk',
  'Europe/Uzhgorod',
  'Europe/Vaduz',
  'Europe/Vatican',
  'Europe/Vienna',
  'Europe/Vilnius',
  'Europe/Volgograd',
  'Europe/Warsaw',
  'Europe/Zagreb',
  'Europe/Zaporozhye',
  'Europe/Zurich',
  'GMT',
  'Indian/Antananarivo',
  'Indian/Chagos',
  'Indian/Christmas',
  'Indian/Cocos',
  'Indian/Comoro',
  'Indian/Kerguelen',
  'Indian/Mahe',
  'Indian/Maldives',
  'Indian/Mauritius',
  'Indian/Mayotte',
  'Indian/Reunion',
  'Pacific/Apia',
  'Pacific/Auckland',
  'Pacific/Bougainville',
  'Pacific/Chatham',
  'Pacific/Chuuk',
  'Pacific/Easter',
  'Pacific/Efate',
  'Pacific/Fakaofo',
  'Pacific/Fiji',
  'Pacific/Funafuti',
  'Pacific/Galapagos',
  'Pacific/Gambier',
  'Pacific/Guadalcanal',
  'Pacific/Guam',
  'Pacific/Honolulu',
  'Pacific/Kanton',
  'Pacific/Kiritimati',
  'Pacific/Kosrae',
  'Pacific/Kwajalein',
  'Pacific/Majuro',
  'Pacific/Marquesas',
  'Pacific/Midway',
  'Pacific/Nauru',
  'Pacific/Niue',
  'Pacific/Norfolk',
  'Pacific/Noumea',
  'Pacific/Pago_Pago',
  'Pacific/Palau',
  'Pacific/Pitcairn',
  'Pacific/Pohnpei',
  'Pacific/Port_Moresby',
  'Pacific/Rarotonga',
  'Pacific/Saipan',
  'Pacific/Tahiti',
  'Pacific/Tarawa',
  'Pacific/Tongatapu',
  'Pacific/Wake',
  'Pacific/Wallis',
  'US/Alaska',
  'US/Arizona',
  'US/Central',
  'US/Eastern',
  'US/Hawaii',
  'US/Mountain',
  'US/Pacific',
  'UTC',
])

export type TimezoneEnum = z.infer<typeof TimezoneEnumSchema>

export const Type21dEnumSchema = z.enum(['service', 'delivery'])

export type Type21dEnum = z.infer<typeof Type21dEnumSchema>

export const AccountSchema = z.object({
  address: NestedAddressSchema.nullable().exactOptional(),
  assignee_proximity_radius: z.int().min(0).max(2147483647).exactOptional(),
  auto_assign_max_distance: z
    .int()
    .min(-2147483648)
    .max(2147483647)
    .nullable()
    .meta({ description: 'How far can a task be auto assigned to a worker in meters?' })
    .exactOptional(),
  auto_assign_max_tasks: z
    .int()
    .min(-2147483648)
    .max(2147483647)
    .nullable()
    .meta({ description: 'How many tasks can be auto assigned to a worker?' })
    .exactOptional(),
  auto_assign_optimize: z
    .boolean()
    .meta({ description: 'Check the optimizer results before assignment?' })
    .exactOptional(),
  auto_assign_orders: z.boolean().exactOptional(),
  auto_assign_rotate: z
    .object({})
    .nullable()
    .meta({
      description:
        'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
    })
    .exactOptional(),
  auto_assign_time_before: z.string().nullable().exactOptional(),
  billing_address: z.string().max(200).exactOptional(),
  billing_company: z.string().max(100).exactOptional(),
  billing_country: z.string().max(100).exactOptional(),
  billing_email: z.email().max(254).exactOptional(),
  billing_method: AccountBillingMethodEnumSchema.meta({ readOnly: true }),
  billing_name: z.string().max(100).exactOptional(),
  billing_phone: z.string().max(20).exactOptional(),
  billing_vatin: z.string().max(20).exactOptional(),
  calendar_task_template: z.string().meta({ readOnly: true }),
  country_code: z.xor([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
  custom_integration_url: z.url().meta({ readOnly: true }),
  dashboard_task_template: z.string().meta({ readOnly: true }),
  dashboard_worker_limit: z.int().meta({ readOnly: true }),
  date_format: DateFormatEnumSchema.exactOptional(),
  distance_units: DistanceUnitsEnumSchema.exactOptional(),
  email: z.email().max(254).exactOptional(),
  feature_address_autosuggest_provider: FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
  feature_app_task_search: z.boolean().exactOptional(),
  feature_change_task_account: z.boolean().meta({ readOnly: true }),
  feature_document_signing: z
    .boolean()
    .meta({ description: 'Allow choosing documents to sign.' })
    .exactOptional(),
  feature_geocoding_country_code: CountryCodeEnumSchema.meta({
    description: 'Limit geocoding to the selected country.',
    readOnly: true,
  }),
  feature_navigation_app_selection: z.boolean().exactOptional(),
  feature_navigation_use_address: z.boolean().exactOptional(),
  feature_show_tutorial: z.boolean().exactOptional(),
  feature_show_unassigned_to_workers: z.boolean().exactOptional(),
  feature_task_accept: z.boolean().exactOptional(),
  feature_task_created_sound: z.boolean().exactOptional(),
  feature_task_reject: z.boolean().exactOptional(),
  feature_tracker_reviews_allowed: z.boolean().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  language: LanguageEnumSchema.exactOptional(),
  managers: z.url().meta({ readOnly: true }),
  name: z.string().max(100),
  notification_emails: z.array(z.email().max(254)).exactOptional(),
  optimization_objective: ObjectiveEnumSchema.meta({
    description: 'Specify the default objective for your optimizationions',
  }).exactOptional(),
  optimize_after_create: z.boolean().exactOptional(),
  owner: z.url().meta({ readOnly: true }),
  reference_autogenerate: z.boolean().exactOptional(),
  reference_length: z.int().min(-2147483648).max(2147483647).exactOptional(),
  reference_offset: z.int().min(-2147483648).max(2147483647).exactOptional(),
  reference_prefix: z.string().max(50).exactOptional(),
  registry_code: z.string().max(20).exactOptional(),
  review_emails: z.array(z.email().max(254)).exactOptional(),
  route_end_address: NestedAddressSchema.nullable().exactOptional(),
  route_start_address: NestedAddressSchema.nullable().exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .meta({ readOnly: true }),
  state: AccountStateEnumSchema.meta({ readOnly: true }),
  stripe_customer_id: z.string().meta({ readOnly: true }),
  stripe_payment_method_id: z
    .string()
    .meta({
      description: 'Reflects current default payment method. For reference only. ',
      readOnly: true,
    }),
  task_duration: z.object({}).exactOptional(),
  task_expiry_duration_from_complete_after: z
    .object({})
    .nullable()
    .meta({ description: 'HH:mm:ss' })
    .exactOptional(),
  task_expiry_duration_from_complete_before: z
    .object({})
    .nullable()
    .meta({ description: 'HH:mm:ss' })
    .exactOptional(),
  task_expiry_state: TaskExpiryStateEnumSchema.exactOptional(),
  time_format: TimeFormatEnumSchema.exactOptional(),
  timezone: TimezoneEnumSchema.exactOptional(),
  type: z.xor([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
  url: z.url().meta({ readOnly: true }),
  vatin: z.string().max(20).exactOptional(),
  website: z.string().max(200).exactOptional(),
  workers: z.url().meta({ readOnly: true }),
})

export type Account = z.infer<typeof AccountSchema>

export const AccountOwnerChangeSchema = z.object({ owner: z.url() })

export type AccountOwnerChange = z.infer<typeof AccountOwnerChangeSchema>

export const AccountRoleStateEnumSchema = z.enum(['inactive', 'active', 'deleted'])

export type AccountRoleStateEnum = z.infer<typeof AccountRoleStateEnumSchema>

export const VehicleProfileEnumSchema = z.enum([
  'bike',
  'bus',
  'car',
  'foot',
  'scooter',
  'small_truck',
  'truck',
])

export type VehicleProfileEnum = z.infer<typeof VehicleProfileEnumSchema>

export const AccountRoleSchema = z.object({
  account: z.url(),
  activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  display_name: z.string().max(100).nullable().exactOptional(),
  email: z.email().meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  is_active: z.boolean().meta({ readOnly: true }),
  is_integration: z.boolean().exactOptional(),
  is_manager: z.boolean().exactOptional(),
  is_on_duty: z.boolean().meta({ readOnly: true }),
  is_worker: z.boolean().exactOptional(),
  last_time_location: z.url().meta({ readOnly: true }),
  phone: z.string().max(128).exactOptional(),
  route_end_address: NestedAddressSchema.nullable().exactOptional(),
  route_start_address: NestedAddressSchema.nullable().exactOptional(),
  show_unassigned: z.boolean().exactOptional(),
  signature_image: z.url().meta({ readOnly: true }),
  state: AccountRoleStateEnumSchema.meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  user: z.url().exactOptional(),
  vehicle_capacity: z.array(z.int().min(-2147483648).max(2147483647)).nullable().exactOptional(),
  vehicle_profile: VehicleProfileEnumSchema.exactOptional(),
  vehicle_registration_number: z.string().max(32).exactOptional(),
  vehicle_service_time_factor: z
    .string()
    .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
    .exactOptional(),
  vehicle_speed_factor: z
    .string()
    .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
    .exactOptional(),
})

export type AccountRole = z.infer<typeof AccountRoleSchema>

export const AccountRoleActivationSchema = z.object({ token: z.uuid().meta({ writeOnly: true }) })

export type AccountRoleActivation = z.infer<typeof AccountRoleActivationSchema>

export const AccountRoleTokenSchema = z.object({ token: z.uuid().meta({ readOnly: true }) })

export type AccountRoleToken = z.infer<typeof AccountRoleTokenSchema>

export const AccountStripePaymentMethodAttachSchema = z.object({
  set_default: z.boolean().default(true).exactOptional(),
  stripe_customer_id: z.string().max(255).exactOptional(),
  stripe_payment_method_id: z
    .string()
    .max(255)
    .meta({ description: 'Reflects current default payment method. For reference only. ' }),
})

export type AccountStripePaymentMethodAttach = z.infer<
  typeof AccountStripePaymentMethodAttachSchema
>

export const AccountStripePaymentMethodDetachSchema = z.object({
  stripe_payment_method_id: z
    .string()
    .max(255)
    .meta({ description: 'Reflects current default payment method. For reference only. ' }),
})

export type AccountStripePaymentMethodDetach = z.infer<
  typeof AccountStripePaymentMethodDetachSchema
>

export const AccountStripePaymentMethodGetSchema = z.object({
  payment_method_id: z.string().max(100),
})

export type AccountStripePaymentMethodGet = z.infer<typeof AccountStripePaymentMethodGetSchema>

export const AccountStripePaymentMethodSetDefaultSchema = z.object({
  stripe_payment_method_id: z
    .string()
    .max(255)
    .meta({ description: 'Reflects current default payment method. For reference only. ' }),
})

export type AccountStripePaymentMethodSetDefault = z.infer<
  typeof AccountStripePaymentMethodSetDefaultSchema
>

export const AccountStripePaymentMethodsSchema = z.object({
  default_payment_method_id: z.string().max(100).meta({ readOnly: true }),
})

export type AccountStripePaymentMethods = z.infer<typeof AccountStripePaymentMethodsSchema>

export const AccountStripeSetupAttemptGetSchema = z.object({
  setup_attempt_id: z.string().max(100),
})

export type AccountStripeSetupAttemptGet = z.infer<typeof AccountStripeSetupAttemptGetSchema>

export const AccountStripeSetupIntentCreateSchema = z.object({
  payment_method_id: z.string().max(100),
})

export type AccountStripeSetupIntentCreate = z.infer<typeof AccountStripeSetupIntentCreateSchema>

export const AccountStripeSetupIntentGetSchema = z.object({ setup_intent_id: z.string().max(100) })

export type AccountStripeSetupIntentGet = z.infer<typeof AccountStripeSetupIntentGetSchema>

export const AccountStripeSetupIntentsGetSchema = z.object({
  payment_method_id: z.string().max(100).nullable().exactOptional(),
})

export type AccountStripeSetupIntentsGet = z.infer<typeof AccountStripeSetupIntentsGetSchema>

export const AccountUserSchema = z.object({
  display_name: z.string().meta({ readOnly: true }),
  email: z.email(),
  first_name: z.string().meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  is_on_duty: z.boolean().meta({ readOnly: true }),
  last_name: z.string().meta({ readOnly: true }),
  phone: z.string().meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type AccountUser = z.infer<typeof AccountUserSchema>

export const ActionEnumSchema = z.enum([
  'update',
  'reassign',
  'assign',
  'accept',
  'unaccept',
  'reject',
  'unassign',
  'transit',
  'activate',
  'complete',
  'fail',
  'cancel',
  'assignee_near',
  'assignee_away',
])

export type ActionEnum = z.infer<typeof ActionEnumSchema>

export const AddonSchema = z.object({
  description: z.string(),
  icon: z.string(),
  id: z.uuid().meta({ readOnly: true }),
  name: z.string().max(100),
  price: z.string().max(50),
  short_description: z.string(),
  unit: z.string().max(50),
})

export type Addon = z.infer<typeof AddonSchema>

export const AppEnumSchema = z.enum(['android', 'ios', 'web'])

export type AppEnum = z.infer<typeof AppEnumSchema>

export const AssigneeProximityEnumSchema = z.enum(['away', 'near'])

export type AssigneeProximityEnum = z.infer<typeof AssigneeProximityEnumSchema>

export const AuthTokenSchema = z.object({
  password: z.string().meta({ writeOnly: true }),
  token: z.string().meta({ readOnly: true }),
  username: z.string().meta({ writeOnly: true }),
})

export type AuthToken = z.infer<typeof AuthTokenSchema>

export const AuthenticatedUserCreateSchema = z.object({
  address: NestedAddressSchema.exactOptional(),
  display_name: z.string().meta({ readOnly: true }),
  email: z.email(),
  first_name: z.string().max(30).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  last_name: z.string().max(30).exactOptional(),
  password: z.string().meta({ writeOnly: true }).exactOptional(),
  phone: z.string().max(128).exactOptional(),
  url: z.url().meta({ readOnly: true }),
})

export type AuthenticatedUserCreate = z.infer<typeof AuthenticatedUserCreateSchema>

export const AuthenticatedUserUpdateSchema = z.object({
  address: NestedAddressSchema.exactOptional(),
  display_name: z.string().meta({ readOnly: true }),
  email: z.email(),
  first_name: z.string().max(30).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  last_name: z.string().max(30).exactOptional(),
  phone: z.string().max(128).exactOptional(),
  url: z.url().meta({ readOnly: true }),
})

export type AuthenticatedUserUpdate = z.infer<typeof AuthenticatedUserUpdateSchema>

export const BraintreeCustomerSchema = z.object({
  account: z.url(),
  braintree_id: z.string().max(36).nullable().exactOptional(),
  company: z.string().max(255).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  email: z.email().max(254).exactOptional(),
  first_name: z.string().max(255).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  last_name: z.string().max(255).exactOptional(),
  payment_method_nonce: z.string().max(250).nullable().exactOptional(),
  phone: z.string().max(14).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  vat: z.string().max(20).exactOptional(),
  website: z.string().max(100).exactOptional(),
})

export type BraintreeCustomer = z.infer<typeof BraintreeCustomerSchema>

export const BraintreeTransactionSchema = z.object({
  amount: z.string().regex(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  currency: z.string().max(3).exactOptional(),
  customer: z.url(),
  id: z.uuid().meta({ readOnly: true }),
  invoice: z.url(),
  response: z.string().meta({ readOnly: true }),
  status: z.string().max(24).exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  type: z.string().max(6).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type BraintreeTransaction = z.infer<typeof BraintreeTransactionSchema>

export const ClientSchema = z.object({
  account: z.url(),
  archived: z.boolean().exactOptional(),
  contact_addresses: z.array(z.record(z.string(), z.any())).meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  name: z.string().max(200),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type Client = z.infer<typeof ClientSchema>

export const ClientRoleSchema = z.object({
  account: z.url(),
  client: z.url(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  is_active: z
    .boolean()
    .meta({ description: 'Designates whether this Client Role should be treated as active.' })
    .exactOptional(),
  is_manager: z.boolean().exactOptional(),
  phone: z.string().max(128).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  user: z.url(),
})

export type ClientRole = z.infer<typeof ClientRoleSchema>

export const ConfigurationDefaultsSchema = z.object({
  distance_units: z.string(),
  task_duration: z.object({}),
})

export type ConfigurationDefaults = z.infer<typeof ConfigurationDefaultsSchema>

export const LevelEnumSchema = z.enum(['danger', 'warning', 'success'])

export type LevelEnum = z.infer<typeof LevelEnumSchema>

export const ConfigurationNotificationSchema = z.object({
  level: LevelEnumSchema,
  message: z.string(),
  open_in_new_window: z.boolean().default(false).exactOptional(),
  persist: z.boolean().default(false).exactOptional(),
  url: z.url().nullable(),
})

export type ConfigurationNotification = z.infer<typeof ConfigurationNotificationSchema>

export const ConfigurationSettingsSchema = z.object({
  date_format: z.string(),
  task_command_queue_limit: z.object({}),
  time_format: z.string(),
})

export type ConfigurationSettings = z.infer<typeof ConfigurationSettingsSchema>

export const ReadableUserSchema = z.object({
  display_name: z.string().meta({ readOnly: true }),
  email: z.email(),
  first_name: z.string().max(30).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  intercom_hash: z.string().meta({ readOnly: true }),
  last_name: z.string().max(30).exactOptional(),
  phone: z.string().max(128).exactOptional(),
  signature_image: z.url().exactOptional(),
  url: z.url().meta({ readOnly: true }),
})

export type ReadableUser = z.infer<typeof ReadableUserSchema>

export const ConfigurationSerializerV2Schema = z.object({
  account: AccountSchema.meta({ readOnly: true }),
  app: AppEnumSchema.meta({ readOnly: true }),
  auth: z.record(z.string(), z.any()).meta({ readOnly: true }),
  billing: z.record(z.string(), z.any()).meta({ readOnly: true }),
  defaults: ConfigurationDefaultsSchema.meta({ readOnly: true }),
  features: z.record(z.string(), z.any()).meta({ readOnly: true }),
  id: z.string().meta({ readOnly: true }),
  is_client_role: z.boolean().default(false).exactOptional(),
  is_staff: z.boolean().default(false).exactOptional(),
  legacy_views: z.record(z.string(), z.any()).meta({ readOnly: true }),
  location: LocationSchema.meta({ readOnly: true }),
  notifications: z.array(ConfigurationNotificationSchema).meta({ readOnly: true }),
  permissions: z.record(z.string(), z.any()).meta({ readOnly: true }),
  settings: ConfigurationSettingsSchema.meta({ readOnly: true }),
  templates: z.record(z.string(), z.any()).meta({ readOnly: true }),
  tracking: z.record(z.string(), z.any()).meta({ readOnly: true }),
  user: ReadableUserSchema.meta({ readOnly: true }),
  version: z.string().meta({ readOnly: true }),
})

export type ConfigurationSerializerV2 = z.infer<typeof ConfigurationSerializerV2Schema>

export const NestedContactSchema = z.object({
  company: z.string().max(200).exactOptional(),
  emails: z.array(z.string().max(100)).exactOptional(),
  name: z.string().max(200).exactOptional(),
  notes: z.string().exactOptional(),
  phones: z.array(z.string().max(100)).exactOptional(),
})

export type NestedContact = z.infer<typeof NestedContactSchema>

export const ContactAddressSchema = z.object({
  account: z.url(),
  address: NestedAddressSchema,
  client: z.url().exactOptional(),
  contact: NestedContactSchema,
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  is_orderer: z.boolean().exactOptional(),
  is_receiver: z.boolean().exactOptional(),
  source: z.string().max(100).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type ContactAddress = z.infer<typeof ContactAddressSchema>

export const TasksBackgroundImportStateEnumSchema = z.enum([
  'pending',
  'started',
  'completed',
  'failed',
])

export type TasksBackgroundImportStateEnum = z.infer<typeof TasksBackgroundImportStateEnumSchema>

export const ContactAddressBackgroundImportSchema = z.object({
  account: z.url(),
  celery_task_id: z.string().meta({ readOnly: true }),
  completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  contact_addresses_created: z.array(z.url()).meta({ readOnly: true }),
  contact_addresses_data: z.array(z.record(z.string(), z.any())).meta({ writeOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().meta({ readOnly: true }),
  errors: z.record(z.string(), z.any()).meta({ readOnly: true }),
  failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  state: TasksBackgroundImportStateEnumSchema.meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type ContactAddressBackgroundImport = z.infer<typeof ContactAddressBackgroundImportSchema>

export const ContactAddressExportSchema = z.object({
  account__name: z.string().default('').exactOptional(),
  address__apartment_number: z.string().default('').exactOptional(),
  address__city: z.string().default('').exactOptional(),
  address__country: z.string().default('').exactOptional(),
  address__country_code: z.string().default('').exactOptional(),
  address__formatted_address: z.string().default('').exactOptional(),
  address__google_place_id: z.string().default('').exactOptional(),
  address__house_number: z.string().default('').exactOptional(),
  address__location: LocationSchema,
  address__point_of_interest: z.string().default('').exactOptional(),
  address__postal_code: z.string().default('').exactOptional(),
  address__raw_address: z.string().default('').exactOptional(),
  address__state: z.string().default('').exactOptional(),
  address__street: z.string().default('').exactOptional(),
  contact__company: z.string().default('').exactOptional(),
  contact__emails: z.array(z.string().default('')).exactOptional(),
  contact__name: z.string().default('').exactOptional(),
  contact__notes: z.string().default('').exactOptional(),
  contact__phones: z.array(z.string().default('')).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  is_orderer: z.boolean().exactOptional(),
  is_receiver: z.boolean().exactOptional(),
  source: z.string().max(100).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type ContactAddressExport = z.infer<typeof ContactAddressExportSchema>

export const OrderSchema = z.object({
  account: z.url(),
  auto_assign: z.boolean().exactOptional(),
  client: z.url().nullable().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().meta({ readOnly: true }),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().nullable().exactOptional(),
  reference: z.string().max(100).exactOptional(),
  tasks: z.array(z.url()),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type Order = z.infer<typeof OrderSchema>

export const TaskMetadataSchema = z.object({
  accepted_distance: z.int().min(0).max(2147483647).nullable().exactOptional(),
  accepted_duration: z.object({}).nullable().exactOptional(),
  active_distance: z.int().min(0).max(2147483647).nullable().exactOptional(),
  active_duration: z.object({}).nullable().exactOptional(),
  assigned_distance: z.int().min(0).max(2147483647).nullable().exactOptional(),
  assigned_duration: z.object({}).nullable().exactOptional(),
  cancelled_distance: z.int().min(0).max(2147483647).nullable().exactOptional(),
  cancelled_duration: z.object({}).nullable().exactOptional(),
  completed_distance: z.int().min(0).max(2147483647).nullable().exactOptional(),
  completed_duration: z.object({}).nullable().exactOptional(),
  documents_count: z.int().min(0).max(32767).nullable().exactOptional(),
  events_count: z.int().min(0).max(32767).nullable().exactOptional(),
  failed_distance: z.int().min(0).max(2147483647).nullable().exactOptional(),
  failed_duration: z.object({}).nullable().exactOptional(),
  forms_completed_count: z.int().min(0).max(32767).nullable().exactOptional(),
  forms_count: z.int().min(0).max(32767).nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  last_accepted_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_active_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_assigned_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_cancelled_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_completed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_failed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_task_event_notes: z.string().exactOptional(),
  last_transit_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_unassigned_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  signatures_count: z.int().min(0).max(32767).nullable().exactOptional(),
  task: z.url(),
  task_event_notes_count: z.int().min(0).max(32767).nullable().exactOptional(),
  transit_distance: z.int().min(0).max(2147483647).nullable().exactOptional(),
  transit_duration: z.object({}).nullable().exactOptional(),
  unassigned_distance: z.int().min(0).max(2147483647).nullable().exactOptional(),
  unassigned_duration: z.object({}).nullable().exactOptional(),
  url: z.url().meta({ readOnly: true }),
})

export type TaskMetadata = z.infer<typeof TaskMetadataSchema>

export const TaskCategoryEnumSchema = z.enum(['assignment', 'pick_up', 'drop_off', 'warehouse'])

export type TaskCategoryEnum = z.infer<typeof TaskCategoryEnumSchema>

export const LegacyNestedContactSchema = z
  .object({
    company: z.string().max(200).exactOptional(),
    email: z.string().max(100).nullable().exactOptional(),
    emails: z.array(z.string().max(100)).exactOptional(),
    name: z.string().max(200).exactOptional(),
    notes: z.string().exactOptional(),
    phone: z.string().max(100).nullable().exactOptional(),
    phones: z.array(z.string().max(100)).exactOptional(),
  })
  .meta({
    description:
      'Support depreciated fields phone and email\n\nwrite to new fields phones[0] and emails[0]',
  })

export type LegacyNestedContact = z.infer<typeof LegacyNestedContactSchema>

export const TaskStateEnumSchema = z.enum([
  'unassigned',
  'assigned',
  'accepted',
  'transit',
  'active',
  'completed',
  'failed',
  'cancelled',
])

export type TaskStateEnum = z.infer<typeof TaskStateEnumSchema>

export const LegacyTaskSchema = z.object({
  account: z.url(),
  actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
  address: NestedAddressSchema,
  assignee: z.url().nullable().exactOptional(),
  assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
  auto_assign: z.boolean().exactOptional(),
  cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  category: TaskCategoryEnumSchema.exactOptional(),
  complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  contact: LegacyNestedContactSchema.exactOptional(),
  counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().meta({ readOnly: true }),
  description: z.string().exactOptional(),
  documents: z.url().meta({ readOnly: true }),
  duration: z.object({}).nullable().exactOptional(),
  events: z.url().meta({ readOnly: true }),
  external_id: z.string().max(100).nullable().exactOptional(),
  forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
  id: z.uuid().nullable().exactOptional(),
  is_full_load: z.boolean().exactOptional(),
  issues: z.array(z.string().meta({ readOnly: true })).meta({ readOnly: true }),
  metafields: z.record(z.string(), z.any()).exactOptional(),
  order: z.url().nullable().exactOptional(),
  order_reference: z.string().meta({ readOnly: true }),
  orderer: z.url().nullable().exactOptional(),
  orderer_name: z.string().meta({ readOnly: true }),
  position: z.number().min(0).max(253402300799).nullable().exactOptional(),
  priority: z.int().min(-2147483648).max(2147483647).exactOptional(),
  receiver: z.url().nullable().exactOptional(),
  reference: z.string().max(100).exactOptional(),
  route: z.url().nullable().exactOptional(),
  scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  signatures: z.url().meta({ readOnly: true }),
  size: z.array(z.int().min(-2147483648).max(2147483647)).nullable().exactOptional(),
  state: TaskStateEnumSchema.meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type LegacyTask = z.infer<typeof LegacyTaskSchema>

export const TimeLocationStateEnumSchema = z.enum(['unknown', 'stopped', 'moving'])

export type TimeLocationStateEnum = z.infer<typeof TimeLocationStateEnumSchema>

export const WorkerFeatureSchema = z
  .object({
    accuracy: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    altitude: z.int().nullable().exactOptional(),
    battery_level: z
      .string()
      .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
      .nullable()
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    heading: z.int().nullable().exactOptional(),
    id: z.uuid(),
    location: LocationSchema,
    model: z.string().meta({ readOnly: true }),
    source: z.string().meta({ readOnly: true }),
    speed: z.int().nullable().exactOptional(),
    state: TimeLocationStateEnumSchema.exactOptional(),
    time: z.iso.datetime({ offset: true }),
    time_location: z.url().meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    user: z.url().meta({ readOnly: true }),
    user_name: z.string().meta({ readOnly: true }),
  })
  .meta({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })

export type WorkerFeature = z.infer<typeof WorkerFeatureSchema>

export const DashboardSceneSchema = z.object({
  assigned_task_counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
  orders: z.array(OrderSchema),
  task_metadatas: z.array(TaskMetadataSchema),
  tasks: z.array(LegacyTaskSchema),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  worker_features: z.array(WorkerFeatureSchema),
  workers: z.array(AccountUserSchema),
})

export type DashboardScene = z.infer<typeof DashboardSceneSchema>

export const DeviceSchema = z.object({
  battery_level: z.int().min(0).max(2147483647).nullable().exactOptional(),
  brand: z.string().max(100).nullable().exactOptional(),
  build_number: z.string().max(100).nullable().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  device_country: z.string().max(2).nullable().exactOptional(),
  device_id: z.string().max(100).nullable().exactOptional(),
  device_locale: z.string().max(100).nullable().exactOptional(),
  free_disk_storage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
    .nullable()
    .exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  ios_app_tracking_permission: z.string().max(100).nullable().exactOptional(),
  is_charging: z.boolean().nullable().exactOptional(),
  location_permission: z.string().max(100).nullable().exactOptional(),
  manufacturer: z.string().max(100).nullable().exactOptional(),
  model: z.string().max(100).nullable().exactOptional(),
  motion_permission: z.string().max(100).nullable().exactOptional(),
  notification_permission: z.string().max(100).nullable().exactOptional(),
  readable_version: z.string().max(100).nullable().exactOptional(),
  system_name: z.string().max(100).nullable().exactOptional(),
  system_version: z.string().max(100).nullable().exactOptional(),
  timezone: z.xor([TimezoneEnumSchema, BlankEnumSchema]).exactOptional(),
  url: z.url().meta({ readOnly: true }),
  user: z.url(),
  version: z.string().max(100).nullable().exactOptional(),
})

export type Device = z.infer<typeof DeviceSchema>

export const SourceEnumSchema = z.enum(['web', 'mobile', 'integration'])

export type SourceEnum = z.infer<typeof SourceEnumSchema>

export const NullEnumSchema = z.literal(null)

export type NullEnum = z.infer<typeof NullEnumSchema>

export const DocumentSchema = z.object({
  account: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().meta({ readOnly: true }),
  description: z.string().exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  file: z.url().meta({ readOnly: true }),
  file_name: z.string().meta({ readOnly: true }),
  file_upload: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  mimetype: z.string().meta({ readOnly: true }),
  order: z.url().nullable().exactOptional(),
  source: z.xor([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  task: z.url().nullable().exactOptional(),
  thumbnail: z.url().meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  visible_to_client: z.boolean().exactOptional(),
  visible_to_worker: z.boolean().exactOptional(),
})

export type Document = z.infer<typeof DocumentSchema>

export const DocumentDeleteActionSchema = z.object({
  account: z.url(),
  documents: z.array(z.url()),
})

export type DocumentDeleteAction = z.infer<typeof DocumentDeleteActionSchema>

export const EmailStateEnumSchema = z.enum(['queued', 'over_quota', 'sent', 'failed', 'received'])

export type EmailStateEnum = z.infer<typeof EmailStateEnumSchema>

export const EmailSchema = z.object({
  account: z.url(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  external_id: z.string().max(34).exactOptional(),
  failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  from_email: z.email().max(254).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  message: z.string(),
  notification: z.url().meta({ readOnly: true }),
  received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  reply_to_email: z.email().max(254).exactOptional(),
  sender: z.url().meta({ readOnly: true }),
  sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  state: EmailStateEnumSchema.meta({ readOnly: true }),
  subject: z.string().max(250),
  to_emails: z.array(z.email().max(254)).exactOptional(),
  url: z.url().meta({ readOnly: true }),
})

export type Email = z.infer<typeof EmailSchema>

export const EventEnumSchema = z.enum([
  'create',
  'assign',
  'unassign',
  'reject',
  'accept',
  'unaccept',
  'transit',
  'activate',
  'complete',
  'fail',
  'cancel',
  'assignee_near',
  'assignee_away',
  'updated',
])

export type EventEnum = z.infer<typeof EventEnumSchema>

export const ExportModelEnumSchema = z.literal('tasks')

export type ExportModelEnum = z.infer<typeof ExportModelEnumSchema>

export const FormatEnumSchema = z.enum(['json', 'xlsx'])

export type FormatEnum = z.infer<typeof FormatEnumSchema>

export const ExportSchema = z.object({
  account: z.url(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  export_model: ExportModelEnumSchema,
  field_names: z.array(z.string().max(100)).nullable().exactOptional(),
  format: FormatEnumSchema,
  id: z.uuid().meta({ readOnly: true }),
  link: z.url().meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type Export = z.infer<typeof ExportSchema>

export const FieldEnumSchema = z.enum(['state', 'assignee_proximity'])

export type FieldEnum = z.infer<typeof FieldEnumSchema>

export const FormRuleSchema = z.object({
  account: z.url(),
  edit_url: z.url().max(200),
  id: z.uuid().meta({ readOnly: true }),
  is_active: z.boolean().exactOptional(),
  name: z.string().max(50),
  pdf_url: z.url().max(200).nullable().exactOptional(),
  rules: z.record(z.string(), z.any()),
  url: z.url().meta({ readOnly: true }),
  view_url: z.url().max(200).nullable().exactOptional(),
})

export type FormRule = z.infer<typeof FormRuleSchema>

export const ImportMappingLineSchema = z.object({
  format: z.string().max(200).nullable().exactOptional(),
  from_field: z.string().max(100),
  to_field: z.string().max(100).exactOptional(),
})

export type ImportMappingLine = z.infer<typeof ImportMappingLineSchema>

export const ImportMappingSchema = z.object({
  account: z.url(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  field_names: z.array(z.string()).meta({ writeOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  lines: z.array(ImportMappingLineSchema),
  url: z.url().meta({ readOnly: true }),
})

export type ImportMapping = z.infer<typeof ImportMappingSchema>

export const IntegrationRequestSchema = z.object({
  account: z.url(),
  id: z.uuid().meta({ readOnly: true }),
  name: z.string().max(200),
  notes: z.string().exactOptional(),
  user: z.url().meta({ readOnly: true }),
})

export type IntegrationRequest = z.infer<typeof IntegrationRequestSchema>

export const InvoiceAccountSchema = z.object({
  billing_email: z.email().max(254).exactOptional(),
  billing_reference: z.string().max(20).exactOptional(),
  billing_vat: z.boolean().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  name: z.string().max(100),
  registry_code: z.string().max(20).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .meta({ readOnly: true }),
  vatin: z.string().max(20).exactOptional(),
})

export type InvoiceAccount = z.infer<typeof InvoiceAccountSchema>

export const InvoiceBillingMethodEnumSchema = z.enum(['braintree', 'invoice', 'stripe'])

export type InvoiceBillingMethodEnum = z.infer<typeof InvoiceBillingMethodEnumSchema>

export const InvoiceItemSchema = z.object({
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  invoice: z.url(),
  name: z.string().max(200),
  quantity: z.string().regex(/^-?\d{0,7}(?:\.\d{0,4})?$/),
  total: z
    .string()
    .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
    .meta({ readOnly: true }),
  unit: z.string().max(50).exactOptional(),
  unit_price: z.string().regex(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type InvoiceItem = z.infer<typeof InvoiceItemSchema>

export const InvoiceStateEnumSchema = z.enum(['draft', 'confirmed', 'overdue', 'paid', 'cancelled'])

export type InvoiceStateEnum = z.infer<typeof InvoiceStateEnumSchema>

export const InvoiceSchema = z.object({
  account: InvoiceAccountSchema.meta({ readOnly: true }),
  billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }),
  confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  confirmed_by: z.url().meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  currency: z.string().meta({ readOnly: true }),
  due_date: z.iso.date().nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  items: z.array(InvoiceItemSchema).meta({ readOnly: true }),
  paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  period: z
    .array(z.iso.date())
    .meta({ description: 'Indicates what period the price was calculated for', readOnly: true }),
  pricing: z.uuid().meta({ readOnly: true }),
  state: InvoiceStateEnumSchema.meta({ readOnly: true }),
  total_no_vat: z
    .string()
    .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
    .meta({ readOnly: true }),
  total_vat: z
    .string()
    .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
    .meta({ readOnly: true }),
  total_with_vat: z
    .string()
    .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
    .meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  vat: z.boolean().meta({ readOnly: true }),
})

export type Invoice = z.infer<typeof InvoiceSchema>

export const ValueTypeEnumSchema = z.enum(['string', 'integer', 'decimal', 'choice'])

export type ValueTypeEnum = z.infer<typeof ValueTypeEnumSchema>

export const MetafieldSchema = z.object({
  account: z.url(),
  choices: z.array(z.string().max(100)).nullable().exactOptional(),
  choices_url: z.url().max(200).nullable().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  field_name: z.string().meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  is_editable: z.boolean().meta({ description: 'Editable by manager' }).exactOptional(),
  is_editable_assignee: z.boolean().meta({ description: 'Editable by assignee' }).exactOptional(),
  is_persistent: z
    .boolean()
    .meta({ description: 'Metadata, that will be copied to on recurrence.' })
    .exactOptional(),
  is_required: z.boolean().exactOptional(),
  is_searchable: z.boolean().exactOptional(),
  key: z
    .string()
    .regex(/[a-z0-9]+$/)
    .max(20),
  label: z.string().max(40).exactOptional(),
  namespace: z
    .string()
    .regex(/[a-z0-9]+$/)
    .max(20)
    .default('gsmtasks')
    .exactOptional(),
  ordering: z.int().min(0).max(2147483647).exactOptional(),
  show_in_detail_view: z.boolean().exactOptional(),
  show_in_list_view: z.boolean().exactOptional(),
  show_in_mobile_app: z.boolean().exactOptional(),
  show_in_pod: z.boolean().exactOptional(),
  show_when_task_type_assignment: z.boolean().exactOptional(),
  show_when_task_type_drop_off: z.boolean().exactOptional(),
  show_when_task_type_pick_up: z.boolean().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  value_type: ValueTypeEnumSchema.exactOptional(),
})

export type Metafield = z.infer<typeof MetafieldSchema>

export const MethodEnumSchema = z.enum(['app', 'email', 'sms'])

export type MethodEnum = z.infer<typeof MethodEnumSchema>

export const ModeEnumSchema = z.enum(['online', 'offline'])

export type ModeEnum = z.infer<typeof ModeEnumSchema>

export const RecipientEnumSchema = z.enum(['account', 'assignee', 'orderer', 'contact', 'client'])

export type RecipientEnum = z.infer<typeof RecipientEnumSchema>

export const NotificationSchema = z.object({
  add_tracking_link: z.boolean().exactOptional(),
  assignee_proximity: z
    .xor([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  emails: z.array(z.email()).nullable().exactOptional(),
  event: z.xor([EventEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  message: z.string().exactOptional(),
  method: MethodEnumSchema.meta({ readOnly: true }),
  phones: z.array(z.string().max(128)).exactOptional(),
  recipient: z
    .xor([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  sent_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  sms_count: z.int().meta({ readOnly: true }),
  state: z.xor([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  task: z.url(),
  template: z.url().nullable().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  via_app: z.boolean().meta({ readOnly: true }),
  via_email: z.boolean().meta({ readOnly: true }),
  via_sms: z.boolean().meta({ readOnly: true }),
})

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationTemplateSchema = z.object({
  account: z.url(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  email_reply_to: z.email().max(254).exactOptional(),
  emails: z.array(z.email().max(254)).exactOptional(),
  event: z.xor([EventEnumSchema, BlankEnumSchema]).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  is_active: z.boolean().exactOptional(),
  message: z.string(),
  name: z.string().max(100),
  phones: z.array(z.string().max(128)).exactOptional(),
  recipient: z
    .xor([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  scheduled_time_change: z.boolean().exactOptional(),
  state: z.xor([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
  task_category: z
    .xor([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  via_app: z.boolean().exactOptional(),
  via_email: z.boolean().exactOptional(),
  via_sms: z.boolean().exactOptional(),
})

export type NotificationTemplate = z.infer<typeof NotificationTemplateSchema>

export const OnDutySchema = z.object({ account: z.url() })

export type OnDuty = z.infer<typeof OnDutySchema>

export const PublicUserSchema = z.object({
  display_name: z.string().meta({ readOnly: true }),
  email: z.email(),
  id: z.uuid().meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type PublicUser = z.infer<typeof PublicUserSchema>

export const OrderListSceneSchema = z.object({
  assignees: z.array(PublicUserSchema),
  clients: z.array(ClientSchema),
  orders: z.array(OrderSchema),
  tasks: z.array(LegacyTaskSchema),
})

export type OrderListScene = z.infer<typeof OrderListSceneSchema>

export const TaskSerializerV2Schema = z.object({
  account: z.url(),
  actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
  address: NestedAddressSchema.exactOptional(),
  assignee: z.url().nullable().exactOptional(),
  assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
  auto_assign: z.boolean().exactOptional(),
  barcodes: z.array(z.string().max(128)).exactOptional(),
  cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  category: TaskCategoryEnumSchema.exactOptional(),
  complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  contact: NestedContactSchema.exactOptional(),
  contact_address: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
  contact_address_external_id: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
  counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  description: z.string().exactOptional(),
  documents: z.array(z.url()).exactOptional(),
  duration: z.object({}).nullable().exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
  id: z.uuid().nullable().exactOptional(),
  issues: z.array(z.string().meta({ readOnly: true })).meta({ readOnly: true }),
  metafields: z.record(z.string(), z.any()).exactOptional(),
  order: z.url().nullable().exactOptional(),
  orderer: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
  orderer_name: z.string().meta({ readOnly: true }),
  position: z.number().min(0).max(253402300799).nullable().exactOptional(),
  priority: z.int().min(-2147483648).max(2147483647).exactOptional(),
  reference: z.string().max(100).exactOptional(),
  route: z.url().nullable().exactOptional(),
  scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  signatures: z.array(z.url()).exactOptional(),
  size: z.array(z.int().min(-2147483648).max(2147483647)).nullable().exactOptional(),
  state: TaskStateEnumSchema.meta({ readOnly: true }),
  trackers: z.array(z.url()).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type TaskSerializerV2 = z.infer<typeof TaskSerializerV2Schema>

export const OrderSerializerV2Schema = z.object({
  account: z.url(),
  auto_assign: z.boolean().exactOptional(),
  client: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().meta({ readOnly: true }),
  description: z.string().exactOptional(),
  documents: z.array(z.url()).meta({ readOnly: true }),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().nullable().exactOptional(),
  orderer: NestedContactSchema.exactOptional(),
  reference: z.string().max(100).exactOptional(),
  tasks: z.array(z.url()).exactOptional(),
  tasks_data: z.array(TaskSerializerV2Schema).meta({ writeOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type OrderSerializerV2 = z.infer<typeof OrderSerializerV2Schema>

export const PaginatedAccountListSchema = z.array(AccountSchema)

export type PaginatedAccountList = z.infer<typeof PaginatedAccountListSchema>

export const PaginatedAccountRoleListSchema = z.array(AccountRoleSchema)

export type PaginatedAccountRoleList = z.infer<typeof PaginatedAccountRoleListSchema>

export const PaginatedAddonListSchema = z.array(AddonSchema)

export type PaginatedAddonList = z.infer<typeof PaginatedAddonListSchema>

export const PaginatedBraintreeCustomerListSchema = z.array(BraintreeCustomerSchema)

export type PaginatedBraintreeCustomerList = z.infer<typeof PaginatedBraintreeCustomerListSchema>

export const PaginatedBraintreeTransactionListSchema = z.array(BraintreeTransactionSchema)

export type PaginatedBraintreeTransactionList = z.infer<
  typeof PaginatedBraintreeTransactionListSchema
>

export const PaginatedClientListSchema = z.array(ClientSchema)

export type PaginatedClientList = z.infer<typeof PaginatedClientListSchema>

export const PaginatedClientRoleListSchema = z.array(ClientRoleSchema)

export type PaginatedClientRoleList = z.infer<typeof PaginatedClientRoleListSchema>

export const PaginatedConfigurationSerializerV2ListSchema = z.array(ConfigurationSerializerV2Schema)

export type PaginatedConfigurationSerializerV2List = z.infer<
  typeof PaginatedConfigurationSerializerV2ListSchema
>

export const PaginatedContactAddressBackgroundImportListSchema = z.array(
  ContactAddressBackgroundImportSchema,
)

export type PaginatedContactAddressBackgroundImportList = z.infer<
  typeof PaginatedContactAddressBackgroundImportListSchema
>

export const PaginatedContactAddressExportListSchema = z.array(ContactAddressExportSchema)

export type PaginatedContactAddressExportList = z.infer<
  typeof PaginatedContactAddressExportListSchema
>

export const PaginatedContactAddressListSchema = z.array(ContactAddressSchema)

export type PaginatedContactAddressList = z.infer<typeof PaginatedContactAddressListSchema>

export const PaginatedDashboardSceneListSchema = z.array(DashboardSceneSchema)

export type PaginatedDashboardSceneList = z.infer<typeof PaginatedDashboardSceneListSchema>

export const PaginatedDeviceListSchema = z.array(DeviceSchema)

export type PaginatedDeviceList = z.infer<typeof PaginatedDeviceListSchema>

export const PaginatedDocumentListSchema = z.array(DocumentSchema)

export type PaginatedDocumentList = z.infer<typeof PaginatedDocumentListSchema>

export const PaginatedEmailListSchema = z.array(EmailSchema)

export type PaginatedEmailList = z.infer<typeof PaginatedEmailListSchema>

export const PaginatedExportListSchema = z.array(ExportSchema)

export type PaginatedExportList = z.infer<typeof PaginatedExportListSchema>

export const PaginatedFormRuleListSchema = z.array(FormRuleSchema)

export type PaginatedFormRuleList = z.infer<typeof PaginatedFormRuleListSchema>

export const PaginatedImportMappingListSchema = z.array(ImportMappingSchema)

export type PaginatedImportMappingList = z.infer<typeof PaginatedImportMappingListSchema>

export const PaginatedInvoiceListSchema = z.array(InvoiceSchema)

export type PaginatedInvoiceList = z.infer<typeof PaginatedInvoiceListSchema>

export const PaginatedMetafieldListSchema = z.array(MetafieldSchema)

export type PaginatedMetafieldList = z.infer<typeof PaginatedMetafieldListSchema>

export const PaginatedNotificationListSchema = z.array(NotificationSchema)

export type PaginatedNotificationList = z.infer<typeof PaginatedNotificationListSchema>

export const PaginatedNotificationTemplateListSchema = z.array(NotificationTemplateSchema)

export type PaginatedNotificationTemplateList = z.infer<
  typeof PaginatedNotificationTemplateListSchema
>

export const PaginatedOrderListSceneListSchema = z.array(OrderListSceneSchema)

export type PaginatedOrderListSceneList = z.infer<typeof PaginatedOrderListSceneListSchema>

export const PaginatedOrderSerializerV2ListSchema = z.array(OrderSerializerV2Schema)

export type PaginatedOrderSerializerV2List = z.infer<typeof PaginatedOrderSerializerV2ListSchema>

export const PushNotificationStateEnumSchema = z.enum(['queued', 'pending', 'failed', 'sent'])

export type PushNotificationStateEnum = z.infer<typeof PushNotificationStateEnumSchema>

export const PushNotificationSchema = z.object({
  account: z.url(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  error: z.string().nullable().exactOptional(),
  event: z.xor([EventEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  external_id: z.uuid().nullable().exactOptional(),
  failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  message: z.string(),
  notification: z.url().meta({ readOnly: true }),
  pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  recipient: z.url().meta({ readOnly: true }),
  sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
  subject: z.string().exactOptional(),
  task: z.url().meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type PushNotification = z.infer<typeof PushNotificationSchema>

export const PaginatedPushNotificationListSchema = z.array(PushNotificationSchema)

export type PaginatedPushNotificationList = z.infer<typeof PaginatedPushNotificationListSchema>

export const RecurrenceSchema = z.object({
  account: z.url(),
  assignee: z.url().nullable().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  is_active: z.boolean().default(true).exactOptional(),
  last_recurred_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  last_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  next_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  order: z.url(),
  rrule: z.string(),
  tasks_data: z.record(z.string(), z.any()).exactOptional(),
  timezone: TimezoneEnumSchema.exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type Recurrence = z.infer<typeof RecurrenceSchema>

export const PaginatedRecurrenceListSchema = z.array(RecurrenceSchema)

export type PaginatedRecurrenceList = z.infer<typeof PaginatedRecurrenceListSchema>

export const TaskSchema = z.object({
  account: z.url(),
  actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
  address: NestedAddressSchema,
  assignee: z.url().nullable().exactOptional(),
  assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
  auto_assign: z.boolean().exactOptional(),
  cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  category: TaskCategoryEnumSchema.exactOptional(),
  complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  contact: NestedContactSchema.exactOptional(),
  counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().meta({ readOnly: true }),
  description: z.string().exactOptional(),
  documents: z.url().meta({ readOnly: true }),
  duration: z.object({}).nullable().exactOptional(),
  events: z.url().meta({ readOnly: true }),
  external_id: z.string().max(100).nullable().exactOptional(),
  forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
  id: z.uuid().nullable().exactOptional(),
  is_full_load: z.boolean().exactOptional(),
  issues: z.array(z.string().meta({ readOnly: true })).meta({ readOnly: true }),
  metafields: z.record(z.string(), z.any()).exactOptional(),
  order: z.url().nullable().exactOptional(),
  order_reference: z.string().meta({ readOnly: true }),
  orderer: z.url().nullable().exactOptional(),
  orderer_name: z.string().meta({ readOnly: true }),
  position: z.number().min(0).max(253402300799).nullable().exactOptional(),
  priority: z.int().min(-2147483648).max(2147483647).exactOptional(),
  receiver: z.url().nullable().exactOptional(),
  reference: z.string().max(100).exactOptional(),
  route: z.url().nullable().exactOptional(),
  scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  signatures: z.url().meta({ readOnly: true }),
  size: z.array(z.int().min(-2147483648).max(2147483647)).nullable().exactOptional(),
  state: TaskStateEnumSchema.meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type Task = z.infer<typeof TaskSchema>

export const RecurrenceListSceneSchema = z.object({
  assignees: z.array(ReadableUserSchema),
  clients: z.array(ClientSchema),
  orders: z.array(OrderSchema),
  recurrences: z.array(RecurrenceSchema),
  tasks: z.array(TaskSchema),
})

export type RecurrenceListScene = z.infer<typeof RecurrenceListSceneSchema>

export const PaginatedRecurrenceListSceneListSchema = z.array(RecurrenceListSceneSchema)

export type PaginatedRecurrenceListSceneList = z.infer<
  typeof PaginatedRecurrenceListSceneListSchema
>

export const ReviewSchema = z.object({
  comment: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  last_assignee: z.url().meta({ readOnly: true }),
  last_task: z.url().meta({ readOnly: true }),
  rating: z.int().min(1).max(5),
  tracker: z.url(),
})

export type Review = z.infer<typeof ReviewSchema>

export const PaginatedReviewListSchema = z.array(ReviewSchema)

export type PaginatedReviewList = z.infer<typeof PaginatedReviewListSchema>

export const RouteSchema = z.object({
  account: z.url(),
  assignee: z.url().exactOptional(),
  code: z.string().max(100),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  description: z.string().exactOptional(),
  end_location: LocationSchema.nullable().exactOptional(),
  end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  start_location: LocationSchema.nullable().exactOptional(),
  start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type Route = z.infer<typeof RouteSchema>

export const PaginatedRouteListSchema = z.array(RouteSchema)

export type PaginatedRouteList = z.infer<typeof PaginatedRouteListSchema>

export const RouteOptimizationSerializerV2StateEnumSchema = z.enum([
  'pending',
  'started',
  'ready',
  'completed',
  'over_quota',
  'failed',
])

export type RouteOptimizationSerializerV2StateEnum = z.infer<
  typeof RouteOptimizationSerializerV2StateEnumSchema
>

export const RouteOptimizationSerializerV2Schema = z.object({
  account: z.url(),
  assignees: z.array(z.url()),
  commit: z.boolean().exactOptional(),
  commited_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().exactOptional(),
  end_location: LocationSchema.nullable().exactOptional(),
  errors: z.string().meta({ readOnly: true }),
  failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  objective: z.xor([ObjectiveEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  ready_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  start_location: LocationSchema.nullable().exactOptional(),
  start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  state: RouteOptimizationSerializerV2StateEnumSchema.meta({ readOnly: true }),
  tasks: z.array(z.url()),
  total_distance: z.int().meta({ readOnly: true }),
  total_duration: z.object({}).meta({ readOnly: true }),
  unassign_not_optimal: z.boolean().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type RouteOptimizationSerializerV2 = z.infer<typeof RouteOptimizationSerializerV2Schema>

export const PaginatedRouteOptimizationSerializerV2ListSchema = z.array(
  RouteOptimizationSerializerV2Schema,
)

export type PaginatedRouteOptimizationSerializerV2List = z.infer<
  typeof PaginatedRouteOptimizationSerializerV2ListSchema
>

export const S3FileUploadSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.url().meta({ readOnly: true }),
    file: z.url().meta({ readOnly: true }),
    file_name: z.string().max(100).meta({ writeOnly: true }),
    file_type: z.string().max(100).meta({ writeOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    s3_signature: z.record(z.string(), z.any()).nullable().meta({ readOnly: true }),
    source: z.xor([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  })
  .meta({
    description:
      'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
  })

export type S3FileUpload = z.infer<typeof S3FileUploadSchema>

export const PaginatedS3FileUploadListSchema = z.array(S3FileUploadSchema)

export type PaginatedS3FileUploadList = z.infer<typeof PaginatedS3FileUploadListSchema>

export const SMSSchema = z.object({
  account: z.url(),
  alphanumeric_sender_id: z.string().max(20).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  error: z.string().nullable().exactOptional(),
  external_id: z.string().max(34).exactOptional(),
  failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  message: z.string().nullable().exactOptional(),
  notification: z.url().meta({ readOnly: true }),
  phone: z.string().max(128),
  received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  segments_count: z.int().min(-2147483648).max(2147483647).exactOptional(),
  sender: z.url().meta({ readOnly: true }),
  sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  state: EmailStateEnumSchema.meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type SMS = z.infer<typeof SMSSchema>

export const PaginatedSMSListSchema = z.array(SMSSchema)

export type PaginatedSMSList = z.infer<typeof PaginatedSMSListSchema>

export const SignatureSchema = z.object({
  account: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().meta({ readOnly: true }),
  documents: z.array(z.url()).exactOptional(),
  file: z.url().meta({ readOnly: true }),
  file_name: z.string().meta({ readOnly: true }),
  file_upload: z.url().meta({ writeOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  location: LocationSchema.nullable().exactOptional(),
  mimetype: z.string().meta({ readOnly: true }),
  signer: NestedContactSchema,
  source: z.xor([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  task: z.url(),
  thumbnail: z.url().meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type Signature = z.infer<typeof SignatureSchema>

export const PaginatedSignatureListSchema = z.array(SignatureSchema)

export type PaginatedSignatureList = z.infer<typeof PaginatedSignatureListSchema>

export const StripePaymentStateEnumSchema = z.enum([
  'draft',
  'failed',
  'saved',
  'settled',
  'rejected',
  'retried',
  'cancelled',
])

export type StripePaymentStateEnum = z.infer<typeof StripePaymentStateEnumSchema>

export const StripeStateEnumSchema = z.enum([
  'requires_payment_method',
  'requires_confirmation',
  'requires_capture',
  'requires_action',
  'processing',
  'succeeded',
  'canceled',
])

export type StripeStateEnum = z.infer<typeof StripeStateEnumSchema>

export const StripePaymentSchema = z.object({
  amount: z.string().regex(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  billable_account: z.url(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  currency: z.string().max(3).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  invoice: z.url().nullable(),
  response: z.string().nullable().exactOptional(),
  state: StripePaymentStateEnumSchema.exactOptional(),
  stripe_id: z.string().max(36).nullable().exactOptional(),
  stripe_state: z.xor([StripeStateEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type StripePayment = z.infer<typeof StripePaymentSchema>

export const PaginatedStripePaymentListSchema = z.array(StripePaymentSchema)

export type PaginatedStripePaymentList = z.infer<typeof PaginatedStripePaymentListSchema>

export const TaskAddressFeatureSchema = z
  .object({
    category: TaskCategoryEnumSchema.exactOptional(),
    formatted_address: z.string().meta({ readOnly: true }),
    geometry: LocationSchema,
    id: z.uuid().meta({ readOnly: true }),
    model: z.string().meta({ readOnly: true }),
    state: TaskStateEnumSchema.exactOptional(),
    task: z.url().meta({ readOnly: true }),
  })
  .meta({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })

export type TaskAddressFeature = z.infer<typeof TaskAddressFeatureSchema>

export const PaginatedTaskAddressFeatureListSchema = z.array(TaskAddressFeatureSchema)

export type PaginatedTaskAddressFeatureList = z.infer<typeof PaginatedTaskAddressFeatureListSchema>

export const TaskCommandStateEnumSchema = z.enum(['pending', 'accepted', 'rejected'])

export type TaskCommandStateEnum = z.infer<typeof TaskCommandStateEnumSchema>

export const TaskCommandTaskDataSchema = z.object({
  address: NestedAddressSchema.exactOptional(),
  metafields: z.record(z.string(), z.any()).exactOptional(),
  position: z.number().min(0).max(253402300799).exactOptional(),
  scheduled_time: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TaskCommandTaskData = z.infer<typeof TaskCommandTaskDataSchema>

export const TaskCommandSchema = z.object({
  accepted_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  account: z.url().meta({ readOnly: true }),
  action: ActionEnumSchema,
  assignee: z.url().nullable().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  error_message: z.string().exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  location: LocationSchema.nullable().exactOptional(),
  notes: z.string().meta({ description: 'Task command notes' }).exactOptional(),
  rejected_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  state: TaskCommandStateEnumSchema.exactOptional(),
  task: z.url(),
  task_data: TaskCommandTaskDataSchema.exactOptional(),
  time: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  user: z.url().meta({ readOnly: true }),
})

export type TaskCommand = z.infer<typeof TaskCommandSchema>

export const PaginatedTaskCommandListSchema = z.array(TaskCommandSchema)

export type PaginatedTaskCommandList = z.infer<typeof PaginatedTaskCommandListSchema>

export const TaskEventTransitionStatesEnumSchema = z.enum([
  'unassigned',
  'assigned',
  'accepted',
  'transit',
  'active',
  'completed',
  'failed',
  'cancelled',
  'away',
  'near',
])

export type TaskEventTransitionStatesEnum = z.infer<typeof TaskEventTransitionStatesEnumSchema>

export const TaskEventTaskSchema = z.object({
  account: z.url(),
  actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
  address: NestedAddressSchema.exactOptional(),
  assignee: z.url().nullable().exactOptional(),
  assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
  auto_assign: z.boolean().exactOptional(),
  barcodes: z.array(z.string().max(128)).exactOptional(),
  cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  category: TaskCategoryEnumSchema.exactOptional(),
  complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  contact: NestedContactSchema.exactOptional(),
  contact_address: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
  contact_address_external_id: z.string().nullable().meta({ readOnly: true }),
  counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  description: z.string().exactOptional(),
  documents: z.array(z.url()).exactOptional(),
  duration: z.object({}).nullable().exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
  id: z.uuid().nullable().exactOptional(),
  issues: z.array(z.string().meta({ readOnly: true })).meta({ readOnly: true }),
  metafields: z.record(z.string(), z.any()).exactOptional(),
  order: z.url().nullable().exactOptional(),
  orderer: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
  orderer_name: z.string().meta({ readOnly: true }),
  position: z.number().min(0).max(253402300799).nullable().exactOptional(),
  priority: z.int().min(-2147483648).max(2147483647).exactOptional(),
  reference: z.string().max(100).exactOptional(),
  route: z.url().nullable().exactOptional(),
  scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  signatures: z.array(z.url()).exactOptional(),
  size: z.array(z.int().min(-2147483648).max(2147483647)).nullable().exactOptional(),
  state: TaskStateEnumSchema.meta({ readOnly: true }),
  trackers: z.array(z.url()).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type TaskEventTask = z.infer<typeof TaskEventTaskSchema>

export const TaskEventSerializerV2Schema = z.object({
  account: z.url(),
  assignee: z.url(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  event: EventEnumSchema.meta({ readOnly: true }),
  field: z.xor([FieldEnumSchema, BlankEnumSchema]).meta({ readOnly: true }),
  from_state: TaskEventTransitionStatesEnumSchema.meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  location: LocationSchema.nullable().exactOptional(),
  notes: z.string().meta({ description: 'Event notes' }).exactOptional(),
  task: TaskEventTaskSchema,
  task_command: z.url().meta({ readOnly: true }),
  to_state: TaskEventTransitionStatesEnumSchema.meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  user: z.url().meta({ readOnly: true }),
})

export type TaskEventSerializerV2 = z.infer<typeof TaskEventSerializerV2Schema>

export const PaginatedTaskEventSerializerV2ListSchema = z.array(TaskEventSerializerV2Schema)

export type PaginatedTaskEventSerializerV2List = z.infer<
  typeof PaginatedTaskEventSerializerV2ListSchema
>

export const TaskEventTrackSchema = z
  .object({
    assignee: z.uuid().nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    event: EventEnumSchema.meta({ readOnly: true }),
    from_state: TaskEventTransitionStatesEnumSchema.meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    model: z.string().meta({ readOnly: true }),
    notes: z.string().meta({ description: 'Event notes' }).exactOptional(),
    task: z.uuid().meta({ readOnly: true }),
    task_event: z.url().meta({ readOnly: true }),
    to_state: TaskEventTransitionStatesEnumSchema.meta({ readOnly: true }),
    track: LocationSchema.meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    user: z.uuid().meta({ readOnly: true }),
  })
  .meta({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })

export type TaskEventTrack = z.infer<typeof TaskEventTrackSchema>

export const PaginatedTaskEventTrackListSchema = z.array(TaskEventTrackSchema)

export type PaginatedTaskEventTrackList = z.infer<typeof PaginatedTaskEventTrackListSchema>

export const TaskExportSchema = z.object({
  account__name: z.string(),
  address__apartment_number: z.string().default('').exactOptional(),
  address__city: z.string().default('').exactOptional(),
  address__country: z.string().default('').exactOptional(),
  address__country_code: z.string().default('').exactOptional(),
  address__formatted_address: z.string().default('').exactOptional(),
  address__geocode_failed_at: z.iso.datetime({ offset: true }).exactOptional(),
  address__geocoded_at: z.iso.datetime({ offset: true }).exactOptional(),
  address__google_place_id: z.string().default('').exactOptional(),
  address__house_number: z.string().default('').exactOptional(),
  address__location: LocationSchema,
  address__point_of_interest: z.string().default('').exactOptional(),
  address__postal_code: z.string().default('').exactOptional(),
  address__raw_address: z.string().default('').exactOptional(),
  address__state: z.string().default('').exactOptional(),
  address__street: z.string().default('').exactOptional(),
  assignee__display_name: z.string().meta({ readOnly: true }),
  assignee__email: z.email().default('').exactOptional(),
  assignee__phone: z.string().default('').exactOptional(),
  assignee_proximity: AssigneeProximityEnumSchema.exactOptional(),
  auto_assign: z.boolean().exactOptional(),
  cancelled_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  category: TaskCategoryEnumSchema.exactOptional(),
  complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  contact__company: z.string().default('').exactOptional(),
  contact__emails: z.array(z.string().default('')).exactOptional(),
  contact__name: z.string().default('').exactOptional(),
  contact__notes: z.string().default('').exactOptional(),
  contact__phones: z.array(z.string().default('')).exactOptional(),
  contact_address_external_id: z.string().nullable().meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by__display_name: z.string().meta({ readOnly: true }),
  created_by__email: z.email().default('').exactOptional(),
  created_by__phone: z.string().default('').exactOptional(),
  description: z.string().exactOptional(),
  duration: z.object({}).nullable().exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().nullable().exactOptional(),
  is_full_load: z.boolean().exactOptional(),
  issues: z.array(z.string().default('')).exactOptional(),
  metadata__accepted_distance: z.int(),
  metadata__accepted_duration: z.object({}),
  metadata__active_distance: z.int(),
  metadata__active_duration: z.object({}),
  metadata__assigned_distance: z.int(),
  metadata__assigned_duration: z.object({}),
  metadata__cancelled_distance: z.int(),
  metadata__cancelled_duration: z.object({}),
  metadata__completed_distance: z.int(),
  metadata__completed_duration: z.object({}),
  metadata__documents_count: z.int(),
  metadata__events_count: z.int(),
  metadata__failed_distance: z.int(),
  metadata__failed_duration: z.object({}),
  metadata__forms_completed_count: z.int(),
  metadata__forms_count: z.int(),
  metadata__last_accepted_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata__last_active_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata__last_assigned_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata__last_cancelled_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata__last_completed_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata__last_failed_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata__last_task_event_notes: z.string().default('').exactOptional(),
  metadata__last_transit_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata__last_unassigned_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata__signatures_count: z.int(),
  metadata__task_event_notes_count: z.int().default(0).exactOptional(),
  metadata__transit_distance: z.int(),
  metadata__transit_duration: z.object({}),
  metadata__unassigned_distance: z.int(),
  metadata__unassigned_duration: z.object({}),
  order__auto_assign: z.string().default('').exactOptional(),
  order__created_at: z.iso.datetime({ offset: true }).exactOptional(),
  order__created_by: z.string().default('').exactOptional(),
  order__external_id: z.string().default('').exactOptional(),
  order__id: z.string().default('').exactOptional(),
  order__orderer__company: z.string().default('').exactOptional(),
  order__orderer__emails: z.array(z.string().default('')).exactOptional(),
  order__orderer__name: z.string().default('').exactOptional(),
  order__orderer__notes: z.string().default('').exactOptional(),
  order__orderer__phones: z.array(z.string().default('')).exactOptional(),
  order__reference: z.string().default('').exactOptional(),
  orderer__name: z.string().default('').exactOptional(),
  position: z.number().min(0).max(253402300799).nullable().exactOptional(),
  priority: z.int().min(-2147483648).max(2147483647).exactOptional(),
  reference: z.string().max(100).exactOptional(),
  route__code: z.string().default('').exactOptional(),
  route__description: z.string().default('').exactOptional(),
  scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  size: z.array(z.int().min(-2147483648).max(2147483647)).nullable().exactOptional(),
  state: z.string(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type TaskExport = z.infer<typeof TaskExportSchema>

export const PaginatedTaskExportListSchema = z.array(TaskExportSchema)

export type PaginatedTaskExportList = z.infer<typeof PaginatedTaskExportListSchema>

export const TaskFormSchema = z.object({
  completed: z.boolean().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  edit_url: z.url().max(200),
  id: z.uuid().meta({ readOnly: true }),
  link: z.url().meta({ readOnly: true }),
  name: z.string().max(50),
  pdf_url: z.url().max(200).exactOptional(),
  task: z.url(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  view_url: z.url().max(200).exactOptional(),
})

export type TaskForm = z.infer<typeof TaskFormSchema>

export const PaginatedTaskFormListSchema = z.array(TaskFormSchema)

export type PaginatedTaskFormList = z.infer<typeof PaginatedTaskFormListSchema>

export const TaskEventSchema = z.object({
  account: z.url(),
  assignee: z.url(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  event: EventEnumSchema.meta({ readOnly: true }),
  field: z.xor([FieldEnumSchema, BlankEnumSchema]).meta({ readOnly: true }),
  from_state: TaskEventTransitionStatesEnumSchema.meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  location: LocationSchema.nullable().exactOptional(),
  notes: z.string().meta({ description: 'Event notes' }).exactOptional(),
  task: z.url(),
  task_command: z.url().meta({ readOnly: true }),
  to_state: TaskEventTransitionStatesEnumSchema.meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  user: z.url().meta({ readOnly: true }),
})

export type TaskEvent = z.infer<typeof TaskEventSchema>

export const TaskListSceneSchema = z.object({
  clients: z.array(ClientSchema),
  orders: z.array(OrderSchema),
  task_events_with_notes: z.array(TaskEventSchema),
  task_metadatas: z.array(TaskMetadataSchema),
  tasks: z.array(LegacyTaskSchema),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  users: z.array(PublicUserSchema),
})

export type TaskListScene = z.infer<typeof TaskListSceneSchema>

export const PaginatedTaskListSceneListSchema = z.array(TaskListSceneSchema)

export type PaginatedTaskListSceneList = z.infer<typeof PaginatedTaskListSceneListSchema>

export const PaginatedTaskMetadataListSchema = z.array(TaskMetadataSchema)

export type PaginatedTaskMetadataList = z.infer<typeof PaginatedTaskMetadataListSchema>

export const PaginatedTaskSerializerV2ListSchema = z.array(TaskSerializerV2Schema)

export type PaginatedTaskSerializerV2List = z.infer<typeof PaginatedTaskSerializerV2ListSchema>

export const TasksBackgroundImportSchema = z.object({
  account: z.url(),
  assignees: z.array(z.url()).meta({ readOnly: true }),
  celery_task_id: z.string().max(50).nullable().exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_by: z.url().meta({ readOnly: true }),
  errors: z.record(z.string(), z.any()).exactOptional(),
  failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  mapping: z.url().nullable().exactOptional(),
  started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  state: TasksBackgroundImportStateEnumSchema.meta({ readOnly: true }),
  tasks_created: z.array(z.url()).meta({ readOnly: true }),
  tasks_data: z.array(z.record(z.string(), z.any())).meta({ writeOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type TasksBackgroundImport = z.infer<typeof TasksBackgroundImportSchema>

export const PaginatedTasksBackgroundImportListSchema = z.array(TasksBackgroundImportSchema)

export type PaginatedTasksBackgroundImportList = z.infer<
  typeof PaginatedTasksBackgroundImportListSchema
>

export const TimeLocationFeatureSchema = z
  .object({
    accuracy: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    altitude: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    battery_level: z
      .string()
      .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
      .nullable()
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    heading: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    location: LocationSchema,
    model: z.string().meta({ readOnly: true }),
    source: z.string().meta({ readOnly: true }),
    speed: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    state: TimeLocationStateEnumSchema.exactOptional(),
    time: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    user: z.url().meta({ readOnly: true }),
  })
  .meta({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })

export type TimeLocationFeature = z.infer<typeof TimeLocationFeatureSchema>

export const PaginatedTimeLocationFeatureListSchema = z.array(TimeLocationFeatureSchema)

export type PaginatedTimeLocationFeatureList = z.infer<
  typeof PaginatedTimeLocationFeatureListSchema
>

export const TimeLocationSchema = z.object({
  accuracy: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
  altitude: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
  battery_level: z
    .string()
    .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
    .nullable()
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  heading: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  location: LocationSchema,
  source: z.string().meta({ readOnly: true }),
  speed: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
  state: TimeLocationStateEnumSchema.exactOptional(),
  time: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  user: z.url().meta({ readOnly: true }),
})

export type TimeLocation = z.infer<typeof TimeLocationSchema>

export const PaginatedTimeLocationListSchema = z.array(TimeLocationSchema)

export type PaginatedTimeLocationList = z.infer<typeof PaginatedTimeLocationListSchema>

export const TrackerSchema = z.object({
  account: z.url(),
  active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  active_states: z.array(TaskStateEnumSchema).exactOptional(),
  active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  autozoom: z.boolean().exactOptional(),
  created_by: z.url().meta({ readOnly: true }),
  id: z.uuid().meta({ readOnly: true }),
  max_zoom_level: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
  queued_states: z.array(TaskStateEnumSchema).exactOptional(),
  reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  reviews_allowed: z.boolean().exactOptional(),
  show_call_action: z.boolean().exactOptional(),
  show_destination: z.boolean().exactOptional(),
  show_driver_info: z.boolean().exactOptional(),
  show_eta: z.boolean().exactOptional(),
  show_logo: z.boolean().exactOptional(),
  show_path: z.boolean().exactOptional(),
  show_predicted_delivery: z.boolean().exactOptional(),
  show_sms_action: z.boolean().exactOptional(),
  tasks: z.array(z.url()),
  tracking_page_url: z.url().meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
})

export type Tracker = z.infer<typeof TrackerSchema>

export const PaginatedTrackerListSchema = z.array(TrackerSchema)

export type PaginatedTrackerList = z.infer<typeof PaginatedTrackerListSchema>

export const UserSchema = z.xor([
  OnDutySchema,
  AuthenticatedUserCreateSchema,
  AuthenticatedUserUpdateSchema,
  ReadableUserSchema,
])

export type User = z.infer<typeof UserSchema>

export const PaginatedUserListSchema = z.array(UserSchema)

export type PaginatedUserList = z.infer<typeof PaginatedUserListSchema>

export const WebhookStateEnumSchema = z.enum(['inactive', 'active', 'disabled'])

export type WebhookStateEnum = z.infer<typeof WebhookStateEnumSchema>

export const VersionEnumSchema = z.enum([
  '2.4.13',
  '2.4.12',
  '2.4.11',
  '2.4.10',
  '2.4.9',
  '2.4.8',
  '2.4.7',
  '2.4.6',
  '2.4.5',
  '2.4.4',
  '2.4.3',
  '2.4.2',
  '2.4.1',
  '2.3.5',
  '2.3.4',
  '2.3.3',
  '2.3.2',
  '2.3.1',
  '2.3.0',
  '2.2.6',
  '2.2.5',
  '2.2.4',
  '2.2.3',
  '2.2.2',
  '2.2.1',
  '2.2.0',
  '2.1.1',
  '2.1.0',
  '2.0.0',
  '1.1.0',
  '1.0.0',
])

export type VersionEnum = z.infer<typeof VersionEnumSchema>

export const WebhookSchema = z.object({
  account: z.url(),
  activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  disable_message: z.string().meta({ readOnly: true }),
  disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  document_events: z.boolean().exactOptional(),
  failure_count: z.int().meta({ readOnly: true }),
  headers: z.record(z.string(), z.any()).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  name: z.string().max(100),
  notification_emails: z.array(z.email().max(254)).exactOptional(),
  review_events: z.boolean().exactOptional(),
  shared_secret: z.string().max(40).exactOptional(),
  signature_events: z.boolean().exactOptional(),
  state: WebhookStateEnumSchema.meta({ readOnly: true }),
  target: z.url().max(200),
  task_events: z.boolean().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  url: z.url().meta({ readOnly: true }),
  version: VersionEnumSchema.exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const PaginatedWebhookListSchema = z.array(WebhookSchema)

export type PaginatedWebhookList = z.infer<typeof PaginatedWebhookListSchema>

export const PaginatedWorkerFeatureListSchema = z.array(WorkerFeatureSchema)

export type PaginatedWorkerFeatureList = z.infer<typeof PaginatedWorkerFeatureListSchema>

export const StatusEnumSchema = z.enum(['on_duty', 'off_duty'])

export type StatusEnum = z.infer<typeof StatusEnumSchema>

export const WorkingStateSchema = z.object({
  account: z.url().exactOptional(),
  account_role: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  mode: ModeEnumSchema.exactOptional(),
  status: StatusEnumSchema,
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  user: z.url().exactOptional(),
})

export type WorkingState = z.infer<typeof WorkingStateSchema>

export const PaginatedWorkingStateListSchema = z.array(WorkingStateSchema)

export type PaginatedWorkingStateList = z.infer<typeof PaginatedWorkingStateListSchema>

export const PasswordChangeSchema = z.object({
  new_password1: z.string(),
  new_password2: z.string(),
  old_password: z.string(),
})

export type PasswordChange = z.infer<typeof PasswordChangeSchema>

export const PasswordResetSchema = z.object({ email: z.email() })

export type PasswordReset = z.infer<typeof PasswordResetSchema>

export const PasswordResetConfirmSchema = z.object({
  new_password1: z.string(),
  new_password2: z.string(),
  token: z.string(),
  uidb64: z.string(),
})

export type PasswordResetConfirm = z.infer<typeof PasswordResetConfirmSchema>

export const PatchedAccountSchema = z.object({
  address: NestedAddressSchema.nullable().exactOptional(),
  assignee_proximity_radius: z.int().min(0).max(2147483647).exactOptional(),
  auto_assign_max_distance: z
    .int()
    .min(-2147483648)
    .max(2147483647)
    .nullable()
    .meta({ description: 'How far can a task be auto assigned to a worker in meters?' })
    .exactOptional(),
  auto_assign_max_tasks: z
    .int()
    .min(-2147483648)
    .max(2147483647)
    .nullable()
    .meta({ description: 'How many tasks can be auto assigned to a worker?' })
    .exactOptional(),
  auto_assign_optimize: z
    .boolean()
    .meta({ description: 'Check the optimizer results before assignment?' })
    .exactOptional(),
  auto_assign_orders: z.boolean().exactOptional(),
  auto_assign_rotate: z
    .object({})
    .nullable()
    .meta({
      description:
        'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
    })
    .exactOptional(),
  auto_assign_time_before: z.string().nullable().exactOptional(),
  billing_address: z.string().max(200).exactOptional(),
  billing_company: z.string().max(100).exactOptional(),
  billing_country: z.string().max(100).exactOptional(),
  billing_email: z.email().max(254).exactOptional(),
  billing_method: AccountBillingMethodEnumSchema.meta({ readOnly: true }).exactOptional(),
  billing_name: z.string().max(100).exactOptional(),
  billing_phone: z.string().max(20).exactOptional(),
  billing_vatin: z.string().max(20).exactOptional(),
  calendar_task_template: z.string().meta({ readOnly: true }).exactOptional(),
  country_code: z.xor([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
  custom_integration_url: z.url().meta({ readOnly: true }).exactOptional(),
  dashboard_task_template: z.string().meta({ readOnly: true }).exactOptional(),
  dashboard_worker_limit: z.int().meta({ readOnly: true }).exactOptional(),
  date_format: DateFormatEnumSchema.exactOptional(),
  distance_units: DistanceUnitsEnumSchema.exactOptional(),
  email: z.email().max(254).exactOptional(),
  feature_address_autosuggest_provider: FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
  feature_app_task_search: z.boolean().exactOptional(),
  feature_change_task_account: z.boolean().meta({ readOnly: true }).exactOptional(),
  feature_document_signing: z
    .boolean()
    .meta({ description: 'Allow choosing documents to sign.' })
    .exactOptional(),
  feature_geocoding_country_code: CountryCodeEnumSchema.meta({
    description: 'Limit geocoding to the selected country.',
    readOnly: true,
  }).exactOptional(),
  feature_navigation_app_selection: z.boolean().exactOptional(),
  feature_navigation_use_address: z.boolean().exactOptional(),
  feature_show_tutorial: z.boolean().exactOptional(),
  feature_show_unassigned_to_workers: z.boolean().exactOptional(),
  feature_task_accept: z.boolean().exactOptional(),
  feature_task_created_sound: z.boolean().exactOptional(),
  feature_task_reject: z.boolean().exactOptional(),
  feature_tracker_reviews_allowed: z.boolean().exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  language: LanguageEnumSchema.exactOptional(),
  managers: z.url().meta({ readOnly: true }).exactOptional(),
  name: z.string().max(100).exactOptional(),
  notification_emails: z.array(z.email().max(254)).exactOptional(),
  optimization_objective: ObjectiveEnumSchema.meta({
    description: 'Specify the default objective for your optimizationions',
  }).exactOptional(),
  optimize_after_create: z.boolean().exactOptional(),
  owner: z.url().meta({ readOnly: true }).exactOptional(),
  reference_autogenerate: z.boolean().exactOptional(),
  reference_length: z.int().min(-2147483648).max(2147483647).exactOptional(),
  reference_offset: z.int().min(-2147483648).max(2147483647).exactOptional(),
  reference_prefix: z.string().max(50).exactOptional(),
  registry_code: z.string().max(20).exactOptional(),
  review_emails: z.array(z.email().max(254)).exactOptional(),
  route_end_address: NestedAddressSchema.nullable().exactOptional(),
  route_start_address: NestedAddressSchema.nullable().exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .meta({ readOnly: true })
    .exactOptional(),
  state: AccountStateEnumSchema.meta({ readOnly: true }).exactOptional(),
  stripe_customer_id: z.string().meta({ readOnly: true }).exactOptional(),
  stripe_payment_method_id: z
    .string()
    .meta({
      description: 'Reflects current default payment method. For reference only. ',
      readOnly: true,
    })
    .exactOptional(),
  task_duration: z.object({}).exactOptional(),
  task_expiry_duration_from_complete_after: z
    .object({})
    .nullable()
    .meta({ description: 'HH:mm:ss' })
    .exactOptional(),
  task_expiry_duration_from_complete_before: z
    .object({})
    .nullable()
    .meta({ description: 'HH:mm:ss' })
    .exactOptional(),
  task_expiry_state: TaskExpiryStateEnumSchema.exactOptional(),
  time_format: TimeFormatEnumSchema.exactOptional(),
  timezone: TimezoneEnumSchema.exactOptional(),
  type: z.xor([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vatin: z.string().max(20).exactOptional(),
  website: z.string().max(200).exactOptional(),
  workers: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedAccount = z.infer<typeof PatchedAccountSchema>

export const PatchedAccountRoleSchema = z.object({
  account: z.url().exactOptional(),
  activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  display_name: z.string().max(100).nullable().exactOptional(),
  email: z.email().meta({ readOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  is_active: z.boolean().meta({ readOnly: true }).exactOptional(),
  is_integration: z.boolean().exactOptional(),
  is_manager: z.boolean().exactOptional(),
  is_on_duty: z.boolean().meta({ readOnly: true }).exactOptional(),
  is_worker: z.boolean().exactOptional(),
  last_time_location: z.url().meta({ readOnly: true }).exactOptional(),
  phone: z.string().max(128).exactOptional(),
  route_end_address: NestedAddressSchema.nullable().exactOptional(),
  route_start_address: NestedAddressSchema.nullable().exactOptional(),
  show_unassigned: z.boolean().exactOptional(),
  signature_image: z.url().meta({ readOnly: true }).exactOptional(),
  state: AccountRoleStateEnumSchema.meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user: z.url().exactOptional(),
  vehicle_capacity: z.array(z.int().min(-2147483648).max(2147483647)).nullable().exactOptional(),
  vehicle_profile: VehicleProfileEnumSchema.exactOptional(),
  vehicle_registration_number: z.string().max(32).exactOptional(),
  vehicle_service_time_factor: z
    .string()
    .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
    .exactOptional(),
  vehicle_speed_factor: z
    .string()
    .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
    .exactOptional(),
})

export type PatchedAccountRole = z.infer<typeof PatchedAccountRoleSchema>

export const PatchedAuthenticatedUserUpdateSchema = z.object({
  address: NestedAddressSchema.exactOptional(),
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
  email: z.email().exactOptional(),
  first_name: z.string().max(30).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  last_name: z.string().max(30).exactOptional(),
  phone: z.string().max(128).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedAuthenticatedUserUpdate = z.infer<typeof PatchedAuthenticatedUserUpdateSchema>

export const PatchedBraintreeCustomerSchema = z.object({
  account: z.url().exactOptional(),
  braintree_id: z.string().max(36).nullable().exactOptional(),
  company: z.string().max(255).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  email: z.email().max(254).exactOptional(),
  first_name: z.string().max(255).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  last_name: z.string().max(255).exactOptional(),
  payment_method_nonce: z.string().max(250).nullable().exactOptional(),
  phone: z.string().max(14).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vat: z.string().max(20).exactOptional(),
  website: z.string().max(100).exactOptional(),
})

export type PatchedBraintreeCustomer = z.infer<typeof PatchedBraintreeCustomerSchema>

export const PatchedClientSchema = z.object({
  account: z.url().exactOptional(),
  archived: z.boolean().exactOptional(),
  contact_addresses: z
    .array(z.record(z.string(), z.any()))
    .meta({ readOnly: true })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  name: z.string().max(200).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .meta({ readOnly: true })
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedClient = z.infer<typeof PatchedClientSchema>

export const PatchedClientRoleSchema = z.object({
  account: z.url().exactOptional(),
  client: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  is_active: z
    .boolean()
    .meta({ description: 'Designates whether this Client Role should be treated as active.' })
    .exactOptional(),
  is_manager: z.boolean().exactOptional(),
  phone: z.string().max(128).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  user: z.url().exactOptional(),
})

export type PatchedClientRole = z.infer<typeof PatchedClientRoleSchema>

export const PatchedContactAddressSchema = z.object({
  account: z.url().exactOptional(),
  address: NestedAddressSchema.exactOptional(),
  client: z.url().exactOptional(),
  contact: NestedContactSchema.exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  is_orderer: z.boolean().exactOptional(),
  is_receiver: z.boolean().exactOptional(),
  source: z.string().max(100).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedContactAddress = z.infer<typeof PatchedContactAddressSchema>

export const PatchedEmailSchema = z.object({
  account: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  external_id: z.string().max(34).exactOptional(),
  failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  from_email: z.email().max(254).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  message: z.string().exactOptional(),
  notification: z.url().meta({ readOnly: true }).exactOptional(),
  received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  reply_to_email: z.email().max(254).exactOptional(),
  sender: z.url().meta({ readOnly: true }).exactOptional(),
  sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  state: EmailStateEnumSchema.meta({ readOnly: true }).exactOptional(),
  subject: z.string().max(250).exactOptional(),
  to_emails: z.array(z.email().max(254)).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedEmail = z.infer<typeof PatchedEmailSchema>

export const PatchedExportSchema = z.object({
  account: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  export_model: ExportModelEnumSchema.exactOptional(),
  field_names: z.array(z.string().max(100)).nullable().exactOptional(),
  format: FormatEnumSchema.exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  link: z.url().meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedExport = z.infer<typeof PatchedExportSchema>

export const PatchedFormRuleSchema = z.object({
  account: z.url().exactOptional(),
  edit_url: z.url().max(200).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  is_active: z.boolean().exactOptional(),
  name: z.string().max(50).exactOptional(),
  pdf_url: z.url().max(200).nullable().exactOptional(),
  rules: z.record(z.string(), z.any()).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  view_url: z.url().max(200).nullable().exactOptional(),
})

export type PatchedFormRule = z.infer<typeof PatchedFormRuleSchema>

export const PatchedInvoiceSchema = z.object({
  account: InvoiceAccountSchema.meta({ readOnly: true }).exactOptional(),
  billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }).exactOptional(),
  confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  confirmed_by: z.url().meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  currency: z.string().meta({ readOnly: true }).exactOptional(),
  due_date: z.iso.date().nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  items: z.array(InvoiceItemSchema).meta({ readOnly: true }).exactOptional(),
  paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  period: z
    .array(z.iso.date())
    .meta({ description: 'Indicates what period the price was calculated for', readOnly: true })
    .exactOptional(),
  pricing: z.uuid().meta({ readOnly: true }).exactOptional(),
  state: InvoiceStateEnumSchema.meta({ readOnly: true }).exactOptional(),
  total_no_vat: z
    .string()
    .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
    .meta({ readOnly: true })
    .exactOptional(),
  total_vat: z
    .string()
    .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
    .meta({ readOnly: true })
    .exactOptional(),
  total_with_vat: z
    .string()
    .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
    .meta({ readOnly: true })
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  vat: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type PatchedInvoice = z.infer<typeof PatchedInvoiceSchema>

export const PatchedMetafieldSchema = z.object({
  account: z.url().exactOptional(),
  choices: z.array(z.string().max(100)).nullable().exactOptional(),
  choices_url: z.url().max(200).nullable().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  field_name: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  is_editable: z.boolean().meta({ description: 'Editable by manager' }).exactOptional(),
  is_editable_assignee: z.boolean().meta({ description: 'Editable by assignee' }).exactOptional(),
  is_persistent: z
    .boolean()
    .meta({ description: 'Metadata, that will be copied to on recurrence.' })
    .exactOptional(),
  is_required: z.boolean().exactOptional(),
  is_searchable: z.boolean().exactOptional(),
  key: z
    .string()
    .regex(/[a-z0-9]+$/)
    .max(20)
    .exactOptional(),
  label: z.string().max(40).exactOptional(),
  namespace: z
    .string()
    .regex(/[a-z0-9]+$/)
    .max(20)
    .default('gsmtasks')
    .exactOptional(),
  ordering: z.int().min(0).max(2147483647).exactOptional(),
  show_in_detail_view: z.boolean().exactOptional(),
  show_in_list_view: z.boolean().exactOptional(),
  show_in_mobile_app: z.boolean().exactOptional(),
  show_in_pod: z.boolean().exactOptional(),
  show_when_task_type_assignment: z.boolean().exactOptional(),
  show_when_task_type_drop_off: z.boolean().exactOptional(),
  show_when_task_type_pick_up: z.boolean().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  value_type: ValueTypeEnumSchema.exactOptional(),
})

export type PatchedMetafield = z.infer<typeof PatchedMetafieldSchema>

export const PatchedNotificationTemplateSchema = z.object({
  account: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  email_reply_to: z.email().max(254).exactOptional(),
  emails: z.array(z.email().max(254)).exactOptional(),
  event: z.xor([EventEnumSchema, BlankEnumSchema]).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  is_active: z.boolean().exactOptional(),
  message: z.string().exactOptional(),
  name: z.string().max(100).exactOptional(),
  phones: z.array(z.string().max(128)).exactOptional(),
  recipient: z
    .xor([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  scheduled_time_change: z.boolean().exactOptional(),
  state: z.xor([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
  task_category: z
    .xor([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  via_app: z.boolean().exactOptional(),
  via_email: z.boolean().exactOptional(),
  via_sms: z.boolean().exactOptional(),
})

export type PatchedNotificationTemplate = z.infer<typeof PatchedNotificationTemplateSchema>

export const PatchedOrderSerializerV2Schema = z.object({
  account: z.url().exactOptional(),
  auto_assign: z.boolean().exactOptional(),
  client: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_by: z.url().meta({ readOnly: true }).exactOptional(),
  description: z.string().exactOptional(),
  documents: z.array(z.url()).meta({ readOnly: true }).exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().nullable().exactOptional(),
  orderer: NestedContactSchema.exactOptional(),
  reference: z.string().max(100).exactOptional(),
  tasks: z.array(z.url()).exactOptional(),
  tasks_data: z.array(TaskSerializerV2Schema).meta({ writeOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedOrderSerializerV2 = z.infer<typeof PatchedOrderSerializerV2Schema>

export const PatchedPushNotificationSchema = z.object({
  account: z.url().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  error: z.string().nullable().exactOptional(),
  event: z.xor([EventEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  external_id: z.uuid().nullable().exactOptional(),
  failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  message: z.string().exactOptional(),
  notification: z.url().meta({ readOnly: true }).exactOptional(),
  pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  recipient: z.url().meta({ readOnly: true }).exactOptional(),
  sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  state: PushNotificationStateEnumSchema.meta({ readOnly: true }).exactOptional(),
  subject: z.string().exactOptional(),
  task: z.url().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedPushNotification = z.infer<typeof PatchedPushNotificationSchema>

export const PatchedRecurrenceSchema = z.object({
  account: z.url().exactOptional(),
  assignee: z.url().nullable().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_by: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  is_active: z.boolean().default(true).exactOptional(),
  last_recurred_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  last_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  next_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  order: z.url().exactOptional(),
  rrule: z.string().exactOptional(),
  tasks_data: z.record(z.string(), z.any()).exactOptional(),
  timezone: TimezoneEnumSchema.exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedRecurrence = z.infer<typeof PatchedRecurrenceSchema>

export const PatchedRouteSchema = z.object({
  account: z.url().exactOptional(),
  assignee: z.url().exactOptional(),
  code: z.string().max(100).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().exactOptional(),
  end_location: LocationSchema.nullable().exactOptional(),
  end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  start_location: LocationSchema.nullable().exactOptional(),
  start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedRoute = z.infer<typeof PatchedRouteSchema>

export const PatchedSMSSchema = z.object({
  account: z.url().exactOptional(),
  alphanumeric_sender_id: z.string().max(20).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  error: z.string().nullable().exactOptional(),
  external_id: z.string().max(34).exactOptional(),
  failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  message: z.string().nullable().exactOptional(),
  notification: z.url().meta({ readOnly: true }).exactOptional(),
  phone: z.string().max(128).exactOptional(),
  received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  segments_count: z.int().min(-2147483648).max(2147483647).exactOptional(),
  sender: z.url().meta({ readOnly: true }).exactOptional(),
  sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  state: EmailStateEnumSchema.meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedSMS = z.infer<typeof PatchedSMSSchema>

export const PatchedTaskFormSchema = z.object({
  completed: z.boolean().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  edit_url: z.url().max(200).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  link: z.url().meta({ readOnly: true }).exactOptional(),
  name: z.string().max(50).exactOptional(),
  pdf_url: z.url().max(200).exactOptional(),
  task: z.url().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  view_url: z.url().max(200).exactOptional(),
})

export type PatchedTaskForm = z.infer<typeof PatchedTaskFormSchema>

export const PatchedTaskSerializerV2Schema = z.object({
  account: z.url().exactOptional(),
  actions: z.record(z.string(), z.any()).meta({ readOnly: true }).exactOptional(),
  address: NestedAddressSchema.exactOptional(),
  assignee: z.url().nullable().exactOptional(),
  assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }).exactOptional(),
  auto_assign: z.boolean().exactOptional(),
  barcodes: z.array(z.string().max(128)).exactOptional(),
  cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  category: TaskCategoryEnumSchema.exactOptional(),
  complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  contact: NestedContactSchema.exactOptional(),
  contact_address: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
  contact_address_external_id: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
  counts: z.record(z.string(), z.any()).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().exactOptional(),
  documents: z.array(z.url()).exactOptional(),
  duration: z.object({}).nullable().exactOptional(),
  external_id: z.string().max(100).nullable().exactOptional(),
  forms: z.record(z.string(), z.any()).meta({ readOnly: true }).exactOptional(),
  id: z.uuid().nullable().exactOptional(),
  issues: z
    .array(z.string().meta({ readOnly: true }))
    .meta({ readOnly: true })
    .exactOptional(),
  metafields: z.record(z.string(), z.any()).exactOptional(),
  order: z.url().nullable().exactOptional(),
  orderer: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
  orderer_name: z.string().meta({ readOnly: true }).exactOptional(),
  position: z.number().min(0).max(253402300799).nullable().exactOptional(),
  priority: z.int().min(-2147483648).max(2147483647).exactOptional(),
  reference: z.string().max(100).exactOptional(),
  route: z.url().nullable().exactOptional(),
  scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  signatures: z.array(z.url()).exactOptional(),
  size: z.array(z.int().min(-2147483648).max(2147483647)).nullable().exactOptional(),
  state: TaskStateEnumSchema.meta({ readOnly: true }).exactOptional(),
  trackers: z.array(z.url()).meta({ readOnly: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedTaskSerializerV2 = z.infer<typeof PatchedTaskSerializerV2Schema>

export const PatchedTimeLocationFeatureSchema = z
  .object({
    accuracy: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    altitude: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    battery_level: z
      .string()
      .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
      .nullable()
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    heading: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    location: LocationSchema.exactOptional(),
    model: z.string().meta({ readOnly: true }).exactOptional(),
    source: z.string().meta({ readOnly: true }).exactOptional(),
    speed: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    state: TimeLocationStateEnumSchema.exactOptional(),
    time: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    user: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })

export type PatchedTimeLocationFeature = z.infer<typeof PatchedTimeLocationFeatureSchema>

export const PatchedTrackerSchema = z.object({
  account: z.url().exactOptional(),
  active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  active_states: z.array(TaskStateEnumSchema).exactOptional(),
  active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  autozoom: z.boolean().exactOptional(),
  created_by: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  max_zoom_level: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
  queued_states: z.array(TaskStateEnumSchema).exactOptional(),
  reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  reviews_allowed: z.boolean().exactOptional(),
  show_call_action: z.boolean().exactOptional(),
  show_destination: z.boolean().exactOptional(),
  show_driver_info: z.boolean().exactOptional(),
  show_eta: z.boolean().exactOptional(),
  show_logo: z.boolean().exactOptional(),
  show_path: z.boolean().exactOptional(),
  show_predicted_delivery: z.boolean().exactOptional(),
  show_sms_action: z.boolean().exactOptional(),
  tasks: z.array(z.url()).exactOptional(),
  tracking_page_url: z.url().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type PatchedTracker = z.infer<typeof PatchedTrackerSchema>

export const PatchedWebhookSchema = z.object({
  account: z.url().exactOptional(),
  activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  disable_message: z.string().meta({ readOnly: true }).exactOptional(),
  disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  document_events: z.boolean().exactOptional(),
  failure_count: z.int().meta({ readOnly: true }).exactOptional(),
  headers: z.record(z.string(), z.any()).exactOptional(),
  id: z.uuid().meta({ readOnly: true }).exactOptional(),
  name: z.string().max(100).exactOptional(),
  notification_emails: z.array(z.email().max(254)).exactOptional(),
  review_events: z.boolean().exactOptional(),
  shared_secret: z.string().max(40).exactOptional(),
  signature_events: z.boolean().exactOptional(),
  state: WebhookStateEnumSchema.meta({ readOnly: true }).exactOptional(),
  target: z.url().max(200).exactOptional(),
  task_events: z.boolean().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  version: VersionEnumSchema.exactOptional(),
})

export type PatchedWebhook = z.infer<typeof PatchedWebhookSchema>

export const RegistrationAccountSchema = z.object({
  country_code: z.xor([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
  id: z.uuid().meta({ readOnly: true }),
  language: LanguageEnumSchema.exactOptional(),
  name: z.string().max(100),
  timezone: z.xor([TimezoneEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  type: z.xor([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
  url: z.url().meta({ readOnly: true }),
  website: z.string().max(200).exactOptional(),
})

export type RegistrationAccount = z.infer<typeof RegistrationAccountSchema>

export const RegistrationUserSchema = z.object({
  email: z.email(),
  id: z.uuid().meta({ readOnly: true }),
  name: z.string(),
  password: z.string().min(6).max(100).meta({ writeOnly: true }),
  phone: z.string().max(128).exactOptional(),
  url: z.url().meta({ readOnly: true }),
})

export type RegistrationUser = z.infer<typeof RegistrationUserSchema>

export const RegistrationSchema = z.object({
  account: RegistrationAccountSchema,
  token: z.string().meta({ readOnly: true }),
  user: RegistrationUserSchema,
})

export type Registration = z.infer<typeof RegistrationSchema>

export const RenderRequestSchema = z.object({ task: z.url() })

export type RenderRequest = z.infer<typeof RenderRequestSchema>

export const SignatureDeleteActionSchema = z.object({
  account: z.url(),
  signatures: z.array(z.url()),
})

export type SignatureDeleteAction = z.infer<typeof SignatureDeleteActionSchema>

export const TaskAccountChangeSchema = z.object({ account: z.url() })

export type TaskAccountChange = z.infer<typeof TaskAccountChangeSchema>

export const TaskActionSchema = z.object({
  location: LocationSchema.nullable().exactOptional(),
  notes: z.string().exactOptional(),
})

export type TaskAction = z.infer<typeof TaskActionSchema>

export const TaskAssignSchema = z.object({
  assignee: z.url(),
  location: LocationSchema.nullable().exactOptional(),
  notes: z.string().exactOptional(),
})

export type TaskAssign = z.infer<typeof TaskAssignSchema>

export const TaskListReorderRequestSchema = z.object({
  account: z.url(),
  assign_tasks: z.array(z.url()),
  assignee: z.url().nullable(),
  reorder_tasks: z.array(z.url()),
})

export type TaskListReorderRequest = z.infer<typeof TaskListReorderRequestSchema>

export const TasksStatesCountSchema = z.object({
  accepted: z.int().default(0).meta({ readOnly: true }),
  active: z.int().default(0).meta({ readOnly: true }),
  assigned: z.int().default(0).meta({ readOnly: true }),
  cancelled: z.int().default(0).meta({ readOnly: true }),
  completed: z.int().default(0).meta({ readOnly: true }),
  failed: z.int().default(0).meta({ readOnly: true }),
  transit: z.int().default(0).meta({ readOnly: true }),
  unassigned: z.int().default(0).meta({ readOnly: true }),
})

export type TasksStatesCount = z.infer<typeof TasksStatesCountSchema>

export const TasksStatesCountResponseSchema = z.object({
  dates: z.record(z.string(), TasksStatesCountSchema).meta({ readOnly: true }),
})

export type TasksStatesCountResponse = z.infer<typeof TasksStatesCountResponseSchema>

export const UserActivationSchema = z.object({
  password: z.string().meta({ writeOnly: true }).exactOptional(),
  token: z.uuid().meta({ writeOnly: true }),
})

export type UserActivation = z.infer<typeof UserActivationSchema>

export const WorkerTrackSchema = z
  .object({
    end_time: z.iso.datetime({ offset: true }),
    id: z.string().meta({ readOnly: true }),
    start_time: z.iso.datetime({ offset: true }),
    track: LocationSchema,
    user: z.uuid(),
  })
  .meta({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })

export type WorkerTrack = z.infer<typeof WorkerTrackSchema>

export const TokenAuthSecurityScheme = {
  description: 'Token-based authentication with required prefix "Token"',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const getAccountRolesIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    activated_at__date: z.iso.date().exactOptional(),
    activated_at__date_or_isnull: z.iso.date().exactOptional(),
    activated_at__gt: z.string().exactOptional(),
    activated_at__gt_or_isnull: z.string().exactOptional(),
    activated_at__gte: z.string().exactOptional(),
    activated_at__gte_or_isnull: z.string().exactOptional(),
    activated_at__lt: z.string().exactOptional(),
    activated_at__lt_or_isnull: z.string().exactOptional(),
    activated_at__lte: z.string().exactOptional(),
    activated_at__lte_or_isnull: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    deleted_at__date: z.iso.date().exactOptional(),
    deleted_at__date_or_isnull: z.iso.date().exactOptional(),
    deleted_at__gt: z.string().exactOptional(),
    deleted_at__gt_or_isnull: z.string().exactOptional(),
    deleted_at__gte: z.string().exactOptional(),
    deleted_at__gte_or_isnull: z.string().exactOptional(),
    deleted_at__lt: z.string().exactOptional(),
    deleted_at__lt_or_isnull: z.string().exactOptional(),
    deleted_at__lte: z.string().exactOptional(),
    deleted_at__lte_or_isnull: z.string().exactOptional(),
    display_name: z.string().exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
    is_active: z.stringbool().exactOptional(),
    is_integration: z.string().exactOptional(),
    is_manager: z.string().exactOptional(),
    is_worker: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    state: z.enum(['inactive', 'active', 'deleted']).exactOptional(),
    state__in: z.string().exactOptional(),
    state__in_or_isnull: z.string().exactOptional(),
    state__not_in: z.string().exactOptional(),
    state__not_in_or_isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
})

export const postAccountRolesIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: AccountRoleSchema,
})

export const getAccountRolesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const putAccountRolesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: AccountRoleSchema,
})

export const deleteAccountRolesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const patchAccountRolesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: PatchedAccountRoleSchema,
})

export const postAccountRolesIdActivateIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: AccountRoleActivationSchema,
})

export const postAccountRolesIdNotifyIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const getAccountRolesIdTokenIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const getAccountsIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const getAccountsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putAccountsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    address: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            apartment_number: z.string().max(100).nullable().exactOptional(),
            city: z.string().max(100).exactOptional(),
            country: z.string().max(100).exactOptional(),
            country_code: z.string().max(2).exactOptional(),
            formatted_address: z.string().max(250).exactOptional(),
            geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            google_place_id: z.string().max(250).exactOptional(),
            house_number: z.string().max(100).exactOptional(),
            location: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({
                    coordinates: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z
                        .array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        )
                        .length(2),
                    ),
                    type: LocationTypeEnumSchema,
                  })
                  .nullable(),
              )
              .exactOptional(),
            point_of_interest: z.string().max(100).exactOptional(),
            postal_code: z.string().max(100).exactOptional(),
            raw_address: z.string().max(250).exactOptional(),
            state: z.string().max(100).exactOptional(),
            street: z.string().max(200).exactOptional(),
          })
          .nullable(),
      )
      .exactOptional(),
    assignee_proximity_radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
    auto_assign_max_distance: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable()
          .meta({ description: 'How far can a task be auto assigned to a worker in meters?' }),
      )
      .exactOptional(),
    auto_assign_max_tasks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable()
          .meta({ description: 'How many tasks can be auto assigned to a worker?' }),
      )
      .exactOptional(),
    auto_assign_optimize: z
      .stringbool()
      .meta({ description: 'Check the optimizer results before assignment?' })
      .exactOptional(),
    auto_assign_orders: z.stringbool().exactOptional(),
    auto_assign_rotate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({})
          .nullable()
          .meta({
            description:
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          }),
      )
      .exactOptional(),
    auto_assign_time_before: z.string().nullable().exactOptional(),
    billing_address: z.string().max(200).exactOptional(),
    billing_company: z.string().max(100).exactOptional(),
    billing_country: z.string().max(100).exactOptional(),
    billing_email: z.email().max(254).exactOptional(),
    billing_method: AccountBillingMethodEnumSchema.meta({ readOnly: true }),
    billing_name: z.string().max(100).exactOptional(),
    billing_phone: z.string().max(20).exactOptional(),
    billing_vatin: z.string().max(20).exactOptional(),
    calendar_task_template: z.string().meta({ readOnly: true }),
    country_code: z.union([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
    custom_integration_url: z.url().meta({ readOnly: true }),
    dashboard_task_template: z.string().meta({ readOnly: true }),
    dashboard_worker_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ readOnly: true }),
    date_format: DateFormatEnumSchema.exactOptional(),
    distance_units: DistanceUnitsEnumSchema.exactOptional(),
    email: z.email().max(254).exactOptional(),
    feature_address_autosuggest_provider:
      FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
    feature_app_task_search: z.stringbool().exactOptional(),
    feature_change_task_account: z.stringbool().meta({ readOnly: true }),
    feature_document_signing: z
      .stringbool()
      .meta({ description: 'Allow choosing documents to sign.' })
      .exactOptional(),
    feature_geocoding_country_code: CountryCodeEnumSchema.meta({
      description: 'Limit geocoding to the selected country.',
      readOnly: true,
    }),
    feature_navigation_app_selection: z.stringbool().exactOptional(),
    feature_navigation_use_address: z.stringbool().exactOptional(),
    feature_show_tutorial: z.stringbool().exactOptional(),
    feature_show_unassigned_to_workers: z.stringbool().exactOptional(),
    feature_task_accept: z.stringbool().exactOptional(),
    feature_task_created_sound: z.stringbool().exactOptional(),
    feature_task_reject: z.stringbool().exactOptional(),
    feature_tracker_reviews_allowed: z.stringbool().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    language: LanguageEnumSchema.exactOptional(),
    managers: z.url().meta({ readOnly: true }),
    name: z.string().max(100),
    notification_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    optimization_objective: ObjectiveEnumSchema.meta({
      description: 'Specify the default objective for your optimizationions',
    }).exactOptional(),
    optimize_after_create: z.stringbool().exactOptional(),
    owner: z.url().meta({ readOnly: true }),
    reference_autogenerate: z.stringbool().exactOptional(),
    reference_length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-2147483648).max(2147483647),
      )
      .exactOptional(),
    reference_offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-2147483648).max(2147483647),
      )
      .exactOptional(),
    reference_prefix: z.string().max(50).exactOptional(),
    registry_code: z.string().max(20).exactOptional(),
    review_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    route_end_address: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            apartment_number: z.string().max(100).nullable().exactOptional(),
            city: z.string().max(100).exactOptional(),
            country: z.string().max(100).exactOptional(),
            country_code: z.string().max(2).exactOptional(),
            formatted_address: z.string().max(250).exactOptional(),
            geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            google_place_id: z.string().max(250).exactOptional(),
            house_number: z.string().max(100).exactOptional(),
            location: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({
                    coordinates: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z
                        .array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        )
                        .length(2),
                    ),
                    type: LocationTypeEnumSchema,
                  })
                  .nullable(),
              )
              .exactOptional(),
            point_of_interest: z.string().max(100).exactOptional(),
            postal_code: z.string().max(100).exactOptional(),
            raw_address: z.string().max(250).exactOptional(),
            state: z.string().max(100).exactOptional(),
            street: z.string().max(200).exactOptional(),
          })
          .nullable(),
      )
      .exactOptional(),
    route_start_address: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            apartment_number: z.string().max(100).nullable().exactOptional(),
            city: z.string().max(100).exactOptional(),
            country: z.string().max(100).exactOptional(),
            country_code: z.string().max(2).exactOptional(),
            formatted_address: z.string().max(250).exactOptional(),
            geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            google_place_id: z.string().max(250).exactOptional(),
            house_number: z.string().max(100).exactOptional(),
            location: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({
                    coordinates: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z
                        .array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        )
                        .length(2),
                    ),
                    type: LocationTypeEnumSchema,
                  })
                  .nullable(),
              )
              .exactOptional(),
            point_of_interest: z.string().max(100).exactOptional(),
            postal_code: z.string().max(100).exactOptional(),
            raw_address: z.string().max(250).exactOptional(),
            state: z.string().max(100).exactOptional(),
            street: z.string().max(200).exactOptional(),
          })
          .nullable(),
      )
      .exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ readOnly: true }),
    state: AccountStateEnumSchema.meta({ readOnly: true }),
    stripe_customer_id: z.string().meta({ readOnly: true }),
    stripe_payment_method_id: z
      .string()
      .meta({
        description: 'Reflects current default payment method. For reference only. ',
        readOnly: true,
      }),
    task_duration: z.object({}).exactOptional(),
    task_expiry_duration_from_complete_after: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.object({}).nullable().meta({ description: 'HH:mm:ss' }),
      )
      .exactOptional(),
    task_expiry_duration_from_complete_before: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.object({}).nullable().meta({ description: 'HH:mm:ss' }),
      )
      .exactOptional(),
    task_expiry_state: TaskExpiryStateEnumSchema.exactOptional(),
    time_format: TimeFormatEnumSchema.exactOptional(),
    timezone: TimezoneEnumSchema.exactOptional(),
    type: z.union([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
    url: z.url().meta({ readOnly: true }),
    vatin: z.string().max(20).exactOptional(),
    website: z.string().max(200).exactOptional(),
    workers: z.url().meta({ readOnly: true }),
  }),
  json: AccountSchema,
})

export const patchAccountsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    address: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            apartment_number: z.string().max(100).nullable().exactOptional(),
            city: z.string().max(100).exactOptional(),
            country: z.string().max(100).exactOptional(),
            country_code: z.string().max(2).exactOptional(),
            formatted_address: z.string().max(250).exactOptional(),
            geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            google_place_id: z.string().max(250).exactOptional(),
            house_number: z.string().max(100).exactOptional(),
            location: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({
                    coordinates: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z
                        .array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        )
                        .length(2),
                    ),
                    type: LocationTypeEnumSchema,
                  })
                  .nullable(),
              )
              .exactOptional(),
            point_of_interest: z.string().max(100).exactOptional(),
            postal_code: z.string().max(100).exactOptional(),
            raw_address: z.string().max(250).exactOptional(),
            state: z.string().max(100).exactOptional(),
            street: z.string().max(200).exactOptional(),
          })
          .nullable(),
      )
      .exactOptional(),
    assignee_proximity_radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
    auto_assign_max_distance: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable()
          .meta({ description: 'How far can a task be auto assigned to a worker in meters?' }),
      )
      .exactOptional(),
    auto_assign_max_tasks: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable()
          .meta({ description: 'How many tasks can be auto assigned to a worker?' }),
      )
      .exactOptional(),
    auto_assign_optimize: z
      .stringbool()
      .meta({ description: 'Check the optimizer results before assignment?' })
      .exactOptional(),
    auto_assign_orders: z.stringbool().exactOptional(),
    auto_assign_rotate: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({})
          .nullable()
          .meta({
            description:
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          }),
      )
      .exactOptional(),
    auto_assign_time_before: z.string().nullable().exactOptional(),
    billing_address: z.string().max(200).exactOptional(),
    billing_company: z.string().max(100).exactOptional(),
    billing_country: z.string().max(100).exactOptional(),
    billing_email: z.email().max(254).exactOptional(),
    billing_method: AccountBillingMethodEnumSchema.meta({ readOnly: true }).exactOptional(),
    billing_name: z.string().max(100).exactOptional(),
    billing_phone: z.string().max(20).exactOptional(),
    billing_vatin: z.string().max(20).exactOptional(),
    calendar_task_template: z.string().meta({ readOnly: true }).exactOptional(),
    country_code: z.union([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
    custom_integration_url: z.url().meta({ readOnly: true }).exactOptional(),
    dashboard_task_template: z.string().meta({ readOnly: true }).exactOptional(),
    dashboard_worker_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    date_format: DateFormatEnumSchema.exactOptional(),
    distance_units: DistanceUnitsEnumSchema.exactOptional(),
    email: z.email().max(254).exactOptional(),
    feature_address_autosuggest_provider:
      FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
    feature_app_task_search: z.stringbool().exactOptional(),
    feature_change_task_account: z.stringbool().meta({ readOnly: true }).exactOptional(),
    feature_document_signing: z
      .stringbool()
      .meta({ description: 'Allow choosing documents to sign.' })
      .exactOptional(),
    feature_geocoding_country_code: CountryCodeEnumSchema.meta({
      description: 'Limit geocoding to the selected country.',
      readOnly: true,
    }).exactOptional(),
    feature_navigation_app_selection: z.stringbool().exactOptional(),
    feature_navigation_use_address: z.stringbool().exactOptional(),
    feature_show_tutorial: z.stringbool().exactOptional(),
    feature_show_unassigned_to_workers: z.stringbool().exactOptional(),
    feature_task_accept: z.stringbool().exactOptional(),
    feature_task_created_sound: z.stringbool().exactOptional(),
    feature_task_reject: z.stringbool().exactOptional(),
    feature_tracker_reviews_allowed: z.stringbool().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    language: LanguageEnumSchema.exactOptional(),
    managers: z.url().meta({ readOnly: true }).exactOptional(),
    name: z.string().max(100).exactOptional(),
    notification_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    optimization_objective: ObjectiveEnumSchema.meta({
      description: 'Specify the default objective for your optimizationions',
    }).exactOptional(),
    optimize_after_create: z.stringbool().exactOptional(),
    owner: z.url().meta({ readOnly: true }).exactOptional(),
    reference_autogenerate: z.stringbool().exactOptional(),
    reference_length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-2147483648).max(2147483647),
      )
      .exactOptional(),
    reference_offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-2147483648).max(2147483647),
      )
      .exactOptional(),
    reference_prefix: z.string().max(50).exactOptional(),
    registry_code: z.string().max(20).exactOptional(),
    review_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    route_end_address: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            apartment_number: z.string().max(100).nullable().exactOptional(),
            city: z.string().max(100).exactOptional(),
            country: z.string().max(100).exactOptional(),
            country_code: z.string().max(2).exactOptional(),
            formatted_address: z.string().max(250).exactOptional(),
            geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            google_place_id: z.string().max(250).exactOptional(),
            house_number: z.string().max(100).exactOptional(),
            location: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({
                    coordinates: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z
                        .array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        )
                        .length(2),
                    ),
                    type: LocationTypeEnumSchema,
                  })
                  .nullable(),
              )
              .exactOptional(),
            point_of_interest: z.string().max(100).exactOptional(),
            postal_code: z.string().max(100).exactOptional(),
            raw_address: z.string().max(250).exactOptional(),
            state: z.string().max(100).exactOptional(),
            street: z.string().max(200).exactOptional(),
          })
          .nullable(),
      )
      .exactOptional(),
    route_start_address: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            apartment_number: z.string().max(100).nullable().exactOptional(),
            city: z.string().max(100).exactOptional(),
            country: z.string().max(100).exactOptional(),
            country_code: z.string().max(2).exactOptional(),
            formatted_address: z.string().max(250).exactOptional(),
            geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            google_place_id: z.string().max(250).exactOptional(),
            house_number: z.string().max(100).exactOptional(),
            location: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({
                    coordinates: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z
                        .array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        )
                        .length(2),
                    ),
                    type: LocationTypeEnumSchema,
                  })
                  .nullable(),
              )
              .exactOptional(),
            point_of_interest: z.string().max(100).exactOptional(),
            postal_code: z.string().max(100).exactOptional(),
            raw_address: z.string().max(250).exactOptional(),
            state: z.string().max(100).exactOptional(),
            street: z.string().max(200).exactOptional(),
          })
          .nullable(),
      )
      .exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ readOnly: true })
      .exactOptional(),
    state: AccountStateEnumSchema.meta({ readOnly: true }).exactOptional(),
    stripe_customer_id: z.string().meta({ readOnly: true }).exactOptional(),
    stripe_payment_method_id: z
      .string()
      .meta({
        description: 'Reflects current default payment method. For reference only. ',
        readOnly: true,
      })
      .exactOptional(),
    task_duration: z.object({}).exactOptional(),
    task_expiry_duration_from_complete_after: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.object({}).nullable().meta({ description: 'HH:mm:ss' }),
      )
      .exactOptional(),
    task_expiry_duration_from_complete_before: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.object({}).nullable().meta({ description: 'HH:mm:ss' }),
      )
      .exactOptional(),
    task_expiry_state: TaskExpiryStateEnumSchema.exactOptional(),
    time_format: TimeFormatEnumSchema.exactOptional(),
    timezone: TimezoneEnumSchema.exactOptional(),
    type: z.union([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    vatin: z.string().max(20).exactOptional(),
    website: z.string().max(200).exactOptional(),
    workers: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedAccountSchema,
})

export const getAccountsIdBraintreeCustomerIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const postAccountsIdChangeOwnerIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: AccountOwnerChangeSchema,
  json: AccountOwnerChangeSchema,
})

export const getAccountsIdManagersIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const postAccountsIdManagersIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    display_name: z.string().meta({ readOnly: true }),
    email: z.email(),
    first_name: z.string().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_on_duty: z.stringbool().meta({ readOnly: true }),
    last_name: z.string().meta({ readOnly: true }),
    phone: z.string().meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: AccountUserSchema,
})

export const deleteAccountsIdManagersIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putAccountsIdStripeAttachPaymentMethodIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    set_default: z.stringbool().default(true).exactOptional(),
    stripe_customer_id: z.string().max(255).exactOptional(),
    stripe_payment_method_id: z
      .string()
      .max(255)
      .meta({ description: 'Reflects current default payment method. For reference only. ' }),
  }),
  json: AccountStripePaymentMethodAttachSchema,
})

export const putAccountsIdStripeCreateSetupIntentIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: AccountStripeSetupIntentCreateSchema,
  json: AccountStripeSetupIntentCreateSchema,
})

export const postAccountsIdStripeCreateSetupIntentIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: AccountStripeSetupIntentCreateSchema,
  json: AccountStripeSetupIntentCreateSchema,
})

export const putAccountsIdStripeDetachPaymentMethodIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: AccountStripePaymentMethodDetachSchema,
  json: AccountStripePaymentMethodDetachSchema,
})

export const getAccountsIdStripeGetPaymentMethodIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getAccountsIdStripeGetSetupAttemptIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getAccountsIdStripeGetSetupIntentIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getAccountsIdStripePaymentMethodsIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putAccountsIdStripeSetDefaultPaymentMethodIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: AccountStripePaymentMethodSetDefaultSchema,
  json: AccountStripePaymentMethodSetDefaultSchema,
})

export const getAccountsIdStripeSetupIntentsIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getAccountsIdWorkersIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const postAccountsIdWorkersIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    display_name: z.string().meta({ readOnly: true }),
    email: z.email(),
    first_name: z.string().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_on_duty: z.stringbool().meta({ readOnly: true }),
    last_name: z.string().meta({ readOnly: true }),
    phone: z.string().meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: AccountUserSchema,
})

export const deleteAccountsIdWorkersIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getAddonsIndexHandler = defineHandler({
  query: z.object({
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getAddonsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const postAuthenticateIndexHandler = defineHandler({
  form: AuthTokenSchema,
  json: AuthTokenSchema,
  response: AuthTokenSchema,
})

export const getBillingCustomersIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postBillingCustomersIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: BraintreeCustomerSchema,
  json: BraintreeCustomerSchema,
})

export const getBillingCustomersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putBillingCustomersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: BraintreeCustomerSchema,
  json: BraintreeCustomerSchema,
})

export const patchBillingCustomersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: PatchedBraintreeCustomerSchema,
  json: PatchedBraintreeCustomerSchema,
})

export const getBillingCustomersIdClientTokenIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getBillingInvoicesIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    billing_method: z.enum(['braintree', 'invoice', 'stripe']).exactOptional(),
    confirmed_at__date: z.iso.date().exactOptional(),
    confirmed_at__date_or_isnull: z.iso.date().exactOptional(),
    confirmed_at__gt: z.string().exactOptional(),
    confirmed_at__gt_or_isnull: z.string().exactOptional(),
    confirmed_at__gte: z.string().exactOptional(),
    confirmed_at__gte_or_isnull: z.string().exactOptional(),
    confirmed_at__lt: z.string().exactOptional(),
    confirmed_at__lt_or_isnull: z.string().exactOptional(),
    confirmed_at__lte: z.string().exactOptional(),
    confirmed_at__lte_or_isnull: z.string().exactOptional(),
    created_at: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    state: z.enum(['draft', 'confirmed', 'overdue', 'paid', 'cancelled']).exactOptional(),
  }),
})

export const getBillingInvoicesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putBillingInvoicesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z
      .object({
        billing_email: z.email().max(254).exactOptional(),
        billing_reference: z.string().max(20).exactOptional(),
        billing_vat: z.stringbool().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(100),
        registry_code: z.string().max(20).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ readOnly: true }),
        vatin: z.string().max(20).exactOptional(),
      })
      .meta({ readOnly: true }),
    billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }),
    confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    confirmed_by: z.url().meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    currency: z.string().meta({ readOnly: true }),
    due_date: z.iso.date().nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InvoiceItemSchema),
      )
      .meta({ readOnly: true }),
    paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    period: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.iso.date()),
      )
      .meta({ description: 'Indicates what period the price was calculated for', readOnly: true }),
    pricing: z.uuid().meta({ readOnly: true }),
    state: InvoiceStateEnumSchema.meta({ readOnly: true }),
    total_no_vat: z
      .string()
      .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
      .meta({ readOnly: true }),
    total_vat: z
      .string()
      .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
      .meta({ readOnly: true }),
    total_with_vat: z
      .string()
      .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
      .meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    vat: z.stringbool().meta({ readOnly: true }),
  }),
  json: InvoiceSchema,
})

export const patchBillingInvoicesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z
      .object({
        billing_email: z.email().max(254).exactOptional(),
        billing_reference: z.string().max(20).exactOptional(),
        billing_vat: z.stringbool().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(100),
        registry_code: z.string().max(20).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ readOnly: true }),
        vatin: z.string().max(20).exactOptional(),
      })
      .meta({ readOnly: true })
      .exactOptional(),
    billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }).exactOptional(),
    confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    confirmed_by: z.url().meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    currency: z.string().meta({ readOnly: true }).exactOptional(),
    due_date: z.iso.date().nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InvoiceItemSchema),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    period: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.iso.date()),
      )
      .meta({ description: 'Indicates what period the price was calculated for', readOnly: true })
      .exactOptional(),
    pricing: z.uuid().meta({ readOnly: true }).exactOptional(),
    state: InvoiceStateEnumSchema.meta({ readOnly: true }).exactOptional(),
    total_no_vat: z
      .string()
      .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
      .meta({ readOnly: true })
      .exactOptional(),
    total_vat: z
      .string()
      .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
      .meta({ readOnly: true })
      .exactOptional(),
    total_with_vat: z
      .string()
      .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
      .meta({ readOnly: true })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    vat: z.stringbool().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedInvoiceSchema,
})

export const postBillingInvoicesIdMarkAsPaidIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z
      .object({
        billing_email: z.email().max(254).exactOptional(),
        billing_reference: z.string().max(20).exactOptional(),
        billing_vat: z.stringbool().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(100),
        registry_code: z.string().max(20).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ readOnly: true }),
        vatin: z.string().max(20).exactOptional(),
      })
      .meta({ readOnly: true }),
    billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }),
    confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    confirmed_by: z.url().meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    currency: z.string().meta({ readOnly: true }),
    due_date: z.iso.date().nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InvoiceItemSchema),
      )
      .meta({ readOnly: true }),
    paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    period: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.iso.date()),
      )
      .meta({ description: 'Indicates what period the price was calculated for', readOnly: true }),
    pricing: z.uuid().meta({ readOnly: true }),
    state: InvoiceStateEnumSchema.meta({ readOnly: true }),
    total_no_vat: z
      .string()
      .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
      .meta({ readOnly: true }),
    total_vat: z
      .string()
      .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
      .meta({ readOnly: true }),
    total_with_vat: z
      .string()
      .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
      .meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    vat: z.stringbool().meta({ readOnly: true }),
  }),
  json: InvoiceSchema,
})

export const getBillingStripePaymentsIndexHandler = defineHandler({
  query: z.object({
    billable_account: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    invoice: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    state: z
      .enum(['draft', 'failed', 'saved', 'settled', 'rejected', 'retried', 'cancelled'])
      .exactOptional(),
    stripe_state: z
      .union([
        z.literal(null),
        z.literal('requires_payment_method'),
        z.literal('requires_confirmation'),
        z.literal('requires_capture'),
        z.literal('requires_action'),
        z.literal('processing'),
        z.literal('succeeded'),
        z.literal('canceled'),
      ])
      .exactOptional(),
  }),
})

export const getBillingStripePaymentsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getBillingTransactionsIndexHandler = defineHandler({
  query: z.object({
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    customer: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    invoice__account: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    state: z
      .enum([
        'draft',
        'failed',
        'saved',
        'settled',
        'rejected',
        'voided',
        'refunded',
        'retried',
        'cancelled',
        'imported',
      ])
      .exactOptional(),
  }),
})

export const getBillingTransactionsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getClientRolesIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    client: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    is_active: z.string().exactOptional(),
    is_manager: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
})

export const postClientRolesIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    client: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_active: z
      .stringbool()
      .meta({ description: 'Designates whether this Client Role should be treated as active.' })
      .exactOptional(),
    is_manager: z.stringbool().exactOptional(),
    phone: z.string().max(128).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    user: z.url(),
  }),
  json: ClientRoleSchema,
})

export const getClientRolesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putClientRolesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    client: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_active: z
      .stringbool()
      .meta({ description: 'Designates whether this Client Role should be treated as active.' })
      .exactOptional(),
    is_manager: z.stringbool().exactOptional(),
    phone: z.string().max(128).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    user: z.url(),
  }),
  json: ClientRoleSchema,
})

export const patchClientRolesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    client: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    is_active: z
      .stringbool()
      .meta({ description: 'Designates whether this Client Role should be treated as active.' })
      .exactOptional(),
    is_manager: z.stringbool().exactOptional(),
    phone: z.string().max(128).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    user: z.url().exactOptional(),
  }),
  json: PatchedClientRoleSchema,
})

export const postClientRolesIdNotifyIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    client: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_active: z
      .stringbool()
      .meta({ description: 'Designates whether this Client Role should be treated as active.' })
      .exactOptional(),
    is_manager: z.stringbool().exactOptional(),
    phone: z.string().max(128).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    user: z.url(),
  }),
  json: ClientRoleSchema,
})

export const getClientsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postClientsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    archived: z.stringbool().exactOptional(),
    contact_addresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.record(z.string(), z.any())),
      )
      .meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    name: z.string().max(200),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: ClientSchema,
})

export const getClientsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putClientsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    archived: z.stringbool().exactOptional(),
    contact_addresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.record(z.string(), z.any())),
      )
      .meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    name: z.string().max(200),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: ClientSchema,
})

export const patchClientsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    archived: z.stringbool().exactOptional(),
    contact_addresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.record(z.string(), z.any())),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().max(200).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ readOnly: true })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedClientSchema,
})

export const getConfigurationsIndexHandler = defineHandler({
  query: z.object({
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getContactAddressExportsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    address__apartment_number: z.string().exactOptional(),
    address__apartment_number__icontains: z.string().exactOptional(),
    address__apartment_number__iexact: z.string().exactOptional(),
    address__apartment_number__iregex: z.string().exactOptional(),
    address__apartment_number__istartswith: z.string().exactOptional(),
    address__apartment_number__search: z.string().exactOptional(),
    address__city: z.string().exactOptional(),
    address__city__icontains: z.string().exactOptional(),
    address__city__iexact: z.string().exactOptional(),
    address__city__iregex: z.string().exactOptional(),
    address__city__istartswith: z.string().exactOptional(),
    address__city__search: z.string().exactOptional(),
    address__country: z.string().exactOptional(),
    address__country__icontains: z.string().exactOptional(),
    address__country__iexact: z.string().exactOptional(),
    address__country__iregex: z.string().exactOptional(),
    address__country__istartswith: z.string().exactOptional(),
    address__country__search: z.string().exactOptional(),
    address__country_code: z.string().exactOptional(),
    address__country_code__icontains: z.string().exactOptional(),
    address__country_code__iexact: z.string().exactOptional(),
    address__country_code__iregex: z.string().exactOptional(),
    address__country_code__istartswith: z.string().exactOptional(),
    address__country_code__search: z.string().exactOptional(),
    address__formatted_address: z.string().exactOptional(),
    address__formatted_address__icontains: z.string().exactOptional(),
    address__formatted_address__iexact: z.string().exactOptional(),
    address__formatted_address__iregex: z.string().exactOptional(),
    address__formatted_address__istartswith: z.string().exactOptional(),
    address__formatted_address__search: z.string().exactOptional(),
    address__postal_code: z.string().exactOptional(),
    address__postal_code__icontains: z.string().exactOptional(),
    address__postal_code__iexact: z.string().exactOptional(),
    address__postal_code__iregex: z.string().exactOptional(),
    address__postal_code__istartswith: z.string().exactOptional(),
    address__postal_code__search: z.string().exactOptional(),
    address__state: z.string().exactOptional(),
    address__state__icontains: z.string().exactOptional(),
    address__state__iexact: z.string().exactOptional(),
    address__state__iregex: z.string().exactOptional(),
    address__state__istartswith: z.string().exactOptional(),
    address__state__search: z.string().exactOptional(),
    address__street: z.string().exactOptional(),
    address__street__icontains: z.string().exactOptional(),
    address__street__iexact: z.string().exactOptional(),
    address__street__iregex: z.string().exactOptional(),
    address__street__istartswith: z.string().exactOptional(),
    address__street__search: z.string().exactOptional(),
    contact__company: z.string().exactOptional(),
    contact__company__icontains: z.string().exactOptional(),
    contact__company__iexact: z.string().exactOptional(),
    contact__company__iregex: z.string().exactOptional(),
    contact__company__istartswith: z.string().exactOptional(),
    contact__company__search: z.string().exactOptional(),
    contact__emails__contained_by: z.string().exactOptional(),
    contact__emails__contains: z.string().exactOptional(),
    contact__emails__isnull: z.stringbool().exactOptional(),
    contact__emails__overlap: z.string().exactOptional(),
    contact__name: z.string().exactOptional(),
    contact__notes: z.string().exactOptional(),
    contact__notes__icontains: z.string().exactOptional(),
    contact__notes__iexact: z.string().exactOptional(),
    contact__notes__iregex: z.string().exactOptional(),
    contact__notes__istartswith: z.string().exactOptional(),
    contact__notes__search: z.string().exactOptional(),
    contact__phones__contained_by: z.string().exactOptional(),
    contact__phones__contains: z.string().exactOptional(),
    contact__phones__isnull: z.stringbool().exactOptional(),
    contact__phones__overlap: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).default('json').exactOptional(),
    is_orderer: z.string().exactOptional(),
    is_receiver: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    source: z.string().exactOptional(),
    sourcecontact__name__icontains: z.string().exactOptional(),
    sourcecontact__name__iexact: z.string().exactOptional(),
    sourcecontact__name__iregex: z.string().exactOptional(),
    sourcecontact__name__istartswith: z.string().exactOptional(),
    sourcecontact__name__search: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const getContactAddressImportIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    completed_at__date: z.iso.date().exactOptional(),
    completed_at__date_or_isnull: z.iso.date().exactOptional(),
    completed_at__gt: z.string().exactOptional(),
    completed_at__gt_or_isnull: z.string().exactOptional(),
    completed_at__gte: z.string().exactOptional(),
    completed_at__gte_or_isnull: z.string().exactOptional(),
    completed_at__lt: z.string().exactOptional(),
    completed_at__lt_or_isnull: z.string().exactOptional(),
    completed_at__lte: z.string().exactOptional(),
    completed_at__lte_or_isnull: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    failed_at__date: z.iso.date().exactOptional(),
    failed_at__date_or_isnull: z.iso.date().exactOptional(),
    failed_at__gt: z.string().exactOptional(),
    failed_at__gt_or_isnull: z.string().exactOptional(),
    failed_at__gte: z.string().exactOptional(),
    failed_at__gte_or_isnull: z.string().exactOptional(),
    failed_at__lt: z.string().exactOptional(),
    failed_at__lt_or_isnull: z.string().exactOptional(),
    failed_at__lte: z.string().exactOptional(),
    failed_at__lte_or_isnull: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    started_at__date: z.iso.date().exactOptional(),
    started_at__date_or_isnull: z.iso.date().exactOptional(),
    started_at__gt: z.string().exactOptional(),
    started_at__gt_or_isnull: z.string().exactOptional(),
    started_at__gte: z.string().exactOptional(),
    started_at__gte_or_isnull: z.string().exactOptional(),
    started_at__lt: z.string().exactOptional(),
    started_at__lt_or_isnull: z.string().exactOptional(),
    started_at__lte: z.string().exactOptional(),
    started_at__lte_or_isnull: z.string().exactOptional(),
    state: z.enum(['pending', 'started', 'completed', 'failed']).exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postContactAddressImportIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    celery_task_id: z.string().meta({ readOnly: true }),
    completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    contact_addresses_created: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .meta({ readOnly: true }),
    contact_addresses_data: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.record(z.string(), z.any())),
      )
      .meta({ writeOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.url().meta({ readOnly: true }),
    errors: z.record(z.string(), z.any()).meta({ readOnly: true }),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: TasksBackgroundImportStateEnumSchema.meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: ContactAddressBackgroundImportSchema,
})

export const getContactAddressImportIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getContactAddressesIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    address__apartment_number: z.string().exactOptional(),
    address__apartment_number__icontains: z.string().exactOptional(),
    address__apartment_number__iexact: z.string().exactOptional(),
    address__apartment_number__iregex: z.string().exactOptional(),
    address__apartment_number__istartswith: z.string().exactOptional(),
    address__apartment_number__search: z.string().exactOptional(),
    address__city: z.string().exactOptional(),
    address__city__icontains: z.string().exactOptional(),
    address__city__iexact: z.string().exactOptional(),
    address__city__iregex: z.string().exactOptional(),
    address__city__istartswith: z.string().exactOptional(),
    address__city__search: z.string().exactOptional(),
    address__country: z.string().exactOptional(),
    address__country__icontains: z.string().exactOptional(),
    address__country__iexact: z.string().exactOptional(),
    address__country__iregex: z.string().exactOptional(),
    address__country__istartswith: z.string().exactOptional(),
    address__country__search: z.string().exactOptional(),
    address__country_code: z.string().exactOptional(),
    address__country_code__icontains: z.string().exactOptional(),
    address__country_code__iexact: z.string().exactOptional(),
    address__country_code__iregex: z.string().exactOptional(),
    address__country_code__istartswith: z.string().exactOptional(),
    address__country_code__search: z.string().exactOptional(),
    address__formatted_address: z.string().exactOptional(),
    address__formatted_address__icontains: z.string().exactOptional(),
    address__formatted_address__iexact: z.string().exactOptional(),
    address__formatted_address__iregex: z.string().exactOptional(),
    address__formatted_address__istartswith: z.string().exactOptional(),
    address__formatted_address__search: z.string().exactOptional(),
    address__postal_code: z.string().exactOptional(),
    address__postal_code__icontains: z.string().exactOptional(),
    address__postal_code__iexact: z.string().exactOptional(),
    address__postal_code__iregex: z.string().exactOptional(),
    address__postal_code__istartswith: z.string().exactOptional(),
    address__postal_code__search: z.string().exactOptional(),
    address__state: z.string().exactOptional(),
    address__state__icontains: z.string().exactOptional(),
    address__state__iexact: z.string().exactOptional(),
    address__state__iregex: z.string().exactOptional(),
    address__state__istartswith: z.string().exactOptional(),
    address__state__search: z.string().exactOptional(),
    address__street: z.string().exactOptional(),
    address__street__icontains: z.string().exactOptional(),
    address__street__iexact: z.string().exactOptional(),
    address__street__iregex: z.string().exactOptional(),
    address__street__istartswith: z.string().exactOptional(),
    address__street__search: z.string().exactOptional(),
    client: z.string().exactOptional(),
    contact__company: z.string().exactOptional(),
    contact__company__icontains: z.string().exactOptional(),
    contact__company__iexact: z.string().exactOptional(),
    contact__company__iregex: z.string().exactOptional(),
    contact__company__istartswith: z.string().exactOptional(),
    contact__company__search: z.string().exactOptional(),
    contact__emails__contained_by: z.string().exactOptional(),
    contact__emails__contains: z.string().exactOptional(),
    contact__emails__icontains: z.string().exactOptional(),
    contact__emails__iexact: z.string().exactOptional(),
    contact__emails__iregex: z.string().exactOptional(),
    contact__emails__isnull: z.stringbool().exactOptional(),
    contact__emails__istartswith: z.string().exactOptional(),
    contact__emails__overlap: z.string().exactOptional(),
    contact__emails__search: z.string().exactOptional(),
    contact__name: z.string().exactOptional(),
    contact__name__icontains: z.string().exactOptional(),
    contact__name__iexact: z.string().exactOptional(),
    contact__name__iregex: z.string().exactOptional(),
    contact__name__istartswith: z.string().exactOptional(),
    contact__name__search: z.string().exactOptional(),
    contact__notes: z.string().exactOptional(),
    contact__notes__icontains: z.string().exactOptional(),
    contact__notes__iexact: z.string().exactOptional(),
    contact__notes__iregex: z.string().exactOptional(),
    contact__notes__istartswith: z.string().exactOptional(),
    contact__notes__search: z.string().exactOptional(),
    contact__phones__contained_by: z.string().exactOptional(),
    contact__phones__contains: z.string().exactOptional(),
    contact__phones__icontains: z.string().exactOptional(),
    contact__phones__iexact: z.string().exactOptional(),
    contact__phones__iregex: z.string().exactOptional(),
    contact__phones__isnull: z.stringbool().exactOptional(),
    contact__phones__istartswith: z.string().exactOptional(),
    contact__phones__overlap: z.string().exactOptional(),
    contact__phones__search: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    is_orderer: z.string().exactOptional(),
    is_receiver: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    source: z.string().exactOptional(),
    source__icontains: z.string().exactOptional(),
    source__iexact: z.string().exactOptional(),
    source__iregex: z.string().exactOptional(),
    source__istartswith: z.string().exactOptional(),
    source__search: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postContactAddressesIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    address: z.object({
      apartment_number: z.string().max(100).nullable().exactOptional(),
      city: z.string().max(100).exactOptional(),
      country: z.string().max(100).exactOptional(),
      country_code: z.string().max(2).exactOptional(),
      formatted_address: z.string().max(250).exactOptional(),
      geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      google_place_id: z.string().max(250).exactOptional(),
      house_number: z.string().max(100).exactOptional(),
      location: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .object({
              coordinates: z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  )
                  .length(2),
              ),
              type: LocationTypeEnumSchema,
            })
            .nullable(),
        )
        .exactOptional(),
      point_of_interest: z.string().max(100).exactOptional(),
      postal_code: z.string().max(100).exactOptional(),
      raw_address: z.string().max(250).exactOptional(),
      state: z.string().max(100).exactOptional(),
      street: z.string().max(200).exactOptional(),
    }),
    client: z.url().exactOptional(),
    contact: z.object({
      company: z.string().max(200).exactOptional(),
      emails: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(100)),
        )
        .exactOptional(),
      name: z.string().max(200).exactOptional(),
      notes: z.string().exactOptional(),
      phones: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(100)),
        )
        .exactOptional(),
    }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    is_orderer: z.stringbool().exactOptional(),
    is_receiver: z.stringbool().exactOptional(),
    source: z.string().max(100).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: ContactAddressSchema,
})

export const getContactAddressesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putContactAddressesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    address: z.object({
      apartment_number: z.string().max(100).nullable().exactOptional(),
      city: z.string().max(100).exactOptional(),
      country: z.string().max(100).exactOptional(),
      country_code: z.string().max(2).exactOptional(),
      formatted_address: z.string().max(250).exactOptional(),
      geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      google_place_id: z.string().max(250).exactOptional(),
      house_number: z.string().max(100).exactOptional(),
      location: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .object({
              coordinates: z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    ),
                  )
                  .length(2),
              ),
              type: LocationTypeEnumSchema,
            })
            .nullable(),
        )
        .exactOptional(),
      point_of_interest: z.string().max(100).exactOptional(),
      postal_code: z.string().max(100).exactOptional(),
      raw_address: z.string().max(250).exactOptional(),
      state: z.string().max(100).exactOptional(),
      street: z.string().max(200).exactOptional(),
    }),
    client: z.url().exactOptional(),
    contact: z.object({
      company: z.string().max(200).exactOptional(),
      emails: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(100)),
        )
        .exactOptional(),
      name: z.string().max(200).exactOptional(),
      notes: z.string().exactOptional(),
      phones: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(100)),
        )
        .exactOptional(),
    }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    is_orderer: z.stringbool().exactOptional(),
    is_receiver: z.stringbool().exactOptional(),
    source: z.string().max(100).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: ContactAddressSchema,
})

export const patchContactAddressesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    address: z
      .object({
        apartment_number: z.string().max(100).nullable().exactOptional(),
        city: z.string().max(100).exactOptional(),
        country: z.string().max(100).exactOptional(),
        country_code: z.string().max(2).exactOptional(),
        formatted_address: z.string().max(250).exactOptional(),
        geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        google_place_id: z.string().max(250).exactOptional(),
        house_number: z.string().max(100).exactOptional(),
        location: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                coordinates: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    )
                    .length(2),
                ),
                type: LocationTypeEnumSchema,
              })
              .nullable(),
          )
          .exactOptional(),
        point_of_interest: z.string().max(100).exactOptional(),
        postal_code: z.string().max(100).exactOptional(),
        raw_address: z.string().max(250).exactOptional(),
        state: z.string().max(100).exactOptional(),
        street: z.string().max(200).exactOptional(),
      })
      .exactOptional(),
    client: z.url().exactOptional(),
    contact: z
      .object({
        company: z.string().max(200).exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .exactOptional(),
        name: z.string().max(200).exactOptional(),
        notes: z.string().exactOptional(),
        phones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .exactOptional(),
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    is_orderer: z.stringbool().exactOptional(),
    is_receiver: z.stringbool().exactOptional(),
    source: z.string().max(100).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedContactAddressSchema,
})

export const getDevicesIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    user: z.string().exactOptional(),
    user__account_roles__account: z.string().exactOptional(),
  }),
})

export const postDevicesIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    battery_level: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .nullable(),
      )
      .exactOptional(),
    brand: z.string().max(100).nullable().exactOptional(),
    build_number: z.string().max(100).nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    device_country: z.string().max(2).nullable().exactOptional(),
    device_id: z.string().max(100).nullable().exactOptional(),
    device_locale: z.string().max(100).nullable().exactOptional(),
    free_disk_storage: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z.coerce
          .bigint()
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .nullable(),
      )
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    ios_app_tracking_permission: z.string().max(100).nullable().exactOptional(),
    is_charging: z
      .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
      .exactOptional(),
    location_permission: z.string().max(100).nullable().exactOptional(),
    manufacturer: z.string().max(100).nullable().exactOptional(),
    model: z.string().max(100).nullable().exactOptional(),
    motion_permission: z.string().max(100).nullable().exactOptional(),
    notification_permission: z.string().max(100).nullable().exactOptional(),
    readable_version: z.string().max(100).nullable().exactOptional(),
    system_name: z.string().max(100).nullable().exactOptional(),
    system_version: z.string().max(100).nullable().exactOptional(),
    timezone: z.union([TimezoneEnumSchema, BlankEnumSchema]).exactOptional(),
    url: z.url().meta({ readOnly: true }),
    user: z.url(),
    version: z.string().max(100).nullable().exactOptional(),
  }),
  json: DeviceSchema,
})

export const getDevicesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getDocsSchemaIndexHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'yaml']).exactOptional(),
    lang: z
      .enum(['de', 'en', 'es', 'et', 'fi', 'fr', 'it', 'lt', 'lv', 'pl', 'ru', 'sv'])
      .exactOptional(),
  }),
})

export const getDocumentsIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    created_by: z.uuid().exactOptional(),
    created_by__in: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    filename__icontains: z.string().exactOptional(),
    filename__iexact: z.string().exactOptional(),
    filename__iregex: z.string().exactOptional(),
    filename__istartswith: z.string().exactOptional(),
    filename__search: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    mimetype: z.string().exactOptional(),
    order: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    source: z.enum(['web', 'mobile', 'integration']).exactOptional(),
    task: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postDocumentsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.url().meta({ readOnly: true }),
    description: z.string().exactOptional(),
    external_id: z.string().max(100).nullable().exactOptional(),
    file: z.url().meta({ readOnly: true }),
    file_name: z.string().meta({ readOnly: true }),
    file_upload: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    mimetype: z.string().meta({ readOnly: true }),
    order: z.url().nullable().exactOptional(),
    source: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            SourceEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    task: z.url().nullable().exactOptional(),
    thumbnail: z.url().meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    visible_to_client: z.stringbool().exactOptional(),
    visible_to_worker: z.stringbool().exactOptional(),
  }),
  json: DocumentSchema,
})

export const postDocumentsBatchDeleteIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    documents: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.url()),
    ),
  }),
  json: DocumentDeleteActionSchema,
})

export const getDocumentsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const deleteDocumentsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getEmailsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    external_id: z.string().exactOptional(),
    external_id__icontains: z.string().exactOptional(),
    failed_at__date: z.iso.date().exactOptional(),
    failed_at__date_or_isnull: z.iso.date().exactOptional(),
    failed_at__gt: z.string().exactOptional(),
    failed_at__gt_or_isnull: z.string().exactOptional(),
    failed_at__gte: z.string().exactOptional(),
    failed_at__gte_or_isnull: z.string().exactOptional(),
    failed_at__lt: z.string().exactOptional(),
    failed_at__lt_or_isnull: z.string().exactOptional(),
    failed_at__lte: z.string().exactOptional(),
    failed_at__lte_or_isnull: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    from_email: z.string().exactOptional(),
    from_email__icontains: z.string().exactOptional(),
    id: z.string().exactOptional(),
    message: z.string().exactOptional(),
    message__icontains: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    received_at__date: z.iso.date().exactOptional(),
    received_at__date_or_isnull: z.iso.date().exactOptional(),
    received_at__gt: z.string().exactOptional(),
    received_at__gt_or_isnull: z.string().exactOptional(),
    received_at__gte: z.string().exactOptional(),
    received_at__gte_or_isnull: z.string().exactOptional(),
    received_at__lt: z.string().exactOptional(),
    received_at__lt_or_isnull: z.string().exactOptional(),
    received_at__lte: z.string().exactOptional(),
    received_at__lte_or_isnull: z.string().exactOptional(),
    reply_to_email: z.string().exactOptional(),
    reply_to_email__icontains: z.string().exactOptional(),
    search: z.string().exactOptional(),
    sent_at__date: z.iso.date().exactOptional(),
    sent_at__date_or_isnull: z.iso.date().exactOptional(),
    sent_at__gt: z.string().exactOptional(),
    sent_at__gt_or_isnull: z.string().exactOptional(),
    sent_at__gte: z.string().exactOptional(),
    sent_at__gte_or_isnull: z.string().exactOptional(),
    sent_at__lt: z.string().exactOptional(),
    sent_at__lt_or_isnull: z.string().exactOptional(),
    sent_at__lte: z.string().exactOptional(),
    sent_at__lte_or_isnull: z.string().exactOptional(),
    state: z.enum(['queued', 'over_quota', 'sent', 'failed', 'received']).exactOptional(),
    state__in: z.string().exactOptional(),
    subject: z.string().exactOptional(),
    subject__icontains: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postEmailsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    external_id: z.string().max(34).exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    from_email: z.email().max(254).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string(),
    notification: z.url().meta({ readOnly: true }),
    received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    reply_to_email: z.email().max(254).exactOptional(),
    sender: z.url().meta({ readOnly: true }),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: EmailStateEnumSchema.meta({ readOnly: true }),
    subject: z.string().max(250),
    to_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    url: z.url().meta({ readOnly: true }),
  }),
  json: EmailSchema,
})

export const getEmailsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putEmailsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    external_id: z.string().max(34).exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    from_email: z.email().max(254).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string(),
    notification: z.url().meta({ readOnly: true }),
    received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    reply_to_email: z.email().max(254).exactOptional(),
    sender: z.url().meta({ readOnly: true }),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: EmailStateEnumSchema.meta({ readOnly: true }),
    subject: z.string().max(250),
    to_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    url: z.url().meta({ readOnly: true }),
  }),
  json: EmailSchema,
})

export const deleteEmailsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchEmailsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    external_id: z.string().max(34).exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    from_email: z.email().max(254).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    message: z.string().exactOptional(),
    notification: z.url().meta({ readOnly: true }).exactOptional(),
    received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    reply_to_email: z.email().max(254).exactOptional(),
    sender: z.url().meta({ readOnly: true }).exactOptional(),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    state: EmailStateEnumSchema.meta({ readOnly: true }).exactOptional(),
    subject: z.string().max(250).exactOptional(),
    to_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedEmailSchema,
})

export const postEmailsIdResendIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    external_id: z.string().max(34).exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    from_email: z.email().max(254).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string(),
    notification: z.url().meta({ readOnly: true }),
    received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    reply_to_email: z.email().max(254).exactOptional(),
    sender: z.url().meta({ readOnly: true }),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: EmailStateEnumSchema.meta({ readOnly: true }),
    subject: z.string().max(250),
    to_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    url: z.url().meta({ readOnly: true }),
  }),
  json: EmailSchema,
})

export const getExportsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postExportsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    export_model: ExportModelEnumSchema,
    field_names: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .nullable(),
      )
      .exactOptional(),
    format: FormatEnumSchema,
    id: z.uuid().meta({ readOnly: true }),
    link: z.url().meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: ExportSchema,
})

export const getExportsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putExportsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    export_model: ExportModelEnumSchema,
    field_names: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .nullable(),
      )
      .exactOptional(),
    format: FormatEnumSchema,
    id: z.uuid().meta({ readOnly: true }),
    link: z.url().meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: ExportSchema,
})

export const deleteExportsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchExportsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    export_model: ExportModelEnumSchema.exactOptional(),
    field_names: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .nullable(),
      )
      .exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    link: z.url().meta({ readOnly: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedExportSchema,
})

export const getFileUploadsIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    created_by: z.uuid().exactOptional(),
    created_by__in: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    filename__icontains: z.string().exactOptional(),
    filename__iexact: z.string().exactOptional(),
    filename__iregex: z.string().exactOptional(),
    filename__istartswith: z.string().exactOptional(),
    filename__search: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    source: z.enum(['web', 'mobile', 'integration']).exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postFileUploadsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z
    .object({
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_by: z.url().meta({ readOnly: true }),
      file: z.url().meta({ readOnly: true }),
      file_name: z.string().max(100).meta({ writeOnly: true }),
      file_type: z.string().max(100).meta({ writeOnly: true }),
      id: z.uuid().meta({ readOnly: true }),
      s3_signature: z.preprocess(
        (val) => (val === 'null' ? null : val),
        z.record(z.string(), z.any()).nullable().meta({ readOnly: true }),
      ),
      source: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              SourceEnumSchema,
              BlankEnumSchema,
              z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
            ])
            .nullable(),
        )
        .exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    })
    .meta({
      description:
        'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
    }),
  json: S3FileUploadSchema,
})

export const getFileUploadsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getFormrulesIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
})

export const postFormrulesIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    edit_url: z.url().max(200),
    id: z.uuid().meta({ readOnly: true }),
    is_active: z.stringbool().exactOptional(),
    name: z.string().max(50),
    pdf_url: z.url().max(200).nullable().exactOptional(),
    rules: z.record(z.string(), z.any()),
    url: z.url().meta({ readOnly: true }),
    view_url: z.url().max(200).nullable().exactOptional(),
  }),
  json: FormRuleSchema,
})

export const getFormrulesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putFormrulesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    edit_url: z.url().max(200),
    id: z.uuid().meta({ readOnly: true }),
    is_active: z.stringbool().exactOptional(),
    name: z.string().max(50),
    pdf_url: z.url().max(200).nullable().exactOptional(),
    rules: z.record(z.string(), z.any()),
    url: z.url().meta({ readOnly: true }),
    view_url: z.url().max(200).nullable().exactOptional(),
  }),
  json: FormRuleSchema,
})

export const deleteFormrulesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchFormrulesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    edit_url: z.url().max(200).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    is_active: z.stringbool().exactOptional(),
    name: z.string().max(50).exactOptional(),
    pdf_url: z.url().max(200).nullable().exactOptional(),
    rules: z.record(z.string(), z.any()).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    view_url: z.url().max(200).nullable().exactOptional(),
  }),
  json: PatchedFormRuleSchema,
})

export const postIntegrationsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: IntegrationRequestSchema,
  json: IntegrationRequestSchema,
})

export const getMetafieldsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    is_editable: z.string().exactOptional(),
    is_editable_assignee: z.string().exactOptional(),
    is_persistent: z.string().exactOptional(),
    is_required: z.string().exactOptional(),
    is_searchable: z.string().exactOptional(),
    key: z.string().exactOptional(),
    label: z.string().exactOptional(),
    namespace: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    show_in_detail_view: z.string().exactOptional(),
    show_in_list_view: z.string().exactOptional(),
    show_in_mobile_app: z.string().exactOptional(),
    show_in_pod: z.string().exactOptional(),
    show_when_task_type_assignment: z.string().exactOptional(),
    show_when_task_type_drop_off: z.string().exactOptional(),
    show_when_task_type_pick_up: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    value_type: z.enum(['string', 'integer', 'decimal', 'choice']).exactOptional(),
  }),
})

export const postMetafieldsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    choices: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .nullable(),
      )
      .exactOptional(),
    choices_url: z.url().max(200).nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    field_name: z.string().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_editable: z.stringbool().meta({ description: 'Editable by manager' }).exactOptional(),
    is_editable_assignee: z
      .stringbool()
      .meta({ description: 'Editable by assignee' })
      .exactOptional(),
    is_persistent: z
      .stringbool()
      .meta({ description: 'Metadata, that will be copied to on recurrence.' })
      .exactOptional(),
    is_required: z.stringbool().exactOptional(),
    is_searchable: z.stringbool().exactOptional(),
    key: z
      .string()
      .regex(/[a-z0-9]+$/)
      .max(20),
    label: z.string().max(40).exactOptional(),
    namespace: z
      .string()
      .regex(/[a-z0-9]+$/)
      .max(20)
      .default('gsmtasks')
      .exactOptional(),
    ordering: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
    show_in_detail_view: z.stringbool().exactOptional(),
    show_in_list_view: z.stringbool().exactOptional(),
    show_in_mobile_app: z.stringbool().exactOptional(),
    show_in_pod: z.stringbool().exactOptional(),
    show_when_task_type_assignment: z.stringbool().exactOptional(),
    show_when_task_type_drop_off: z.stringbool().exactOptional(),
    show_when_task_type_pick_up: z.stringbool().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    value_type: ValueTypeEnumSchema.exactOptional(),
  }),
  json: MetafieldSchema,
})

export const getMetafieldsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putMetafieldsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    choices: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .nullable(),
      )
      .exactOptional(),
    choices_url: z.url().max(200).nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    field_name: z.string().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_editable: z.stringbool().meta({ description: 'Editable by manager' }).exactOptional(),
    is_editable_assignee: z
      .stringbool()
      .meta({ description: 'Editable by assignee' })
      .exactOptional(),
    is_persistent: z
      .stringbool()
      .meta({ description: 'Metadata, that will be copied to on recurrence.' })
      .exactOptional(),
    is_required: z.stringbool().exactOptional(),
    is_searchable: z.stringbool().exactOptional(),
    key: z
      .string()
      .regex(/[a-z0-9]+$/)
      .max(20),
    label: z.string().max(40).exactOptional(),
    namespace: z
      .string()
      .regex(/[a-z0-9]+$/)
      .max(20)
      .default('gsmtasks')
      .exactOptional(),
    ordering: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
    show_in_detail_view: z.stringbool().exactOptional(),
    show_in_list_view: z.stringbool().exactOptional(),
    show_in_mobile_app: z.stringbool().exactOptional(),
    show_in_pod: z.stringbool().exactOptional(),
    show_when_task_type_assignment: z.stringbool().exactOptional(),
    show_when_task_type_drop_off: z.stringbool().exactOptional(),
    show_when_task_type_pick_up: z.stringbool().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    value_type: ValueTypeEnumSchema.exactOptional(),
  }),
  json: MetafieldSchema,
})

export const deleteMetafieldsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchMetafieldsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    choices: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .nullable(),
      )
      .exactOptional(),
    choices_url: z.url().max(200).nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    field_name: z.string().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    is_editable: z.stringbool().meta({ description: 'Editable by manager' }).exactOptional(),
    is_editable_assignee: z
      .stringbool()
      .meta({ description: 'Editable by assignee' })
      .exactOptional(),
    is_persistent: z
      .stringbool()
      .meta({ description: 'Metadata, that will be copied to on recurrence.' })
      .exactOptional(),
    is_required: z.stringbool().exactOptional(),
    is_searchable: z.stringbool().exactOptional(),
    key: z
      .string()
      .regex(/[a-z0-9]+$/)
      .max(20)
      .exactOptional(),
    label: z.string().max(40).exactOptional(),
    namespace: z
      .string()
      .regex(/[a-z0-9]+$/)
      .max(20)
      .default('gsmtasks')
      .exactOptional(),
    ordering: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(2147483647),
      )
      .exactOptional(),
    show_in_detail_view: z.stringbool().exactOptional(),
    show_in_list_view: z.stringbool().exactOptional(),
    show_in_mobile_app: z.stringbool().exactOptional(),
    show_in_pod: z.stringbool().exactOptional(),
    show_when_task_type_assignment: z.stringbool().exactOptional(),
    show_when_task_type_drop_off: z.stringbool().exactOptional(),
    show_when_task_type_pick_up: z.stringbool().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    value_type: ValueTypeEnumSchema.exactOptional(),
  }),
  json: PatchedMetafieldSchema,
})

export const getNotificationTemplatesIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    event: z
      .enum([
        'create',
        'assign',
        'unassign',
        'reject',
        'accept',
        'unaccept',
        'transit',
        'activate',
        'complete',
        'fail',
        'cancel',
        'assignee_near',
        'assignee_away',
        'updated',
      ])
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    is_active: z.string().exactOptional(),
    name: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    recipient: z.enum(['account', 'assignee', 'orderer', 'contact', 'client']).exactOptional(),
    search: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    via_app: z.string().exactOptional(),
    via_email: z.string().exactOptional(),
    via_sms: z.string().exactOptional(),
  }),
})

export const postNotificationTemplatesIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    email_reply_to: z.email().max(254).exactOptional(),
    emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    event: z.union([EventEnumSchema, BlankEnumSchema]).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    is_active: z.stringbool().exactOptional(),
    message: z.string(),
    name: z.string().max(100),
    phones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(128)),
      )
      .exactOptional(),
    recipient: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            RecipientEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    scheduled_time_change: z.stringbool().exactOptional(),
    state: z.union([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
    task_category: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            TaskCategoryEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    via_app: z.stringbool().exactOptional(),
    via_email: z.stringbool().exactOptional(),
    via_sms: z.stringbool().exactOptional(),
  }),
  json: NotificationTemplateSchema,
})

export const getNotificationTemplatesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putNotificationTemplatesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    email_reply_to: z.email().max(254).exactOptional(),
    emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    event: z.union([EventEnumSchema, BlankEnumSchema]).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    is_active: z.stringbool().exactOptional(),
    message: z.string(),
    name: z.string().max(100),
    phones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(128)),
      )
      .exactOptional(),
    recipient: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            RecipientEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    scheduled_time_change: z.stringbool().exactOptional(),
    state: z.union([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
    task_category: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            TaskCategoryEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    via_app: z.stringbool().exactOptional(),
    via_email: z.stringbool().exactOptional(),
    via_sms: z.stringbool().exactOptional(),
  }),
  json: NotificationTemplateSchema,
})

export const deleteNotificationTemplatesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchNotificationTemplatesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    email_reply_to: z.email().max(254).exactOptional(),
    emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    event: z.union([EventEnumSchema, BlankEnumSchema]).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    is_active: z.stringbool().exactOptional(),
    message: z.string().exactOptional(),
    name: z.string().max(100).exactOptional(),
    phones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(128)),
      )
      .exactOptional(),
    recipient: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            RecipientEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    scheduled_time_change: z.stringbool().exactOptional(),
    state: z.union([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
    task_category: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            TaskCategoryEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    via_app: z.stringbool().exactOptional(),
    via_email: z.stringbool().exactOptional(),
    via_sms: z.stringbool().exactOptional(),
  }),
  json: PatchedNotificationTemplateSchema,
})

export const postNotificationTemplatesIdRenderIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: RenderRequestSchema,
  json: RenderRequestSchema,
})

export const getNotificationsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    event: z
      .enum([
        'create',
        'assign',
        'unassign',
        'reject',
        'accept',
        'unaccept',
        'transit',
        'activate',
        'complete',
        'fail',
        'cancel',
        'assignee_near',
        'assignee_away',
        'updated',
      ])
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    recipient: z.enum(['account', 'assignee', 'orderer', 'contact', 'client']).exactOptional(),
    search: z.string().exactOptional(),
    sent_at__date: z.iso.date().exactOptional(),
    sent_at__date_or_isnull: z.iso.date().exactOptional(),
    sent_at__gt: z.string().exactOptional(),
    sent_at__gt_or_isnull: z.string().exactOptional(),
    sent_at__gte: z.string().exactOptional(),
    sent_at__gte_or_isnull: z.string().exactOptional(),
    sent_at__lt: z.string().exactOptional(),
    sent_at__lt_or_isnull: z.string().exactOptional(),
    sent_at__lte: z.string().exactOptional(),
    sent_at__lte_or_isnull: z.string().exactOptional(),
    task: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    via_app: z.string().exactOptional(),
    via_email: z.string().exactOptional(),
    via_sms: z.string().exactOptional(),
  }),
})

export const postNotificationsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    add_tracking_link: z.stringbool().exactOptional(),
    assignee_proximity: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            AssigneeProximityEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    emails: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email()),
          )
          .nullable(),
      )
      .exactOptional(),
    event: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            EventEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string().exactOptional(),
    method: MethodEnumSchema.meta({ readOnly: true }),
    phones: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(128)),
      )
      .exactOptional(),
    recipient: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            RecipientEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    sent_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    sms_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ readOnly: true }),
    state: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            TaskStateEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    task: z.url(),
    template: z.url().nullable().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    via_app: z.stringbool().meta({ readOnly: true }),
    via_email: z.stringbool().meta({ readOnly: true }),
    via_sms: z.stringbool().meta({ readOnly: true }),
  }),
  json: NotificationSchema,
})

export const getNotificationsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getOrdersIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    external_id: z.string().exactOptional(),
    id: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    reference: z.string().exactOptional(),
    search: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postOrdersIndexHandler = defineHandler({
  form: z.object({
    account: z.url(),
    auto_assign: z.stringbool().exactOptional(),
    client: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.url().meta({ readOnly: true }),
    description: z.string().exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .meta({ readOnly: true }),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().nullable().exactOptional(),
    orderer: z
      .object({
        company: z.string().max(200).exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .exactOptional(),
        name: z.string().max(200).exactOptional(),
        notes: z.string().exactOptional(),
        phones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .exactOptional(),
      })
      .exactOptional(),
    reference: z.string().max(100).exactOptional(),
    tasks: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .exactOptional(),
    tasks_data: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            account: z.url(),
            actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
            address: z
              .object({
                apartment_number: z.string().max(100).nullable().exactOptional(),
                city: z.string().max(100).exactOptional(),
                country: z.string().max(100).exactOptional(),
                country_code: z.string().max(2).exactOptional(),
                formatted_address: z.string().max(250).exactOptional(),
                geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                google_place_id: z.string().max(250).exactOptional(),
                house_number: z.string().max(100).exactOptional(),
                location: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .object({
                        coordinates: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            )
                            .length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      })
                      .nullable(),
                  )
                  .exactOptional(),
                point_of_interest: z.string().max(100).exactOptional(),
                postal_code: z.string().max(100).exactOptional(),
                raw_address: z.string().max(250).exactOptional(),
                state: z.string().max(100).exactOptional(),
                street: z.string().max(200).exactOptional(),
              })
              .exactOptional(),
            assignee: z.url().nullable().exactOptional(),
            assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
            auto_assign: z.stringbool().exactOptional(),
            barcodes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(128)),
              )
              .exactOptional(),
            cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            category: TaskCategoryEnumSchema.exactOptional(),
            complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            contact: z
              .object({
                company: z.string().max(200).exactOptional(),
                emails: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().max(100)),
                  )
                  .exactOptional(),
                name: z.string().max(200).exactOptional(),
                notes: z.string().exactOptional(),
                phones: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().max(100)),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            contact_address: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
            contact_address_external_id: z
              .string()
              .nullable()
              .meta({ writeOnly: true })
              .exactOptional(),
            counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
            created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            description: z.string().exactOptional(),
            documents: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.url()),
              )
              .exactOptional(),
            duration: z
              .preprocess((val) => (val === 'null' ? null : val), z.object({}).nullable())
              .exactOptional(),
            external_id: z.string().max(100).nullable().exactOptional(),
            forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
            id: z.uuid().nullable().exactOptional(),
            issues: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ readOnly: true })),
              )
              .meta({ readOnly: true }),
            metafields: z.record(z.string(), z.any()).exactOptional(),
            order: z.url().nullable().exactOptional(),
            orderer: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
            orderer_name: z.string().meta({ readOnly: true }),
            position: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(253402300799),
                  )
                  .nullable(),
              )
              .exactOptional(),
            priority: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .exactOptional(),
            reference: z.string().max(100).exactOptional(),
            route: z.url().nullable().exactOptional(),
            scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            signatures: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.url()),
              )
              .exactOptional(),
            size: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(-2147483648).max(2147483647),
                      ),
                    ),
                  )
                  .nullable(),
              )
              .exactOptional(),
            state: TaskStateEnumSchema.meta({ readOnly: true }),
            trackers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.url()),
              )
              .meta({ readOnly: true }),
            updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            url: z.url().meta({ readOnly: true }),
          }),
        ),
      )
      .meta({ writeOnly: true })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: OrderSerializerV2Schema,
})

export const getOrdersIdIndexHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const putOrdersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  form: z.object({
    account: z.url(),
    auto_assign: z.stringbool().exactOptional(),
    client: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.url().meta({ readOnly: true }),
    description: z.string().exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .meta({ readOnly: true }),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().nullable().exactOptional(),
    orderer: z
      .object({
        company: z.string().max(200).exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .exactOptional(),
        name: z.string().max(200).exactOptional(),
        notes: z.string().exactOptional(),
        phones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .exactOptional(),
      })
      .exactOptional(),
    reference: z.string().max(100).exactOptional(),
    tasks: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .exactOptional(),
    tasks_data: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            account: z.url(),
            actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
            address: z
              .object({
                apartment_number: z.string().max(100).nullable().exactOptional(),
                city: z.string().max(100).exactOptional(),
                country: z.string().max(100).exactOptional(),
                country_code: z.string().max(2).exactOptional(),
                formatted_address: z.string().max(250).exactOptional(),
                geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                google_place_id: z.string().max(250).exactOptional(),
                house_number: z.string().max(100).exactOptional(),
                location: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .object({
                        coordinates: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            )
                            .length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      })
                      .nullable(),
                  )
                  .exactOptional(),
                point_of_interest: z.string().max(100).exactOptional(),
                postal_code: z.string().max(100).exactOptional(),
                raw_address: z.string().max(250).exactOptional(),
                state: z.string().max(100).exactOptional(),
                street: z.string().max(200).exactOptional(),
              })
              .exactOptional(),
            assignee: z.url().nullable().exactOptional(),
            assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
            auto_assign: z.stringbool().exactOptional(),
            barcodes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(128)),
              )
              .exactOptional(),
            cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            category: TaskCategoryEnumSchema.exactOptional(),
            complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            contact: z
              .object({
                company: z.string().max(200).exactOptional(),
                emails: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().max(100)),
                  )
                  .exactOptional(),
                name: z.string().max(200).exactOptional(),
                notes: z.string().exactOptional(),
                phones: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().max(100)),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            contact_address: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
            contact_address_external_id: z
              .string()
              .nullable()
              .meta({ writeOnly: true })
              .exactOptional(),
            counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
            created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            description: z.string().exactOptional(),
            documents: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.url()),
              )
              .exactOptional(),
            duration: z
              .preprocess((val) => (val === 'null' ? null : val), z.object({}).nullable())
              .exactOptional(),
            external_id: z.string().max(100).nullable().exactOptional(),
            forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
            id: z.uuid().nullable().exactOptional(),
            issues: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ readOnly: true })),
              )
              .meta({ readOnly: true }),
            metafields: z.record(z.string(), z.any()).exactOptional(),
            order: z.url().nullable().exactOptional(),
            orderer: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
            orderer_name: z.string().meta({ readOnly: true }),
            position: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(253402300799),
                  )
                  .nullable(),
              )
              .exactOptional(),
            priority: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .exactOptional(),
            reference: z.string().max(100).exactOptional(),
            route: z.url().nullable().exactOptional(),
            scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            signatures: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.url()),
              )
              .exactOptional(),
            size: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(-2147483648).max(2147483647),
                      ),
                    ),
                  )
                  .nullable(),
              )
              .exactOptional(),
            state: TaskStateEnumSchema.meta({ readOnly: true }),
            trackers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.url()),
              )
              .meta({ readOnly: true }),
            updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            url: z.url().meta({ readOnly: true }),
          }),
        ),
      )
      .meta({ writeOnly: true })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: OrderSerializerV2Schema,
})

export const patchOrdersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  form: z.object({
    account: z.url().exactOptional(),
    auto_assign: z.stringbool().exactOptional(),
    client: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.url().meta({ readOnly: true }).exactOptional(),
    description: z.string().exactOptional(),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().nullable().exactOptional(),
    orderer: z
      .object({
        company: z.string().max(200).exactOptional(),
        emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .exactOptional(),
        name: z.string().max(200).exactOptional(),
        notes: z.string().exactOptional(),
        phones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(100)),
          )
          .exactOptional(),
      })
      .exactOptional(),
    reference: z.string().max(100).exactOptional(),
    tasks: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .exactOptional(),
    tasks_data: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            account: z.url(),
            actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
            address: z
              .object({
                apartment_number: z.string().max(100).nullable().exactOptional(),
                city: z.string().max(100).exactOptional(),
                country: z.string().max(100).exactOptional(),
                country_code: z.string().max(2).exactOptional(),
                formatted_address: z.string().max(250).exactOptional(),
                geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                google_place_id: z.string().max(250).exactOptional(),
                house_number: z.string().max(100).exactOptional(),
                location: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .object({
                        coordinates: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z
                            .array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            )
                            .length(2),
                        ),
                        type: LocationTypeEnumSchema,
                      })
                      .nullable(),
                  )
                  .exactOptional(),
                point_of_interest: z.string().max(100).exactOptional(),
                postal_code: z.string().max(100).exactOptional(),
                raw_address: z.string().max(250).exactOptional(),
                state: z.string().max(100).exactOptional(),
                street: z.string().max(200).exactOptional(),
              })
              .exactOptional(),
            assignee: z.url().nullable().exactOptional(),
            assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
            auto_assign: z.stringbool().exactOptional(),
            barcodes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(128)),
              )
              .exactOptional(),
            cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            category: TaskCategoryEnumSchema.exactOptional(),
            complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            contact: z
              .object({
                company: z.string().max(200).exactOptional(),
                emails: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().max(100)),
                  )
                  .exactOptional(),
                name: z.string().max(200).exactOptional(),
                notes: z.string().exactOptional(),
                phones: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().max(100)),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            contact_address: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
            contact_address_external_id: z
              .string()
              .nullable()
              .meta({ writeOnly: true })
              .exactOptional(),
            counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
            created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            description: z.string().exactOptional(),
            documents: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.url()),
              )
              .exactOptional(),
            duration: z
              .preprocess((val) => (val === 'null' ? null : val), z.object({}).nullable())
              .exactOptional(),
            external_id: z.string().max(100).nullable().exactOptional(),
            forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
            id: z.uuid().nullable().exactOptional(),
            issues: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ readOnly: true })),
              )
              .meta({ readOnly: true }),
            metafields: z.record(z.string(), z.any()).exactOptional(),
            order: z.url().nullable().exactOptional(),
            orderer: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
            orderer_name: z.string().meta({ readOnly: true }),
            position: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(253402300799),
                  )
                  .nullable(),
              )
              .exactOptional(),
            priority: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .exactOptional(),
            reference: z.string().max(100).exactOptional(),
            route: z.url().nullable().exactOptional(),
            scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            signatures: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.url()),
              )
              .exactOptional(),
            size: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(-2147483648).max(2147483647),
                      ),
                    ),
                  )
                  .nullable(),
              )
              .exactOptional(),
            state: TaskStateEnumSchema.meta({ readOnly: true }),
            trackers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.url()),
              )
              .meta({ readOnly: true }),
            updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            url: z.url().meta({ readOnly: true }),
          }),
        ),
      )
      .meta({ writeOnly: true })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedOrderSerializerV2Schema,
})

export const postPasswordChangeIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: PasswordChangeSchema,
  json: PasswordChangeSchema,
})

export const postPasswordResetIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: PasswordResetSchema,
  json: PasswordResetSchema,
})

export const postPasswordResetConfirmIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: PasswordResetConfirmSchema,
  json: PasswordResetConfirmSchema,
})

export const getPushNotificationsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    event: z
      .enum([
        'create',
        'assign',
        'unassign',
        'reject',
        'accept',
        'unaccept',
        'transit',
        'activate',
        'complete',
        'fail',
        'cancel',
        'assignee_near',
        'assignee_away',
        'updated',
      ])
      .exactOptional(),
    event__in: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    external_id__icontains: z.string().exactOptional(),
    failed_at__date: z.iso.date().exactOptional(),
    failed_at__date_or_isnull: z.iso.date().exactOptional(),
    failed_at__gt: z.string().exactOptional(),
    failed_at__gt_or_isnull: z.string().exactOptional(),
    failed_at__gte: z.string().exactOptional(),
    failed_at__gte_or_isnull: z.string().exactOptional(),
    failed_at__lt: z.string().exactOptional(),
    failed_at__lt_or_isnull: z.string().exactOptional(),
    failed_at__lte: z.string().exactOptional(),
    failed_at__lte_or_isnull: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    id: z.string().exactOptional(),
    message: z.string().exactOptional(),
    message__icontains: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pending_at__date: z.iso.date().exactOptional(),
    pending_at__date_or_isnull: z.iso.date().exactOptional(),
    pending_at__gt: z.string().exactOptional(),
    pending_at__gt_or_isnull: z.string().exactOptional(),
    pending_at__gte: z.string().exactOptional(),
    pending_at__gte_or_isnull: z.string().exactOptional(),
    pending_at__lt: z.string().exactOptional(),
    pending_at__lt_or_isnull: z.string().exactOptional(),
    pending_at__lte: z.string().exactOptional(),
    pending_at__lte_or_isnull: z.string().exactOptional(),
    search: z.string().exactOptional(),
    state: z.enum(['queued', 'pending', 'failed', 'sent']).exactOptional(),
    state__in: z.string().exactOptional(),
    subject: z.string().exactOptional(),
    subject__icontains: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postPushNotificationsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    error: z.string().nullable().exactOptional(),
    event: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            EventEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    external_id: z.uuid().nullable().exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string(),
    notification: z.url().meta({ readOnly: true }),
    pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    recipient: z.url().meta({ readOnly: true }),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
    subject: z.string().exactOptional(),
    task: z.url().meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: PushNotificationSchema,
})

export const getPushNotificationsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putPushNotificationsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    error: z.string().nullable().exactOptional(),
    event: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            EventEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    external_id: z.uuid().nullable().exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string(),
    notification: z.url().meta({ readOnly: true }),
    pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    recipient: z.url().meta({ readOnly: true }),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
    subject: z.string().exactOptional(),
    task: z.url().meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: PushNotificationSchema,
})

export const deletePushNotificationsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchPushNotificationsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    error: z.string().nullable().exactOptional(),
    event: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            EventEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    external_id: z.uuid().nullable().exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    message: z.string().exactOptional(),
    notification: z.url().meta({ readOnly: true }).exactOptional(),
    pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    recipient: z.url().meta({ readOnly: true }).exactOptional(),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    state: PushNotificationStateEnumSchema.meta({ readOnly: true }).exactOptional(),
    subject: z.string().exactOptional(),
    task: z.url().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedPushNotificationSchema,
})

export const postPushNotificationsIdResendIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    error: z.string().nullable().exactOptional(),
    event: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            EventEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    external_id: z.uuid().nullable().exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string(),
    notification: z.url().meta({ readOnly: true }),
    pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    recipient: z.url().meta({ readOnly: true }),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
    subject: z.string().exactOptional(),
    task: z.url().meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: PushNotificationSchema,
})

export const getRecurrencesIndexHandler = defineHandler({
  query: z.object({
    account: z.uuid().exactOptional(),
    account__in: z.string().exactOptional(),
    assign_worker: z.stringbool().exactOptional(),
    assignee: z.uuid().exactOptional(),
    assignee__in: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    created_by: z.uuid().exactOptional(),
    created_by__in: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_active: z.string().exactOptional(),
    last_errored_at__date: z.iso.date().exactOptional(),
    last_errored_at__date_or_isnull: z.iso.date().exactOptional(),
    last_errored_at__gt: z.string().exactOptional(),
    last_errored_at__gt_or_isnull: z.string().exactOptional(),
    last_errored_at__gte: z.string().exactOptional(),
    last_errored_at__gte_or_isnull: z.string().exactOptional(),
    last_errored_at__lt: z.string().exactOptional(),
    last_errored_at__lt_or_isnull: z.string().exactOptional(),
    last_errored_at__lte: z.string().exactOptional(),
    last_errored_at__lte_or_isnull: z.string().exactOptional(),
    last_recurred_at__date: z.iso.date().exactOptional(),
    last_recurred_at__date_or_isnull: z.iso.date().exactOptional(),
    last_recurred_at__gt: z.string().exactOptional(),
    last_recurred_at__gt_or_isnull: z.string().exactOptional(),
    last_recurred_at__gte: z.string().exactOptional(),
    last_recurred_at__gte_or_isnull: z.string().exactOptional(),
    last_recurred_at__lt: z.string().exactOptional(),
    last_recurred_at__lt_or_isnull: z.string().exactOptional(),
    last_recurred_at__lte: z.string().exactOptional(),
    last_recurred_at__lte_or_isnull: z.string().exactOptional(),
    last_scheduled_at__date: z.iso.date().exactOptional(),
    last_scheduled_at__date_or_isnull: z.iso.date().exactOptional(),
    last_scheduled_at__gt: z.string().exactOptional(),
    last_scheduled_at__gt_or_isnull: z.string().exactOptional(),
    last_scheduled_at__gte: z.string().exactOptional(),
    last_scheduled_at__gte_or_isnull: z.string().exactOptional(),
    last_scheduled_at__lt: z.string().exactOptional(),
    last_scheduled_at__lt_or_isnull: z.string().exactOptional(),
    last_scheduled_at__lte: z.string().exactOptional(),
    last_scheduled_at__lte_or_isnull: z.string().exactOptional(),
    next_scheduled_at__date: z.iso.date().exactOptional(),
    next_scheduled_at__date_or_isnull: z.iso.date().exactOptional(),
    next_scheduled_at__gt: z.string().exactOptional(),
    next_scheduled_at__gt_or_isnull: z.string().exactOptional(),
    next_scheduled_at__gte: z.string().exactOptional(),
    next_scheduled_at__gte_or_isnull: z.string().exactOptional(),
    next_scheduled_at__lt: z.string().exactOptional(),
    next_scheduled_at__lt_or_isnull: z.string().exactOptional(),
    next_scheduled_at__lte: z.string().exactOptional(),
    next_scheduled_at__lte_or_isnull: z.string().exactOptional(),
    order: z.uuid().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    tasks_data__address__formatted_address__exact: z.string().exactOptional(),
    tasks_data__address__formatted_address__icontains: z.string().exactOptional(),
    tasks_data__address__formatted_address__in: z.string().exactOptional(),
    tasks_data__category__exact: z.string().exactOptional(),
    tasks_data__category__in: z.string().exactOptional(),
    tasks_data__contact__company__exact: z.string().exactOptional(),
    tasks_data__contact__company__icontains: z.string().exactOptional(),
    tasks_data__contact__company__in: z.string().exactOptional(),
    tasks_data__contact__emails__contains: z.string().exactOptional(),
    tasks_data__contact__emails__isnull: z.string().exactOptional(),
    tasks_data__contact__name__exact: z.string().exactOptional(),
    tasks_data__contact__name__icontains: z.string().exactOptional(),
    tasks_data__contact__name__in: z.string().exactOptional(),
    tasks_data__contact__notes__exact: z.string().exactOptional(),
    tasks_data__contact__notes__icontains: z.string().exactOptional(),
    tasks_data__contact__phones__contains: z.string().exactOptional(),
    tasks_data__contact__phones__isnull: z.string().exactOptional(),
    tasks_data__description__icontains: z.string().exactOptional(),
    tasks_data__state__exact: z.string().exactOptional(),
    tasks_data__state__in: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postRecurrencesIndexHandler = defineHandler({
  form: z.object({
    account: z.url(),
    assignee: z.url().nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.url().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_active: z.stringbool().default(true).exactOptional(),
    last_recurred_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    next_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    order: z.url(),
    rrule: z.string(),
    tasks_data: z.record(z.string(), z.any()).exactOptional(),
    timezone: TimezoneEnumSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: RecurrenceSchema,
})

export const getRecurrencesIdIndexHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const putRecurrencesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  form: z.object({
    account: z.url(),
    assignee: z.url().nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.url().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_active: z.stringbool().default(true).exactOptional(),
    last_recurred_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    next_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    order: z.url(),
    rrule: z.string(),
    tasks_data: z.record(z.string(), z.any()).exactOptional(),
    timezone: TimezoneEnumSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: RecurrenceSchema,
})

export const patchRecurrencesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  form: z.object({
    account: z.url().exactOptional(),
    assignee: z.url().nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_by: z.url().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    is_active: z.stringbool().default(true).exactOptional(),
    last_recurred_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    last_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    next_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    order: z.url().exactOptional(),
    rrule: z.string().exactOptional(),
    tasks_data: z.record(z.string(), z.any()).exactOptional(),
    timezone: TimezoneEnumSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedRecurrenceSchema,
})

export const postRegisterIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.object({
      country_code: z.union([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      language: LanguageEnumSchema.exactOptional(),
      name: z.string().max(100),
      timezone: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              TimezoneEnumSchema,
              BlankEnumSchema,
              z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
            ])
            .nullable(),
        )
        .exactOptional(),
      type: z.union([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
      url: z.url().meta({ readOnly: true }),
      website: z.string().max(200).exactOptional(),
    }),
    token: z.string().meta({ readOnly: true }),
    user: RegistrationUserSchema,
  }),
  json: RegistrationSchema,
})

export const getReportsTasksStatesCountIndexHandler = defineHandler({
  query: z.object({
    account: z.uuid(),
    assignee: z.uuid().exactOptional(),
    assignee__in: z.string().exactOptional(),
    date_from: z.iso.date(),
    date_until: z.iso.date(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    timezone: z
      .enum([
        'Africa/Abidjan',
        'Africa/Accra',
        'Africa/Addis_Ababa',
        'Africa/Algiers',
        'Africa/Asmara',
        'Africa/Bamako',
        'Africa/Bangui',
        'Africa/Banjul',
        'Africa/Bissau',
        'Africa/Blantyre',
        'Africa/Brazzaville',
        'Africa/Bujumbura',
        'Africa/Cairo',
        'Africa/Casablanca',
        'Africa/Ceuta',
        'Africa/Conakry',
        'Africa/Dakar',
        'Africa/Dar_es_Salaam',
        'Africa/Djibouti',
        'Africa/Douala',
        'Africa/El_Aaiun',
        'Africa/Freetown',
        'Africa/Gaborone',
        'Africa/Harare',
        'Africa/Johannesburg',
        'Africa/Juba',
        'Africa/Kampala',
        'Africa/Khartoum',
        'Africa/Kigali',
        'Africa/Kinshasa',
        'Africa/Lagos',
        'Africa/Libreville',
        'Africa/Lome',
        'Africa/Luanda',
        'Africa/Lubumbashi',
        'Africa/Lusaka',
        'Africa/Malabo',
        'Africa/Maputo',
        'Africa/Maseru',
        'Africa/Mbabane',
        'Africa/Mogadishu',
        'Africa/Monrovia',
        'Africa/Nairobi',
        'Africa/Ndjamena',
        'Africa/Niamey',
        'Africa/Nouakchott',
        'Africa/Ouagadougou',
        'Africa/Porto-Novo',
        'Africa/Sao_Tome',
        'Africa/Tripoli',
        'Africa/Tunis',
        'Africa/Windhoek',
        'America/Adak',
        'America/Anchorage',
        'America/Anguilla',
        'America/Antigua',
        'America/Araguaina',
        'America/Argentina/Buenos_Aires',
        'America/Argentina/Catamarca',
        'America/Argentina/Cordoba',
        'America/Argentina/Jujuy',
        'America/Argentina/La_Rioja',
        'America/Argentina/Mendoza',
        'America/Argentina/Rio_Gallegos',
        'America/Argentina/Salta',
        'America/Argentina/San_Juan',
        'America/Argentina/San_Luis',
        'America/Argentina/Tucuman',
        'America/Argentina/Ushuaia',
        'America/Aruba',
        'America/Asuncion',
        'America/Atikokan',
        'America/Bahia',
        'America/Bahia_Banderas',
        'America/Barbados',
        'America/Belem',
        'America/Belize',
        'America/Blanc-Sablon',
        'America/Boa_Vista',
        'America/Bogota',
        'America/Boise',
        'America/Cambridge_Bay',
        'America/Campo_Grande',
        'America/Cancun',
        'America/Caracas',
        'America/Cayenne',
        'America/Cayman',
        'America/Chicago',
        'America/Chihuahua',
        'America/Costa_Rica',
        'America/Creston',
        'America/Cuiaba',
        'America/Curacao',
        'America/Danmarkshavn',
        'America/Dawson',
        'America/Dawson_Creek',
        'America/Denver',
        'America/Detroit',
        'America/Dominica',
        'America/Edmonton',
        'America/Eirunepe',
        'America/El_Salvador',
        'America/Fort_Nelson',
        'America/Fortaleza',
        'America/Glace_Bay',
        'America/Goose_Bay',
        'America/Grand_Turk',
        'America/Grenada',
        'America/Guadeloupe',
        'America/Guatemala',
        'America/Guayaquil',
        'America/Guyana',
        'America/Halifax',
        'America/Havana',
        'America/Hermosillo',
        'America/Indiana/Indianapolis',
        'America/Indiana/Knox',
        'America/Indiana/Marengo',
        'America/Indiana/Petersburg',
        'America/Indiana/Tell_City',
        'America/Indiana/Vevay',
        'America/Indiana/Vincennes',
        'America/Indiana/Winamac',
        'America/Inuvik',
        'America/Iqaluit',
        'America/Jamaica',
        'America/Juneau',
        'America/Kentucky/Louisville',
        'America/Kentucky/Monticello',
        'America/Kralendijk',
        'America/La_Paz',
        'America/Lima',
        'America/Los_Angeles',
        'America/Lower_Princes',
        'America/Maceio',
        'America/Managua',
        'America/Manaus',
        'America/Marigot',
        'America/Martinique',
        'America/Matamoros',
        'America/Mazatlan',
        'America/Menominee',
        'America/Merida',
        'America/Metlakatla',
        'America/Mexico_City',
        'America/Miquelon',
        'America/Moncton',
        'America/Monterrey',
        'America/Montevideo',
        'America/Montserrat',
        'America/Nassau',
        'America/New_York',
        'America/Nipigon',
        'America/Nome',
        'America/Noronha',
        'America/North_Dakota/Beulah',
        'America/North_Dakota/Center',
        'America/North_Dakota/New_Salem',
        'America/Nuuk',
        'America/Ojinaga',
        'America/Panama',
        'America/Pangnirtung',
        'America/Paramaribo',
        'America/Phoenix',
        'America/Port-au-Prince',
        'America/Port_of_Spain',
        'America/Porto_Velho',
        'America/Puerto_Rico',
        'America/Punta_Arenas',
        'America/Rainy_River',
        'America/Rankin_Inlet',
        'America/Recife',
        'America/Regina',
        'America/Resolute',
        'America/Rio_Branco',
        'America/Santarem',
        'America/Santiago',
        'America/Santo_Domingo',
        'America/Sao_Paulo',
        'America/Scoresbysund',
        'America/Sitka',
        'America/St_Barthelemy',
        'America/St_Johns',
        'America/St_Kitts',
        'America/St_Lucia',
        'America/St_Thomas',
        'America/St_Vincent',
        'America/Swift_Current',
        'America/Tegucigalpa',
        'America/Thule',
        'America/Thunder_Bay',
        'America/Tijuana',
        'America/Toronto',
        'America/Tortola',
        'America/Vancouver',
        'America/Whitehorse',
        'America/Winnipeg',
        'America/Yakutat',
        'America/Yellowknife',
        'Antarctica/Casey',
        'Antarctica/Davis',
        'Antarctica/DumontDUrville',
        'Antarctica/Macquarie',
        'Antarctica/Mawson',
        'Antarctica/McMurdo',
        'Antarctica/Palmer',
        'Antarctica/Rothera',
        'Antarctica/Syowa',
        'Antarctica/Troll',
        'Antarctica/Vostok',
        'Arctic/Longyearbyen',
        'Asia/Aden',
        'Asia/Almaty',
        'Asia/Amman',
        'Asia/Anadyr',
        'Asia/Aqtau',
        'Asia/Aqtobe',
        'Asia/Ashgabat',
        'Asia/Atyrau',
        'Asia/Baghdad',
        'Asia/Bahrain',
        'Asia/Baku',
        'Asia/Bangkok',
        'Asia/Barnaul',
        'Asia/Beirut',
        'Asia/Bishkek',
        'Asia/Brunei',
        'Asia/Chita',
        'Asia/Choibalsan',
        'Asia/Colombo',
        'Asia/Damascus',
        'Asia/Dhaka',
        'Asia/Dili',
        'Asia/Dubai',
        'Asia/Dushanbe',
        'Asia/Famagusta',
        'Asia/Gaza',
        'Asia/Hebron',
        'Asia/Ho_Chi_Minh',
        'Asia/Hong_Kong',
        'Asia/Hovd',
        'Asia/Irkutsk',
        'Asia/Jakarta',
        'Asia/Jayapura',
        'Asia/Jerusalem',
        'Asia/Kabul',
        'Asia/Kamchatka',
        'Asia/Karachi',
        'Asia/Kathmandu',
        'Asia/Khandyga',
        'Asia/Kolkata',
        'Asia/Krasnoyarsk',
        'Asia/Kuala_Lumpur',
        'Asia/Kuching',
        'Asia/Kuwait',
        'Asia/Macau',
        'Asia/Magadan',
        'Asia/Makassar',
        'Asia/Manila',
        'Asia/Muscat',
        'Asia/Nicosia',
        'Asia/Novokuznetsk',
        'Asia/Novosibirsk',
        'Asia/Omsk',
        'Asia/Oral',
        'Asia/Phnom_Penh',
        'Asia/Pontianak',
        'Asia/Pyongyang',
        'Asia/Qatar',
        'Asia/Qostanay',
        'Asia/Qyzylorda',
        'Asia/Riyadh',
        'Asia/Sakhalin',
        'Asia/Samarkand',
        'Asia/Seoul',
        'Asia/Shanghai',
        'Asia/Singapore',
        'Asia/Srednekolymsk',
        'Asia/Taipei',
        'Asia/Tashkent',
        'Asia/Tbilisi',
        'Asia/Tehran',
        'Asia/Thimphu',
        'Asia/Tokyo',
        'Asia/Tomsk',
        'Asia/Ulaanbaatar',
        'Asia/Urumqi',
        'Asia/Ust-Nera',
        'Asia/Vientiane',
        'Asia/Vladivostok',
        'Asia/Yakutsk',
        'Asia/Yangon',
        'Asia/Yekaterinburg',
        'Asia/Yerevan',
        'Atlantic/Azores',
        'Atlantic/Bermuda',
        'Atlantic/Canary',
        'Atlantic/Cape_Verde',
        'Atlantic/Faroe',
        'Atlantic/Madeira',
        'Atlantic/Reykjavik',
        'Atlantic/South_Georgia',
        'Atlantic/St_Helena',
        'Atlantic/Stanley',
        'Australia/Adelaide',
        'Australia/Brisbane',
        'Australia/Broken_Hill',
        'Australia/Darwin',
        'Australia/Eucla',
        'Australia/Hobart',
        'Australia/Lindeman',
        'Australia/Lord_Howe',
        'Australia/Melbourne',
        'Australia/Perth',
        'Australia/Sydney',
        'Canada/Atlantic',
        'Canada/Central',
        'Canada/Eastern',
        'Canada/Mountain',
        'Canada/Newfoundland',
        'Canada/Pacific',
        'Europe/Amsterdam',
        'Europe/Andorra',
        'Europe/Astrakhan',
        'Europe/Athens',
        'Europe/Belgrade',
        'Europe/Berlin',
        'Europe/Bratislava',
        'Europe/Brussels',
        'Europe/Bucharest',
        'Europe/Budapest',
        'Europe/Busingen',
        'Europe/Chisinau',
        'Europe/Copenhagen',
        'Europe/Dublin',
        'Europe/Gibraltar',
        'Europe/Guernsey',
        'Europe/Helsinki',
        'Europe/Isle_of_Man',
        'Europe/Istanbul',
        'Europe/Jersey',
        'Europe/Kaliningrad',
        'Europe/Kiev',
        'Europe/Kirov',
        'Europe/Lisbon',
        'Europe/Ljubljana',
        'Europe/London',
        'Europe/Luxembourg',
        'Europe/Madrid',
        'Europe/Malta',
        'Europe/Mariehamn',
        'Europe/Minsk',
        'Europe/Monaco',
        'Europe/Moscow',
        'Europe/Oslo',
        'Europe/Paris',
        'Europe/Podgorica',
        'Europe/Prague',
        'Europe/Riga',
        'Europe/Rome',
        'Europe/Samara',
        'Europe/San_Marino',
        'Europe/Sarajevo',
        'Europe/Saratov',
        'Europe/Simferopol',
        'Europe/Skopje',
        'Europe/Sofia',
        'Europe/Stockholm',
        'Europe/Tallinn',
        'Europe/Tirane',
        'Europe/Ulyanovsk',
        'Europe/Uzhgorod',
        'Europe/Vaduz',
        'Europe/Vatican',
        'Europe/Vienna',
        'Europe/Vilnius',
        'Europe/Volgograd',
        'Europe/Warsaw',
        'Europe/Zagreb',
        'Europe/Zaporozhye',
        'Europe/Zurich',
        'GMT',
        'Indian/Antananarivo',
        'Indian/Chagos',
        'Indian/Christmas',
        'Indian/Cocos',
        'Indian/Comoro',
        'Indian/Kerguelen',
        'Indian/Mahe',
        'Indian/Maldives',
        'Indian/Mauritius',
        'Indian/Mayotte',
        'Indian/Reunion',
        'Pacific/Apia',
        'Pacific/Auckland',
        'Pacific/Bougainville',
        'Pacific/Chatham',
        'Pacific/Chuuk',
        'Pacific/Easter',
        'Pacific/Efate',
        'Pacific/Fakaofo',
        'Pacific/Fiji',
        'Pacific/Funafuti',
        'Pacific/Galapagos',
        'Pacific/Gambier',
        'Pacific/Guadalcanal',
        'Pacific/Guam',
        'Pacific/Honolulu',
        'Pacific/Kanton',
        'Pacific/Kiritimati',
        'Pacific/Kosrae',
        'Pacific/Kwajalein',
        'Pacific/Majuro',
        'Pacific/Marquesas',
        'Pacific/Midway',
        'Pacific/Nauru',
        'Pacific/Niue',
        'Pacific/Norfolk',
        'Pacific/Noumea',
        'Pacific/Pago_Pago',
        'Pacific/Palau',
        'Pacific/Pitcairn',
        'Pacific/Pohnpei',
        'Pacific/Port_Moresby',
        'Pacific/Rarotonga',
        'Pacific/Saipan',
        'Pacific/Tahiti',
        'Pacific/Tarawa',
        'Pacific/Tongatapu',
        'Pacific/Wake',
        'Pacific/Wallis',
        'US/Alaska',
        'US/Arizona',
        'US/Central',
        'US/Eastern',
        'US/Hawaii',
        'US/Mountain',
        'US/Pacific',
        'UTC',
      ])
      .exactOptional(),
  }),
})

export const getReviewsIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    tracker: z.string().exactOptional(),
  }),
})

export const postReviewsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    comment: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    last_assignee: z.url().meta({ readOnly: true }),
    last_task: z.url().meta({ readOnly: true }),
    rating: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(5),
    ),
    tracker: z.url(),
  }),
  json: ReviewSchema,
})

export const getReviewsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getRouteOptimizationsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    assignees__id__in: z.string().exactOptional(),
    commited_at__date: z.iso.date().exactOptional(),
    commited_at__date_or_isnull: z.iso.date().exactOptional(),
    commited_at__gt: z.string().exactOptional(),
    commited_at__gt_or_isnull: z.string().exactOptional(),
    commited_at__gte: z.string().exactOptional(),
    commited_at__gte_or_isnull: z.string().exactOptional(),
    commited_at__lt: z.string().exactOptional(),
    commited_at__lt_or_isnull: z.string().exactOptional(),
    commited_at__lte: z.string().exactOptional(),
    commited_at__lte_or_isnull: z.string().exactOptional(),
    completed_at__date: z.iso.date().exactOptional(),
    completed_at__date_or_isnull: z.iso.date().exactOptional(),
    completed_at__gt: z.string().exactOptional(),
    completed_at__gt_or_isnull: z.string().exactOptional(),
    completed_at__gte: z.string().exactOptional(),
    completed_at__gte_or_isnull: z.string().exactOptional(),
    completed_at__lt: z.string().exactOptional(),
    completed_at__lt_or_isnull: z.string().exactOptional(),
    completed_at__lte: z.string().exactOptional(),
    completed_at__lte_or_isnull: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    failed_at__date: z.iso.date().exactOptional(),
    failed_at__date_or_isnull: z.iso.date().exactOptional(),
    failed_at__gt: z.string().exactOptional(),
    failed_at__gt_or_isnull: z.string().exactOptional(),
    failed_at__gte: z.string().exactOptional(),
    failed_at__gte_or_isnull: z.string().exactOptional(),
    failed_at__lt: z.string().exactOptional(),
    failed_at__lt_or_isnull: z.string().exactOptional(),
    failed_at__lte: z.string().exactOptional(),
    failed_at__lte_or_isnull: z.string().exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
    id: z.string().exactOptional(),
    objective: z.enum(['vehicles', 'transport_time', 'completion_time']).exactOptional(),
    objective__in: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ready_at__date: z.iso.date().exactOptional(),
    ready_at__date_or_isnull: z.iso.date().exactOptional(),
    ready_at__gt: z.string().exactOptional(),
    ready_at__gt_or_isnull: z.string().exactOptional(),
    ready_at__gte: z.string().exactOptional(),
    ready_at__gte_or_isnull: z.string().exactOptional(),
    ready_at__lt: z.string().exactOptional(),
    ready_at__lt_or_isnull: z.string().exactOptional(),
    ready_at__lte: z.string().exactOptional(),
    ready_at__lte_or_isnull: z.string().exactOptional(),
    scheduled_at__date: z.iso.date().exactOptional(),
    scheduled_at__date_or_isnull: z.iso.date().exactOptional(),
    scheduled_at__gt: z.string().exactOptional(),
    scheduled_at__gt_or_isnull: z.string().exactOptional(),
    scheduled_at__gte: z.string().exactOptional(),
    scheduled_at__gte_or_isnull: z.string().exactOptional(),
    scheduled_at__lt: z.string().exactOptional(),
    scheduled_at__lt_or_isnull: z.string().exactOptional(),
    scheduled_at__lte: z.string().exactOptional(),
    scheduled_at__lte_or_isnull: z.string().exactOptional(),
    started_at__date: z.iso.date().exactOptional(),
    started_at__date_or_isnull: z.iso.date().exactOptional(),
    started_at__gt: z.string().exactOptional(),
    started_at__gt_or_isnull: z.string().exactOptional(),
    started_at__gte: z.string().exactOptional(),
    started_at__gte_or_isnull: z.string().exactOptional(),
    started_at__lt: z.string().exactOptional(),
    started_at__lt_or_isnull: z.string().exactOptional(),
    started_at__lte: z.string().exactOptional(),
    started_at__lte_or_isnull: z.string().exactOptional(),
    state: z
      .enum(['pending', 'started', 'ready', 'completed', 'over_quota', 'failed'])
      .exactOptional(),
    state__in: z.string().exactOptional(),
    total_distance__gt: z.string().exactOptional(),
    total_distance__gte: z.string().exactOptional(),
    total_distance__lt: z.string().exactOptional(),
    total_distance__lte: z.string().exactOptional(),
    total_duration__gt: z.string().exactOptional(),
    total_duration__gte: z.string().exactOptional(),
    total_duration__lt: z.string().exactOptional(),
    total_duration__lte: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postRouteOptimizationsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: RouteOptimizationSerializerV2Schema,
})

export const getRouteOptimizationsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const postRouteOptimizationsIdCommitIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: RouteOptimizationSerializerV2Schema,
})

export const getRouteOptimizationsIdResultsIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const getRouteOptimizationsIdRoutesIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const postRouteOptimizationsIdRoutesIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: RouteOptimizationSerializerV2Schema,
})

export const postRouteOptimizationsIdScheduleIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: RouteOptimizationSerializerV2Schema,
})

export const getRoutesIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    assignee: z.string().exactOptional(),
    code: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postRoutesIndexHandler = defineHandler({
  form: z.object({
    account: z.url(),
    assignee: z.url().exactOptional(),
    code: z.string().max(100),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    description: z.string().exactOptional(),
    end_location: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            coordinates: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(2),
            ),
            type: LocationTypeEnumSchema,
          })
          .nullable(),
      )
      .exactOptional(),
    end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    start_location: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            coordinates: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(2),
            ),
            type: LocationTypeEnumSchema,
          })
          .nullable(),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: RouteSchema,
})

export const getRoutesIdIndexHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const putRoutesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  form: z.object({
    account: z.url(),
    assignee: z.url().exactOptional(),
    code: z.string().max(100),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    description: z.string().exactOptional(),
    end_location: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            coordinates: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(2),
            ),
            type: LocationTypeEnumSchema,
          })
          .nullable(),
      )
      .exactOptional(),
    end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    start_location: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            coordinates: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(2),
            ),
            type: LocationTypeEnumSchema,
          })
          .nullable(),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: RouteSchema,
})

export const deleteRoutesIdIndexHandler = defineHandler({ param: z.object({ id: z.uuid() }) })

export const patchRoutesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  form: z.object({
    account: z.url().exactOptional(),
    assignee: z.url().exactOptional(),
    code: z.string().max(100).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    description: z.string().exactOptional(),
    end_location: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            coordinates: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(2),
            ),
            type: LocationTypeEnumSchema,
          })
          .nullable(),
      )
      .exactOptional(),
    end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    start_location: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            coordinates: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(2),
            ),
            type: LocationTypeEnumSchema,
          })
          .nullable(),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedRouteSchema,
})

export const getScenesDashboardIndexHandler = defineHandler({
  query: z.object({
    account: z.uuid().exactOptional(),
    account__in: z.string().exactOptional(),
    address__apartment_number: z.string().exactOptional(),
    address__apartment_number__icontains: z.string().exactOptional(),
    address__apartment_number__in: z.string().exactOptional(),
    address__apartment_number__iregex: z.string().exactOptional(),
    address__apartment_number__istartswith: z.string().exactOptional(),
    address__apartment_number__search: z.string().exactOptional(),
    address__city: z.string().exactOptional(),
    address__city__icontains: z.string().exactOptional(),
    address__city__in: z.string().exactOptional(),
    address__city__iregex: z.string().exactOptional(),
    address__city__istartswith: z.string().exactOptional(),
    address__city__search: z.string().exactOptional(),
    address__country: z.string().exactOptional(),
    address__country__icontains: z.string().exactOptional(),
    address__country__in: z.string().exactOptional(),
    address__country__iregex: z.string().exactOptional(),
    address__country__istartswith: z.string().exactOptional(),
    address__country__search: z.string().exactOptional(),
    address__country_code: z.string().exactOptional(),
    address__country_code__icontains: z.string().exactOptional(),
    address__country_code__in: z.string().exactOptional(),
    address__country_code__iregex: z.string().exactOptional(),
    address__country_code__istartswith: z.string().exactOptional(),
    address__country_code__search: z.string().exactOptional(),
    address__formatted_address: z.string().exactOptional(),
    address__formatted_address__icontains: z.string().exactOptional(),
    address__formatted_address__in: z.string().exactOptional(),
    address__formatted_address__iregex: z.string().exactOptional(),
    address__formatted_address__istartswith: z.string().exactOptional(),
    address__formatted_address__search: z.string().exactOptional(),
    address__geocode_failed_at__date: z.iso.date().exactOptional(),
    address__geocode_failed_at__date_or_isnull: z.iso.date().exactOptional(),
    address__geocode_failed_at__gt: z.string().exactOptional(),
    address__geocode_failed_at__gt_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__gte: z.string().exactOptional(),
    address__geocode_failed_at__gte_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__lt: z.string().exactOptional(),
    address__geocode_failed_at__lt_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__lte: z.string().exactOptional(),
    address__geocode_failed_at__lte_or_isnull: z.string().exactOptional(),
    address__geocoded_at__date: z.iso.date().exactOptional(),
    address__geocoded_at__date_or_isnull: z.iso.date().exactOptional(),
    address__geocoded_at__gt: z.string().exactOptional(),
    address__geocoded_at__gt_or_isnull: z.string().exactOptional(),
    address__geocoded_at__gte: z.string().exactOptional(),
    address__geocoded_at__gte_or_isnull: z.string().exactOptional(),
    address__geocoded_at__lt: z.string().exactOptional(),
    address__geocoded_at__lt_or_isnull: z.string().exactOptional(),
    address__geocoded_at__lte: z.string().exactOptional(),
    address__geocoded_at__lte_or_isnull: z.string().exactOptional(),
    address__google_place_id: z.string().exactOptional(),
    address__google_place_id__icontains: z.string().exactOptional(),
    address__google_place_id__in: z.string().exactOptional(),
    address__google_place_id__iregex: z.string().exactOptional(),
    address__google_place_id__istartswith: z.string().exactOptional(),
    address__google_place_id__search: z.string().exactOptional(),
    address__house_number: z.string().exactOptional(),
    address__house_number__icontains: z.string().exactOptional(),
    address__house_number__in: z.string().exactOptional(),
    address__house_number__iregex: z.string().exactOptional(),
    address__house_number__istartswith: z.string().exactOptional(),
    address__house_number__search: z.string().exactOptional(),
    address__point_of_interest: z.string().exactOptional(),
    address__point_of_interest__icontains: z.string().exactOptional(),
    address__point_of_interest__in: z.string().exactOptional(),
    address__point_of_interest__iregex: z.string().exactOptional(),
    address__point_of_interest__istartswith: z.string().exactOptional(),
    address__point_of_interest__search: z.string().exactOptional(),
    address__postal_code: z.string().exactOptional(),
    address__postal_code__icontains: z.string().exactOptional(),
    address__postal_code__in: z.string().exactOptional(),
    address__postal_code__iregex: z.string().exactOptional(),
    address__postal_code__istartswith: z.string().exactOptional(),
    address__postal_code__search: z.string().exactOptional(),
    address__raw_address: z.string().exactOptional(),
    address__raw_address__icontains: z.string().exactOptional(),
    address__raw_address__in: z.string().exactOptional(),
    address__raw_address__iregex: z.string().exactOptional(),
    address__raw_address__istartswith: z.string().exactOptional(),
    address__raw_address__search: z.string().exactOptional(),
    address__state: z.string().exactOptional(),
    address__state__icontains: z.string().exactOptional(),
    address__state__in: z.string().exactOptional(),
    address__state__iregex: z.string().exactOptional(),
    address__state__istartswith: z.string().exactOptional(),
    address__state__search: z.string().exactOptional(),
    address__street: z.string().exactOptional(),
    address__street__icontains: z.string().exactOptional(),
    address__street__in: z.string().exactOptional(),
    address__street__iregex: z.string().exactOptional(),
    address__street__istartswith: z.string().exactOptional(),
    address__street__search: z.string().exactOptional(),
    address_data: z.string().exactOptional(),
    address_id: z.string().exactOptional(),
    address_id__in: z.string().exactOptional(),
    address_id__isnull: z.string().exactOptional(),
    assignee: z.uuid().exactOptional(),
    assignee__email: z.string().exactOptional(),
    assignee__email__icontains: z.string().exactOptional(),
    assignee__email__iregex: z.string().exactOptional(),
    assignee__email__isnull: z.string().exactOptional(),
    assignee__email__istartswith: z.string().exactOptional(),
    assignee__email__search: z.string().exactOptional(),
    assignee__first_name: z.string().exactOptional(),
    assignee__first_name__icontains: z.string().exactOptional(),
    assignee__first_name__iregex: z.string().exactOptional(),
    assignee__first_name__isnull: z.string().exactOptional(),
    assignee__first_name__istartswith: z.string().exactOptional(),
    assignee__first_name__search: z.string().exactOptional(),
    assignee__in: z.string().exactOptional(),
    assignee__last_name: z.string().exactOptional(),
    assignee__last_name__icontains: z.string().exactOptional(),
    assignee__last_name__iregex: z.string().exactOptional(),
    assignee__last_name__isnull: z.string().exactOptional(),
    assignee__last_name__istartswith: z.string().exactOptional(),
    assignee__last_name__search: z.string().exactOptional(),
    assignee__phone: z.string().exactOptional(),
    assignee__phone__icontains: z.string().exactOptional(),
    assignee__phone__iregex: z.string().exactOptional(),
    assignee__phone__isnull: z.string().exactOptional(),
    assignee__phone__istartswith: z.string().exactOptional(),
    assignee__phone__search: z.string().exactOptional(),
    assignee_id: z.string().exactOptional(),
    assignee_id__in: z.string().exactOptional(),
    assignee_id__isnull: z.string().exactOptional(),
    assignee_proximity: z.enum(['away', 'near']).exactOptional(),
    assignee_proximity__in: z.string().exactOptional(),
    barcodes__contained_by: z.string().exactOptional(),
    barcodes__contains: z.string().exactOptional(),
    barcodes__isnull: z.stringbool().exactOptional(),
    barcodes__overlap: z.string().exactOptional(),
    cancelled_at__date: z.iso.date().exactOptional(),
    cancelled_at__date_or_isnull: z.iso.date().exactOptional(),
    cancelled_at__gt: z.string().exactOptional(),
    cancelled_at__gt_or_isnull: z.string().exactOptional(),
    cancelled_at__gte: z.string().exactOptional(),
    cancelled_at__gte_or_isnull: z.string().exactOptional(),
    cancelled_at__lt: z.string().exactOptional(),
    cancelled_at__lt_or_isnull: z.string().exactOptional(),
    cancelled_at__lte: z.string().exactOptional(),
    cancelled_at__lte_or_isnull: z.string().exactOptional(),
    category: z.enum(['assignment', 'pick_up', 'drop_off', 'warehouse']).exactOptional(),
    category__in: z.string().exactOptional(),
    complete_after__date: z.iso.date().exactOptional(),
    complete_after__date_or_isnull: z.iso.date().exactOptional(),
    complete_after__gt: z.string().exactOptional(),
    complete_after__gt_or_isnull: z.string().exactOptional(),
    complete_after__gte: z.string().exactOptional(),
    complete_after__gte_or_isnull: z.string().exactOptional(),
    complete_after__lt: z.string().exactOptional(),
    complete_after__lt_or_isnull: z.string().exactOptional(),
    complete_after__lte: z.string().exactOptional(),
    complete_after__lte_or_isnull: z.string().exactOptional(),
    complete_before__date: z.iso.date().exactOptional(),
    complete_before__date_or_isnull: z.iso.date().exactOptional(),
    complete_before__gt: z.string().exactOptional(),
    complete_before__gt_or_isnull: z.string().exactOptional(),
    complete_before__gte: z.string().exactOptional(),
    complete_before__gte_or_isnull: z.string().exactOptional(),
    complete_before__lt: z.string().exactOptional(),
    complete_before__lt_or_isnull: z.string().exactOptional(),
    complete_before__lte: z.string().exactOptional(),
    complete_before__lte_or_isnull: z.string().exactOptional(),
    completed_at__date: z.iso.date().exactOptional(),
    completed_at__date_or_isnull: z.iso.date().exactOptional(),
    completed_at__gt: z.string().exactOptional(),
    completed_at__gt_or_isnull: z.string().exactOptional(),
    completed_at__gte: z.string().exactOptional(),
    completed_at__gte_or_isnull: z.string().exactOptional(),
    completed_at__lt: z.string().exactOptional(),
    completed_at__lt_or_isnull: z.string().exactOptional(),
    completed_at__lte: z.string().exactOptional(),
    completed_at__lte_or_isnull: z.string().exactOptional(),
    contact__company__icontains: z.string().exactOptional(),
    contact__company__in: z.string().exactOptional(),
    contact__company__iregex: z.string().exactOptional(),
    contact__company__istartswith: z.string().exactOptional(),
    contact__company__search: z.string().exactOptional(),
    contact__email: z.string().exactOptional(),
    contact__email__icontains: z.string().exactOptional(),
    contact__email__in: z.string().exactOptional(),
    contact__email__iregex: z.string().exactOptional(),
    contact__email__istartswith: z.string().exactOptional(),
    contact__email__search: z.string().exactOptional(),
    contact__emails__contained_by: z.string().exactOptional(),
    contact__emails__contains: z.string().exactOptional(),
    contact__emails__isnull: z.stringbool().exactOptional(),
    contact__emails__overlap: z.string().exactOptional(),
    contact__name: z.string().exactOptional(),
    contact__name__icontains: z.string().exactOptional(),
    contact__name__in: z.string().exactOptional(),
    contact__name__iregex: z.string().exactOptional(),
    contact__name__istartswith: z.string().exactOptional(),
    contact__name__search: z.string().exactOptional(),
    contact__notes: z.string().exactOptional(),
    contact__notes__icontains: z.string().exactOptional(),
    contact__notes__in: z.string().exactOptional(),
    contact__notes__iregex: z.string().exactOptional(),
    contact__notes__istartswith: z.string().exactOptional(),
    contact__notes__search: z.string().exactOptional(),
    contact__phone: z.string().exactOptional(),
    contact__phone__icontains: z.string().exactOptional(),
    contact__phone__in: z.string().exactOptional(),
    contact__phone__iregex: z.string().exactOptional(),
    contact__phone__istartswith: z.string().exactOptional(),
    contact__phone__search: z.string().exactOptional(),
    contact__phones__contained_by: z.string().exactOptional(),
    contact__phones__contains: z.string().exactOptional(),
    contact__phones__isnull: z.stringbool().exactOptional(),
    contact__phones__overlap: z.string().exactOptional(),
    contact_data: z.string().exactOptional(),
    contact_id: z.string().exactOptional(),
    contact_id__in: z.string().exactOptional(),
    contact_id__isnull: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    created_by: z.string().exactOptional(),
    created_by__in: z.string().exactOptional(),
    created_by__isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    description: z.string().exactOptional(),
    description__icontains: z.string().exactOptional(),
    description__iregex: z.string().exactOptional(),
    description__istartswith: z.string().exactOptional(),
    description__search: z.string().exactOptional(),
    duration: z.string().exactOptional(),
    duration__gt: z.string().exactOptional(),
    duration__gte: z.string().exactOptional(),
    duration__lt: z.string().exactOptional(),
    duration__lte: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    external_id__icontains: z.string().exactOptional(),
    external_id__in: z.string().exactOptional(),
    external_id__iregex: z.string().exactOptional(),
    external_id__isnull: z.string().exactOptional(),
    external_id__istartswith: z.string().exactOptional(),
    external_id__search: z.string().exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
    id: z.string().exactOptional(),
    id__in: z.string().exactOptional(),
    is_optimal: z.string().exactOptional(),
    is_optimal__isnull: z.string().exactOptional(),
    metadata__accepted_distance: z.string().exactOptional(),
    metadata__accepted_distance__gt: z.string().exactOptional(),
    metadata__accepted_distance__gte: z.string().exactOptional(),
    metadata__accepted_distance__lt: z.string().exactOptional(),
    metadata__accepted_distance__lte: z.string().exactOptional(),
    metadata__accepted_duration: z.string().exactOptional(),
    metadata__accepted_duration__gt: z.string().exactOptional(),
    metadata__accepted_duration__gte: z.string().exactOptional(),
    metadata__accepted_duration__lt: z.string().exactOptional(),
    metadata__accepted_duration__lte: z.string().exactOptional(),
    metadata__active_distance: z.string().exactOptional(),
    metadata__active_distance__gt: z.string().exactOptional(),
    metadata__active_distance__gte: z.string().exactOptional(),
    metadata__active_distance__lt: z.string().exactOptional(),
    metadata__active_distance__lte: z.string().exactOptional(),
    metadata__active_duration: z.string().exactOptional(),
    metadata__active_duration__gt: z.string().exactOptional(),
    metadata__active_duration__gte: z.string().exactOptional(),
    metadata__active_duration__lt: z.string().exactOptional(),
    metadata__active_duration__lte: z.string().exactOptional(),
    metadata__assigned_distance: z.string().exactOptional(),
    metadata__assigned_distance__gt: z.string().exactOptional(),
    metadata__assigned_distance__gte: z.string().exactOptional(),
    metadata__assigned_distance__lt: z.string().exactOptional(),
    metadata__assigned_distance__lte: z.string().exactOptional(),
    metadata__assigned_duration: z.string().exactOptional(),
    metadata__assigned_duration__gt: z.string().exactOptional(),
    metadata__assigned_duration__gte: z.string().exactOptional(),
    metadata__assigned_duration__lt: z.string().exactOptional(),
    metadata__assigned_duration__lte: z.string().exactOptional(),
    metadata__cancelled_distance: z.string().exactOptional(),
    metadata__cancelled_distance__gt: z.string().exactOptional(),
    metadata__cancelled_distance__gte: z.string().exactOptional(),
    metadata__cancelled_distance__lt: z.string().exactOptional(),
    metadata__cancelled_distance__lte: z.string().exactOptional(),
    metadata__cancelled_duration: z.string().exactOptional(),
    metadata__cancelled_duration__gt: z.string().exactOptional(),
    metadata__cancelled_duration__gte: z.string().exactOptional(),
    metadata__cancelled_duration__lt: z.string().exactOptional(),
    metadata__cancelled_duration__lte: z.string().exactOptional(),
    metadata__completed_distance: z.string().exactOptional(),
    metadata__completed_distance__gt: z.string().exactOptional(),
    metadata__completed_distance__gte: z.string().exactOptional(),
    metadata__completed_distance__lt: z.string().exactOptional(),
    metadata__completed_distance__lte: z.string().exactOptional(),
    metadata__completed_duration: z.string().exactOptional(),
    metadata__completed_duration__gt: z.string().exactOptional(),
    metadata__completed_duration__gte: z.string().exactOptional(),
    metadata__completed_duration__lt: z.string().exactOptional(),
    metadata__completed_duration__lte: z.string().exactOptional(),
    metadata__documents_count: z.string().exactOptional(),
    metadata__documents_count__gt: z.string().exactOptional(),
    metadata__documents_count__gte: z.string().exactOptional(),
    metadata__documents_count__lt: z.string().exactOptional(),
    metadata__documents_count__lte: z.string().exactOptional(),
    metadata__events_count: z.string().exactOptional(),
    metadata__events_count__gt: z.string().exactOptional(),
    metadata__events_count__gte: z.string().exactOptional(),
    metadata__events_count__lt: z.string().exactOptional(),
    metadata__events_count__lte: z.string().exactOptional(),
    metadata__failed_distance: z.string().exactOptional(),
    metadata__failed_distance__gt: z.string().exactOptional(),
    metadata__failed_distance__gte: z.string().exactOptional(),
    metadata__failed_distance__lt: z.string().exactOptional(),
    metadata__failed_distance__lte: z.string().exactOptional(),
    metadata__failed_duration: z.string().exactOptional(),
    metadata__failed_duration__gt: z.string().exactOptional(),
    metadata__failed_duration__gte: z.string().exactOptional(),
    metadata__failed_duration__lt: z.string().exactOptional(),
    metadata__failed_duration__lte: z.string().exactOptional(),
    metadata__forms_completed_count: z.string().exactOptional(),
    metadata__forms_completed_count__gt: z.string().exactOptional(),
    metadata__forms_completed_count__gte: z.string().exactOptional(),
    metadata__forms_completed_count__lt: z.string().exactOptional(),
    metadata__forms_completed_count__lte: z.string().exactOptional(),
    metadata__forms_count: z.string().exactOptional(),
    metadata__forms_count__gt: z.string().exactOptional(),
    metadata__forms_count__gte: z.string().exactOptional(),
    metadata__forms_count__lt: z.string().exactOptional(),
    metadata__forms_count__lte: z.string().exactOptional(),
    metadata__last_accepted_at__date: z.iso.date().exactOptional(),
    metadata__last_accepted_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_accepted_at__gt: z.string().exactOptional(),
    metadata__last_accepted_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__gte: z.string().exactOptional(),
    metadata__last_accepted_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__lt: z.string().exactOptional(),
    metadata__last_accepted_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__lte: z.string().exactOptional(),
    metadata__last_accepted_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__date: z.iso.date().exactOptional(),
    metadata__last_active_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_active_at__gt: z.string().exactOptional(),
    metadata__last_active_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__gte: z.string().exactOptional(),
    metadata__last_active_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__lt: z.string().exactOptional(),
    metadata__last_active_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__lte: z.string().exactOptional(),
    metadata__last_active_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__date: z.iso.date().exactOptional(),
    metadata__last_assigned_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_assigned_at__gt: z.string().exactOptional(),
    metadata__last_assigned_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__gte: z.string().exactOptional(),
    metadata__last_assigned_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__lt: z.string().exactOptional(),
    metadata__last_assigned_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__lte: z.string().exactOptional(),
    metadata__last_assigned_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__date: z.iso.date().exactOptional(),
    metadata__last_cancelled_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_cancelled_at__gt: z.string().exactOptional(),
    metadata__last_cancelled_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__gte: z.string().exactOptional(),
    metadata__last_cancelled_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__lt: z.string().exactOptional(),
    metadata__last_cancelled_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__lte: z.string().exactOptional(),
    metadata__last_cancelled_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__date: z.iso.date().exactOptional(),
    metadata__last_completed_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_completed_at__gt: z.string().exactOptional(),
    metadata__last_completed_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__gte: z.string().exactOptional(),
    metadata__last_completed_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__lt: z.string().exactOptional(),
    metadata__last_completed_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__lte: z.string().exactOptional(),
    metadata__last_completed_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__date: z.iso.date().exactOptional(),
    metadata__last_failed_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_failed_at__gt: z.string().exactOptional(),
    metadata__last_failed_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__gte: z.string().exactOptional(),
    metadata__last_failed_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__lt: z.string().exactOptional(),
    metadata__last_failed_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__lte: z.string().exactOptional(),
    metadata__last_failed_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__date: z.iso.date().exactOptional(),
    metadata__last_transit_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_transit_at__gt: z.string().exactOptional(),
    metadata__last_transit_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__gte: z.string().exactOptional(),
    metadata__last_transit_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__lt: z.string().exactOptional(),
    metadata__last_transit_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__lte: z.string().exactOptional(),
    metadata__last_transit_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__date: z.iso.date().exactOptional(),
    metadata__last_unassigned_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_unassigned_at__gt: z.string().exactOptional(),
    metadata__last_unassigned_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__gte: z.string().exactOptional(),
    metadata__last_unassigned_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__lt: z.string().exactOptional(),
    metadata__last_unassigned_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__lte: z.string().exactOptional(),
    metadata__last_unassigned_at__lte_or_isnull: z.string().exactOptional(),
    metadata__signatures_count: z.string().exactOptional(),
    metadata__signatures_count__gt: z.string().exactOptional(),
    metadata__signatures_count__gte: z.string().exactOptional(),
    metadata__signatures_count__lt: z.string().exactOptional(),
    metadata__signatures_count__lte: z.string().exactOptional(),
    metadata__task_event_notes_count: z.string().exactOptional(),
    metadata__task_event_notes_count__gt: z.string().exactOptional(),
    metadata__task_event_notes_count__gte: z.string().exactOptional(),
    metadata__task_event_notes_count__lt: z.string().exactOptional(),
    metadata__task_event_notes_count__lte: z.string().exactOptional(),
    metadata__transit_distance: z.string().exactOptional(),
    metadata__transit_distance__gt: z.string().exactOptional(),
    metadata__transit_distance__gte: z.string().exactOptional(),
    metadata__transit_distance__lt: z.string().exactOptional(),
    metadata__transit_distance__lte: z.string().exactOptional(),
    metadata__transit_duration: z.string().exactOptional(),
    metadata__transit_duration__gt: z.string().exactOptional(),
    metadata__transit_duration__gte: z.string().exactOptional(),
    metadata__transit_duration__lt: z.string().exactOptional(),
    metadata__transit_duration__lte: z.string().exactOptional(),
    metadata__unassigned_distance: z.string().exactOptional(),
    metadata__unassigned_distance__gt: z.string().exactOptional(),
    metadata__unassigned_distance__gte: z.string().exactOptional(),
    metadata__unassigned_distance__lt: z.string().exactOptional(),
    metadata__unassigned_distance__lte: z.string().exactOptional(),
    metadata__unassigned_duration: z.string().exactOptional(),
    metadata__unassigned_duration__gt: z.string().exactOptional(),
    metadata__unassigned_duration__gte: z.string().exactOptional(),
    metadata__unassigned_duration__lt: z.string().exactOptional(),
    metadata__unassigned_duration__lte: z.string().exactOptional(),
    'metafields__namespace:key': z.string().exactOptional(),
    order: z.uuid().exactOptional(),
    order__auto_assign: z.string().exactOptional(),
    order__created_at__date: z.iso.date().exactOptional(),
    order__created_at__date_or_isnull: z.iso.date().exactOptional(),
    order__created_at__gt: z.string().exactOptional(),
    order__created_at__gt_or_isnull: z.string().exactOptional(),
    order__created_at__gte: z.string().exactOptional(),
    order__created_at__gte_or_isnull: z.string().exactOptional(),
    order__created_at__lt: z.string().exactOptional(),
    order__created_at__lt_or_isnull: z.string().exactOptional(),
    order__created_at__lte: z.string().exactOptional(),
    order__created_at__lte_or_isnull: z.string().exactOptional(),
    order__created_by: z.string().exactOptional(),
    order__created_by__in: z.string().exactOptional(),
    order__created_by__isnull: z.string().exactOptional(),
    order__external_id: z.string().exactOptional(),
    order__external_id__icontains: z.string().exactOptional(),
    order__external_id__in: z.string().exactOptional(),
    order__external_id__iregex: z.string().exactOptional(),
    order__external_id__isnull: z.string().exactOptional(),
    order__external_id__istartswith: z.string().exactOptional(),
    order__external_id__search: z.string().exactOptional(),
    order__in: z.string().exactOptional(),
    order__orderer: z.string().exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
    order__reference: z.string().exactOptional(),
    order__reference__icontains: z.string().exactOptional(),
    order__reference__in: z.string().exactOptional(),
    order__reference__iregex: z.string().exactOptional(),
    order__reference__istartswith: z.string().exactOptional(),
    order__reference__search: z.string().exactOptional(),
    order_id: z.string().exactOptional(),
    order_id__in: z.string().exactOptional(),
    order_id__isnull: z.string().exactOptional(),
    orderer: z.uuid().exactOptional(),
    orderer__id: z.string().exactOptional(),
    orderer__id__in: z.string().exactOptional(),
    orderer__id__isnull: z.string().exactOptional(),
    orderer__in: z.string().exactOptional(),
    orderer__name: z.string().exactOptional(),
    orderer__name__icontains: z.string().exactOptional(),
    orderer_id: z.string().exactOptional(),
    orderer_id__in: z.string().exactOptional(),
    orderer_id__isnull: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    owner_id: z.string().exactOptional(),
    owner_id__in: z.string().exactOptional(),
    owner_id__isnull: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    position__date: z.iso.date().exactOptional(),
    position__date_or_isnull: z.iso.date().exactOptional(),
    position__gt: z.string().exactOptional(),
    position__gt_or_isnull: z.string().exactOptional(),
    position__gte: z.string().exactOptional(),
    position__gte_or_isnull: z.string().exactOptional(),
    position__lt: z.string().exactOptional(),
    position__lt_or_isnull: z.string().exactOptional(),
    position__lte: z.string().exactOptional(),
    position__lte_or_isnull: z.string().exactOptional(),
    previous_assignees__contained_by: z.string().exactOptional(),
    previous_assignees__contains: z.string().exactOptional(),
    previous_assignees__isnull: z.stringbool().exactOptional(),
    previous_assignees__overlap: z.string().exactOptional(),
    priority: z.string().exactOptional(),
    priority__gt: z.string().exactOptional(),
    priority__gte: z.string().exactOptional(),
    priority__in: z.string().exactOptional(),
    priority__lt: z.string().exactOptional(),
    priority__lte: z.string().exactOptional(),
    receiver: z.uuid().exactOptional(),
    receiver__in: z.string().exactOptional(),
    receiver_id: z.string().exactOptional(),
    receiver_id__in: z.string().exactOptional(),
    receiver_id__isnull: z.string().exactOptional(),
    reference: z.string().exactOptional(),
    reference__icontains: z.string().exactOptional(),
    reference__in: z.string().exactOptional(),
    reference__iregex: z.string().exactOptional(),
    reference__istartswith: z.string().exactOptional(),
    reference__search: z.string().exactOptional(),
    route: z.uuid().exactOptional(),
    route__in: z.string().exactOptional(),
    route_id: z.string().exactOptional(),
    route_id__in: z.string().exactOptional(),
    route_id__isnull: z.string().exactOptional(),
    scheduled_time__date: z.iso.date().exactOptional(),
    scheduled_time__date_or_isnull: z.iso.date().exactOptional(),
    scheduled_time__gt: z.string().exactOptional(),
    scheduled_time__gt_or_isnull: z.string().exactOptional(),
    scheduled_time__gte: z.string().exactOptional(),
    scheduled_time__gte_or_isnull: z.string().exactOptional(),
    scheduled_time__lt: z.string().exactOptional(),
    scheduled_time__lt_or_isnull: z.string().exactOptional(),
    scheduled_time__lte: z.string().exactOptional(),
    scheduled_time__lte_or_isnull: z.string().exactOptional(),
    search: z.string().exactOptional(),
    size__contained_by: z.string().exactOptional(),
    size__contains: z.string().exactOptional(),
    size__isnull: z.stringbool().exactOptional(),
    size__overlap: z.string().exactOptional(),
    state: z
      .enum([
        'unassigned',
        'assigned',
        'accepted',
        'transit',
        'active',
        'completed',
        'failed',
        'cancelled',
      ])
      .exactOptional(),
    state__in: z.string().exactOptional(),
    state__in_or_isnull: z.string().exactOptional(),
    state__not_in: z.string().exactOptional(),
    state__not_in_or_isnull: z.string().exactOptional(),
    task_import: z.uuid().exactOptional(),
    task_import__in: z.string().exactOptional(),
    unassignee_id: z.string().exactOptional(),
    unassignee_id__in: z.string().exactOptional(),
    unassignee_id__isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    updated_at_delay_latest: z.stringbool().exactOptional(),
  }),
})

export const getScenesOrderListIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    external_id: z.string().exactOptional(),
    id: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    reference: z.string().exactOptional(),
    search: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const getScenesRecurrenceListIndexHandler = defineHandler({
  query: z.object({
    account: z.uuid().exactOptional(),
    account__in: z.string().exactOptional(),
    assign_worker: z.stringbool().exactOptional(),
    assignee: z.uuid().exactOptional(),
    assignee__in: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    created_by: z.uuid().exactOptional(),
    created_by__in: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_active: z.string().exactOptional(),
    last_errored_at__date: z.iso.date().exactOptional(),
    last_errored_at__date_or_isnull: z.iso.date().exactOptional(),
    last_errored_at__gt: z.string().exactOptional(),
    last_errored_at__gt_or_isnull: z.string().exactOptional(),
    last_errored_at__gte: z.string().exactOptional(),
    last_errored_at__gte_or_isnull: z.string().exactOptional(),
    last_errored_at__lt: z.string().exactOptional(),
    last_errored_at__lt_or_isnull: z.string().exactOptional(),
    last_errored_at__lte: z.string().exactOptional(),
    last_errored_at__lte_or_isnull: z.string().exactOptional(),
    last_recurred_at__date: z.iso.date().exactOptional(),
    last_recurred_at__date_or_isnull: z.iso.date().exactOptional(),
    last_recurred_at__gt: z.string().exactOptional(),
    last_recurred_at__gt_or_isnull: z.string().exactOptional(),
    last_recurred_at__gte: z.string().exactOptional(),
    last_recurred_at__gte_or_isnull: z.string().exactOptional(),
    last_recurred_at__lt: z.string().exactOptional(),
    last_recurred_at__lt_or_isnull: z.string().exactOptional(),
    last_recurred_at__lte: z.string().exactOptional(),
    last_recurred_at__lte_or_isnull: z.string().exactOptional(),
    last_scheduled_at__date: z.iso.date().exactOptional(),
    last_scheduled_at__date_or_isnull: z.iso.date().exactOptional(),
    last_scheduled_at__gt: z.string().exactOptional(),
    last_scheduled_at__gt_or_isnull: z.string().exactOptional(),
    last_scheduled_at__gte: z.string().exactOptional(),
    last_scheduled_at__gte_or_isnull: z.string().exactOptional(),
    last_scheduled_at__lt: z.string().exactOptional(),
    last_scheduled_at__lt_or_isnull: z.string().exactOptional(),
    last_scheduled_at__lte: z.string().exactOptional(),
    last_scheduled_at__lte_or_isnull: z.string().exactOptional(),
    next_scheduled_at__date: z.iso.date().exactOptional(),
    next_scheduled_at__date_or_isnull: z.iso.date().exactOptional(),
    next_scheduled_at__gt: z.string().exactOptional(),
    next_scheduled_at__gt_or_isnull: z.string().exactOptional(),
    next_scheduled_at__gte: z.string().exactOptional(),
    next_scheduled_at__gte_or_isnull: z.string().exactOptional(),
    next_scheduled_at__lt: z.string().exactOptional(),
    next_scheduled_at__lt_or_isnull: z.string().exactOptional(),
    next_scheduled_at__lte: z.string().exactOptional(),
    next_scheduled_at__lte_or_isnull: z.string().exactOptional(),
    order: z.uuid().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    tasks_data__address__formatted_address__exact: z.string().exactOptional(),
    tasks_data__address__formatted_address__icontains: z.string().exactOptional(),
    tasks_data__address__formatted_address__in: z.string().exactOptional(),
    tasks_data__category__exact: z.string().exactOptional(),
    tasks_data__category__in: z.string().exactOptional(),
    tasks_data__contact__company__exact: z.string().exactOptional(),
    tasks_data__contact__company__icontains: z.string().exactOptional(),
    tasks_data__contact__company__in: z.string().exactOptional(),
    tasks_data__contact__emails__contains: z.string().exactOptional(),
    tasks_data__contact__emails__isnull: z.string().exactOptional(),
    tasks_data__contact__name__exact: z.string().exactOptional(),
    tasks_data__contact__name__icontains: z.string().exactOptional(),
    tasks_data__contact__name__in: z.string().exactOptional(),
    tasks_data__contact__notes__exact: z.string().exactOptional(),
    tasks_data__contact__notes__icontains: z.string().exactOptional(),
    tasks_data__contact__phones__contains: z.string().exactOptional(),
    tasks_data__contact__phones__isnull: z.string().exactOptional(),
    tasks_data__description__icontains: z.string().exactOptional(),
    tasks_data__state__exact: z.string().exactOptional(),
    tasks_data__state__in: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const getScenesTaskListIndexHandler = defineHandler({
  query: z.object({
    account: z.uuid().exactOptional(),
    account__in: z.string().exactOptional(),
    address__apartment_number: z.string().exactOptional(),
    address__apartment_number__icontains: z.string().exactOptional(),
    address__apartment_number__in: z.string().exactOptional(),
    address__apartment_number__iregex: z.string().exactOptional(),
    address__apartment_number__istartswith: z.string().exactOptional(),
    address__apartment_number__search: z.string().exactOptional(),
    address__city: z.string().exactOptional(),
    address__city__icontains: z.string().exactOptional(),
    address__city__in: z.string().exactOptional(),
    address__city__iregex: z.string().exactOptional(),
    address__city__istartswith: z.string().exactOptional(),
    address__city__search: z.string().exactOptional(),
    address__country: z.string().exactOptional(),
    address__country__icontains: z.string().exactOptional(),
    address__country__in: z.string().exactOptional(),
    address__country__iregex: z.string().exactOptional(),
    address__country__istartswith: z.string().exactOptional(),
    address__country__search: z.string().exactOptional(),
    address__country_code: z.string().exactOptional(),
    address__country_code__icontains: z.string().exactOptional(),
    address__country_code__in: z.string().exactOptional(),
    address__country_code__iregex: z.string().exactOptional(),
    address__country_code__istartswith: z.string().exactOptional(),
    address__country_code__search: z.string().exactOptional(),
    address__formatted_address: z.string().exactOptional(),
    address__formatted_address__icontains: z.string().exactOptional(),
    address__formatted_address__in: z.string().exactOptional(),
    address__formatted_address__iregex: z.string().exactOptional(),
    address__formatted_address__istartswith: z.string().exactOptional(),
    address__formatted_address__search: z.string().exactOptional(),
    address__geocode_failed_at__date: z.iso.date().exactOptional(),
    address__geocode_failed_at__date_or_isnull: z.iso.date().exactOptional(),
    address__geocode_failed_at__gt: z.string().exactOptional(),
    address__geocode_failed_at__gt_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__gte: z.string().exactOptional(),
    address__geocode_failed_at__gte_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__lt: z.string().exactOptional(),
    address__geocode_failed_at__lt_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__lte: z.string().exactOptional(),
    address__geocode_failed_at__lte_or_isnull: z.string().exactOptional(),
    address__geocoded_at__date: z.iso.date().exactOptional(),
    address__geocoded_at__date_or_isnull: z.iso.date().exactOptional(),
    address__geocoded_at__gt: z.string().exactOptional(),
    address__geocoded_at__gt_or_isnull: z.string().exactOptional(),
    address__geocoded_at__gte: z.string().exactOptional(),
    address__geocoded_at__gte_or_isnull: z.string().exactOptional(),
    address__geocoded_at__lt: z.string().exactOptional(),
    address__geocoded_at__lt_or_isnull: z.string().exactOptional(),
    address__geocoded_at__lte: z.string().exactOptional(),
    address__geocoded_at__lte_or_isnull: z.string().exactOptional(),
    address__google_place_id: z.string().exactOptional(),
    address__google_place_id__icontains: z.string().exactOptional(),
    address__google_place_id__in: z.string().exactOptional(),
    address__google_place_id__iregex: z.string().exactOptional(),
    address__google_place_id__istartswith: z.string().exactOptional(),
    address__google_place_id__search: z.string().exactOptional(),
    address__house_number: z.string().exactOptional(),
    address__house_number__icontains: z.string().exactOptional(),
    address__house_number__in: z.string().exactOptional(),
    address__house_number__iregex: z.string().exactOptional(),
    address__house_number__istartswith: z.string().exactOptional(),
    address__house_number__search: z.string().exactOptional(),
    address__point_of_interest: z.string().exactOptional(),
    address__point_of_interest__icontains: z.string().exactOptional(),
    address__point_of_interest__in: z.string().exactOptional(),
    address__point_of_interest__iregex: z.string().exactOptional(),
    address__point_of_interest__istartswith: z.string().exactOptional(),
    address__point_of_interest__search: z.string().exactOptional(),
    address__postal_code: z.string().exactOptional(),
    address__postal_code__icontains: z.string().exactOptional(),
    address__postal_code__in: z.string().exactOptional(),
    address__postal_code__iregex: z.string().exactOptional(),
    address__postal_code__istartswith: z.string().exactOptional(),
    address__postal_code__search: z.string().exactOptional(),
    address__raw_address: z.string().exactOptional(),
    address__raw_address__icontains: z.string().exactOptional(),
    address__raw_address__in: z.string().exactOptional(),
    address__raw_address__iregex: z.string().exactOptional(),
    address__raw_address__istartswith: z.string().exactOptional(),
    address__raw_address__search: z.string().exactOptional(),
    address__state: z.string().exactOptional(),
    address__state__icontains: z.string().exactOptional(),
    address__state__in: z.string().exactOptional(),
    address__state__iregex: z.string().exactOptional(),
    address__state__istartswith: z.string().exactOptional(),
    address__state__search: z.string().exactOptional(),
    address__street: z.string().exactOptional(),
    address__street__icontains: z.string().exactOptional(),
    address__street__in: z.string().exactOptional(),
    address__street__iregex: z.string().exactOptional(),
    address__street__istartswith: z.string().exactOptional(),
    address__street__search: z.string().exactOptional(),
    address_data: z.string().exactOptional(),
    address_id: z.string().exactOptional(),
    address_id__in: z.string().exactOptional(),
    address_id__isnull: z.string().exactOptional(),
    assignee: z.uuid().exactOptional(),
    assignee__email: z.string().exactOptional(),
    assignee__email__icontains: z.string().exactOptional(),
    assignee__email__iregex: z.string().exactOptional(),
    assignee__email__isnull: z.string().exactOptional(),
    assignee__email__istartswith: z.string().exactOptional(),
    assignee__email__search: z.string().exactOptional(),
    assignee__first_name: z.string().exactOptional(),
    assignee__first_name__icontains: z.string().exactOptional(),
    assignee__first_name__iregex: z.string().exactOptional(),
    assignee__first_name__isnull: z.string().exactOptional(),
    assignee__first_name__istartswith: z.string().exactOptional(),
    assignee__first_name__search: z.string().exactOptional(),
    assignee__in: z.string().exactOptional(),
    assignee__last_name: z.string().exactOptional(),
    assignee__last_name__icontains: z.string().exactOptional(),
    assignee__last_name__iregex: z.string().exactOptional(),
    assignee__last_name__isnull: z.string().exactOptional(),
    assignee__last_name__istartswith: z.string().exactOptional(),
    assignee__last_name__search: z.string().exactOptional(),
    assignee__phone: z.string().exactOptional(),
    assignee__phone__icontains: z.string().exactOptional(),
    assignee__phone__iregex: z.string().exactOptional(),
    assignee__phone__isnull: z.string().exactOptional(),
    assignee__phone__istartswith: z.string().exactOptional(),
    assignee__phone__search: z.string().exactOptional(),
    assignee_id: z.string().exactOptional(),
    assignee_id__in: z.string().exactOptional(),
    assignee_id__isnull: z.string().exactOptional(),
    assignee_proximity: z.enum(['away', 'near']).exactOptional(),
    assignee_proximity__in: z.string().exactOptional(),
    barcodes__contained_by: z.string().exactOptional(),
    barcodes__contains: z.string().exactOptional(),
    barcodes__isnull: z.stringbool().exactOptional(),
    barcodes__overlap: z.string().exactOptional(),
    cancelled_at__date: z.iso.date().exactOptional(),
    cancelled_at__date_or_isnull: z.iso.date().exactOptional(),
    cancelled_at__gt: z.string().exactOptional(),
    cancelled_at__gt_or_isnull: z.string().exactOptional(),
    cancelled_at__gte: z.string().exactOptional(),
    cancelled_at__gte_or_isnull: z.string().exactOptional(),
    cancelled_at__lt: z.string().exactOptional(),
    cancelled_at__lt_or_isnull: z.string().exactOptional(),
    cancelled_at__lte: z.string().exactOptional(),
    cancelled_at__lte_or_isnull: z.string().exactOptional(),
    category: z.enum(['assignment', 'pick_up', 'drop_off', 'warehouse']).exactOptional(),
    category__in: z.string().exactOptional(),
    complete_after__date: z.iso.date().exactOptional(),
    complete_after__date_or_isnull: z.iso.date().exactOptional(),
    complete_after__gt: z.string().exactOptional(),
    complete_after__gt_or_isnull: z.string().exactOptional(),
    complete_after__gte: z.string().exactOptional(),
    complete_after__gte_or_isnull: z.string().exactOptional(),
    complete_after__lt: z.string().exactOptional(),
    complete_after__lt_or_isnull: z.string().exactOptional(),
    complete_after__lte: z.string().exactOptional(),
    complete_after__lte_or_isnull: z.string().exactOptional(),
    complete_before__date: z.iso.date().exactOptional(),
    complete_before__date_or_isnull: z.iso.date().exactOptional(),
    complete_before__gt: z.string().exactOptional(),
    complete_before__gt_or_isnull: z.string().exactOptional(),
    complete_before__gte: z.string().exactOptional(),
    complete_before__gte_or_isnull: z.string().exactOptional(),
    complete_before__lt: z.string().exactOptional(),
    complete_before__lt_or_isnull: z.string().exactOptional(),
    complete_before__lte: z.string().exactOptional(),
    complete_before__lte_or_isnull: z.string().exactOptional(),
    completed_at__date: z.iso.date().exactOptional(),
    completed_at__date_or_isnull: z.iso.date().exactOptional(),
    completed_at__gt: z.string().exactOptional(),
    completed_at__gt_or_isnull: z.string().exactOptional(),
    completed_at__gte: z.string().exactOptional(),
    completed_at__gte_or_isnull: z.string().exactOptional(),
    completed_at__lt: z.string().exactOptional(),
    completed_at__lt_or_isnull: z.string().exactOptional(),
    completed_at__lte: z.string().exactOptional(),
    completed_at__lte_or_isnull: z.string().exactOptional(),
    contact__company__icontains: z.string().exactOptional(),
    contact__company__in: z.string().exactOptional(),
    contact__company__iregex: z.string().exactOptional(),
    contact__company__istartswith: z.string().exactOptional(),
    contact__company__search: z.string().exactOptional(),
    contact__email: z.string().exactOptional(),
    contact__email__icontains: z.string().exactOptional(),
    contact__email__in: z.string().exactOptional(),
    contact__email__iregex: z.string().exactOptional(),
    contact__email__istartswith: z.string().exactOptional(),
    contact__email__search: z.string().exactOptional(),
    contact__emails__contained_by: z.string().exactOptional(),
    contact__emails__contains: z.string().exactOptional(),
    contact__emails__isnull: z.stringbool().exactOptional(),
    contact__emails__overlap: z.string().exactOptional(),
    contact__name: z.string().exactOptional(),
    contact__name__icontains: z.string().exactOptional(),
    contact__name__in: z.string().exactOptional(),
    contact__name__iregex: z.string().exactOptional(),
    contact__name__istartswith: z.string().exactOptional(),
    contact__name__search: z.string().exactOptional(),
    contact__notes: z.string().exactOptional(),
    contact__notes__icontains: z.string().exactOptional(),
    contact__notes__in: z.string().exactOptional(),
    contact__notes__iregex: z.string().exactOptional(),
    contact__notes__istartswith: z.string().exactOptional(),
    contact__notes__search: z.string().exactOptional(),
    contact__phone: z.string().exactOptional(),
    contact__phone__icontains: z.string().exactOptional(),
    contact__phone__in: z.string().exactOptional(),
    contact__phone__iregex: z.string().exactOptional(),
    contact__phone__istartswith: z.string().exactOptional(),
    contact__phone__search: z.string().exactOptional(),
    contact__phones__contained_by: z.string().exactOptional(),
    contact__phones__contains: z.string().exactOptional(),
    contact__phones__isnull: z.stringbool().exactOptional(),
    contact__phones__overlap: z.string().exactOptional(),
    contact_data: z.string().exactOptional(),
    contact_id: z.string().exactOptional(),
    contact_id__in: z.string().exactOptional(),
    contact_id__isnull: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    created_by: z.string().exactOptional(),
    created_by__in: z.string().exactOptional(),
    created_by__isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    description: z.string().exactOptional(),
    description__icontains: z.string().exactOptional(),
    description__iregex: z.string().exactOptional(),
    description__istartswith: z.string().exactOptional(),
    description__search: z.string().exactOptional(),
    duration: z.string().exactOptional(),
    duration__gt: z.string().exactOptional(),
    duration__gte: z.string().exactOptional(),
    duration__lt: z.string().exactOptional(),
    duration__lte: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    external_id__icontains: z.string().exactOptional(),
    external_id__in: z.string().exactOptional(),
    external_id__iregex: z.string().exactOptional(),
    external_id__isnull: z.string().exactOptional(),
    external_id__istartswith: z.string().exactOptional(),
    external_id__search: z.string().exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
    id: z.string().exactOptional(),
    id__in: z.string().exactOptional(),
    is_optimal: z.string().exactOptional(),
    is_optimal__isnull: z.string().exactOptional(),
    metadata__accepted_distance: z.string().exactOptional(),
    metadata__accepted_distance__gt: z.string().exactOptional(),
    metadata__accepted_distance__gte: z.string().exactOptional(),
    metadata__accepted_distance__lt: z.string().exactOptional(),
    metadata__accepted_distance__lte: z.string().exactOptional(),
    metadata__accepted_duration: z.string().exactOptional(),
    metadata__accepted_duration__gt: z.string().exactOptional(),
    metadata__accepted_duration__gte: z.string().exactOptional(),
    metadata__accepted_duration__lt: z.string().exactOptional(),
    metadata__accepted_duration__lte: z.string().exactOptional(),
    metadata__active_distance: z.string().exactOptional(),
    metadata__active_distance__gt: z.string().exactOptional(),
    metadata__active_distance__gte: z.string().exactOptional(),
    metadata__active_distance__lt: z.string().exactOptional(),
    metadata__active_distance__lte: z.string().exactOptional(),
    metadata__active_duration: z.string().exactOptional(),
    metadata__active_duration__gt: z.string().exactOptional(),
    metadata__active_duration__gte: z.string().exactOptional(),
    metadata__active_duration__lt: z.string().exactOptional(),
    metadata__active_duration__lte: z.string().exactOptional(),
    metadata__assigned_distance: z.string().exactOptional(),
    metadata__assigned_distance__gt: z.string().exactOptional(),
    metadata__assigned_distance__gte: z.string().exactOptional(),
    metadata__assigned_distance__lt: z.string().exactOptional(),
    metadata__assigned_distance__lte: z.string().exactOptional(),
    metadata__assigned_duration: z.string().exactOptional(),
    metadata__assigned_duration__gt: z.string().exactOptional(),
    metadata__assigned_duration__gte: z.string().exactOptional(),
    metadata__assigned_duration__lt: z.string().exactOptional(),
    metadata__assigned_duration__lte: z.string().exactOptional(),
    metadata__cancelled_distance: z.string().exactOptional(),
    metadata__cancelled_distance__gt: z.string().exactOptional(),
    metadata__cancelled_distance__gte: z.string().exactOptional(),
    metadata__cancelled_distance__lt: z.string().exactOptional(),
    metadata__cancelled_distance__lte: z.string().exactOptional(),
    metadata__cancelled_duration: z.string().exactOptional(),
    metadata__cancelled_duration__gt: z.string().exactOptional(),
    metadata__cancelled_duration__gte: z.string().exactOptional(),
    metadata__cancelled_duration__lt: z.string().exactOptional(),
    metadata__cancelled_duration__lte: z.string().exactOptional(),
    metadata__completed_distance: z.string().exactOptional(),
    metadata__completed_distance__gt: z.string().exactOptional(),
    metadata__completed_distance__gte: z.string().exactOptional(),
    metadata__completed_distance__lt: z.string().exactOptional(),
    metadata__completed_distance__lte: z.string().exactOptional(),
    metadata__completed_duration: z.string().exactOptional(),
    metadata__completed_duration__gt: z.string().exactOptional(),
    metadata__completed_duration__gte: z.string().exactOptional(),
    metadata__completed_duration__lt: z.string().exactOptional(),
    metadata__completed_duration__lte: z.string().exactOptional(),
    metadata__documents_count: z.string().exactOptional(),
    metadata__documents_count__gt: z.string().exactOptional(),
    metadata__documents_count__gte: z.string().exactOptional(),
    metadata__documents_count__lt: z.string().exactOptional(),
    metadata__documents_count__lte: z.string().exactOptional(),
    metadata__events_count: z.string().exactOptional(),
    metadata__events_count__gt: z.string().exactOptional(),
    metadata__events_count__gte: z.string().exactOptional(),
    metadata__events_count__lt: z.string().exactOptional(),
    metadata__events_count__lte: z.string().exactOptional(),
    metadata__failed_distance: z.string().exactOptional(),
    metadata__failed_distance__gt: z.string().exactOptional(),
    metadata__failed_distance__gte: z.string().exactOptional(),
    metadata__failed_distance__lt: z.string().exactOptional(),
    metadata__failed_distance__lte: z.string().exactOptional(),
    metadata__failed_duration: z.string().exactOptional(),
    metadata__failed_duration__gt: z.string().exactOptional(),
    metadata__failed_duration__gte: z.string().exactOptional(),
    metadata__failed_duration__lt: z.string().exactOptional(),
    metadata__failed_duration__lte: z.string().exactOptional(),
    metadata__forms_completed_count: z.string().exactOptional(),
    metadata__forms_completed_count__gt: z.string().exactOptional(),
    metadata__forms_completed_count__gte: z.string().exactOptional(),
    metadata__forms_completed_count__lt: z.string().exactOptional(),
    metadata__forms_completed_count__lte: z.string().exactOptional(),
    metadata__forms_count: z.string().exactOptional(),
    metadata__forms_count__gt: z.string().exactOptional(),
    metadata__forms_count__gte: z.string().exactOptional(),
    metadata__forms_count__lt: z.string().exactOptional(),
    metadata__forms_count__lte: z.string().exactOptional(),
    metadata__last_accepted_at__date: z.iso.date().exactOptional(),
    metadata__last_accepted_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_accepted_at__gt: z.string().exactOptional(),
    metadata__last_accepted_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__gte: z.string().exactOptional(),
    metadata__last_accepted_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__lt: z.string().exactOptional(),
    metadata__last_accepted_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__lte: z.string().exactOptional(),
    metadata__last_accepted_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__date: z.iso.date().exactOptional(),
    metadata__last_active_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_active_at__gt: z.string().exactOptional(),
    metadata__last_active_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__gte: z.string().exactOptional(),
    metadata__last_active_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__lt: z.string().exactOptional(),
    metadata__last_active_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__lte: z.string().exactOptional(),
    metadata__last_active_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__date: z.iso.date().exactOptional(),
    metadata__last_assigned_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_assigned_at__gt: z.string().exactOptional(),
    metadata__last_assigned_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__gte: z.string().exactOptional(),
    metadata__last_assigned_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__lt: z.string().exactOptional(),
    metadata__last_assigned_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__lte: z.string().exactOptional(),
    metadata__last_assigned_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__date: z.iso.date().exactOptional(),
    metadata__last_cancelled_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_cancelled_at__gt: z.string().exactOptional(),
    metadata__last_cancelled_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__gte: z.string().exactOptional(),
    metadata__last_cancelled_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__lt: z.string().exactOptional(),
    metadata__last_cancelled_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__lte: z.string().exactOptional(),
    metadata__last_cancelled_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__date: z.iso.date().exactOptional(),
    metadata__last_completed_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_completed_at__gt: z.string().exactOptional(),
    metadata__last_completed_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__gte: z.string().exactOptional(),
    metadata__last_completed_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__lt: z.string().exactOptional(),
    metadata__last_completed_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__lte: z.string().exactOptional(),
    metadata__last_completed_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__date: z.iso.date().exactOptional(),
    metadata__last_failed_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_failed_at__gt: z.string().exactOptional(),
    metadata__last_failed_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__gte: z.string().exactOptional(),
    metadata__last_failed_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__lt: z.string().exactOptional(),
    metadata__last_failed_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__lte: z.string().exactOptional(),
    metadata__last_failed_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__date: z.iso.date().exactOptional(),
    metadata__last_transit_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_transit_at__gt: z.string().exactOptional(),
    metadata__last_transit_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__gte: z.string().exactOptional(),
    metadata__last_transit_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__lt: z.string().exactOptional(),
    metadata__last_transit_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__lte: z.string().exactOptional(),
    metadata__last_transit_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__date: z.iso.date().exactOptional(),
    metadata__last_unassigned_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_unassigned_at__gt: z.string().exactOptional(),
    metadata__last_unassigned_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__gte: z.string().exactOptional(),
    metadata__last_unassigned_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__lt: z.string().exactOptional(),
    metadata__last_unassigned_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__lte: z.string().exactOptional(),
    metadata__last_unassigned_at__lte_or_isnull: z.string().exactOptional(),
    metadata__signatures_count: z.string().exactOptional(),
    metadata__signatures_count__gt: z.string().exactOptional(),
    metadata__signatures_count__gte: z.string().exactOptional(),
    metadata__signatures_count__lt: z.string().exactOptional(),
    metadata__signatures_count__lte: z.string().exactOptional(),
    metadata__task_event_notes_count: z.string().exactOptional(),
    metadata__task_event_notes_count__gt: z.string().exactOptional(),
    metadata__task_event_notes_count__gte: z.string().exactOptional(),
    metadata__task_event_notes_count__lt: z.string().exactOptional(),
    metadata__task_event_notes_count__lte: z.string().exactOptional(),
    metadata__transit_distance: z.string().exactOptional(),
    metadata__transit_distance__gt: z.string().exactOptional(),
    metadata__transit_distance__gte: z.string().exactOptional(),
    metadata__transit_distance__lt: z.string().exactOptional(),
    metadata__transit_distance__lte: z.string().exactOptional(),
    metadata__transit_duration: z.string().exactOptional(),
    metadata__transit_duration__gt: z.string().exactOptional(),
    metadata__transit_duration__gte: z.string().exactOptional(),
    metadata__transit_duration__lt: z.string().exactOptional(),
    metadata__transit_duration__lte: z.string().exactOptional(),
    metadata__unassigned_distance: z.string().exactOptional(),
    metadata__unassigned_distance__gt: z.string().exactOptional(),
    metadata__unassigned_distance__gte: z.string().exactOptional(),
    metadata__unassigned_distance__lt: z.string().exactOptional(),
    metadata__unassigned_distance__lte: z.string().exactOptional(),
    metadata__unassigned_duration: z.string().exactOptional(),
    metadata__unassigned_duration__gt: z.string().exactOptional(),
    metadata__unassigned_duration__gte: z.string().exactOptional(),
    metadata__unassigned_duration__lt: z.string().exactOptional(),
    metadata__unassigned_duration__lte: z.string().exactOptional(),
    'metafields__namespace:key': z.string().exactOptional(),
    order: z.uuid().exactOptional(),
    order__auto_assign: z.string().exactOptional(),
    order__created_at__date: z.iso.date().exactOptional(),
    order__created_at__date_or_isnull: z.iso.date().exactOptional(),
    order__created_at__gt: z.string().exactOptional(),
    order__created_at__gt_or_isnull: z.string().exactOptional(),
    order__created_at__gte: z.string().exactOptional(),
    order__created_at__gte_or_isnull: z.string().exactOptional(),
    order__created_at__lt: z.string().exactOptional(),
    order__created_at__lt_or_isnull: z.string().exactOptional(),
    order__created_at__lte: z.string().exactOptional(),
    order__created_at__lte_or_isnull: z.string().exactOptional(),
    order__created_by: z.string().exactOptional(),
    order__created_by__in: z.string().exactOptional(),
    order__created_by__isnull: z.string().exactOptional(),
    order__external_id: z.string().exactOptional(),
    order__external_id__icontains: z.string().exactOptional(),
    order__external_id__in: z.string().exactOptional(),
    order__external_id__iregex: z.string().exactOptional(),
    order__external_id__isnull: z.string().exactOptional(),
    order__external_id__istartswith: z.string().exactOptional(),
    order__external_id__search: z.string().exactOptional(),
    order__in: z.string().exactOptional(),
    order__orderer: z.string().exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
    order__reference: z.string().exactOptional(),
    order__reference__icontains: z.string().exactOptional(),
    order__reference__in: z.string().exactOptional(),
    order__reference__iregex: z.string().exactOptional(),
    order__reference__istartswith: z.string().exactOptional(),
    order__reference__search: z.string().exactOptional(),
    order_id: z.string().exactOptional(),
    order_id__in: z.string().exactOptional(),
    order_id__isnull: z.string().exactOptional(),
    orderer: z.uuid().exactOptional(),
    orderer__id: z.string().exactOptional(),
    orderer__id__in: z.string().exactOptional(),
    orderer__id__isnull: z.string().exactOptional(),
    orderer__in: z.string().exactOptional(),
    orderer__name: z.string().exactOptional(),
    orderer__name__icontains: z.string().exactOptional(),
    orderer_id: z.string().exactOptional(),
    orderer_id__in: z.string().exactOptional(),
    orderer_id__isnull: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    owner_id: z.string().exactOptional(),
    owner_id__in: z.string().exactOptional(),
    owner_id__isnull: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    position__date: z.iso.date().exactOptional(),
    position__date_or_isnull: z.iso.date().exactOptional(),
    position__gt: z.string().exactOptional(),
    position__gt_or_isnull: z.string().exactOptional(),
    position__gte: z.string().exactOptional(),
    position__gte_or_isnull: z.string().exactOptional(),
    position__lt: z.string().exactOptional(),
    position__lt_or_isnull: z.string().exactOptional(),
    position__lte: z.string().exactOptional(),
    position__lte_or_isnull: z.string().exactOptional(),
    previous_assignees__contained_by: z.string().exactOptional(),
    previous_assignees__contains: z.string().exactOptional(),
    previous_assignees__isnull: z.stringbool().exactOptional(),
    previous_assignees__overlap: z.string().exactOptional(),
    priority: z.string().exactOptional(),
    priority__gt: z.string().exactOptional(),
    priority__gte: z.string().exactOptional(),
    priority__in: z.string().exactOptional(),
    priority__lt: z.string().exactOptional(),
    priority__lte: z.string().exactOptional(),
    receiver: z.uuid().exactOptional(),
    receiver__in: z.string().exactOptional(),
    receiver_id: z.string().exactOptional(),
    receiver_id__in: z.string().exactOptional(),
    receiver_id__isnull: z.string().exactOptional(),
    reference: z.string().exactOptional(),
    reference__icontains: z.string().exactOptional(),
    reference__in: z.string().exactOptional(),
    reference__iregex: z.string().exactOptional(),
    reference__istartswith: z.string().exactOptional(),
    reference__search: z.string().exactOptional(),
    route: z.uuid().exactOptional(),
    route__in: z.string().exactOptional(),
    route_id: z.string().exactOptional(),
    route_id__in: z.string().exactOptional(),
    route_id__isnull: z.string().exactOptional(),
    scheduled_time__date: z.iso.date().exactOptional(),
    scheduled_time__date_or_isnull: z.iso.date().exactOptional(),
    scheduled_time__gt: z.string().exactOptional(),
    scheduled_time__gt_or_isnull: z.string().exactOptional(),
    scheduled_time__gte: z.string().exactOptional(),
    scheduled_time__gte_or_isnull: z.string().exactOptional(),
    scheduled_time__lt: z.string().exactOptional(),
    scheduled_time__lt_or_isnull: z.string().exactOptional(),
    scheduled_time__lte: z.string().exactOptional(),
    scheduled_time__lte_or_isnull: z.string().exactOptional(),
    search: z.string().exactOptional(),
    size__contained_by: z.string().exactOptional(),
    size__contains: z.string().exactOptional(),
    size__isnull: z.stringbool().exactOptional(),
    size__overlap: z.string().exactOptional(),
    state: z
      .enum([
        'unassigned',
        'assigned',
        'accepted',
        'transit',
        'active',
        'completed',
        'failed',
        'cancelled',
      ])
      .exactOptional(),
    state__in: z.string().exactOptional(),
    state__in_or_isnull: z.string().exactOptional(),
    state__not_in: z.string().exactOptional(),
    state__not_in_or_isnull: z.string().exactOptional(),
    task_import: z.uuid().exactOptional(),
    task_import__in: z.string().exactOptional(),
    unassignee_id: z.string().exactOptional(),
    unassignee_id__in: z.string().exactOptional(),
    unassignee_id__isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    updated_at_delay_latest: z.stringbool().exactOptional(),
  }),
})

export const getSignaturesIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    created_by: z.uuid().exactOptional(),
    created_by__in: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    filename__icontains: z.string().exactOptional(),
    filename__iexact: z.string().exactOptional(),
    filename__iregex: z.string().exactOptional(),
    filename__istartswith: z.string().exactOptional(),
    filename__search: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    mimetype: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    source: z.enum(['web', 'mobile', 'integration']).exactOptional(),
    task: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postSignaturesIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.url().meta({ readOnly: true }),
    documents: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .exactOptional(),
    file: z.url().meta({ readOnly: true }),
    file_name: z.string().meta({ readOnly: true }),
    file_upload: z.url().meta({ writeOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    location: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            coordinates: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(2),
            ),
            type: LocationTypeEnumSchema,
          })
          .nullable(),
      )
      .exactOptional(),
    mimetype: z.string().meta({ readOnly: true }),
    signer: z.object({
      company: z.string().max(200).exactOptional(),
      emails: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(100)),
        )
        .exactOptional(),
      name: z.string().max(200).exactOptional(),
      notes: z.string().exactOptional(),
      phones: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(100)),
        )
        .exactOptional(),
    }),
    source: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            SourceEnumSchema,
            BlankEnumSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
          ])
          .nullable(),
      )
      .exactOptional(),
    task: z.url(),
    thumbnail: z.url().meta({ readOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: SignatureSchema,
})

export const postSignaturesBatchDeleteIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    signatures: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.url()),
    ),
  }),
  json: SignatureDeleteActionSchema,
})

export const getSignaturesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const deleteSignaturesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getSmsIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    alphanumeric_sender_id: z.string().exactOptional(),
    alphanumeric_sender_id__icontains: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    failed_at__date: z.iso.date().exactOptional(),
    failed_at__date_or_isnull: z.iso.date().exactOptional(),
    failed_at__gt: z.string().exactOptional(),
    failed_at__gt_or_isnull: z.string().exactOptional(),
    failed_at__gte: z.string().exactOptional(),
    failed_at__gte_or_isnull: z.string().exactOptional(),
    failed_at__lt: z.string().exactOptional(),
    failed_at__lt_or_isnull: z.string().exactOptional(),
    failed_at__lte: z.string().exactOptional(),
    failed_at__lte_or_isnull: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    id: z.string().exactOptional(),
    message: z.string().exactOptional(),
    message__icontains: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    phone: z.string().exactOptional(),
    phone__icontains: z.string().exactOptional(),
    price: z.string().exactOptional(),
    price__gt: z.string().exactOptional(),
    price__gte: z.string().exactOptional(),
    price__lt: z.string().exactOptional(),
    price__lte: z.string().exactOptional(),
    provider: z.enum(['twilio', 'smsapi']).exactOptional(),
    provider__in: z.string().exactOptional(),
    received_at__date: z.iso.date().exactOptional(),
    received_at__date_or_isnull: z.iso.date().exactOptional(),
    received_at__gt: z.string().exactOptional(),
    received_at__gt_or_isnull: z.string().exactOptional(),
    received_at__gte: z.string().exactOptional(),
    received_at__gte_or_isnull: z.string().exactOptional(),
    received_at__lt: z.string().exactOptional(),
    received_at__lt_or_isnull: z.string().exactOptional(),
    received_at__lte: z.string().exactOptional(),
    received_at__lte_or_isnull: z.string().exactOptional(),
    search: z.string().exactOptional(),
    segments_count: z.string().exactOptional(),
    segments_count__gt: z.string().exactOptional(),
    segments_count__gte: z.string().exactOptional(),
    segments_count__lt: z.string().exactOptional(),
    segments_count__lte: z.string().exactOptional(),
    sent_at__date: z.iso.date().exactOptional(),
    sent_at__date_or_isnull: z.iso.date().exactOptional(),
    sent_at__gt: z.string().exactOptional(),
    sent_at__gt_or_isnull: z.string().exactOptional(),
    sent_at__gte: z.string().exactOptional(),
    sent_at__gte_or_isnull: z.string().exactOptional(),
    sent_at__lt: z.string().exactOptional(),
    sent_at__lt_or_isnull: z.string().exactOptional(),
    sent_at__lte: z.string().exactOptional(),
    sent_at__lte_or_isnull: z.string().exactOptional(),
    state: z.enum(['queued', 'over_quota', 'sent', 'failed', 'received']).exactOptional(),
    state__in: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postSmsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    alphanumeric_sender_id: z.string().max(20).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    error: z.string().nullable().exactOptional(),
    external_id: z.string().max(34).exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string().nullable().exactOptional(),
    notification: z.url().meta({ readOnly: true }),
    phone: z.string().max(128),
    received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    segments_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-2147483648).max(2147483647),
      )
      .exactOptional(),
    sender: z.url().meta({ readOnly: true }),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: EmailStateEnumSchema.meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: SMSSchema,
})

export const getSmsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putSmsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    alphanumeric_sender_id: z.string().max(20).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    error: z.string().nullable().exactOptional(),
    external_id: z.string().max(34).exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string().nullable().exactOptional(),
    notification: z.url().meta({ readOnly: true }),
    phone: z.string().max(128),
    received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    segments_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-2147483648).max(2147483647),
      )
      .exactOptional(),
    sender: z.url().meta({ readOnly: true }),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: EmailStateEnumSchema.meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: SMSSchema,
})

export const deleteSmsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchSmsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    alphanumeric_sender_id: z.string().max(20).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    error: z.string().nullable().exactOptional(),
    external_id: z.string().max(34).exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    message: z.string().nullable().exactOptional(),
    notification: z.url().meta({ readOnly: true }).exactOptional(),
    phone: z.string().max(128).exactOptional(),
    received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    segments_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-2147483648).max(2147483647),
      )
      .exactOptional(),
    sender: z.url().meta({ readOnly: true }).exactOptional(),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    state: EmailStateEnumSchema.meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedSMSSchema,
})

export const postSmsIdResendIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    alphanumeric_sender_id: z.string().max(20).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    error: z.string().nullable().exactOptional(),
    external_id: z.string().max(34).exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    message: z.string().nullable().exactOptional(),
    notification: z.url().meta({ readOnly: true }),
    phone: z.string().max(128),
    received_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    segments_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(-2147483648).max(2147483647),
      )
      .exactOptional(),
    sender: z.url().meta({ readOnly: true }),
    sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: EmailStateEnumSchema.meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: SMSSchema,
})

export const getTaskAddressFeaturesIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    assignee: z.string().exactOptional(),
    category: z.enum(['assignment', 'pick_up', 'drop_off', 'warehouse']).exactOptional(),
    complete_after__date: z.iso.date().exactOptional(),
    complete_after__date_or_isnull: z.iso.date().exactOptional(),
    complete_after__gt: z.string().exactOptional(),
    complete_after__gt_or_isnull: z.string().exactOptional(),
    complete_after__gte: z.string().exactOptional(),
    complete_after__gte_or_isnull: z.string().exactOptional(),
    complete_after__lt: z.string().exactOptional(),
    complete_after__lt_or_isnull: z.string().exactOptional(),
    complete_after__lte: z.string().exactOptional(),
    complete_after__lte_or_isnull: z.string().exactOptional(),
    complete_before__date: z.iso.date().exactOptional(),
    complete_before__date_or_isnull: z.iso.date().exactOptional(),
    complete_before__gt: z.string().exactOptional(),
    complete_before__gt_or_isnull: z.string().exactOptional(),
    complete_before__gte: z.string().exactOptional(),
    complete_before__gte_or_isnull: z.string().exactOptional(),
    complete_before__lt: z.string().exactOptional(),
    complete_before__lt_or_isnull: z.string().exactOptional(),
    complete_before__lte: z.string().exactOptional(),
    complete_before__lte_or_isnull: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    owner: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    position__date: z.iso.date().exactOptional(),
    position__date_or_isnull: z.iso.date().exactOptional(),
    position__gt: z.string().exactOptional(),
    position__gt_or_isnull: z.string().exactOptional(),
    position__gte: z.string().exactOptional(),
    position__gte_or_isnull: z.string().exactOptional(),
    position__lt: z.string().exactOptional(),
    position__lt_or_isnull: z.string().exactOptional(),
    position__lte: z.string().exactOptional(),
    position__lte_or_isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const getTaskAddressFeaturesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getTaskCommandsIndexHandler = defineHandler({
  query: z.object({
    accepted_at__date: z.iso.date().exactOptional(),
    accepted_at__date_or_isnull: z.iso.date().exactOptional(),
    accepted_at__gt: z.string().exactOptional(),
    accepted_at__gt_or_isnull: z.string().exactOptional(),
    accepted_at__gte: z.string().exactOptional(),
    accepted_at__gte_or_isnull: z.string().exactOptional(),
    accepted_at__lt: z.string().exactOptional(),
    accepted_at__lt_or_isnull: z.string().exactOptional(),
    accepted_at__lte: z.string().exactOptional(),
    accepted_at__lte_or_isnull: z.string().exactOptional(),
    action: z
      .enum([
        'update',
        'reassign',
        'assign',
        'accept',
        'unaccept',
        'reject',
        'unassign',
        'transit',
        'activate',
        'complete',
        'fail',
        'cancel',
        'assignee_near',
        'assignee_away',
      ])
      .exactOptional(),
    assignee: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    rejected_at__date: z.iso.date().exactOptional(),
    rejected_at__date_or_isnull: z.iso.date().exactOptional(),
    rejected_at__gt: z.string().exactOptional(),
    rejected_at__gt_or_isnull: z.string().exactOptional(),
    rejected_at__gte: z.string().exactOptional(),
    rejected_at__gte_or_isnull: z.string().exactOptional(),
    rejected_at__lt: z.string().exactOptional(),
    rejected_at__lt_or_isnull: z.string().exactOptional(),
    rejected_at__lte: z.string().exactOptional(),
    rejected_at__lte_or_isnull: z.string().exactOptional(),
    state: z.enum(['pending', 'accepted', 'rejected']).exactOptional(),
    task: z.string().exactOptional(),
    task__account: z.string().exactOptional(),
    time: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
})

export const postTaskCommandsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    accepted_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    account: z.url().meta({ readOnly: true }),
    action: ActionEnumSchema,
    assignee: z.url().nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    error_message: z.string().exactOptional(),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    location: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            coordinates: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(2),
            ),
            type: LocationTypeEnumSchema,
          })
          .nullable(),
      )
      .exactOptional(),
    notes: z.string().meta({ description: 'Task command notes' }).exactOptional(),
    rejected_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    state: TaskCommandStateEnumSchema.exactOptional(),
    task: z.url(),
    task_data: z
      .object({
        address: z
          .object({
            apartment_number: z.string().max(100).nullable().exactOptional(),
            city: z.string().max(100).exactOptional(),
            country: z.string().max(100).exactOptional(),
            country_code: z.string().max(2).exactOptional(),
            formatted_address: z.string().max(250).exactOptional(),
            geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            google_place_id: z.string().max(250).exactOptional(),
            house_number: z.string().max(100).exactOptional(),
            location: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({
                    coordinates: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z
                        .array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        )
                        .length(2),
                    ),
                    type: LocationTypeEnumSchema,
                  })
                  .nullable(),
              )
              .exactOptional(),
            point_of_interest: z.string().max(100).exactOptional(),
            postal_code: z.string().max(100).exactOptional(),
            raw_address: z.string().max(250).exactOptional(),
            state: z.string().max(100).exactOptional(),
            street: z.string().max(200).exactOptional(),
          })
          .exactOptional(),
        metafields: z.record(z.string(), z.any()).exactOptional(),
        position: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(253402300799),
          )
          .exactOptional(),
        scheduled_time: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    time: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    user: z.url().meta({ readOnly: true }),
  }),
  json: TaskCommandSchema,
})

export const getTaskCommandsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putTaskCommandsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    accepted_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    account: z.url().meta({ readOnly: true }),
    action: ActionEnumSchema,
    assignee: z.url().nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    error_message: z.string().exactOptional(),
    external_id: z.string().max(100).nullable().exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    location: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            coordinates: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(2),
            ),
            type: LocationTypeEnumSchema,
          })
          .nullable(),
      )
      .exactOptional(),
    notes: z.string().meta({ description: 'Task command notes' }).exactOptional(),
    rejected_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    state: TaskCommandStateEnumSchema.exactOptional(),
    task: z.url(),
    task_data: z
      .object({
        address: z
          .object({
            apartment_number: z.string().max(100).nullable().exactOptional(),
            city: z.string().max(100).exactOptional(),
            country: z.string().max(100).exactOptional(),
            country_code: z.string().max(2).exactOptional(),
            formatted_address: z.string().max(250).exactOptional(),
            geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
            google_place_id: z.string().max(250).exactOptional(),
            house_number: z.string().max(100).exactOptional(),
            location: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({
                    coordinates: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z
                        .array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        )
                        .length(2),
                    ),
                    type: LocationTypeEnumSchema,
                  })
                  .nullable(),
              )
              .exactOptional(),
            point_of_interest: z.string().max(100).exactOptional(),
            postal_code: z.string().max(100).exactOptional(),
            raw_address: z.string().max(250).exactOptional(),
            state: z.string().max(100).exactOptional(),
            street: z.string().max(200).exactOptional(),
          })
          .exactOptional(),
        metafields: z.record(z.string(), z.any()).exactOptional(),
        position: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(253402300799),
          )
          .exactOptional(),
        scheduled_time: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    time: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    user: z.url().meta({ readOnly: true }),
  }),
  json: TaskCommandSchema,
})

export const getTaskEventTracksIndexHandler = defineHandler({
  query: z.object({
    assignee: z.uuid().exactOptional(),
    assignee__in: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    event: z
      .enum([
        'create',
        'assign',
        'unassign',
        'reject',
        'accept',
        'unaccept',
        'transit',
        'activate',
        'complete',
        'fail',
        'cancel',
        'assignee_near',
        'assignee_away',
        'updated',
      ])
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    from_state: z
      .enum([
        'unassigned',
        'assigned',
        'accepted',
        'transit',
        'active',
        'completed',
        'failed',
        'cancelled',
        'away',
        'near',
      ])
      .exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    task: z.uuid().exactOptional(),
    task__in: z.string().exactOptional(),
    to_state: z
      .enum([
        'unassigned',
        'assigned',
        'accepted',
        'transit',
        'active',
        'completed',
        'failed',
        'cancelled',
        'away',
        'near',
      ])
      .exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    user: z.uuid().exactOptional(),
    user__in: z.string().exactOptional(),
  }),
})

export const getTaskEventTracksIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getTaskEventsIndexHandler = defineHandler({
  query: z.object({
    assignee: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    event: z
      .enum([
        'create',
        'assign',
        'unassign',
        'reject',
        'accept',
        'unaccept',
        'transit',
        'activate',
        'complete',
        'fail',
        'cancel',
        'assignee_near',
        'assignee_away',
        'updated',
      ])
      .exactOptional(),
    event__in: z.string().exactOptional(),
    field: z.enum(['', 'state', 'assignee_proximity']).exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    from_state: z
      .enum([
        'unassigned',
        'assigned',
        'accepted',
        'transit',
        'active',
        'completed',
        'failed',
        'cancelled',
        'away',
        'near',
      ])
      .exactOptional(),
    from_state__in: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    task: z.string().exactOptional(),
    task__account: z.string().exactOptional(),
    to_state: z
      .enum([
        'unassigned',
        'assigned',
        'accepted',
        'transit',
        'active',
        'completed',
        'failed',
        'cancelled',
        'away',
        'near',
      ])
      .exactOptional(),
    to_state__in: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
})

export const getTaskEventsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getTaskExportsIndexHandler = defineHandler({
  query: z.object({
    account: z.uuid().exactOptional(),
    account__in: z.string().exactOptional(),
    address__apartment_number: z.string().exactOptional(),
    address__apartment_number__icontains: z.string().exactOptional(),
    address__apartment_number__in: z.string().exactOptional(),
    address__apartment_number__iregex: z.string().exactOptional(),
    address__apartment_number__istartswith: z.string().exactOptional(),
    address__apartment_number__search: z.string().exactOptional(),
    address__city: z.string().exactOptional(),
    address__city__icontains: z.string().exactOptional(),
    address__city__in: z.string().exactOptional(),
    address__city__iregex: z.string().exactOptional(),
    address__city__istartswith: z.string().exactOptional(),
    address__city__search: z.string().exactOptional(),
    address__country: z.string().exactOptional(),
    address__country__icontains: z.string().exactOptional(),
    address__country__in: z.string().exactOptional(),
    address__country__iregex: z.string().exactOptional(),
    address__country__istartswith: z.string().exactOptional(),
    address__country__search: z.string().exactOptional(),
    address__country_code: z.string().exactOptional(),
    address__country_code__icontains: z.string().exactOptional(),
    address__country_code__in: z.string().exactOptional(),
    address__country_code__iregex: z.string().exactOptional(),
    address__country_code__istartswith: z.string().exactOptional(),
    address__country_code__search: z.string().exactOptional(),
    address__formatted_address: z.string().exactOptional(),
    address__formatted_address__icontains: z.string().exactOptional(),
    address__formatted_address__in: z.string().exactOptional(),
    address__formatted_address__iregex: z.string().exactOptional(),
    address__formatted_address__istartswith: z.string().exactOptional(),
    address__formatted_address__search: z.string().exactOptional(),
    address__geocode_failed_at__date: z.iso.date().exactOptional(),
    address__geocode_failed_at__date_or_isnull: z.iso.date().exactOptional(),
    address__geocode_failed_at__gt: z.string().exactOptional(),
    address__geocode_failed_at__gt_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__gte: z.string().exactOptional(),
    address__geocode_failed_at__gte_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__lt: z.string().exactOptional(),
    address__geocode_failed_at__lt_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__lte: z.string().exactOptional(),
    address__geocode_failed_at__lte_or_isnull: z.string().exactOptional(),
    address__geocoded_at__date: z.iso.date().exactOptional(),
    address__geocoded_at__date_or_isnull: z.iso.date().exactOptional(),
    address__geocoded_at__gt: z.string().exactOptional(),
    address__geocoded_at__gt_or_isnull: z.string().exactOptional(),
    address__geocoded_at__gte: z.string().exactOptional(),
    address__geocoded_at__gte_or_isnull: z.string().exactOptional(),
    address__geocoded_at__lt: z.string().exactOptional(),
    address__geocoded_at__lt_or_isnull: z.string().exactOptional(),
    address__geocoded_at__lte: z.string().exactOptional(),
    address__geocoded_at__lte_or_isnull: z.string().exactOptional(),
    address__google_place_id: z.string().exactOptional(),
    address__google_place_id__icontains: z.string().exactOptional(),
    address__google_place_id__in: z.string().exactOptional(),
    address__google_place_id__iregex: z.string().exactOptional(),
    address__google_place_id__istartswith: z.string().exactOptional(),
    address__google_place_id__search: z.string().exactOptional(),
    address__house_number: z.string().exactOptional(),
    address__house_number__icontains: z.string().exactOptional(),
    address__house_number__in: z.string().exactOptional(),
    address__house_number__iregex: z.string().exactOptional(),
    address__house_number__istartswith: z.string().exactOptional(),
    address__house_number__search: z.string().exactOptional(),
    address__point_of_interest: z.string().exactOptional(),
    address__point_of_interest__icontains: z.string().exactOptional(),
    address__point_of_interest__in: z.string().exactOptional(),
    address__point_of_interest__iregex: z.string().exactOptional(),
    address__point_of_interest__istartswith: z.string().exactOptional(),
    address__point_of_interest__search: z.string().exactOptional(),
    address__postal_code: z.string().exactOptional(),
    address__postal_code__icontains: z.string().exactOptional(),
    address__postal_code__in: z.string().exactOptional(),
    address__postal_code__iregex: z.string().exactOptional(),
    address__postal_code__istartswith: z.string().exactOptional(),
    address__postal_code__search: z.string().exactOptional(),
    address__raw_address: z.string().exactOptional(),
    address__raw_address__icontains: z.string().exactOptional(),
    address__raw_address__in: z.string().exactOptional(),
    address__raw_address__iregex: z.string().exactOptional(),
    address__raw_address__istartswith: z.string().exactOptional(),
    address__raw_address__search: z.string().exactOptional(),
    address__state: z.string().exactOptional(),
    address__state__icontains: z.string().exactOptional(),
    address__state__in: z.string().exactOptional(),
    address__state__iregex: z.string().exactOptional(),
    address__state__istartswith: z.string().exactOptional(),
    address__state__search: z.string().exactOptional(),
    address__street: z.string().exactOptional(),
    address__street__icontains: z.string().exactOptional(),
    address__street__in: z.string().exactOptional(),
    address__street__iregex: z.string().exactOptional(),
    address__street__istartswith: z.string().exactOptional(),
    address__street__search: z.string().exactOptional(),
    address_data: z.string().exactOptional(),
    address_id: z.string().exactOptional(),
    address_id__in: z.string().exactOptional(),
    address_id__isnull: z.string().exactOptional(),
    assignee: z.uuid().exactOptional(),
    assignee__email: z.string().exactOptional(),
    assignee__email__icontains: z.string().exactOptional(),
    assignee__email__iregex: z.string().exactOptional(),
    assignee__email__isnull: z.string().exactOptional(),
    assignee__email__istartswith: z.string().exactOptional(),
    assignee__email__search: z.string().exactOptional(),
    assignee__first_name: z.string().exactOptional(),
    assignee__first_name__icontains: z.string().exactOptional(),
    assignee__first_name__iregex: z.string().exactOptional(),
    assignee__first_name__isnull: z.string().exactOptional(),
    assignee__first_name__istartswith: z.string().exactOptional(),
    assignee__first_name__search: z.string().exactOptional(),
    assignee__in: z.string().exactOptional(),
    assignee__last_name: z.string().exactOptional(),
    assignee__last_name__icontains: z.string().exactOptional(),
    assignee__last_name__iregex: z.string().exactOptional(),
    assignee__last_name__isnull: z.string().exactOptional(),
    assignee__last_name__istartswith: z.string().exactOptional(),
    assignee__last_name__search: z.string().exactOptional(),
    assignee__phone: z.string().exactOptional(),
    assignee__phone__icontains: z.string().exactOptional(),
    assignee__phone__iregex: z.string().exactOptional(),
    assignee__phone__isnull: z.string().exactOptional(),
    assignee__phone__istartswith: z.string().exactOptional(),
    assignee__phone__search: z.string().exactOptional(),
    assignee_id: z.string().exactOptional(),
    assignee_id__in: z.string().exactOptional(),
    assignee_id__isnull: z.string().exactOptional(),
    assignee_proximity: z.enum(['away', 'near']).exactOptional(),
    assignee_proximity__in: z.string().exactOptional(),
    barcodes__contained_by: z.string().exactOptional(),
    barcodes__contains: z.string().exactOptional(),
    barcodes__isnull: z.stringbool().exactOptional(),
    barcodes__overlap: z.string().exactOptional(),
    cancelled_at__date: z.iso.date().exactOptional(),
    cancelled_at__date_or_isnull: z.iso.date().exactOptional(),
    cancelled_at__gt: z.string().exactOptional(),
    cancelled_at__gt_or_isnull: z.string().exactOptional(),
    cancelled_at__gte: z.string().exactOptional(),
    cancelled_at__gte_or_isnull: z.string().exactOptional(),
    cancelled_at__lt: z.string().exactOptional(),
    cancelled_at__lt_or_isnull: z.string().exactOptional(),
    cancelled_at__lte: z.string().exactOptional(),
    cancelled_at__lte_or_isnull: z.string().exactOptional(),
    category: z.enum(['assignment', 'pick_up', 'drop_off', 'warehouse']).exactOptional(),
    category__in: z.string().exactOptional(),
    complete_after__date: z.iso.date().exactOptional(),
    complete_after__date_or_isnull: z.iso.date().exactOptional(),
    complete_after__gt: z.string().exactOptional(),
    complete_after__gt_or_isnull: z.string().exactOptional(),
    complete_after__gte: z.string().exactOptional(),
    complete_after__gte_or_isnull: z.string().exactOptional(),
    complete_after__lt: z.string().exactOptional(),
    complete_after__lt_or_isnull: z.string().exactOptional(),
    complete_after__lte: z.string().exactOptional(),
    complete_after__lte_or_isnull: z.string().exactOptional(),
    complete_before__date: z.iso.date().exactOptional(),
    complete_before__date_or_isnull: z.iso.date().exactOptional(),
    complete_before__gt: z.string().exactOptional(),
    complete_before__gt_or_isnull: z.string().exactOptional(),
    complete_before__gte: z.string().exactOptional(),
    complete_before__gte_or_isnull: z.string().exactOptional(),
    complete_before__lt: z.string().exactOptional(),
    complete_before__lt_or_isnull: z.string().exactOptional(),
    complete_before__lte: z.string().exactOptional(),
    complete_before__lte_or_isnull: z.string().exactOptional(),
    completed_at__date: z.iso.date().exactOptional(),
    completed_at__date_or_isnull: z.iso.date().exactOptional(),
    completed_at__gt: z.string().exactOptional(),
    completed_at__gt_or_isnull: z.string().exactOptional(),
    completed_at__gte: z.string().exactOptional(),
    completed_at__gte_or_isnull: z.string().exactOptional(),
    completed_at__lt: z.string().exactOptional(),
    completed_at__lt_or_isnull: z.string().exactOptional(),
    completed_at__lte: z.string().exactOptional(),
    completed_at__lte_or_isnull: z.string().exactOptional(),
    contact__company__icontains: z.string().exactOptional(),
    contact__company__in: z.string().exactOptional(),
    contact__company__iregex: z.string().exactOptional(),
    contact__company__istartswith: z.string().exactOptional(),
    contact__company__search: z.string().exactOptional(),
    contact__email: z.string().exactOptional(),
    contact__email__icontains: z.string().exactOptional(),
    contact__email__in: z.string().exactOptional(),
    contact__email__iregex: z.string().exactOptional(),
    contact__email__istartswith: z.string().exactOptional(),
    contact__email__search: z.string().exactOptional(),
    contact__emails__contained_by: z.string().exactOptional(),
    contact__emails__contains: z.string().exactOptional(),
    contact__emails__isnull: z.stringbool().exactOptional(),
    contact__emails__overlap: z.string().exactOptional(),
    contact__name: z.string().exactOptional(),
    contact__name__icontains: z.string().exactOptional(),
    contact__name__in: z.string().exactOptional(),
    contact__name__iregex: z.string().exactOptional(),
    contact__name__istartswith: z.string().exactOptional(),
    contact__name__search: z.string().exactOptional(),
    contact__notes: z.string().exactOptional(),
    contact__notes__icontains: z.string().exactOptional(),
    contact__notes__in: z.string().exactOptional(),
    contact__notes__iregex: z.string().exactOptional(),
    contact__notes__istartswith: z.string().exactOptional(),
    contact__notes__search: z.string().exactOptional(),
    contact__phone: z.string().exactOptional(),
    contact__phone__icontains: z.string().exactOptional(),
    contact__phone__in: z.string().exactOptional(),
    contact__phone__iregex: z.string().exactOptional(),
    contact__phone__istartswith: z.string().exactOptional(),
    contact__phone__search: z.string().exactOptional(),
    contact__phones__contained_by: z.string().exactOptional(),
    contact__phones__contains: z.string().exactOptional(),
    contact__phones__isnull: z.stringbool().exactOptional(),
    contact__phones__overlap: z.string().exactOptional(),
    contact_data: z.string().exactOptional(),
    contact_id: z.string().exactOptional(),
    contact_id__in: z.string().exactOptional(),
    contact_id__isnull: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    created_by: z.string().exactOptional(),
    created_by__in: z.string().exactOptional(),
    created_by__isnull: z.string().exactOptional(),
    description: z.string().exactOptional(),
    description__icontains: z.string().exactOptional(),
    description__iregex: z.string().exactOptional(),
    description__istartswith: z.string().exactOptional(),
    description__search: z.string().exactOptional(),
    duration: z.string().exactOptional(),
    duration__gt: z.string().exactOptional(),
    duration__gte: z.string().exactOptional(),
    duration__lt: z.string().exactOptional(),
    duration__lte: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    external_id__icontains: z.string().exactOptional(),
    external_id__in: z.string().exactOptional(),
    external_id__iregex: z.string().exactOptional(),
    external_id__isnull: z.string().exactOptional(),
    external_id__istartswith: z.string().exactOptional(),
    external_id__search: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).default('json').exactOptional(),
    id: z.string().exactOptional(),
    id__in: z.string().exactOptional(),
    is_optimal: z.string().exactOptional(),
    is_optimal__isnull: z.string().exactOptional(),
    metadata__accepted_distance: z.string().exactOptional(),
    metadata__accepted_distance__gt: z.string().exactOptional(),
    metadata__accepted_distance__gte: z.string().exactOptional(),
    metadata__accepted_distance__lt: z.string().exactOptional(),
    metadata__accepted_distance__lte: z.string().exactOptional(),
    metadata__accepted_duration: z.string().exactOptional(),
    metadata__accepted_duration__gt: z.string().exactOptional(),
    metadata__accepted_duration__gte: z.string().exactOptional(),
    metadata__accepted_duration__lt: z.string().exactOptional(),
    metadata__accepted_duration__lte: z.string().exactOptional(),
    metadata__active_distance: z.string().exactOptional(),
    metadata__active_distance__gt: z.string().exactOptional(),
    metadata__active_distance__gte: z.string().exactOptional(),
    metadata__active_distance__lt: z.string().exactOptional(),
    metadata__active_distance__lte: z.string().exactOptional(),
    metadata__active_duration: z.string().exactOptional(),
    metadata__active_duration__gt: z.string().exactOptional(),
    metadata__active_duration__gte: z.string().exactOptional(),
    metadata__active_duration__lt: z.string().exactOptional(),
    metadata__active_duration__lte: z.string().exactOptional(),
    metadata__assigned_distance: z.string().exactOptional(),
    metadata__assigned_distance__gt: z.string().exactOptional(),
    metadata__assigned_distance__gte: z.string().exactOptional(),
    metadata__assigned_distance__lt: z.string().exactOptional(),
    metadata__assigned_distance__lte: z.string().exactOptional(),
    metadata__assigned_duration: z.string().exactOptional(),
    metadata__assigned_duration__gt: z.string().exactOptional(),
    metadata__assigned_duration__gte: z.string().exactOptional(),
    metadata__assigned_duration__lt: z.string().exactOptional(),
    metadata__assigned_duration__lte: z.string().exactOptional(),
    metadata__cancelled_distance: z.string().exactOptional(),
    metadata__cancelled_distance__gt: z.string().exactOptional(),
    metadata__cancelled_distance__gte: z.string().exactOptional(),
    metadata__cancelled_distance__lt: z.string().exactOptional(),
    metadata__cancelled_distance__lte: z.string().exactOptional(),
    metadata__cancelled_duration: z.string().exactOptional(),
    metadata__cancelled_duration__gt: z.string().exactOptional(),
    metadata__cancelled_duration__gte: z.string().exactOptional(),
    metadata__cancelled_duration__lt: z.string().exactOptional(),
    metadata__cancelled_duration__lte: z.string().exactOptional(),
    metadata__completed_distance: z.string().exactOptional(),
    metadata__completed_distance__gt: z.string().exactOptional(),
    metadata__completed_distance__gte: z.string().exactOptional(),
    metadata__completed_distance__lt: z.string().exactOptional(),
    metadata__completed_distance__lte: z.string().exactOptional(),
    metadata__completed_duration: z.string().exactOptional(),
    metadata__completed_duration__gt: z.string().exactOptional(),
    metadata__completed_duration__gte: z.string().exactOptional(),
    metadata__completed_duration__lt: z.string().exactOptional(),
    metadata__completed_duration__lte: z.string().exactOptional(),
    metadata__documents_count: z.string().exactOptional(),
    metadata__documents_count__gt: z.string().exactOptional(),
    metadata__documents_count__gte: z.string().exactOptional(),
    metadata__documents_count__lt: z.string().exactOptional(),
    metadata__documents_count__lte: z.string().exactOptional(),
    metadata__events_count: z.string().exactOptional(),
    metadata__events_count__gt: z.string().exactOptional(),
    metadata__events_count__gte: z.string().exactOptional(),
    metadata__events_count__lt: z.string().exactOptional(),
    metadata__events_count__lte: z.string().exactOptional(),
    metadata__failed_distance: z.string().exactOptional(),
    metadata__failed_distance__gt: z.string().exactOptional(),
    metadata__failed_distance__gte: z.string().exactOptional(),
    metadata__failed_distance__lt: z.string().exactOptional(),
    metadata__failed_distance__lte: z.string().exactOptional(),
    metadata__failed_duration: z.string().exactOptional(),
    metadata__failed_duration__gt: z.string().exactOptional(),
    metadata__failed_duration__gte: z.string().exactOptional(),
    metadata__failed_duration__lt: z.string().exactOptional(),
    metadata__failed_duration__lte: z.string().exactOptional(),
    metadata__forms_completed_count: z.string().exactOptional(),
    metadata__forms_completed_count__gt: z.string().exactOptional(),
    metadata__forms_completed_count__gte: z.string().exactOptional(),
    metadata__forms_completed_count__lt: z.string().exactOptional(),
    metadata__forms_completed_count__lte: z.string().exactOptional(),
    metadata__forms_count: z.string().exactOptional(),
    metadata__forms_count__gt: z.string().exactOptional(),
    metadata__forms_count__gte: z.string().exactOptional(),
    metadata__forms_count__lt: z.string().exactOptional(),
    metadata__forms_count__lte: z.string().exactOptional(),
    metadata__last_accepted_at__date: z.iso.date().exactOptional(),
    metadata__last_accepted_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_accepted_at__gt: z.string().exactOptional(),
    metadata__last_accepted_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__gte: z.string().exactOptional(),
    metadata__last_accepted_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__lt: z.string().exactOptional(),
    metadata__last_accepted_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__lte: z.string().exactOptional(),
    metadata__last_accepted_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__date: z.iso.date().exactOptional(),
    metadata__last_active_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_active_at__gt: z.string().exactOptional(),
    metadata__last_active_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__gte: z.string().exactOptional(),
    metadata__last_active_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__lt: z.string().exactOptional(),
    metadata__last_active_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__lte: z.string().exactOptional(),
    metadata__last_active_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__date: z.iso.date().exactOptional(),
    metadata__last_assigned_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_assigned_at__gt: z.string().exactOptional(),
    metadata__last_assigned_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__gte: z.string().exactOptional(),
    metadata__last_assigned_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__lt: z.string().exactOptional(),
    metadata__last_assigned_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__lte: z.string().exactOptional(),
    metadata__last_assigned_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__date: z.iso.date().exactOptional(),
    metadata__last_cancelled_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_cancelled_at__gt: z.string().exactOptional(),
    metadata__last_cancelled_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__gte: z.string().exactOptional(),
    metadata__last_cancelled_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__lt: z.string().exactOptional(),
    metadata__last_cancelled_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__lte: z.string().exactOptional(),
    metadata__last_cancelled_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__date: z.iso.date().exactOptional(),
    metadata__last_completed_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_completed_at__gt: z.string().exactOptional(),
    metadata__last_completed_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__gte: z.string().exactOptional(),
    metadata__last_completed_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__lt: z.string().exactOptional(),
    metadata__last_completed_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__lte: z.string().exactOptional(),
    metadata__last_completed_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__date: z.iso.date().exactOptional(),
    metadata__last_failed_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_failed_at__gt: z.string().exactOptional(),
    metadata__last_failed_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__gte: z.string().exactOptional(),
    metadata__last_failed_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__lt: z.string().exactOptional(),
    metadata__last_failed_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__lte: z.string().exactOptional(),
    metadata__last_failed_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__date: z.iso.date().exactOptional(),
    metadata__last_transit_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_transit_at__gt: z.string().exactOptional(),
    metadata__last_transit_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__gte: z.string().exactOptional(),
    metadata__last_transit_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__lt: z.string().exactOptional(),
    metadata__last_transit_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__lte: z.string().exactOptional(),
    metadata__last_transit_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__date: z.iso.date().exactOptional(),
    metadata__last_unassigned_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_unassigned_at__gt: z.string().exactOptional(),
    metadata__last_unassigned_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__gte: z.string().exactOptional(),
    metadata__last_unassigned_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__lt: z.string().exactOptional(),
    metadata__last_unassigned_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__lte: z.string().exactOptional(),
    metadata__last_unassigned_at__lte_or_isnull: z.string().exactOptional(),
    metadata__signatures_count: z.string().exactOptional(),
    metadata__signatures_count__gt: z.string().exactOptional(),
    metadata__signatures_count__gte: z.string().exactOptional(),
    metadata__signatures_count__lt: z.string().exactOptional(),
    metadata__signatures_count__lte: z.string().exactOptional(),
    metadata__task_event_notes_count: z.string().exactOptional(),
    metadata__task_event_notes_count__gt: z.string().exactOptional(),
    metadata__task_event_notes_count__gte: z.string().exactOptional(),
    metadata__task_event_notes_count__lt: z.string().exactOptional(),
    metadata__task_event_notes_count__lte: z.string().exactOptional(),
    metadata__transit_distance: z.string().exactOptional(),
    metadata__transit_distance__gt: z.string().exactOptional(),
    metadata__transit_distance__gte: z.string().exactOptional(),
    metadata__transit_distance__lt: z.string().exactOptional(),
    metadata__transit_distance__lte: z.string().exactOptional(),
    metadata__transit_duration: z.string().exactOptional(),
    metadata__transit_duration__gt: z.string().exactOptional(),
    metadata__transit_duration__gte: z.string().exactOptional(),
    metadata__transit_duration__lt: z.string().exactOptional(),
    metadata__transit_duration__lte: z.string().exactOptional(),
    metadata__unassigned_distance: z.string().exactOptional(),
    metadata__unassigned_distance__gt: z.string().exactOptional(),
    metadata__unassigned_distance__gte: z.string().exactOptional(),
    metadata__unassigned_distance__lt: z.string().exactOptional(),
    metadata__unassigned_distance__lte: z.string().exactOptional(),
    metadata__unassigned_duration: z.string().exactOptional(),
    metadata__unassigned_duration__gt: z.string().exactOptional(),
    metadata__unassigned_duration__gte: z.string().exactOptional(),
    metadata__unassigned_duration__lt: z.string().exactOptional(),
    metadata__unassigned_duration__lte: z.string().exactOptional(),
    'metafields__namespace:key': z.string().exactOptional(),
    order: z.uuid().exactOptional(),
    order__auto_assign: z.string().exactOptional(),
    order__created_at__date: z.iso.date().exactOptional(),
    order__created_at__date_or_isnull: z.iso.date().exactOptional(),
    order__created_at__gt: z.string().exactOptional(),
    order__created_at__gt_or_isnull: z.string().exactOptional(),
    order__created_at__gte: z.string().exactOptional(),
    order__created_at__gte_or_isnull: z.string().exactOptional(),
    order__created_at__lt: z.string().exactOptional(),
    order__created_at__lt_or_isnull: z.string().exactOptional(),
    order__created_at__lte: z.string().exactOptional(),
    order__created_at__lte_or_isnull: z.string().exactOptional(),
    order__created_by: z.string().exactOptional(),
    order__created_by__in: z.string().exactOptional(),
    order__created_by__isnull: z.string().exactOptional(),
    order__external_id: z.string().exactOptional(),
    order__external_id__icontains: z.string().exactOptional(),
    order__external_id__in: z.string().exactOptional(),
    order__external_id__iregex: z.string().exactOptional(),
    order__external_id__isnull: z.string().exactOptional(),
    order__external_id__istartswith: z.string().exactOptional(),
    order__external_id__search: z.string().exactOptional(),
    order__in: z.string().exactOptional(),
    order__orderer: z.string().exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
    order__reference: z.string().exactOptional(),
    order__reference__icontains: z.string().exactOptional(),
    order__reference__in: z.string().exactOptional(),
    order__reference__iregex: z.string().exactOptional(),
    order__reference__istartswith: z.string().exactOptional(),
    order__reference__search: z.string().exactOptional(),
    order_id: z.string().exactOptional(),
    order_id__in: z.string().exactOptional(),
    order_id__isnull: z.string().exactOptional(),
    orderer: z.uuid().exactOptional(),
    orderer__id: z.string().exactOptional(),
    orderer__id__in: z.string().exactOptional(),
    orderer__id__isnull: z.string().exactOptional(),
    orderer__in: z.string().exactOptional(),
    orderer__name: z.string().exactOptional(),
    orderer__name__icontains: z.string().exactOptional(),
    orderer_id: z.string().exactOptional(),
    orderer_id__in: z.string().exactOptional(),
    orderer_id__isnull: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    owner_id: z.string().exactOptional(),
    owner_id__in: z.string().exactOptional(),
    owner_id__isnull: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    position__date: z.iso.date().exactOptional(),
    position__date_or_isnull: z.iso.date().exactOptional(),
    position__gt: z.string().exactOptional(),
    position__gt_or_isnull: z.string().exactOptional(),
    position__gte: z.string().exactOptional(),
    position__gte_or_isnull: z.string().exactOptional(),
    position__lt: z.string().exactOptional(),
    position__lt_or_isnull: z.string().exactOptional(),
    position__lte: z.string().exactOptional(),
    position__lte_or_isnull: z.string().exactOptional(),
    previous_assignees__contained_by: z.string().exactOptional(),
    previous_assignees__contains: z.string().exactOptional(),
    previous_assignees__isnull: z.stringbool().exactOptional(),
    previous_assignees__overlap: z.string().exactOptional(),
    priority: z.string().exactOptional(),
    priority__gt: z.string().exactOptional(),
    priority__gte: z.string().exactOptional(),
    priority__in: z.string().exactOptional(),
    priority__lt: z.string().exactOptional(),
    priority__lte: z.string().exactOptional(),
    receiver: z.uuid().exactOptional(),
    receiver__in: z.string().exactOptional(),
    receiver_id: z.string().exactOptional(),
    receiver_id__in: z.string().exactOptional(),
    receiver_id__isnull: z.string().exactOptional(),
    reference: z.string().exactOptional(),
    reference__icontains: z.string().exactOptional(),
    reference__in: z.string().exactOptional(),
    reference__iregex: z.string().exactOptional(),
    reference__istartswith: z.string().exactOptional(),
    reference__search: z.string().exactOptional(),
    route: z.uuid().exactOptional(),
    route__in: z.string().exactOptional(),
    route_id: z.string().exactOptional(),
    route_id__in: z.string().exactOptional(),
    route_id__isnull: z.string().exactOptional(),
    scheduled_time__date: z.iso.date().exactOptional(),
    scheduled_time__date_or_isnull: z.iso.date().exactOptional(),
    scheduled_time__gt: z.string().exactOptional(),
    scheduled_time__gt_or_isnull: z.string().exactOptional(),
    scheduled_time__gte: z.string().exactOptional(),
    scheduled_time__gte_or_isnull: z.string().exactOptional(),
    scheduled_time__lt: z.string().exactOptional(),
    scheduled_time__lt_or_isnull: z.string().exactOptional(),
    scheduled_time__lte: z.string().exactOptional(),
    scheduled_time__lte_or_isnull: z.string().exactOptional(),
    search: z.string().exactOptional(),
    size__contained_by: z.string().exactOptional(),
    size__contains: z.string().exactOptional(),
    size__isnull: z.stringbool().exactOptional(),
    size__overlap: z.string().exactOptional(),
    state: z
      .enum([
        'unassigned',
        'assigned',
        'accepted',
        'transit',
        'active',
        'completed',
        'failed',
        'cancelled',
      ])
      .exactOptional(),
    state__in: z.string().exactOptional(),
    state__in_or_isnull: z.string().exactOptional(),
    state__not_in: z.string().exactOptional(),
    state__not_in_or_isnull: z.string().exactOptional(),
    task_import: z.uuid().exactOptional(),
    task_import__in: z.string().exactOptional(),
    unassignee_id: z.string().exactOptional(),
    unassignee_id__in: z.string().exactOptional(),
    unassignee_id__isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    updated_at_delay_latest: z.stringbool().exactOptional(),
  }),
})

export const getTaskFormsIndexHandler = defineHandler({
  query: z.object({
    completed: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    task: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postTaskFormsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    completed: z.stringbool().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    edit_url: z.url().max(200),
    id: z.uuid().meta({ readOnly: true }),
    link: z.url().meta({ readOnly: true }),
    name: z.string().max(50),
    pdf_url: z.url().max(200).exactOptional(),
    task: z.url(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    view_url: z.url().max(200).exactOptional(),
  }),
  json: TaskFormSchema,
})

export const getTaskFormsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putTaskFormsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    completed: z.stringbool().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    edit_url: z.url().max(200),
    id: z.uuid().meta({ readOnly: true }),
    link: z.url().meta({ readOnly: true }),
    name: z.string().max(50),
    pdf_url: z.url().max(200).exactOptional(),
    task: z.url(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    view_url: z.url().max(200).exactOptional(),
  }),
  json: TaskFormSchema,
})

export const deleteTaskFormsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchTaskFormsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    completed: z.stringbool().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    edit_url: z.url().max(200).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    link: z.url().meta({ readOnly: true }).exactOptional(),
    name: z.string().max(50).exactOptional(),
    pdf_url: z.url().max(200).exactOptional(),
    task: z.url().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    view_url: z.url().max(200).exactOptional(),
  }),
  json: PatchedTaskFormSchema,
})

export const getTaskImportIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    completed_at__date: z.iso.date().exactOptional(),
    completed_at__date_or_isnull: z.iso.date().exactOptional(),
    completed_at__gt: z.string().exactOptional(),
    completed_at__gt_or_isnull: z.string().exactOptional(),
    completed_at__gte: z.string().exactOptional(),
    completed_at__gte_or_isnull: z.string().exactOptional(),
    completed_at__lt: z.string().exactOptional(),
    completed_at__lt_or_isnull: z.string().exactOptional(),
    completed_at__lte: z.string().exactOptional(),
    completed_at__lte_or_isnull: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    failed_at__date: z.iso.date().exactOptional(),
    failed_at__date_or_isnull: z.iso.date().exactOptional(),
    failed_at__gt: z.string().exactOptional(),
    failed_at__gt_or_isnull: z.string().exactOptional(),
    failed_at__gte: z.string().exactOptional(),
    failed_at__gte_or_isnull: z.string().exactOptional(),
    failed_at__lt: z.string().exactOptional(),
    failed_at__lt_or_isnull: z.string().exactOptional(),
    failed_at__lte: z.string().exactOptional(),
    failed_at__lte_or_isnull: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    started_at__date: z.iso.date().exactOptional(),
    started_at__date_or_isnull: z.iso.date().exactOptional(),
    started_at__gt: z.string().exactOptional(),
    started_at__gt_or_isnull: z.string().exactOptional(),
    started_at__gte: z.string().exactOptional(),
    started_at__gte_or_isnull: z.string().exactOptional(),
    started_at__lt: z.string().exactOptional(),
    started_at__lt_or_isnull: z.string().exactOptional(),
    started_at__lte: z.string().exactOptional(),
    started_at__lte_or_isnull: z.string().exactOptional(),
    state: z.enum(['pending', 'started', 'completed', 'failed']).exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postTaskImportIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    assignees: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .meta({ readOnly: true }),
    celery_task_id: z.string().max(50).nullable().exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: z.url().meta({ readOnly: true }),
    errors: z.record(z.string(), z.any()).exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    mapping: z.url().nullable().exactOptional(),
    started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    state: TasksBackgroundImportStateEnumSchema.meta({ readOnly: true }),
    tasks_created: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .meta({ readOnly: true }),
    tasks_data: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.record(z.string(), z.any())),
      )
      .meta({ writeOnly: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: TasksBackgroundImportSchema,
})

export const getTaskImportIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getTaskImportMappingIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    field_names__contained_by: z.string().exactOptional(),
    field_names__contains: z.string().exactOptional(),
    field_names__isnull: z.stringbool().exactOptional(),
    field_names__overlap: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postTaskImportMappingIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    field_names: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ writeOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    lines: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(ImportMappingLineSchema),
    ),
    url: z.url().meta({ readOnly: true }),
  }),
  json: ImportMappingSchema,
})

export const getTaskImportMappingIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getTaskMetadatasIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    task: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const getTaskMetadatasIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getTasksIndexHandler = defineHandler({
  query: z.object({
    account: z.uuid().exactOptional(),
    account__in: z.string().exactOptional(),
    address__apartment_number: z.string().exactOptional(),
    address__apartment_number__icontains: z.string().exactOptional(),
    address__apartment_number__in: z.string().exactOptional(),
    address__apartment_number__iregex: z.string().exactOptional(),
    address__apartment_number__istartswith: z.string().exactOptional(),
    address__apartment_number__search: z.string().exactOptional(),
    address__city: z.string().exactOptional(),
    address__city__icontains: z.string().exactOptional(),
    address__city__in: z.string().exactOptional(),
    address__city__iregex: z.string().exactOptional(),
    address__city__istartswith: z.string().exactOptional(),
    address__city__search: z.string().exactOptional(),
    address__country: z.string().exactOptional(),
    address__country__icontains: z.string().exactOptional(),
    address__country__in: z.string().exactOptional(),
    address__country__iregex: z.string().exactOptional(),
    address__country__istartswith: z.string().exactOptional(),
    address__country__search: z.string().exactOptional(),
    address__country_code: z.string().exactOptional(),
    address__country_code__icontains: z.string().exactOptional(),
    address__country_code__in: z.string().exactOptional(),
    address__country_code__iregex: z.string().exactOptional(),
    address__country_code__istartswith: z.string().exactOptional(),
    address__country_code__search: z.string().exactOptional(),
    address__formatted_address: z.string().exactOptional(),
    address__formatted_address__icontains: z.string().exactOptional(),
    address__formatted_address__in: z.string().exactOptional(),
    address__formatted_address__iregex: z.string().exactOptional(),
    address__formatted_address__istartswith: z.string().exactOptional(),
    address__formatted_address__search: z.string().exactOptional(),
    address__geocode_failed_at__date: z.iso.date().exactOptional(),
    address__geocode_failed_at__date_or_isnull: z.iso.date().exactOptional(),
    address__geocode_failed_at__gt: z.string().exactOptional(),
    address__geocode_failed_at__gt_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__gte: z.string().exactOptional(),
    address__geocode_failed_at__gte_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__lt: z.string().exactOptional(),
    address__geocode_failed_at__lt_or_isnull: z.string().exactOptional(),
    address__geocode_failed_at__lte: z.string().exactOptional(),
    address__geocode_failed_at__lte_or_isnull: z.string().exactOptional(),
    address__geocoded_at__date: z.iso.date().exactOptional(),
    address__geocoded_at__date_or_isnull: z.iso.date().exactOptional(),
    address__geocoded_at__gt: z.string().exactOptional(),
    address__geocoded_at__gt_or_isnull: z.string().exactOptional(),
    address__geocoded_at__gte: z.string().exactOptional(),
    address__geocoded_at__gte_or_isnull: z.string().exactOptional(),
    address__geocoded_at__lt: z.string().exactOptional(),
    address__geocoded_at__lt_or_isnull: z.string().exactOptional(),
    address__geocoded_at__lte: z.string().exactOptional(),
    address__geocoded_at__lte_or_isnull: z.string().exactOptional(),
    address__google_place_id: z.string().exactOptional(),
    address__google_place_id__icontains: z.string().exactOptional(),
    address__google_place_id__in: z.string().exactOptional(),
    address__google_place_id__iregex: z.string().exactOptional(),
    address__google_place_id__istartswith: z.string().exactOptional(),
    address__google_place_id__search: z.string().exactOptional(),
    address__house_number: z.string().exactOptional(),
    address__house_number__icontains: z.string().exactOptional(),
    address__house_number__in: z.string().exactOptional(),
    address__house_number__iregex: z.string().exactOptional(),
    address__house_number__istartswith: z.string().exactOptional(),
    address__house_number__search: z.string().exactOptional(),
    address__point_of_interest: z.string().exactOptional(),
    address__point_of_interest__icontains: z.string().exactOptional(),
    address__point_of_interest__in: z.string().exactOptional(),
    address__point_of_interest__iregex: z.string().exactOptional(),
    address__point_of_interest__istartswith: z.string().exactOptional(),
    address__point_of_interest__search: z.string().exactOptional(),
    address__postal_code: z.string().exactOptional(),
    address__postal_code__icontains: z.string().exactOptional(),
    address__postal_code__in: z.string().exactOptional(),
    address__postal_code__iregex: z.string().exactOptional(),
    address__postal_code__istartswith: z.string().exactOptional(),
    address__postal_code__search: z.string().exactOptional(),
    address__raw_address: z.string().exactOptional(),
    address__raw_address__icontains: z.string().exactOptional(),
    address__raw_address__in: z.string().exactOptional(),
    address__raw_address__iregex: z.string().exactOptional(),
    address__raw_address__istartswith: z.string().exactOptional(),
    address__raw_address__search: z.string().exactOptional(),
    address__state: z.string().exactOptional(),
    address__state__icontains: z.string().exactOptional(),
    address__state__in: z.string().exactOptional(),
    address__state__iregex: z.string().exactOptional(),
    address__state__istartswith: z.string().exactOptional(),
    address__state__search: z.string().exactOptional(),
    address__street: z.string().exactOptional(),
    address__street__icontains: z.string().exactOptional(),
    address__street__in: z.string().exactOptional(),
    address__street__iregex: z.string().exactOptional(),
    address__street__istartswith: z.string().exactOptional(),
    address__street__search: z.string().exactOptional(),
    address_data: z.string().exactOptional(),
    address_id: z.string().exactOptional(),
    address_id__in: z.string().exactOptional(),
    address_id__isnull: z.string().exactOptional(),
    assignee: z.uuid().exactOptional(),
    assignee__email: z.string().exactOptional(),
    assignee__email__icontains: z.string().exactOptional(),
    assignee__email__iregex: z.string().exactOptional(),
    assignee__email__isnull: z.string().exactOptional(),
    assignee__email__istartswith: z.string().exactOptional(),
    assignee__email__search: z.string().exactOptional(),
    assignee__first_name: z.string().exactOptional(),
    assignee__first_name__icontains: z.string().exactOptional(),
    assignee__first_name__iregex: z.string().exactOptional(),
    assignee__first_name__isnull: z.string().exactOptional(),
    assignee__first_name__istartswith: z.string().exactOptional(),
    assignee__first_name__search: z.string().exactOptional(),
    assignee__in: z.string().exactOptional(),
    assignee__last_name: z.string().exactOptional(),
    assignee__last_name__icontains: z.string().exactOptional(),
    assignee__last_name__iregex: z.string().exactOptional(),
    assignee__last_name__isnull: z.string().exactOptional(),
    assignee__last_name__istartswith: z.string().exactOptional(),
    assignee__last_name__search: z.string().exactOptional(),
    assignee__phone: z.string().exactOptional(),
    assignee__phone__icontains: z.string().exactOptional(),
    assignee__phone__iregex: z.string().exactOptional(),
    assignee__phone__isnull: z.string().exactOptional(),
    assignee__phone__istartswith: z.string().exactOptional(),
    assignee__phone__search: z.string().exactOptional(),
    assignee_id: z.string().exactOptional(),
    assignee_id__in: z.string().exactOptional(),
    assignee_id__isnull: z.string().exactOptional(),
    assignee_proximity: z.enum(['away', 'near']).exactOptional(),
    assignee_proximity__in: z.string().exactOptional(),
    barcodes__contained_by: z.string().exactOptional(),
    barcodes__contains: z.string().exactOptional(),
    barcodes__isnull: z.stringbool().exactOptional(),
    barcodes__overlap: z.string().exactOptional(),
    cancelled_at__date: z.iso.date().exactOptional(),
    cancelled_at__date_or_isnull: z.iso.date().exactOptional(),
    cancelled_at__gt: z.string().exactOptional(),
    cancelled_at__gt_or_isnull: z.string().exactOptional(),
    cancelled_at__gte: z.string().exactOptional(),
    cancelled_at__gte_or_isnull: z.string().exactOptional(),
    cancelled_at__lt: z.string().exactOptional(),
    cancelled_at__lt_or_isnull: z.string().exactOptional(),
    cancelled_at__lte: z.string().exactOptional(),
    cancelled_at__lte_or_isnull: z.string().exactOptional(),
    category: z.enum(['assignment', 'pick_up', 'drop_off', 'warehouse']).exactOptional(),
    category__in: z.string().exactOptional(),
    complete_after__date: z.iso.date().exactOptional(),
    complete_after__date_or_isnull: z.iso.date().exactOptional(),
    complete_after__gt: z.string().exactOptional(),
    complete_after__gt_or_isnull: z.string().exactOptional(),
    complete_after__gte: z.string().exactOptional(),
    complete_after__gte_or_isnull: z.string().exactOptional(),
    complete_after__lt: z.string().exactOptional(),
    complete_after__lt_or_isnull: z.string().exactOptional(),
    complete_after__lte: z.string().exactOptional(),
    complete_after__lte_or_isnull: z.string().exactOptional(),
    complete_before__date: z.iso.date().exactOptional(),
    complete_before__date_or_isnull: z.iso.date().exactOptional(),
    complete_before__gt: z.string().exactOptional(),
    complete_before__gt_or_isnull: z.string().exactOptional(),
    complete_before__gte: z.string().exactOptional(),
    complete_before__gte_or_isnull: z.string().exactOptional(),
    complete_before__lt: z.string().exactOptional(),
    complete_before__lt_or_isnull: z.string().exactOptional(),
    complete_before__lte: z.string().exactOptional(),
    complete_before__lte_or_isnull: z.string().exactOptional(),
    completed_at__date: z.iso.date().exactOptional(),
    completed_at__date_or_isnull: z.iso.date().exactOptional(),
    completed_at__gt: z.string().exactOptional(),
    completed_at__gt_or_isnull: z.string().exactOptional(),
    completed_at__gte: z.string().exactOptional(),
    completed_at__gte_or_isnull: z.string().exactOptional(),
    completed_at__lt: z.string().exactOptional(),
    completed_at__lt_or_isnull: z.string().exactOptional(),
    completed_at__lte: z.string().exactOptional(),
    completed_at__lte_or_isnull: z.string().exactOptional(),
    contact__company__icontains: z.string().exactOptional(),
    contact__company__in: z.string().exactOptional(),
    contact__company__iregex: z.string().exactOptional(),
    contact__company__istartswith: z.string().exactOptional(),
    contact__company__search: z.string().exactOptional(),
    contact__email: z.string().exactOptional(),
    contact__email__icontains: z.string().exactOptional(),
    contact__email__in: z.string().exactOptional(),
    contact__email__iregex: z.string().exactOptional(),
    contact__email__istartswith: z.string().exactOptional(),
    contact__email__search: z.string().exactOptional(),
    contact__emails__contained_by: z.string().exactOptional(),
    contact__emails__contains: z.string().exactOptional(),
    contact__emails__isnull: z.stringbool().exactOptional(),
    contact__emails__overlap: z.string().exactOptional(),
    contact__name: z.string().exactOptional(),
    contact__name__icontains: z.string().exactOptional(),
    contact__name__in: z.string().exactOptional(),
    contact__name__iregex: z.string().exactOptional(),
    contact__name__istartswith: z.string().exactOptional(),
    contact__name__search: z.string().exactOptional(),
    contact__notes: z.string().exactOptional(),
    contact__notes__icontains: z.string().exactOptional(),
    contact__notes__in: z.string().exactOptional(),
    contact__notes__iregex: z.string().exactOptional(),
    contact__notes__istartswith: z.string().exactOptional(),
    contact__notes__search: z.string().exactOptional(),
    contact__phone: z.string().exactOptional(),
    contact__phone__icontains: z.string().exactOptional(),
    contact__phone__in: z.string().exactOptional(),
    contact__phone__iregex: z.string().exactOptional(),
    contact__phone__istartswith: z.string().exactOptional(),
    contact__phone__search: z.string().exactOptional(),
    contact__phones__contained_by: z.string().exactOptional(),
    contact__phones__contains: z.string().exactOptional(),
    contact__phones__isnull: z.stringbool().exactOptional(),
    contact__phones__overlap: z.string().exactOptional(),
    contact_data: z.string().exactOptional(),
    contact_id: z.string().exactOptional(),
    contact_id__in: z.string().exactOptional(),
    contact_id__isnull: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    created_by: z.string().exactOptional(),
    created_by__in: z.string().exactOptional(),
    created_by__isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    description: z.string().exactOptional(),
    description__icontains: z.string().exactOptional(),
    description__iregex: z.string().exactOptional(),
    description__istartswith: z.string().exactOptional(),
    description__search: z.string().exactOptional(),
    duration: z.string().exactOptional(),
    duration__gt: z.string().exactOptional(),
    duration__gte: z.string().exactOptional(),
    duration__lt: z.string().exactOptional(),
    duration__lte: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    external_id__icontains: z.string().exactOptional(),
    external_id__in: z.string().exactOptional(),
    external_id__iregex: z.string().exactOptional(),
    external_id__isnull: z.string().exactOptional(),
    external_id__istartswith: z.string().exactOptional(),
    external_id__search: z.string().exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
    id: z.string().exactOptional(),
    id__in: z.string().exactOptional(),
    is_optimal: z.string().exactOptional(),
    is_optimal__isnull: z.string().exactOptional(),
    metadata__accepted_distance: z.string().exactOptional(),
    metadata__accepted_distance__gt: z.string().exactOptional(),
    metadata__accepted_distance__gte: z.string().exactOptional(),
    metadata__accepted_distance__lt: z.string().exactOptional(),
    metadata__accepted_distance__lte: z.string().exactOptional(),
    metadata__accepted_duration: z.string().exactOptional(),
    metadata__accepted_duration__gt: z.string().exactOptional(),
    metadata__accepted_duration__gte: z.string().exactOptional(),
    metadata__accepted_duration__lt: z.string().exactOptional(),
    metadata__accepted_duration__lte: z.string().exactOptional(),
    metadata__active_distance: z.string().exactOptional(),
    metadata__active_distance__gt: z.string().exactOptional(),
    metadata__active_distance__gte: z.string().exactOptional(),
    metadata__active_distance__lt: z.string().exactOptional(),
    metadata__active_distance__lte: z.string().exactOptional(),
    metadata__active_duration: z.string().exactOptional(),
    metadata__active_duration__gt: z.string().exactOptional(),
    metadata__active_duration__gte: z.string().exactOptional(),
    metadata__active_duration__lt: z.string().exactOptional(),
    metadata__active_duration__lte: z.string().exactOptional(),
    metadata__assigned_distance: z.string().exactOptional(),
    metadata__assigned_distance__gt: z.string().exactOptional(),
    metadata__assigned_distance__gte: z.string().exactOptional(),
    metadata__assigned_distance__lt: z.string().exactOptional(),
    metadata__assigned_distance__lte: z.string().exactOptional(),
    metadata__assigned_duration: z.string().exactOptional(),
    metadata__assigned_duration__gt: z.string().exactOptional(),
    metadata__assigned_duration__gte: z.string().exactOptional(),
    metadata__assigned_duration__lt: z.string().exactOptional(),
    metadata__assigned_duration__lte: z.string().exactOptional(),
    metadata__cancelled_distance: z.string().exactOptional(),
    metadata__cancelled_distance__gt: z.string().exactOptional(),
    metadata__cancelled_distance__gte: z.string().exactOptional(),
    metadata__cancelled_distance__lt: z.string().exactOptional(),
    metadata__cancelled_distance__lte: z.string().exactOptional(),
    metadata__cancelled_duration: z.string().exactOptional(),
    metadata__cancelled_duration__gt: z.string().exactOptional(),
    metadata__cancelled_duration__gte: z.string().exactOptional(),
    metadata__cancelled_duration__lt: z.string().exactOptional(),
    metadata__cancelled_duration__lte: z.string().exactOptional(),
    metadata__completed_distance: z.string().exactOptional(),
    metadata__completed_distance__gt: z.string().exactOptional(),
    metadata__completed_distance__gte: z.string().exactOptional(),
    metadata__completed_distance__lt: z.string().exactOptional(),
    metadata__completed_distance__lte: z.string().exactOptional(),
    metadata__completed_duration: z.string().exactOptional(),
    metadata__completed_duration__gt: z.string().exactOptional(),
    metadata__completed_duration__gte: z.string().exactOptional(),
    metadata__completed_duration__lt: z.string().exactOptional(),
    metadata__completed_duration__lte: z.string().exactOptional(),
    metadata__documents_count: z.string().exactOptional(),
    metadata__documents_count__gt: z.string().exactOptional(),
    metadata__documents_count__gte: z.string().exactOptional(),
    metadata__documents_count__lt: z.string().exactOptional(),
    metadata__documents_count__lte: z.string().exactOptional(),
    metadata__events_count: z.string().exactOptional(),
    metadata__events_count__gt: z.string().exactOptional(),
    metadata__events_count__gte: z.string().exactOptional(),
    metadata__events_count__lt: z.string().exactOptional(),
    metadata__events_count__lte: z.string().exactOptional(),
    metadata__failed_distance: z.string().exactOptional(),
    metadata__failed_distance__gt: z.string().exactOptional(),
    metadata__failed_distance__gte: z.string().exactOptional(),
    metadata__failed_distance__lt: z.string().exactOptional(),
    metadata__failed_distance__lte: z.string().exactOptional(),
    metadata__failed_duration: z.string().exactOptional(),
    metadata__failed_duration__gt: z.string().exactOptional(),
    metadata__failed_duration__gte: z.string().exactOptional(),
    metadata__failed_duration__lt: z.string().exactOptional(),
    metadata__failed_duration__lte: z.string().exactOptional(),
    metadata__forms_completed_count: z.string().exactOptional(),
    metadata__forms_completed_count__gt: z.string().exactOptional(),
    metadata__forms_completed_count__gte: z.string().exactOptional(),
    metadata__forms_completed_count__lt: z.string().exactOptional(),
    metadata__forms_completed_count__lte: z.string().exactOptional(),
    metadata__forms_count: z.string().exactOptional(),
    metadata__forms_count__gt: z.string().exactOptional(),
    metadata__forms_count__gte: z.string().exactOptional(),
    metadata__forms_count__lt: z.string().exactOptional(),
    metadata__forms_count__lte: z.string().exactOptional(),
    metadata__last_accepted_at__date: z.iso.date().exactOptional(),
    metadata__last_accepted_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_accepted_at__gt: z.string().exactOptional(),
    metadata__last_accepted_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__gte: z.string().exactOptional(),
    metadata__last_accepted_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__lt: z.string().exactOptional(),
    metadata__last_accepted_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_accepted_at__lte: z.string().exactOptional(),
    metadata__last_accepted_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__date: z.iso.date().exactOptional(),
    metadata__last_active_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_active_at__gt: z.string().exactOptional(),
    metadata__last_active_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__gte: z.string().exactOptional(),
    metadata__last_active_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__lt: z.string().exactOptional(),
    metadata__last_active_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_active_at__lte: z.string().exactOptional(),
    metadata__last_active_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__date: z.iso.date().exactOptional(),
    metadata__last_assigned_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_assigned_at__gt: z.string().exactOptional(),
    metadata__last_assigned_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__gte: z.string().exactOptional(),
    metadata__last_assigned_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__lt: z.string().exactOptional(),
    metadata__last_assigned_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_assigned_at__lte: z.string().exactOptional(),
    metadata__last_assigned_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__date: z.iso.date().exactOptional(),
    metadata__last_cancelled_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_cancelled_at__gt: z.string().exactOptional(),
    metadata__last_cancelled_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__gte: z.string().exactOptional(),
    metadata__last_cancelled_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__lt: z.string().exactOptional(),
    metadata__last_cancelled_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_cancelled_at__lte: z.string().exactOptional(),
    metadata__last_cancelled_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__date: z.iso.date().exactOptional(),
    metadata__last_completed_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_completed_at__gt: z.string().exactOptional(),
    metadata__last_completed_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__gte: z.string().exactOptional(),
    metadata__last_completed_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__lt: z.string().exactOptional(),
    metadata__last_completed_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_completed_at__lte: z.string().exactOptional(),
    metadata__last_completed_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__date: z.iso.date().exactOptional(),
    metadata__last_failed_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_failed_at__gt: z.string().exactOptional(),
    metadata__last_failed_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__gte: z.string().exactOptional(),
    metadata__last_failed_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__lt: z.string().exactOptional(),
    metadata__last_failed_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_failed_at__lte: z.string().exactOptional(),
    metadata__last_failed_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__date: z.iso.date().exactOptional(),
    metadata__last_transit_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_transit_at__gt: z.string().exactOptional(),
    metadata__last_transit_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__gte: z.string().exactOptional(),
    metadata__last_transit_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__lt: z.string().exactOptional(),
    metadata__last_transit_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_transit_at__lte: z.string().exactOptional(),
    metadata__last_transit_at__lte_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__date: z.iso.date().exactOptional(),
    metadata__last_unassigned_at__date_or_isnull: z.iso.date().exactOptional(),
    metadata__last_unassigned_at__gt: z.string().exactOptional(),
    metadata__last_unassigned_at__gt_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__gte: z.string().exactOptional(),
    metadata__last_unassigned_at__gte_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__lt: z.string().exactOptional(),
    metadata__last_unassigned_at__lt_or_isnull: z.string().exactOptional(),
    metadata__last_unassigned_at__lte: z.string().exactOptional(),
    metadata__last_unassigned_at__lte_or_isnull: z.string().exactOptional(),
    metadata__signatures_count: z.string().exactOptional(),
    metadata__signatures_count__gt: z.string().exactOptional(),
    metadata__signatures_count__gte: z.string().exactOptional(),
    metadata__signatures_count__lt: z.string().exactOptional(),
    metadata__signatures_count__lte: z.string().exactOptional(),
    metadata__task_event_notes_count: z.string().exactOptional(),
    metadata__task_event_notes_count__gt: z.string().exactOptional(),
    metadata__task_event_notes_count__gte: z.string().exactOptional(),
    metadata__task_event_notes_count__lt: z.string().exactOptional(),
    metadata__task_event_notes_count__lte: z.string().exactOptional(),
    metadata__transit_distance: z.string().exactOptional(),
    metadata__transit_distance__gt: z.string().exactOptional(),
    metadata__transit_distance__gte: z.string().exactOptional(),
    metadata__transit_distance__lt: z.string().exactOptional(),
    metadata__transit_distance__lte: z.string().exactOptional(),
    metadata__transit_duration: z.string().exactOptional(),
    metadata__transit_duration__gt: z.string().exactOptional(),
    metadata__transit_duration__gte: z.string().exactOptional(),
    metadata__transit_duration__lt: z.string().exactOptional(),
    metadata__transit_duration__lte: z.string().exactOptional(),
    metadata__unassigned_distance: z.string().exactOptional(),
    metadata__unassigned_distance__gt: z.string().exactOptional(),
    metadata__unassigned_distance__gte: z.string().exactOptional(),
    metadata__unassigned_distance__lt: z.string().exactOptional(),
    metadata__unassigned_distance__lte: z.string().exactOptional(),
    metadata__unassigned_duration: z.string().exactOptional(),
    metadata__unassigned_duration__gt: z.string().exactOptional(),
    metadata__unassigned_duration__gte: z.string().exactOptional(),
    metadata__unassigned_duration__lt: z.string().exactOptional(),
    metadata__unassigned_duration__lte: z.string().exactOptional(),
    'metafields__namespace:key': z.string().exactOptional(),
    order: z.uuid().exactOptional(),
    order__auto_assign: z.string().exactOptional(),
    order__created_at__date: z.iso.date().exactOptional(),
    order__created_at__date_or_isnull: z.iso.date().exactOptional(),
    order__created_at__gt: z.string().exactOptional(),
    order__created_at__gt_or_isnull: z.string().exactOptional(),
    order__created_at__gte: z.string().exactOptional(),
    order__created_at__gte_or_isnull: z.string().exactOptional(),
    order__created_at__lt: z.string().exactOptional(),
    order__created_at__lt_or_isnull: z.string().exactOptional(),
    order__created_at__lte: z.string().exactOptional(),
    order__created_at__lte_or_isnull: z.string().exactOptional(),
    order__created_by: z.string().exactOptional(),
    order__created_by__in: z.string().exactOptional(),
    order__created_by__isnull: z.string().exactOptional(),
    order__external_id: z.string().exactOptional(),
    order__external_id__icontains: z.string().exactOptional(),
    order__external_id__in: z.string().exactOptional(),
    order__external_id__iregex: z.string().exactOptional(),
    order__external_id__isnull: z.string().exactOptional(),
    order__external_id__istartswith: z.string().exactOptional(),
    order__external_id__search: z.string().exactOptional(),
    order__in: z.string().exactOptional(),
    order__orderer: z.string().exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
    order__reference: z.string().exactOptional(),
    order__reference__icontains: z.string().exactOptional(),
    order__reference__in: z.string().exactOptional(),
    order__reference__iregex: z.string().exactOptional(),
    order__reference__istartswith: z.string().exactOptional(),
    order__reference__search: z.string().exactOptional(),
    order_id: z.string().exactOptional(),
    order_id__in: z.string().exactOptional(),
    order_id__isnull: z.string().exactOptional(),
    orderer: z.uuid().exactOptional(),
    orderer__id: z.string().exactOptional(),
    orderer__id__in: z.string().exactOptional(),
    orderer__id__isnull: z.string().exactOptional(),
    orderer__in: z.string().exactOptional(),
    orderer__name: z.string().exactOptional(),
    orderer__name__icontains: z.string().exactOptional(),
    orderer_id: z.string().exactOptional(),
    orderer_id__in: z.string().exactOptional(),
    orderer_id__isnull: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    owner_id: z.string().exactOptional(),
    owner_id__in: z.string().exactOptional(),
    owner_id__isnull: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    position__date: z.iso.date().exactOptional(),
    position__date_or_isnull: z.iso.date().exactOptional(),
    position__gt: z.string().exactOptional(),
    position__gt_or_isnull: z.string().exactOptional(),
    position__gte: z.string().exactOptional(),
    position__gte_or_isnull: z.string().exactOptional(),
    position__lt: z.string().exactOptional(),
    position__lt_or_isnull: z.string().exactOptional(),
    position__lte: z.string().exactOptional(),
    position__lte_or_isnull: z.string().exactOptional(),
    previous_assignees__contained_by: z.string().exactOptional(),
    previous_assignees__contains: z.string().exactOptional(),
    previous_assignees__isnull: z.stringbool().exactOptional(),
    previous_assignees__overlap: z.string().exactOptional(),
    priority: z.string().exactOptional(),
    priority__gt: z.string().exactOptional(),
    priority__gte: z.string().exactOptional(),
    priority__in: z.string().exactOptional(),
    priority__lt: z.string().exactOptional(),
    priority__lte: z.string().exactOptional(),
    receiver: z.uuid().exactOptional(),
    receiver__in: z.string().exactOptional(),
    receiver_id: z.string().exactOptional(),
    receiver_id__in: z.string().exactOptional(),
    receiver_id__isnull: z.string().exactOptional(),
    reference: z.string().exactOptional(),
    reference__icontains: z.string().exactOptional(),
    reference__in: z.string().exactOptional(),
    reference__iregex: z.string().exactOptional(),
    reference__istartswith: z.string().exactOptional(),
    reference__search: z.string().exactOptional(),
    route: z.uuid().exactOptional(),
    route__in: z.string().exactOptional(),
    route_id: z.string().exactOptional(),
    route_id__in: z.string().exactOptional(),
    route_id__isnull: z.string().exactOptional(),
    scheduled_time__date: z.iso.date().exactOptional(),
    scheduled_time__date_or_isnull: z.iso.date().exactOptional(),
    scheduled_time__gt: z.string().exactOptional(),
    scheduled_time__gt_or_isnull: z.string().exactOptional(),
    scheduled_time__gte: z.string().exactOptional(),
    scheduled_time__gte_or_isnull: z.string().exactOptional(),
    scheduled_time__lt: z.string().exactOptional(),
    scheduled_time__lt_or_isnull: z.string().exactOptional(),
    scheduled_time__lte: z.string().exactOptional(),
    scheduled_time__lte_or_isnull: z.string().exactOptional(),
    search: z.string().exactOptional(),
    size__contained_by: z.string().exactOptional(),
    size__contains: z.string().exactOptional(),
    size__isnull: z.stringbool().exactOptional(),
    size__overlap: z.string().exactOptional(),
    state: z
      .enum([
        'unassigned',
        'assigned',
        'accepted',
        'transit',
        'active',
        'completed',
        'failed',
        'cancelled',
      ])
      .exactOptional(),
    state__in: z.string().exactOptional(),
    state__in_or_isnull: z.string().exactOptional(),
    state__not_in: z.string().exactOptional(),
    state__not_in_or_isnull: z.string().exactOptional(),
    task_import: z.uuid().exactOptional(),
    task_import__in: z.string().exactOptional(),
    unassignee_id: z.string().exactOptional(),
    unassignee_id__in: z.string().exactOptional(),
    unassignee_id__isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    updated_at_delay_latest: z.stringbool().exactOptional(),
  }),
})

export const postTasksIndexHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskSerializerV2Schema,
})

export const postTasksReorderIndexHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskListReorderRequestSchema,
})

export const postTasksRepositionIndexHandler = defineHandler({
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskSerializerV2Schema,
})

export const getTasksIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
})

export const putTasksIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskSerializerV2Schema,
})

export const patchTasksIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: PatchedTaskSerializerV2Schema,
})

export const postTasksIdAcceptIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskActionSchema,
})

export const postTasksIdAccountChangeIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskAccountChangeSchema,
})

export const postTasksIdActivateIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskActionSchema,
})

export const postTasksIdAssignIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskAssignSchema,
})

export const postTasksIdCancelIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskActionSchema,
})

export const postTasksIdCompleteIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskActionSchema,
})

export const getTasksIdDocumentsIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
})

export const getTasksIdEventsIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
})

export const postTasksIdFailIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskActionSchema,
})

export const postTasksIdRejectIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskActionSchema,
})

export const getTasksIdSignaturesIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
})

export const postTasksIdTransitIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskActionSchema,
})

export const postTasksIdUnacceptIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskActionSchema,
})

export const postTasksIdUnassignIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    format: z.enum(['json', 'xml']).exactOptional(),
    order__orderer__company: z.string().exactOptional(),
    order__orderer__company__icontains: z.string().exactOptional(),
    order__orderer__company__iexact: z.string().exactOptional(),
    order__orderer__company__istartswith: z.string().exactOptional(),
    order__orderer__emails__contained_by: z.string().exactOptional(),
    order__orderer__emails__contains: z.string().exactOptional(),
    order__orderer__emails__overlap: z.string().exactOptional(),
    order__orderer__name: z.string().exactOptional(),
    order__orderer__name__icontains: z.string().exactOptional(),
    order__orderer__name__iexact: z.string().exactOptional(),
    order__orderer__name__istartswith: z.string().exactOptional(),
    order__orderer__notes: z.string().exactOptional(),
    order__orderer__notes__icontains: z.string().exactOptional(),
    order__orderer__notes__iexact: z.string().exactOptional(),
    order__orderer__notes__istartswith: z.string().exactOptional(),
    order__orderer__phones__contained_by: z.string().exactOptional(),
    order__orderer__phones__contains: z.string().exactOptional(),
    order__orderer__phones__overlap: z.string().exactOptional(),
  }),
  json: TaskActionSchema,
})

export const getTimeLocationFeaturesIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    state: z.enum(['unknown', 'stopped', 'moving']).exactOptional(),
    time__date: z.iso.date().exactOptional(),
    time__date_or_isnull: z.iso.date().exactOptional(),
    time__gt: z.string().exactOptional(),
    time__gt_or_isnull: z.string().exactOptional(),
    time__gte: z.string().exactOptional(),
    time__gte_or_isnull: z.string().exactOptional(),
    time__lt: z.string().exactOptional(),
    time__lt_or_isnull: z.string().exactOptional(),
    time__lte: z.string().exactOptional(),
    time__lte_or_isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
})

export const postTimeLocationFeaturesIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z
    .object({
      accuracy: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      altitude: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      battery_level: z
        .string()
        .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
        .nullable()
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      heading: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      location: z.object({
        coordinates: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            )
            .length(2),
        ),
        type: LocationTypeEnumSchema,
      }),
      model: z.string().meta({ readOnly: true }),
      source: z.string().meta({ readOnly: true }),
      speed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      state: TimeLocationStateEnumSchema.exactOptional(),
      time: z.iso.datetime({ offset: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      user: z.url().meta({ readOnly: true }),
    })
    .meta({
      description:
        'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    }),
  json: TimeLocationFeatureSchema,
})

export const getTimeLocationFeaturesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putTimeLocationFeaturesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z
    .object({
      accuracy: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      altitude: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      battery_level: z
        .string()
        .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
        .nullable()
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      heading: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      location: z.object({
        coordinates: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            )
            .length(2),
        ),
        type: LocationTypeEnumSchema,
      }),
      model: z.string().meta({ readOnly: true }),
      source: z.string().meta({ readOnly: true }),
      speed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      state: TimeLocationStateEnumSchema.exactOptional(),
      time: z.iso.datetime({ offset: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      user: z.url().meta({ readOnly: true }),
    })
    .meta({
      description:
        'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    }),
  json: TimeLocationFeatureSchema,
})

export const deleteTimeLocationFeaturesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchTimeLocationFeaturesIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z
    .object({
      accuracy: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      altitude: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      battery_level: z
        .string()
        .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
        .nullable()
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      heading: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      id: z.uuid().meta({ readOnly: true }).exactOptional(),
      location: z
        .object({
          coordinates: z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
              )
              .length(2),
          ),
          type: LocationTypeEnumSchema,
        })
        .exactOptional(),
      model: z.string().meta({ readOnly: true }).exactOptional(),
      source: z.string().meta({ readOnly: true }).exactOptional(),
      speed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-2147483648).max(2147483647),
            )
            .nullable(),
        )
        .exactOptional(),
      state: TimeLocationStateEnumSchema.exactOptional(),
      time: z.iso.datetime({ offset: true }).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      user: z.url().meta({ readOnly: true }).exactOptional(),
    })
    .meta({
      description:
        'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    }),
  json: PatchedTimeLocationFeatureSchema,
})

export const getTimeLocationsIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    state: z.enum(['unknown', 'stopped', 'moving']).exactOptional(),
    time__date: z.iso.date().exactOptional(),
    time__date_or_isnull: z.iso.date().exactOptional(),
    time__gt: z.string().exactOptional(),
    time__gt_or_isnull: z.string().exactOptional(),
    time__gte: z.string().exactOptional(),
    time__gte_or_isnull: z.string().exactOptional(),
    time__lt: z.string().exactOptional(),
    time__lt_or_isnull: z.string().exactOptional(),
    time__lte: z.string().exactOptional(),
    time__lte_or_isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
})

export const postTimeLocationsIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    accuracy: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable(),
      )
      .exactOptional(),
    altitude: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable(),
      )
      .exactOptional(),
    battery_level: z
      .string()
      .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
      .nullable()
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    heading: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable(),
      )
      .exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    location: z.object({
      coordinates: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
          )
          .length(2),
      ),
      type: LocationTypeEnumSchema,
    }),
    source: z.string().meta({ readOnly: true }),
    speed: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable(),
      )
      .exactOptional(),
    state: TimeLocationStateEnumSchema.exactOptional(),
    time: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    user: z.url().meta({ readOnly: true }),
  }),
  json: TimeLocationSchema,
})

export const getTimeLocationsIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getTrackersIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const postTrackersIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    active_states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TaskStateEnumSchema),
      )
      .exactOptional(),
    active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    autozoom: z.stringbool().exactOptional(),
    created_by: z.url().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    max_zoom_level: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable(),
      )
      .exactOptional(),
    queued_states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TaskStateEnumSchema),
      )
      .exactOptional(),
    reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    reviews_allowed: z.stringbool().exactOptional(),
    show_call_action: z.stringbool().exactOptional(),
    show_destination: z.stringbool().exactOptional(),
    show_driver_info: z.stringbool().exactOptional(),
    show_eta: z.stringbool().exactOptional(),
    show_logo: z.stringbool().exactOptional(),
    show_path: z.stringbool().exactOptional(),
    show_predicted_delivery: z.stringbool().exactOptional(),
    show_sms_action: z.stringbool().exactOptional(),
    tasks: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.url()),
    ),
    tracking_page_url: z.url().meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: TrackerSchema,
})

export const getTrackersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putTrackersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    active_states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TaskStateEnumSchema),
      )
      .exactOptional(),
    active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    autozoom: z.stringbool().exactOptional(),
    created_by: z.url().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    max_zoom_level: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable(),
      )
      .exactOptional(),
    queued_states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TaskStateEnumSchema),
      )
      .exactOptional(),
    reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    reviews_allowed: z.stringbool().exactOptional(),
    show_call_action: z.stringbool().exactOptional(),
    show_destination: z.stringbool().exactOptional(),
    show_driver_info: z.stringbool().exactOptional(),
    show_eta: z.stringbool().exactOptional(),
    show_logo: z.stringbool().exactOptional(),
    show_path: z.stringbool().exactOptional(),
    show_predicted_delivery: z.stringbool().exactOptional(),
    show_sms_action: z.stringbool().exactOptional(),
    tasks: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.url()),
    ),
    tracking_page_url: z.url().meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  }),
  json: TrackerSchema,
})

export const patchTrackersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    active_states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TaskStateEnumSchema),
      )
      .exactOptional(),
    active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    autozoom: z.stringbool().exactOptional(),
    created_by: z.url().meta({ readOnly: true }).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    max_zoom_level: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-2147483648).max(2147483647),
          )
          .nullable(),
      )
      .exactOptional(),
    queued_states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TaskStateEnumSchema),
      )
      .exactOptional(),
    reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    reviews_allowed: z.stringbool().exactOptional(),
    show_call_action: z.stringbool().exactOptional(),
    show_destination: z.stringbool().exactOptional(),
    show_driver_info: z.stringbool().exactOptional(),
    show_eta: z.stringbool().exactOptional(),
    show_logo: z.stringbool().exactOptional(),
    show_path: z.stringbool().exactOptional(),
    show_predicted_delivery: z.stringbool().exactOptional(),
    show_sms_action: z.stringbool().exactOptional(),
    tasks: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.url()),
      )
      .exactOptional(),
    tracking_page_url: z.url().meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  }),
  json: PatchedTrackerSchema,
})

export const getTrackersIdPublicIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getUsersIndexHandler = defineHandler({
  query: z.object({
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
})

export const postUsersIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: AuthenticatedUserCreateSchema,
})

export const getUsersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const putUsersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: AuthenticatedUserUpdateSchema,
})

export const deleteUsersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const patchUsersIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: PatchedAuthenticatedUserUpdateSchema,
})

export const postUsersIdActivateIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: UserActivationSchema,
})

export const getUsersIdOnDutyIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const putUsersIdOnDutyIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
  json: OnDutySchema,
})

export const deleteUsersIdOnDutyIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xml']).exactOptional() }),
})

export const getUsersOnDutyLogIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    account_role: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    mode: z.enum(['online', 'offline']).exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.enum(['on_duty', 'off_duty']).exactOptional(),
    timestamp__date: z.iso.date().exactOptional(),
    timestamp__date_or_isnull: z.iso.date().exactOptional(),
    timestamp__gt: z.string().exactOptional(),
    timestamp__gt_or_isnull: z.string().exactOptional(),
    timestamp__gte: z.string().exactOptional(),
    timestamp__gte_or_isnull: z.string().exactOptional(),
    timestamp__lt: z.string().exactOptional(),
    timestamp__lt_or_isnull: z.string().exactOptional(),
    timestamp__lte: z.string().exactOptional(),
    timestamp__lte_or_isnull: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
})

export const postUsersOnDutyLogIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: WorkingStateSchema,
  json: WorkingStateSchema,
})

export const getUsersOnDutyLogIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getWebhooksIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    document_events: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    review_events: z.string().exactOptional(),
    search: z.string().exactOptional(),
    signature_events: z.string().exactOptional(),
    state: z.enum(['inactive', 'active', 'disabled']).exactOptional(),
    task_events: z.string().exactOptional(),
    version: z.string().exactOptional(),
  }),
})

export const postWebhooksIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    disable_message: z.string().meta({ readOnly: true }),
    disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    document_events: z.stringbool().exactOptional(),
    failure_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ readOnly: true }),
    headers: z.record(z.string(), z.any()).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    name: z.string().max(100),
    notification_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    review_events: z.stringbool().exactOptional(),
    shared_secret: z.string().max(40).exactOptional(),
    signature_events: z.stringbool().exactOptional(),
    state: WebhookStateEnumSchema.meta({ readOnly: true }),
    target: z.url().max(200),
    task_events: z.stringbool().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    version: VersionEnumSchema.exactOptional(),
  }),
  json: WebhookSchema,
})

export const getWebhooksIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const putWebhooksIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    disable_message: z.string().meta({ readOnly: true }),
    disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    document_events: z.stringbool().exactOptional(),
    failure_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ readOnly: true }),
    headers: z.record(z.string(), z.any()).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    name: z.string().max(100),
    notification_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    review_events: z.stringbool().exactOptional(),
    shared_secret: z.string().max(40).exactOptional(),
    signature_events: z.stringbool().exactOptional(),
    state: WebhookStateEnumSchema.meta({ readOnly: true }),
    target: z.url().max(200),
    task_events: z.stringbool().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    version: VersionEnumSchema.exactOptional(),
  }),
  json: WebhookSchema,
})

export const deleteWebhooksIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const patchWebhooksIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url().exactOptional(),
    activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    disable_message: z.string().meta({ readOnly: true }).exactOptional(),
    disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    document_events: z.stringbool().exactOptional(),
    failure_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ readOnly: true })
      .exactOptional(),
    headers: z.record(z.string(), z.any()).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    name: z.string().max(100).exactOptional(),
    notification_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    review_events: z.stringbool().exactOptional(),
    shared_secret: z.string().max(40).exactOptional(),
    signature_events: z.stringbool().exactOptional(),
    state: WebhookStateEnumSchema.meta({ readOnly: true }).exactOptional(),
    target: z.url().max(200).exactOptional(),
    task_events: z.stringbool().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
    version: VersionEnumSchema.exactOptional(),
  }),
  json: PatchedWebhookSchema,
})

export const postWebhooksIdActiveIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    disable_message: z.string().meta({ readOnly: true }),
    disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    document_events: z.stringbool().exactOptional(),
    failure_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ readOnly: true }),
    headers: z.record(z.string(), z.any()).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    name: z.string().max(100),
    notification_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    review_events: z.stringbool().exactOptional(),
    shared_secret: z.string().max(40).exactOptional(),
    signature_events: z.stringbool().exactOptional(),
    state: WebhookStateEnumSchema.meta({ readOnly: true }),
    target: z.url().max(200),
    task_events: z.stringbool().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    version: VersionEnumSchema.exactOptional(),
  }),
  json: WebhookSchema,
})

export const postWebhooksIdInactiveIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: z.object({
    account: z.url(),
    activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    disable_message: z.string().meta({ readOnly: true }),
    disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    document_events: z.stringbool().exactOptional(),
    failure_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ readOnly: true }),
    headers: z.record(z.string(), z.any()).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    name: z.string().max(100),
    notification_emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email().max(254)),
      )
      .exactOptional(),
    review_events: z.stringbool().exactOptional(),
    shared_secret: z.string().max(40).exactOptional(),
    signature_events: z.stringbool().exactOptional(),
    state: WebhookStateEnumSchema.meta({ readOnly: true }),
    target: z.url().max(200),
    task_events: z.stringbool().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    version: VersionEnumSchema.exactOptional(),
  }),
  json: WebhookSchema,
})

export const getWorkerFeaturesIndexHandler = defineHandler({
  query: z.object({
    account: z.uuid().exactOptional(),
    account__in: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    state: z.enum(['unknown', 'stopped', 'moving']).exactOptional(),
    time__date: z.iso.date().exactOptional(),
    time__date_or_isnull: z.iso.date().exactOptional(),
    time__gt: z.string().exactOptional(),
    time__gt_or_isnull: z.string().exactOptional(),
    time__gte: z.string().exactOptional(),
    time__gte_or_isnull: z.string().exactOptional(),
    time__lt: z.string().exactOptional(),
    time__lt_or_isnull: z.string().exactOptional(),
    time__lte: z.string().exactOptional(),
    time__lte_or_isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
    user: z.uuid().exactOptional(),
    user__in: z.string().exactOptional(),
  }),
})

export const getWorkerFeaturesUserIdIndexHandler = defineHandler({
  param: z.object({ user_id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})

export const getWorkerTracksIndexHandler = defineHandler({
  query: z.object({
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    end_time__date: z.iso.date().exactOptional(),
    end_time__date_or_isnull: z.iso.date().exactOptional(),
    end_time__gt: z.string().exactOptional(),
    end_time__gt_or_isnull: z.string().exactOptional(),
    end_time__gte: z.string().exactOptional(),
    end_time__gte_or_isnull: z.string().exactOptional(),
    end_time__lt: z.string().exactOptional(),
    end_time__lt_or_isnull: z.string().exactOptional(),
    end_time__lte: z.string().exactOptional(),
    end_time__lte_or_isnull: z.string().exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    start_time__date: z.iso.date().exactOptional(),
    start_time__date_or_isnull: z.iso.date().exactOptional(),
    start_time__gt: z.string().exactOptional(),
    start_time__gt_or_isnull: z.string().exactOptional(),
    start_time__gte: z.string().exactOptional(),
    start_time__gte_or_isnull: z.string().exactOptional(),
    start_time__lt: z.string().exactOptional(),
    start_time__lt_or_isnull: z.string().exactOptional(),
    start_time__lte: z.string().exactOptional(),
    start_time__lte_or_isnull: z.string().exactOptional(),
    updated_at__date: z.iso.date().exactOptional(),
    updated_at__date_or_isnull: z.iso.date().exactOptional(),
    updated_at__gt: z.string().exactOptional(),
    updated_at__gt_or_isnull: z.string().exactOptional(),
    updated_at__gte: z.string().exactOptional(),
    updated_at__gte_or_isnull: z.string().exactOptional(),
    updated_at__lt: z.string().exactOptional(),
    updated_at__lt_or_isnull: z.string().exactOptional(),
    updated_at__lte: z.string().exactOptional(),
    updated_at__lte_or_isnull: z.string().exactOptional(),
  }),
})

export const getWorkingStateIndexHandler = defineHandler({
  query: z.object({
    account: z.string().exactOptional(),
    account_role: z.string().exactOptional(),
    created_at__date: z.iso.date().exactOptional(),
    created_at__date_or_isnull: z.iso.date().exactOptional(),
    created_at__gt: z.string().exactOptional(),
    created_at__gt_or_isnull: z.string().exactOptional(),
    created_at__gte: z.string().exactOptional(),
    created_at__gte_or_isnull: z.string().exactOptional(),
    created_at__lt: z.string().exactOptional(),
    created_at__lt_or_isnull: z.string().exactOptional(),
    created_at__lte: z.string().exactOptional(),
    created_at__lte_or_isnull: z.string().exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.enum(['json', 'xlsx']).exactOptional(),
    mode: z.enum(['online', 'offline']).exactOptional(),
    ordering: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.enum(['on_duty', 'off_duty']).exactOptional(),
    timestamp__date: z.iso.date().exactOptional(),
    timestamp__date_or_isnull: z.iso.date().exactOptional(),
    timestamp__gt: z.string().exactOptional(),
    timestamp__gt_or_isnull: z.string().exactOptional(),
    timestamp__gte: z.string().exactOptional(),
    timestamp__gte_or_isnull: z.string().exactOptional(),
    timestamp__lt: z.string().exactOptional(),
    timestamp__lt_or_isnull: z.string().exactOptional(),
    timestamp__lte: z.string().exactOptional(),
    timestamp__lte_or_isnull: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
})

export const postWorkingStateIndexHandler = defineHandler({
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
  form: WorkingStateSchema,
  json: WorkingStateSchema,
})

export const getWorkingStateIdIndexHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({ format: z.enum(['json', 'xlsx']).exactOptional() }),
})
