import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LocationTypeEnumSchema = type("'Point'")

export type LocationTypeEnum = typeof LocationTypeEnumSchema.infer

export const LocationSchema = type({
  coordinates: type('number[]').and(type('unknown[] == 2')),
  type: LocationTypeEnumSchema,
})

export type Location = typeof LocationSchema.infer

export const NestedAddressSchema = type({
  'apartment_number?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'city?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'country?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'country_code?': type('string').narrow(
    (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
  ),
  'formatted_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  geocode_failed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  geocoded_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'google_place_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'house_number?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'location?': type(LocationSchema).or('null'),
  'point_of_interest?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'postal_code?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'raw_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'state?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'street?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
})

export type NestedAddress = typeof NestedAddressSchema.infer

export const AccountBillingMethodEnumSchema = type(
  "'braintree' | 'free' | 'invoice' | 'stripe' | 'trial'",
)

export type AccountBillingMethodEnum = typeof AccountBillingMethodEnumSchema.infer

export const CountryCodeEnumSchema = type.enumerated(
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
)

export type CountryCodeEnum = typeof CountryCodeEnumSchema.infer

export const BlankEnumSchema = type("''")

export type BlankEnum = typeof BlankEnumSchema.infer

export const DateFormatEnumSchema = type(
  "'DD.MM.YYYY' | 'YYYY-MM-DD' | 'DD/MM/YYYY' | 'MM/DD/YYYY'",
)

export type DateFormatEnum = typeof DateFormatEnumSchema.infer

export const DistanceUnitsEnumSchema = type("'kilometers' | 'miles'")

export type DistanceUnitsEnum = typeof DistanceUnitsEnumSchema.infer

export const FeatureAddressAutosuggestProviderEnumSchema = type(
  "'google' | 'heremaps' | 'regio' | 'janaseta'",
)

export type FeatureAddressAutosuggestProviderEnum =
  typeof FeatureAddressAutosuggestProviderEnumSchema.infer

export const LanguageEnumSchema = type.enumerated(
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
)

export type LanguageEnum = typeof LanguageEnumSchema.infer

export const ObjectiveEnumSchema = type("'vehicles' | 'transport_time' | 'completion_time'")

export type ObjectiveEnum = typeof ObjectiveEnumSchema.infer

export const AccountStateEnumSchema = type(
  "'active' | 'deactive' | 'trial_expired' | 'payment_overdue'",
)

export type AccountStateEnum = typeof AccountStateEnumSchema.infer

export const TaskExpiryStateEnumSchema = type("'cancelled' | 'completed'")

export type TaskExpiryStateEnum = typeof TaskExpiryStateEnumSchema.infer

export const TimeFormatEnumSchema = type("'HH:mm' | 'h:mm A'")

export type TimeFormatEnum = typeof TimeFormatEnumSchema.infer

export const TimezoneEnumSchema = type.enumerated(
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
)

export type TimezoneEnum = typeof TimezoneEnumSchema.infer

export const Type21dEnumSchema = type("'service' | 'delivery'")

export type Type21dEnum = typeof Type21dEnumSchema.infer

export const AccountSchema = type({
  'address?': type(NestedAddressSchema).or('null'),
  'assignee_proximity_radius?': 'number.integer >= 0 & number.integer <= 2147483647',
  'auto_assign_max_distance?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('How far can a task be auto assigned to a worker in meters?'),
  'auto_assign_max_tasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('How many tasks can be auto assigned to a worker?'),
  'auto_assign_optimize?': type('boolean').describe(
    'Check the optimizer results before assignment?',
  ),
  'auto_assign_orders?': 'boolean',
  'auto_assign_rotate?': type(type({}))
    .or('null')
    .describe(
      'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
    ),
  'auto_assign_time_before?': 'string | null',
  'billing_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'billing_company?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'billing_country?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'billing_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  billing_method: AccountBillingMethodEnumSchema,
  'billing_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'billing_phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'billing_vatin?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  calendar_task_template: 'string',
  'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
  custom_integration_url: 'string.url',
  dashboard_task_template: 'string',
  dashboard_worker_limit: 'number.integer',
  'date_format?': DateFormatEnumSchema,
  'distance_units?': DistanceUnitsEnumSchema,
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
  'feature_app_task_search?': 'boolean',
  feature_change_task_account: 'boolean',
  'feature_document_signing?': type('boolean').describe('Allow choosing documents to sign.'),
  feature_geocoding_country_code: CountryCodeEnumSchema.describe(
    'Limit geocoding to the selected country.',
  ),
  'feature_navigation_app_selection?': 'boolean',
  'feature_navigation_use_address?': 'boolean',
  'feature_show_tutorial?': 'boolean',
  'feature_show_unassigned_to_workers?': 'boolean',
  'feature_task_accept?': 'boolean',
  'feature_task_created_sound?': 'boolean',
  'feature_task_reject?': 'boolean',
  'feature_tracker_reviews_allowed?': 'boolean',
  id: 'string.uuid',
  'language?': LanguageEnumSchema,
  managers: 'string.url',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'notification_emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  'optimization_objective?': ObjectiveEnumSchema.describe(
    'Specify the default objective for your optimizationions',
  ),
  'optimize_after_create?': 'boolean',
  owner: 'string.url',
  'reference_autogenerate?': 'boolean',
  'reference_length?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reference_offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reference_prefix?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'registry_code?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'review_emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  'route_end_address?': type(NestedAddressSchema).or('null'),
  'route_start_address?': type(NestedAddressSchema).or('null'),
  slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
  state: AccountStateEnumSchema,
  stripe_customer_id: 'string',
  stripe_payment_method_id: type('string').describe(
    'Reflects current default payment method. For reference only. ',
  ),
  'task_duration?': type({}),
  'task_expiry_duration_from_complete_after?': type(type({})).or('null').describe('HH:mm:ss'),
  'task_expiry_duration_from_complete_before?': type(type({})).or('null').describe('HH:mm:ss'),
  'task_expiry_state?': TaskExpiryStateEnumSchema,
  'time_format?': TimeFormatEnumSchema,
  'timezone?': TimezoneEnumSchema,
  'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
  url: 'string.url',
  'vatin?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'website?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  workers: 'string.url',
})

export type Account = typeof AccountSchema.infer

export const AccountOwnerChangeSchema = type({ owner: 'string.url' })

export type AccountOwnerChange = typeof AccountOwnerChangeSchema.infer

export const AccountRoleStateEnumSchema = type("'inactive' | 'active' | 'deleted'")

export type AccountRoleStateEnum = typeof AccountRoleStateEnumSchema.infer

export const VehicleProfileEnumSchema = type(
  "'bike' | 'bus' | 'car' | 'foot' | 'scooter' | 'small_truck' | 'truck'",
)

export type VehicleProfileEnum = typeof VehicleProfileEnumSchema.infer

export const AccountRoleSchema = type({
  account: 'string.url',
  activated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'display_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  email: 'string.email',
  id: 'string.uuid',
  is_active: 'boolean',
  'is_integration?': 'boolean',
  'is_manager?': 'boolean',
  is_on_duty: 'boolean',
  'is_worker?': 'boolean',
  last_time_location: 'string.url',
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'route_end_address?': type(NestedAddressSchema).or('null'),
  'route_start_address?': type(NestedAddressSchema).or('null'),
  'show_unassigned?': 'boolean',
  signature_image: 'string.url',
  state: AccountRoleStateEnumSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  'user?': 'string.url',
  'vehicle_capacity?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'vehicle_profile?': VehicleProfileEnumSchema,
  'vehicle_registration_number?': type('string').narrow(
    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
  ),
  'vehicle_service_time_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
  'vehicle_speed_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
})

export type AccountRole = typeof AccountRoleSchema.infer

export const AccountRoleActivationSchema = type({ token: 'string.uuid' })

export type AccountRoleActivation = typeof AccountRoleActivationSchema.infer

export const AccountRoleTokenSchema = type({ token: 'string.uuid' })

export type AccountRoleToken = typeof AccountRoleTokenSchema.infer

export const AccountStripePaymentMethodAttachSchema = type({
  'set_default?': 'boolean',
  'stripe_customer_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  stripe_payment_method_id: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Reflects current default payment method. For reference only. '),
})

export type AccountStripePaymentMethodAttach = typeof AccountStripePaymentMethodAttachSchema.infer

export const AccountStripePaymentMethodDetachSchema = type({
  stripe_payment_method_id: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Reflects current default payment method. For reference only. '),
})

export type AccountStripePaymentMethodDetach = typeof AccountStripePaymentMethodDetachSchema.infer

export const AccountStripePaymentMethodGetSchema = type({
  payment_method_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type AccountStripePaymentMethodGet = typeof AccountStripePaymentMethodGetSchema.infer

export const AccountStripePaymentMethodSetDefaultSchema = type({
  stripe_payment_method_id: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Reflects current default payment method. For reference only. '),
})

export type AccountStripePaymentMethodSetDefault =
  typeof AccountStripePaymentMethodSetDefaultSchema.infer

export const AccountStripePaymentMethodsSchema = type({
  default_payment_method_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type AccountStripePaymentMethods = typeof AccountStripePaymentMethodsSchema.infer

export const AccountStripeSetupAttemptGetSchema = type({
  setup_attempt_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type AccountStripeSetupAttemptGet = typeof AccountStripeSetupAttemptGetSchema.infer

export const AccountStripeSetupIntentCreateSchema = type({
  payment_method_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type AccountStripeSetupIntentCreate = typeof AccountStripeSetupIntentCreateSchema.infer

export const AccountStripeSetupIntentGetSchema = type({
  setup_intent_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type AccountStripeSetupIntentGet = typeof AccountStripeSetupIntentGetSchema.infer

export const AccountStripeSetupIntentsGetSchema = type({
  'payment_method_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
})

export type AccountStripeSetupIntentsGet = typeof AccountStripeSetupIntentsGetSchema.infer

export const AccountUserSchema = type({
  display_name: 'string',
  email: 'string.email',
  first_name: 'string',
  id: 'string.uuid',
  is_on_duty: 'boolean',
  last_name: 'string',
  phone: 'string',
  url: 'string.url',
})

export type AccountUser = typeof AccountUserSchema.infer

export const ActionEnumSchema = type(
  "'update' | 'reassign' | 'assign' | 'accept' | 'unaccept' | 'reject' | 'unassign' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away'",
)

export type ActionEnum = typeof ActionEnumSchema.infer

export const AddonSchema = type({
  description: 'string',
  icon: 'string',
  id: 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  price: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  short_description: 'string',
  unit: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
})

export type Addon = typeof AddonSchema.infer

export const AppEnumSchema = type("'android' | 'ios' | 'web'")

export type AppEnum = typeof AppEnumSchema.infer

export const AssigneeProximityEnumSchema = type("'away' | 'near'")

export type AssigneeProximityEnum = typeof AssigneeProximityEnumSchema.infer

export const AuthTokenSchema = type({ password: 'string', token: 'string', username: 'string' })

export type AuthToken = typeof AuthTokenSchema.infer

export const AuthenticatedUserCreateSchema = type({
  'address?': NestedAddressSchema,
  display_name: 'string',
  email: 'string.email',
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  id: 'string.uuid',
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'password?': 'string',
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  url: 'string.url',
})

export type AuthenticatedUserCreate = typeof AuthenticatedUserCreateSchema.infer

export const AuthenticatedUserUpdateSchema = type({
  'address?': NestedAddressSchema,
  display_name: 'string',
  email: 'string.email',
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  id: 'string.uuid',
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  url: 'string.url',
})

export type AuthenticatedUserUpdate = typeof AuthenticatedUserUpdateSchema.infer

export const BraintreeCustomerSchema = type({
  account: 'string.url',
  'braintree_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
    ),
  ).or('null'),
  'company?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  id: 'string.uuid',
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'payment_method_nonce?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  'vat?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'website?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type BraintreeCustomer = typeof BraintreeCustomerSchema.infer

export const BraintreeTransactionSchema = type({
  amount: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'currency?': type('string').narrow(
    (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
  ),
  customer: 'string.url',
  id: 'string.uuid',
  invoice: 'string.url',
  response: 'string',
  'status?': type('string').narrow(
    (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'type?': type('string').narrow(
    (data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type BraintreeTransaction = typeof BraintreeTransactionSchema.infer

export const ClientSchema = type({
  account: 'string.url',
  'archived?': 'boolean',
  contact_addresses: type(type({ '[string]': 'unknown' })).array(),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type Client = typeof ClientSchema.infer

export const ClientRoleSchema = type({
  account: 'string.url',
  client: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  'is_active?': type('boolean').describe(
    'Designates whether this Client Role should be treated as active.',
  ),
  'is_manager?': 'boolean',
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  user: 'string.url',
})

export type ClientRole = typeof ClientRoleSchema.infer

export const ConfigurationDefaultsSchema = type({
  distance_units: 'string',
  task_duration: type({}),
})

export type ConfigurationDefaults = typeof ConfigurationDefaultsSchema.infer

export const LevelEnumSchema = type("'danger' | 'warning' | 'success'")

export type LevelEnum = typeof LevelEnumSchema.infer

export const ConfigurationNotificationSchema = type({
  level: LevelEnumSchema,
  message: 'string',
  'open_in_new_window?': 'boolean',
  'persist?': 'boolean',
  url: 'string.url | null',
})

export type ConfigurationNotification = typeof ConfigurationNotificationSchema.infer

export const ConfigurationSettingsSchema = type({
  date_format: 'string',
  task_command_queue_limit: type({}),
  time_format: 'string',
})

export type ConfigurationSettings = typeof ConfigurationSettingsSchema.infer

export const ReadableUserSchema = type({
  display_name: 'string',
  email: 'string.email',
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  id: 'string.uuid',
  intercom_hash: 'string',
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'signature_image?': 'string.url',
  url: 'string.url',
})

export type ReadableUser = typeof ReadableUserSchema.infer

export const ConfigurationSerializerV2Schema = type({
  account: AccountSchema,
  app: AppEnumSchema,
  auth: type({ '[string]': 'unknown' }),
  billing: type({ '[string]': 'unknown' }),
  defaults: ConfigurationDefaultsSchema,
  features: type({ '[string]': 'unknown' }),
  id: 'string',
  'is_client_role?': 'boolean',
  'is_staff?': 'boolean',
  legacy_views: type({ '[string]': 'unknown' }),
  location: LocationSchema,
  notifications: type(ConfigurationNotificationSchema).array(),
  permissions: type({ '[string]': 'unknown' }),
  settings: ConfigurationSettingsSchema,
  templates: type({ '[string]': 'unknown' }),
  tracking: type({ '[string]': 'unknown' }),
  user: ReadableUserSchema,
  version: 'string',
})

export type ConfigurationSerializerV2 = typeof ConfigurationSerializerV2Schema.infer

export const NestedContactSchema = type({
  'company?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'emails?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).array(),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'notes?': 'string',
  'phones?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).array(),
})

export type NestedContact = typeof NestedContactSchema.infer

export const ContactAddressSchema = type({
  account: 'string.url',
  address: NestedAddressSchema,
  'client?': 'string.url',
  contact: NestedContactSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  id: 'string.uuid',
  'is_orderer?': 'boolean',
  'is_receiver?': 'boolean',
  'source?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type ContactAddress = typeof ContactAddressSchema.infer

export const TasksBackgroundImportStateEnumSchema = type(
  "'pending' | 'started' | 'completed' | 'failed'",
)

export type TasksBackgroundImportStateEnum = typeof TasksBackgroundImportStateEnumSchema.infer

export const ContactAddressBackgroundImportSchema = type({
  account: 'string.url',
  celery_task_id: 'string',
  completed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  contact_addresses_created: 'string.url[]',
  contact_addresses_data: type(type({ '[string]': 'unknown' })).array(),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  errors: type({ '[string]': 'unknown' }),
  failed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  state: TasksBackgroundImportStateEnumSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type ContactAddressBackgroundImport = typeof ContactAddressBackgroundImportSchema.infer

export const ContactAddressExportSchema = type({
  'account__name?': 'string',
  'address__apartment_number?': 'string',
  'address__city?': 'string',
  'address__country?': 'string',
  'address__country_code?': 'string',
  'address__formatted_address?': 'string',
  'address__google_place_id?': 'string',
  'address__house_number?': 'string',
  address__location: LocationSchema,
  'address__point_of_interest?': 'string',
  'address__postal_code?': 'string',
  'address__raw_address?': 'string',
  'address__state?': 'string',
  'address__street?': 'string',
  'contact__company?': 'string',
  'contact__emails?': 'string[]',
  'contact__name?': 'string',
  'contact__notes?': 'string',
  'contact__phones?': 'string[]',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  id: 'string.uuid',
  'is_orderer?': 'boolean',
  'is_receiver?': 'boolean',
  'source?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ContactAddressExport = typeof ContactAddressExportSchema.infer

export const OrderSchema = type({
  account: 'string.url',
  'auto_assign?': 'boolean',
  'client?': 'string.url | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'id?': 'string.uuid | null',
  'reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  tasks: 'string.url[]',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type Order = typeof OrderSchema.infer

export const TaskMetadataSchema = type({
  'accepted_distance?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'accepted_duration?': type(type({})).or('null'),
  'active_distance?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'active_duration?': type(type({})).or('null'),
  'assigned_distance?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'assigned_duration?': type(type({})).or('null'),
  'cancelled_distance?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'cancelled_duration?': type(type({})).or('null'),
  'completed_distance?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'completed_duration?': type(type({})).or('null'),
  'documents_count?': 'number.integer >= 0 & number.integer <= 32767 | null',
  'events_count?': 'number.integer >= 0 & number.integer <= 32767 | null',
  'failed_distance?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'failed_duration?': type(type({})).or('null'),
  'forms_completed_count?': 'number.integer >= 0 & number.integer <= 32767 | null',
  'forms_count?': 'number.integer >= 0 & number.integer <= 32767 | null',
  id: 'string.uuid',
  'last_accepted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_active_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_assigned_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_cancelled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_task_event_notes?': 'string',
  'last_transit_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_unassigned_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'signatures_count?': 'number.integer >= 0 & number.integer <= 32767 | null',
  task: 'string.url',
  'task_event_notes_count?': 'number.integer >= 0 & number.integer <= 32767 | null',
  'transit_distance?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'transit_duration?': type(type({})).or('null'),
  'unassigned_distance?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'unassigned_duration?': type(type({})).or('null'),
  url: 'string.url',
})

export type TaskMetadata = typeof TaskMetadataSchema.infer

export const TaskCategoryEnumSchema = type("'assignment' | 'pick_up' | 'drop_off' | 'warehouse'")

export type TaskCategoryEnum = typeof TaskCategoryEnumSchema.infer

export const LegacyNestedContactSchema = type({
  'company?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'email?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'emails?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).array(),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'notes?': 'string',
  'phone?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'phones?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).array(),
}).describe(
  'Support depreciated fields phone and email\n\nwrite to new fields phones[0] and emails[0]',
)

export type LegacyNestedContact = typeof LegacyNestedContactSchema.infer

export const TaskStateEnumSchema = type(
  "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
)

export type TaskStateEnum = typeof TaskStateEnumSchema.infer

export const LegacyTaskSchema = type({
  account: 'string.url',
  actions: type({ '[string]': 'unknown' }),
  address: NestedAddressSchema,
  'assignee?': 'string.url | null',
  assignee_proximity: AssigneeProximityEnumSchema,
  'auto_assign?': 'boolean',
  cancelled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'category?': TaskCategoryEnumSchema,
  'complete_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'complete_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  completed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contact?': LegacyNestedContactSchema,
  counts: type({ '[string]': 'unknown' }),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  'description?': 'string',
  documents: 'string.url',
  'duration?': type(type({})).or('null'),
  events: 'string.url',
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  forms: type({ '[string]': 'unknown' }),
  'id?': 'string.uuid | null',
  'is_full_load?': 'boolean',
  issues: 'string[]',
  'metafields?': type({ '[string]': 'unknown' }),
  'order?': 'string.url | null',
  order_reference: 'string',
  'orderer?': 'string.url | null',
  orderer_name: 'string',
  'position?': 'number >= 0 & number <= 253402300799 | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'receiver?': 'string.url | null',
  'reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'route?': 'string.url | null',
  'scheduled_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  signatures: 'string.url',
  'size?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  state: TaskStateEnumSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type LegacyTask = typeof LegacyTaskSchema.infer

export const TimeLocationStateEnumSchema = type("'unknown' | 'stopped' | 'moving'")

export type TimeLocationStateEnum = typeof TimeLocationStateEnumSchema.infer

export const WorkerFeatureSchema = type({
  'accuracy?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'altitude?': 'number.integer | null',
  'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'heading?': 'number.integer | null',
  id: 'string.uuid',
  location: LocationSchema,
  model: 'string',
  source: 'string',
  'speed?': 'number.integer | null',
  'state?': TimeLocationStateEnumSchema,
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  time_location: 'string.url',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  user: 'string.url',
  user_name: 'string',
}).describe(
  'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
)

export type WorkerFeature = typeof WorkerFeatureSchema.infer

export const DashboardSceneSchema = type({
  assigned_task_counts: type({ '[string]': 'unknown' }),
  orders: type(OrderSchema).array(),
  task_metadatas: type(TaskMetadataSchema).array(),
  tasks: type(LegacyTaskSchema).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  worker_features: type(WorkerFeatureSchema).array(),
  workers: type(AccountUserSchema).array(),
})

export type DashboardScene = typeof DashboardSceneSchema.infer

export const DeviceSchema = type({
  'battery_level?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
  'brand?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'build_number?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'device_country?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  ).or('null'),
  'device_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'device_locale?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'free_disk_storage?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow(
        (data, ctx) => data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
      )
      .narrow(
        (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
      ),
  ).or('null'),
  id: 'string.uuid',
  'ios_app_tracking_permission?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'is_charging?': 'boolean | null',
  'location_permission?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'manufacturer?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'model?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'motion_permission?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'notification_permission?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'readable_version?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'system_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'system_version?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'timezone?': type(TimezoneEnumSchema).or(BlankEnumSchema),
  url: 'string.url',
  user: 'string.url',
  'version?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
})

export type Device = typeof DeviceSchema.infer

export const SourceEnumSchema = type("'web' | 'mobile' | 'integration'")

export type SourceEnum = typeof SourceEnumSchema.infer

export const NullEnumSchema = type('null')

export type NullEnum = typeof NullEnumSchema.infer

export const DocumentSchema = type({
  'account?': 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  'description?': 'string',
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  file: 'string.url',
  file_name: 'string',
  'file_upload?': 'string.url | null',
  id: 'string.uuid',
  mimetype: 'string',
  'order?': 'string.url | null',
  'source?': type(type(type(SourceEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or('null'),
  'task?': 'string.url | null',
  thumbnail: 'string.url',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  'visible_to_client?': 'boolean',
  'visible_to_worker?': 'boolean',
})

export type Document = typeof DocumentSchema.infer

export const DocumentDeleteActionSchema = type({ account: 'string.url', documents: 'string.url[]' })

export type DocumentDeleteAction = typeof DocumentDeleteActionSchema.infer

export const EmailStateEnumSchema = type("'queued' | 'over_quota' | 'sent' | 'failed' | 'received'")

export type EmailStateEnum = typeof EmailStateEnumSchema.infer

export const EmailSchema = type({
  account: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'external_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
  ),
  failed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'from_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  id: 'string.uuid',
  message: 'string',
  notification: 'string.url',
  received_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reply_to_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  sender: 'string.url',
  sent_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  state: EmailStateEnumSchema,
  subject: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'to_emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  url: 'string.url',
})

export type Email = typeof EmailSchema.infer

export const EventEnumSchema = type(
  "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
)

export type EventEnum = typeof EventEnumSchema.infer

export const ExportModelEnumSchema = type("'tasks'")

export type ExportModelEnum = typeof ExportModelEnumSchema.infer

export const FormatEnumSchema = type("'json' | 'xlsx'")

export type FormatEnum = typeof FormatEnumSchema.infer

export const ExportSchema = type({
  account: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  export_model: ExportModelEnumSchema,
  'field_names?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    ).array(),
  ).or('null'),
  format: FormatEnumSchema,
  id: 'string.uuid',
  link: 'string.url',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type Export = typeof ExportSchema.infer

export const FieldEnumSchema = type("'state' | 'assignee_proximity'")

export type FieldEnum = typeof FieldEnumSchema.infer

export const FormRuleSchema = type({
  account: 'string.url',
  edit_url: type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  id: 'string.uuid',
  'is_active?': 'boolean',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'pdf_url?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  rules: type({ '[string]': 'unknown' }),
  url: 'string.url',
  'view_url?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
})

export type FormRule = typeof FormRuleSchema.infer

export const ImportMappingLineSchema = type({
  'format?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  from_field: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'to_field?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type ImportMappingLine = typeof ImportMappingLineSchema.infer

export const ImportMappingSchema = type({
  account: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  field_names: 'string[]',
  id: 'string.uuid',
  lines: type(ImportMappingLineSchema).array(),
  url: 'string.url',
})

export type ImportMapping = typeof ImportMappingSchema.infer

export const IntegrationRequestSchema = type({
  account: 'string.url',
  id: 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'notes?': 'string',
  user: 'string.url',
})

export type IntegrationRequest = typeof IntegrationRequestSchema.infer

export const InvoiceAccountSchema = type({
  'billing_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'billing_reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'billing_vat?': 'boolean',
  id: 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'registry_code?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
  'vatin?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
})

export type InvoiceAccount = typeof InvoiceAccountSchema.infer

export const InvoiceBillingMethodEnumSchema = type("'braintree' | 'invoice' | 'stripe'")

export type InvoiceBillingMethodEnum = typeof InvoiceBillingMethodEnumSchema.infer

export const InvoiceItemSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  invoice: 'string.url',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  quantity: type('string').and(/^-?\d{0,7}(?:\.\d{0,4})?$/),
  total: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  'unit?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  unit_price: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type InvoiceItem = typeof InvoiceItemSchema.infer

export const InvoiceStateEnumSchema = type(
  "'draft' | 'confirmed' | 'overdue' | 'paid' | 'cancelled'",
)

export type InvoiceStateEnum = typeof InvoiceStateEnumSchema.infer

export const InvoiceSchema = type({
  account: InvoiceAccountSchema,
  billing_method: InvoiceBillingMethodEnumSchema,
  confirmed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  confirmed_by: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  currency: 'string',
  'due_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  items: type(InvoiceItemSchema).array(),
  paid_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  period: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .array()
    .describe('Indicates what period the price was calculated for'),
  pricing: 'string.uuid',
  state: InvoiceStateEnumSchema,
  total_no_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  total_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  total_with_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  vat: 'boolean',
})

export type Invoice = typeof InvoiceSchema.infer

export const ValueTypeEnumSchema = type("'string' | 'integer' | 'decimal' | 'choice'")

export type ValueTypeEnum = typeof ValueTypeEnumSchema.infer

export const MetafieldSchema = type({
  account: 'string.url',
  'choices?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    ).array(),
  ).or('null'),
  'choices_url?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  field_name: 'string',
  id: 'string.uuid',
  'is_editable?': type('boolean').describe('Editable by manager'),
  'is_editable_assignee?': type('boolean').describe('Editable by assignee'),
  'is_persistent?': type('boolean').describe('Metadata, that will be copied to on recurrence.'),
  'is_required?': 'boolean',
  'is_searchable?': 'boolean',
  key: type('string')
    .and(/[a-z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  'label?': type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
  'namespace?': type('string')
    .and(/[a-z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  'ordering?': 'number.integer >= 0 & number.integer <= 2147483647',
  'show_in_detail_view?': 'boolean',
  'show_in_list_view?': 'boolean',
  'show_in_mobile_app?': 'boolean',
  'show_in_pod?': 'boolean',
  'show_when_task_type_assignment?': 'boolean',
  'show_when_task_type_drop_off?': 'boolean',
  'show_when_task_type_pick_up?': 'boolean',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  'value_type?': ValueTypeEnumSchema,
})

export type Metafield = typeof MetafieldSchema.infer

export const MethodEnumSchema = type("'app' | 'email' | 'sms'")

export type MethodEnum = typeof MethodEnumSchema.infer

export const ModeEnumSchema = type("'online' | 'offline'")

export type ModeEnum = typeof ModeEnumSchema.infer

export const RecipientEnumSchema = type("'account' | 'assignee' | 'orderer' | 'contact' | 'client'")

export type RecipientEnum = typeof RecipientEnumSchema.infer

export const NotificationSchema = type({
  'add_tracking_link?': 'boolean',
  'assignee_proximity?': type(
    type(type(AssigneeProximityEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  ).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'emails?': 'string.email[] | null',
  'event?': type(type(type(EventEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or('null'),
  id: 'string.uuid',
  'message?': 'string',
  method: MethodEnumSchema,
  'phones?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).array(),
  'recipient?': type(type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
    'null',
  ),
  'sent_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  sms_count: 'number.integer',
  'state?': type(type(type(TaskStateEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or('null'),
  task: 'string.url',
  'template?': 'string.url | null',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  via_app: 'boolean',
  via_email: 'boolean',
  via_sms: 'boolean',
})

export type Notification = typeof NotificationSchema.infer

export const NotificationTemplateSchema = type({
  account: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email_reply_to?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  'event?': type(EventEnumSchema).or(BlankEnumSchema),
  id: 'string.uuid',
  'is_active?': 'boolean',
  message: 'string',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'phones?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).array(),
  'recipient?': type(type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
    'null',
  ),
  'scheduled_time_change?': 'boolean',
  'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
  'task_category?': type(
    type(type(TaskCategoryEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  ).or('null'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  'via_app?': 'boolean',
  'via_email?': 'boolean',
  'via_sms?': 'boolean',
})

export type NotificationTemplate = typeof NotificationTemplateSchema.infer

export const OnDutySchema = type({ account: 'string.url' })

export type OnDuty = typeof OnDutySchema.infer

export const PublicUserSchema = type({
  display_name: 'string',
  email: 'string.email',
  id: 'string.uuid',
  url: 'string.url',
})

export type PublicUser = typeof PublicUserSchema.infer

export const OrderListSceneSchema = type({
  assignees: type(PublicUserSchema).array(),
  clients: type(ClientSchema).array(),
  orders: type(OrderSchema).array(),
  tasks: type(LegacyTaskSchema).array(),
})

export type OrderListScene = typeof OrderListSceneSchema.infer

export const TaskSerializerV2Schema = type({
  account: 'string.url',
  actions: type({ '[string]': 'unknown' }),
  'address?': NestedAddressSchema,
  'assignee?': 'string.url | null',
  assignee_proximity: AssigneeProximityEnumSchema,
  'auto_assign?': 'boolean',
  'barcodes?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).array(),
  cancelled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'category?': TaskCategoryEnumSchema,
  'complete_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'complete_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  completed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contact?': NestedContactSchema,
  'contact_address?': 'string.url | null',
  'contact_address_external_id?': 'string | null',
  counts: type({ '[string]': 'unknown' }),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'documents?': 'string.url[]',
  'duration?': type(type({})).or('null'),
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  forms: type({ '[string]': 'unknown' }),
  'id?': 'string.uuid | null',
  issues: 'string[]',
  'metafields?': type({ '[string]': 'unknown' }),
  'order?': 'string.url | null',
  'orderer?': 'string.url | null',
  orderer_name: 'string',
  'position?': 'number >= 0 & number <= 253402300799 | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'route?': 'string.url | null',
  'scheduled_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'signatures?': 'string.url[]',
  'size?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  state: TaskStateEnumSchema,
  trackers: 'string.url[]',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type TaskSerializerV2 = typeof TaskSerializerV2Schema.infer

export const OrderSerializerV2Schema = type({
  account: 'string.url',
  'auto_assign?': 'boolean',
  'client?': 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  'description?': 'string',
  documents: 'string.url[]',
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'id?': 'string.uuid | null',
  'orderer?': NestedContactSchema,
  'reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'tasks?': 'string.url[]',
  'tasks_data?': type(TaskSerializerV2Schema).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type OrderSerializerV2 = typeof OrderSerializerV2Schema.infer

export const PaginatedAccountListSchema = type(AccountSchema).array()

export type PaginatedAccountList = typeof PaginatedAccountListSchema.infer

export const PaginatedAccountRoleListSchema = type(AccountRoleSchema).array()

export type PaginatedAccountRoleList = typeof PaginatedAccountRoleListSchema.infer

export const PaginatedAddonListSchema = type(AddonSchema).array()

export type PaginatedAddonList = typeof PaginatedAddonListSchema.infer

export const PaginatedBraintreeCustomerListSchema = type(BraintreeCustomerSchema).array()

export type PaginatedBraintreeCustomerList = typeof PaginatedBraintreeCustomerListSchema.infer

export const PaginatedBraintreeTransactionListSchema = type(BraintreeTransactionSchema).array()

export type PaginatedBraintreeTransactionList = typeof PaginatedBraintreeTransactionListSchema.infer

export const PaginatedClientListSchema = type(ClientSchema).array()

export type PaginatedClientList = typeof PaginatedClientListSchema.infer

export const PaginatedClientRoleListSchema = type(ClientRoleSchema).array()

export type PaginatedClientRoleList = typeof PaginatedClientRoleListSchema.infer

export const PaginatedConfigurationSerializerV2ListSchema = type(
  ConfigurationSerializerV2Schema,
).array()

export type PaginatedConfigurationSerializerV2List =
  typeof PaginatedConfigurationSerializerV2ListSchema.infer

export const PaginatedContactAddressBackgroundImportListSchema = type(
  ContactAddressBackgroundImportSchema,
).array()

export type PaginatedContactAddressBackgroundImportList =
  typeof PaginatedContactAddressBackgroundImportListSchema.infer

export const PaginatedContactAddressExportListSchema = type(ContactAddressExportSchema).array()

export type PaginatedContactAddressExportList = typeof PaginatedContactAddressExportListSchema.infer

export const PaginatedContactAddressListSchema = type(ContactAddressSchema).array()

export type PaginatedContactAddressList = typeof PaginatedContactAddressListSchema.infer

export const PaginatedDashboardSceneListSchema = type(DashboardSceneSchema).array()

export type PaginatedDashboardSceneList = typeof PaginatedDashboardSceneListSchema.infer

export const PaginatedDeviceListSchema = type(DeviceSchema).array()

export type PaginatedDeviceList = typeof PaginatedDeviceListSchema.infer

export const PaginatedDocumentListSchema = type(DocumentSchema).array()

export type PaginatedDocumentList = typeof PaginatedDocumentListSchema.infer

export const PaginatedEmailListSchema = type(EmailSchema).array()

export type PaginatedEmailList = typeof PaginatedEmailListSchema.infer

export const PaginatedExportListSchema = type(ExportSchema).array()

export type PaginatedExportList = typeof PaginatedExportListSchema.infer

export const PaginatedFormRuleListSchema = type(FormRuleSchema).array()

export type PaginatedFormRuleList = typeof PaginatedFormRuleListSchema.infer

export const PaginatedImportMappingListSchema = type(ImportMappingSchema).array()

export type PaginatedImportMappingList = typeof PaginatedImportMappingListSchema.infer

export const PaginatedInvoiceListSchema = type(InvoiceSchema).array()

export type PaginatedInvoiceList = typeof PaginatedInvoiceListSchema.infer

export const PaginatedMetafieldListSchema = type(MetafieldSchema).array()

export type PaginatedMetafieldList = typeof PaginatedMetafieldListSchema.infer

export const PaginatedNotificationListSchema = type(NotificationSchema).array()

export type PaginatedNotificationList = typeof PaginatedNotificationListSchema.infer

export const PaginatedNotificationTemplateListSchema = type(NotificationTemplateSchema).array()

export type PaginatedNotificationTemplateList = typeof PaginatedNotificationTemplateListSchema.infer

export const PaginatedOrderListSceneListSchema = type(OrderListSceneSchema).array()

export type PaginatedOrderListSceneList = typeof PaginatedOrderListSceneListSchema.infer

export const PaginatedOrderSerializerV2ListSchema = type(OrderSerializerV2Schema).array()

export type PaginatedOrderSerializerV2List = typeof PaginatedOrderSerializerV2ListSchema.infer

export const PushNotificationStateEnumSchema = type("'queued' | 'pending' | 'failed' | 'sent'")

export type PushNotificationStateEnum = typeof PushNotificationStateEnumSchema.infer

export const PushNotificationSchema = type({
  account: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string | null',
  'event?': type(type(type(EventEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or('null'),
  'external_id?': 'string.uuid | null',
  failed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  message: 'string',
  notification: 'string.url',
  pending_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  recipient: 'string.url',
  sent_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  state: PushNotificationStateEnumSchema,
  'subject?': 'string',
  task: 'string.url',
  url: 'string.url',
})

export type PushNotification = typeof PushNotificationSchema.infer

export const PaginatedPushNotificationListSchema = type(PushNotificationSchema).array()

export type PaginatedPushNotificationList = typeof PaginatedPushNotificationListSchema.infer

export const RecurrenceSchema = type({
  account: 'string.url',
  'assignee?': 'string.url | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  id: 'string.uuid',
  'is_active?': 'boolean',
  last_recurred_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  next_scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  order: 'string.url',
  rrule: 'string',
  'tasks_data?': type({ '[string]': 'unknown' }),
  'timezone?': TimezoneEnumSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type Recurrence = typeof RecurrenceSchema.infer

export const PaginatedRecurrenceListSchema = type(RecurrenceSchema).array()

export type PaginatedRecurrenceList = typeof PaginatedRecurrenceListSchema.infer

export const TaskSchema = type({
  account: 'string.url',
  actions: type({ '[string]': 'unknown' }),
  address: NestedAddressSchema,
  'assignee?': 'string.url | null',
  assignee_proximity: AssigneeProximityEnumSchema,
  'auto_assign?': 'boolean',
  cancelled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'category?': TaskCategoryEnumSchema,
  'complete_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'complete_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  completed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contact?': NestedContactSchema,
  counts: type({ '[string]': 'unknown' }),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  'description?': 'string',
  documents: 'string.url',
  'duration?': type(type({})).or('null'),
  events: 'string.url',
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  forms: type({ '[string]': 'unknown' }),
  'id?': 'string.uuid | null',
  'is_full_load?': 'boolean',
  issues: 'string[]',
  'metafields?': type({ '[string]': 'unknown' }),
  'order?': 'string.url | null',
  order_reference: 'string',
  'orderer?': 'string.url | null',
  orderer_name: 'string',
  'position?': 'number >= 0 & number <= 253402300799 | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'receiver?': 'string.url | null',
  'reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'route?': 'string.url | null',
  'scheduled_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  signatures: 'string.url',
  'size?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  state: TaskStateEnumSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type Task = typeof TaskSchema.infer

export const RecurrenceListSceneSchema = type({
  assignees: type(ReadableUserSchema).array(),
  clients: type(ClientSchema).array(),
  orders: type(OrderSchema).array(),
  recurrences: type(RecurrenceSchema).array(),
  tasks: type(TaskSchema).array(),
})

export type RecurrenceListScene = typeof RecurrenceListSceneSchema.infer

export const PaginatedRecurrenceListSceneListSchema = type(RecurrenceListSceneSchema).array()

export type PaginatedRecurrenceListSceneList = typeof PaginatedRecurrenceListSceneListSchema.infer

export const ReviewSchema = type({
  'comment?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  last_assignee: 'string.url',
  last_task: 'string.url',
  rating: 'number.integer >= 1 & number.integer <= 5',
  tracker: 'string.url',
})

export type Review = typeof ReviewSchema.infer

export const PaginatedReviewListSchema = type(ReviewSchema).array()

export type PaginatedReviewList = typeof PaginatedReviewListSchema.infer

export const RouteSchema = type({
  account: 'string.url',
  'assignee?': 'string.url',
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'end_location?': type(LocationSchema).or('null'),
  'end_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  id: 'string.uuid',
  'start_location?': type(LocationSchema).or('null'),
  'start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type Route = typeof RouteSchema.infer

export const PaginatedRouteListSchema = type(RouteSchema).array()

export type PaginatedRouteList = typeof PaginatedRouteListSchema.infer

export const RouteOptimizationSerializerV2StateEnumSchema = type(
  "'pending' | 'started' | 'ready' | 'completed' | 'over_quota' | 'failed'",
)

export type RouteOptimizationSerializerV2StateEnum =
  typeof RouteOptimizationSerializerV2StateEnumSchema.infer

export const RouteOptimizationSerializerV2Schema = type({
  account: 'string.url',
  assignees: 'string.url[]',
  'commit?': 'boolean',
  commited_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  completed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string.url',
  'end_location?': type(LocationSchema).or('null'),
  errors: 'string',
  failed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  'objective?': type(type(ObjectiveEnumSchema).or(NullEnumSchema)).or('null'),
  ready_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'start_location?': type(LocationSchema).or('null'),
  'start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  state: RouteOptimizationSerializerV2StateEnumSchema,
  tasks: 'string.url[]',
  total_distance: 'number.integer',
  total_duration: type({}),
  'unassign_not_optimal?': 'boolean',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type RouteOptimizationSerializerV2 = typeof RouteOptimizationSerializerV2Schema.infer

export const PaginatedRouteOptimizationSerializerV2ListSchema = type(
  RouteOptimizationSerializerV2Schema,
).array()

export type PaginatedRouteOptimizationSerializerV2List =
  typeof PaginatedRouteOptimizationSerializerV2ListSchema.infer

export const S3FileUploadSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  file: 'string.url',
  file_name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  file_type: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  id: 'string.uuid',
  s3_signature: type(type({ '[string]': 'unknown' })).or('null'),
  'source?': type(type(type(SourceEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or('null'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
}).describe(
  'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
)

export type S3FileUpload = typeof S3FileUploadSchema.infer

export const PaginatedS3FileUploadListSchema = type(S3FileUploadSchema).array()

export type PaginatedS3FileUploadList = typeof PaginatedS3FileUploadListSchema.infer

export const SMSSchema = type({
  account: 'string.url',
  'alphanumeric_sender_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string | null',
  'external_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
  ),
  failed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  'message?': 'string | null',
  notification: 'string.url',
  phone: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  received_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'segments_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sender: 'string.url',
  sent_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  state: EmailStateEnumSchema,
  url: 'string.url',
})

export type SMS = typeof SMSSchema.infer

export const PaginatedSMSListSchema = type(SMSSchema).array()

export type PaginatedSMSList = typeof PaginatedSMSListSchema.infer

export const SignatureSchema = type({
  'account?': 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  'documents?': 'string.url[]',
  file: 'string.url',
  file_name: 'string',
  file_upload: 'string.url',
  id: 'string.uuid',
  'location?': type(LocationSchema).or('null'),
  mimetype: 'string',
  signer: NestedContactSchema,
  'source?': type(type(type(SourceEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or('null'),
  task: 'string.url',
  thumbnail: 'string.url',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type Signature = typeof SignatureSchema.infer

export const PaginatedSignatureListSchema = type(SignatureSchema).array()

export type PaginatedSignatureList = typeof PaginatedSignatureListSchema.infer

export const StripePaymentStateEnumSchema = type(
  "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'retried' | 'cancelled'",
)

export type StripePaymentStateEnum = typeof StripePaymentStateEnumSchema.infer

export const StripeStateEnumSchema = type(
  "'requires_payment_method' | 'requires_confirmation' | 'requires_capture' | 'requires_action' | 'processing' | 'succeeded' | 'canceled'",
)

export type StripeStateEnum = typeof StripeStateEnumSchema.infer

export const StripePaymentSchema = type({
  amount: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  billable_account: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'currency?': type('string').narrow(
    (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
  ),
  id: 'string.uuid',
  invoice: 'string.url | null',
  'response?': 'string | null',
  'state?': StripePaymentStateEnumSchema,
  'stripe_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
    ),
  ).or('null'),
  'stripe_state?': type(type(StripeStateEnumSchema).or(NullEnumSchema)).or('null'),
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type StripePayment = typeof StripePaymentSchema.infer

export const PaginatedStripePaymentListSchema = type(StripePaymentSchema).array()

export type PaginatedStripePaymentList = typeof PaginatedStripePaymentListSchema.infer

export const TaskAddressFeatureSchema = type({
  'category?': TaskCategoryEnumSchema,
  formatted_address: 'string',
  geometry: LocationSchema,
  id: 'string.uuid',
  model: 'string',
  'state?': TaskStateEnumSchema,
  task: 'string.url',
}).describe(
  'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
)

export type TaskAddressFeature = typeof TaskAddressFeatureSchema.infer

export const PaginatedTaskAddressFeatureListSchema = type(TaskAddressFeatureSchema).array()

export type PaginatedTaskAddressFeatureList = typeof PaginatedTaskAddressFeatureListSchema.infer

export const TaskCommandStateEnumSchema = type("'pending' | 'accepted' | 'rejected'")

export type TaskCommandStateEnum = typeof TaskCommandStateEnumSchema.infer

export const TaskCommandTaskDataSchema = type({
  'address?': NestedAddressSchema,
  'metafields?': type({ '[string]': 'unknown' }),
  'position?': 'number >= 0 & number <= 253402300799',
  'scheduled_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TaskCommandTaskData = typeof TaskCommandTaskDataSchema.infer

export const TaskCommandSchema = type({
  'accepted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  account: 'string.url',
  action: ActionEnumSchema,
  'assignee?': 'string.url | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error_message?': 'string',
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  id: 'string.uuid',
  'location?': type(LocationSchema).or('null'),
  'notes?': type('string').describe('Task command notes'),
  'rejected_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'state?': TaskCommandStateEnumSchema,
  task: 'string.url',
  'task_data?': TaskCommandTaskDataSchema,
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  user: 'string.url',
})

export type TaskCommand = typeof TaskCommandSchema.infer

export const PaginatedTaskCommandListSchema = type(TaskCommandSchema).array()

export type PaginatedTaskCommandList = typeof PaginatedTaskCommandListSchema.infer

export const TaskEventTransitionStatesEnumSchema = type(
  "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
)

export type TaskEventTransitionStatesEnum = typeof TaskEventTransitionStatesEnumSchema.infer

export const TaskEventTaskSchema = type({
  account: 'string.url',
  actions: type({ '[string]': 'unknown' }),
  'address?': NestedAddressSchema,
  'assignee?': 'string.url | null',
  assignee_proximity: AssigneeProximityEnumSchema,
  'auto_assign?': 'boolean',
  'barcodes?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).array(),
  cancelled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'category?': TaskCategoryEnumSchema,
  'complete_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'complete_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  completed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contact?': NestedContactSchema,
  'contact_address?': 'string.url | null',
  contact_address_external_id: 'string | null',
  counts: type({ '[string]': 'unknown' }),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'documents?': 'string.url[]',
  'duration?': type(type({})).or('null'),
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  forms: type({ '[string]': 'unknown' }),
  'id?': 'string.uuid | null',
  issues: 'string[]',
  'metafields?': type({ '[string]': 'unknown' }),
  'order?': 'string.url | null',
  'orderer?': 'string.url | null',
  orderer_name: 'string',
  'position?': 'number >= 0 & number <= 253402300799 | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'route?': 'string.url | null',
  'scheduled_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'signatures?': 'string.url[]',
  'size?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  state: TaskStateEnumSchema,
  trackers: 'string.url[]',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type TaskEventTask = typeof TaskEventTaskSchema.infer

export const TaskEventSerializerV2Schema = type({
  account: 'string.url',
  assignee: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  event: EventEnumSchema,
  field: type(FieldEnumSchema).or(BlankEnumSchema),
  from_state: TaskEventTransitionStatesEnumSchema,
  id: 'string.uuid',
  'location?': type(LocationSchema).or('null'),
  'notes?': type('string').describe('Event notes'),
  task: TaskEventTaskSchema,
  task_command: 'string.url',
  to_state: TaskEventTransitionStatesEnumSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  user: 'string.url',
})

export type TaskEventSerializerV2 = typeof TaskEventSerializerV2Schema.infer

export const PaginatedTaskEventSerializerV2ListSchema = type(TaskEventSerializerV2Schema).array()

export type PaginatedTaskEventSerializerV2List =
  typeof PaginatedTaskEventSerializerV2ListSchema.infer

export const TaskEventTrackSchema = type({
  'assignee?': 'string.uuid | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  event: EventEnumSchema,
  from_state: TaskEventTransitionStatesEnumSchema,
  id: 'string.uuid',
  model: 'string',
  'notes?': type('string').describe('Event notes'),
  task: 'string.uuid',
  task_event: 'string.url',
  to_state: TaskEventTransitionStatesEnumSchema,
  track: LocationSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  user: 'string.uuid',
}).describe(
  'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
)

export type TaskEventTrack = typeof TaskEventTrackSchema.infer

export const PaginatedTaskEventTrackListSchema = type(TaskEventTrackSchema).array()

export type PaginatedTaskEventTrackList = typeof PaginatedTaskEventTrackListSchema.infer

export const TaskExportSchema = type({
  account__name: 'string',
  'address__apartment_number?': 'string',
  'address__city?': 'string',
  'address__country?': 'string',
  'address__country_code?': 'string',
  'address__formatted_address?': 'string',
  'address__geocode_failed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'address__geocoded_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'address__google_place_id?': 'string',
  'address__house_number?': 'string',
  address__location: LocationSchema,
  'address__point_of_interest?': 'string',
  'address__postal_code?': 'string',
  'address__raw_address?': 'string',
  'address__state?': 'string',
  'address__street?': 'string',
  assignee__display_name: 'string',
  'assignee__email?': 'string.email',
  'assignee__phone?': 'string',
  'assignee_proximity?': AssigneeProximityEnumSchema,
  'auto_assign?': 'boolean',
  'cancelled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'category?': TaskCategoryEnumSchema,
  'complete_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'complete_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'contact__company?': 'string',
  'contact__emails?': 'string[]',
  'contact__name?': 'string',
  'contact__notes?': 'string',
  'contact__phones?': 'string[]',
  contact_address_external_id: 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by__display_name: 'string',
  'created_by__email?': 'string.email',
  'created_by__phone?': 'string',
  'description?': 'string',
  'duration?': type(type({})).or('null'),
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'id?': 'string.uuid | null',
  'is_full_load?': 'boolean',
  'issues?': 'string[]',
  metadata__accepted_distance: 'number.integer',
  metadata__accepted_duration: type({}),
  metadata__active_distance: 'number.integer',
  metadata__active_duration: type({}),
  metadata__assigned_distance: 'number.integer',
  metadata__assigned_duration: type({}),
  metadata__cancelled_distance: 'number.integer',
  metadata__cancelled_duration: type({}),
  metadata__completed_distance: 'number.integer',
  metadata__completed_duration: type({}),
  metadata__documents_count: 'number.integer',
  metadata__events_count: 'number.integer',
  metadata__failed_distance: 'number.integer',
  metadata__failed_duration: type({}),
  metadata__forms_completed_count: 'number.integer',
  metadata__forms_count: 'number.integer',
  'metadata__last_accepted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata__last_active_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata__last_assigned_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata__last_cancelled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata__last_completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata__last_failed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata__last_task_event_notes?': 'string',
  'metadata__last_transit_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata__last_unassigned_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  metadata__signatures_count: 'number.integer',
  'metadata__task_event_notes_count?': 'number.integer',
  metadata__transit_distance: 'number.integer',
  metadata__transit_duration: type({}),
  metadata__unassigned_distance: 'number.integer',
  metadata__unassigned_duration: type({}),
  'order__auto_assign?': 'string',
  'order__created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'order__created_by?': 'string',
  'order__external_id?': 'string',
  'order__id?': 'string',
  'order__orderer__company?': 'string',
  'order__orderer__emails?': 'string[]',
  'order__orderer__name?': 'string',
  'order__orderer__notes?': 'string',
  'order__orderer__phones?': 'string[]',
  'order__reference?': 'string',
  'orderer__name?': 'string',
  'position?': 'number >= 0 & number <= 253402300799 | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'route__code?': 'string',
  'route__description?': 'string',
  'scheduled_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'size?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  state: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type TaskExport = typeof TaskExportSchema.infer

export const PaginatedTaskExportListSchema = type(TaskExportSchema).array()

export type PaginatedTaskExportList = typeof PaginatedTaskExportListSchema.infer

export const TaskFormSchema = type({
  'completed?': 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  edit_url: type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  id: 'string.uuid',
  link: 'string.url',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'pdf_url?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  task: 'string.url',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  'view_url?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
})

export type TaskForm = typeof TaskFormSchema.infer

export const PaginatedTaskFormListSchema = type(TaskFormSchema).array()

export type PaginatedTaskFormList = typeof PaginatedTaskFormListSchema.infer

export const TaskEventSchema = type({
  account: 'string.url',
  assignee: 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  event: EventEnumSchema,
  field: type(FieldEnumSchema).or(BlankEnumSchema),
  from_state: TaskEventTransitionStatesEnumSchema,
  id: 'string.uuid',
  'location?': type(LocationSchema).or('null'),
  'notes?': type('string').describe('Event notes'),
  task: 'string.url',
  task_command: 'string.url',
  to_state: TaskEventTransitionStatesEnumSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  user: 'string.url',
})

export type TaskEvent = typeof TaskEventSchema.infer

export const TaskListSceneSchema = type({
  clients: type(ClientSchema).array(),
  orders: type(OrderSchema).array(),
  task_events_with_notes: type(TaskEventSchema).array(),
  task_metadatas: type(TaskMetadataSchema).array(),
  tasks: type(LegacyTaskSchema).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  users: type(PublicUserSchema).array(),
})

export type TaskListScene = typeof TaskListSceneSchema.infer

export const PaginatedTaskListSceneListSchema = type(TaskListSceneSchema).array()

export type PaginatedTaskListSceneList = typeof PaginatedTaskListSceneListSchema.infer

export const PaginatedTaskMetadataListSchema = type(TaskMetadataSchema).array()

export type PaginatedTaskMetadataList = typeof PaginatedTaskMetadataListSchema.infer

export const PaginatedTaskSerializerV2ListSchema = type(TaskSerializerV2Schema).array()

export type PaginatedTaskSerializerV2List = typeof PaginatedTaskSerializerV2ListSchema.infer

export const TasksBackgroundImportSchema = type({
  account: 'string.url',
  assignees: 'string.url[]',
  'celery_task_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  completed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string.url',
  'errors?': type({ '[string]': 'unknown' }),
  failed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  'mapping?': 'string.url | null',
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  state: TasksBackgroundImportStateEnumSchema,
  tasks_created: 'string.url[]',
  tasks_data: type(type({ '[string]': 'unknown' })).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
})

export type TasksBackgroundImport = typeof TasksBackgroundImportSchema.infer

export const PaginatedTasksBackgroundImportListSchema = type(TasksBackgroundImportSchema).array()

export type PaginatedTasksBackgroundImportList =
  typeof PaginatedTasksBackgroundImportListSchema.infer

export const TimeLocationFeatureSchema = type({
  'accuracy?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'altitude?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'heading?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  id: 'string.uuid',
  location: LocationSchema,
  model: 'string',
  source: 'string',
  'speed?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'state?': TimeLocationStateEnumSchema,
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  user: 'string.url',
}).describe(
  'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
)

export type TimeLocationFeature = typeof TimeLocationFeatureSchema.infer

export const PaginatedTimeLocationFeatureListSchema = type(TimeLocationFeatureSchema).array()

export type PaginatedTimeLocationFeatureList = typeof PaginatedTimeLocationFeatureListSchema.infer

export const TimeLocationSchema = type({
  'accuracy?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'altitude?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'heading?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  id: 'string.uuid',
  location: LocationSchema,
  source: 'string',
  'speed?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'state?': TimeLocationStateEnumSchema,
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  user: 'string.url',
})

export type TimeLocation = typeof TimeLocationSchema.infer

export const PaginatedTimeLocationListSchema = type(TimeLocationSchema).array()

export type PaginatedTimeLocationList = typeof PaginatedTimeLocationListSchema.infer

export const TrackerSchema = type({
  account: 'string.url',
  'active_from?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'active_states?': type(TaskStateEnumSchema).array(),
  'active_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'autozoom?': 'boolean',
  created_by: 'string.url',
  id: 'string.uuid',
  'max_zoom_level?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'queued_states?': type(TaskStateEnumSchema).array(),
  reviewed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reviews_allowed?': 'boolean',
  'show_call_action?': 'boolean',
  'show_destination?': 'boolean',
  'show_driver_info?': 'boolean',
  'show_eta?': 'boolean',
  'show_logo?': 'boolean',
  'show_path?': 'boolean',
  'show_predicted_delivery?': 'boolean',
  'show_sms_action?': 'boolean',
  tasks: 'string.url[]',
  tracking_page_url: 'string.url',
  url: 'string.url',
})

export type Tracker = typeof TrackerSchema.infer

export const PaginatedTrackerListSchema = type(TrackerSchema).array()

export type PaginatedTrackerList = typeof PaginatedTrackerListSchema.infer

export const UserSchema = type(
  type(type(OnDutySchema).or(AuthenticatedUserCreateSchema)).or(AuthenticatedUserUpdateSchema),
).or(ReadableUserSchema)

export type User = typeof UserSchema.infer

export const PaginatedUserListSchema = type(UserSchema).array()

export type PaginatedUserList = typeof PaginatedUserListSchema.infer

export const WebhookStateEnumSchema = type("'inactive' | 'active' | 'disabled'")

export type WebhookStateEnum = typeof WebhookStateEnumSchema.infer

export const VersionEnumSchema = type.enumerated(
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
)

export type VersionEnum = typeof VersionEnumSchema.infer

export const WebhookSchema = type({
  account: 'string.url',
  activated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  disable_message: 'string',
  disabled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'document_events?': 'boolean',
  failure_count: 'number.integer',
  'headers?': type({ '[string]': 'unknown' }),
  id: 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'notification_emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  'review_events?': 'boolean',
  'shared_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
  'signature_events?': 'boolean',
  state: WebhookStateEnumSchema,
  target: type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'task_events?': 'boolean',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string.url',
  'version?': VersionEnumSchema,
})

export type Webhook = typeof WebhookSchema.infer

export const PaginatedWebhookListSchema = type(WebhookSchema).array()

export type PaginatedWebhookList = typeof PaginatedWebhookListSchema.infer

export const PaginatedWorkerFeatureListSchema = type(WorkerFeatureSchema).array()

export type PaginatedWorkerFeatureList = typeof PaginatedWorkerFeatureListSchema.infer

export const StatusEnumSchema = type("'on_duty' | 'off_duty'")

export type StatusEnum = typeof StatusEnumSchema.infer

export const WorkingStateSchema = type({
  'account?': 'string.url',
  'account_role?': 'string.url',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'mode?': ModeEnumSchema,
  status: StatusEnumSchema,
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': 'string.url',
})

export type WorkingState = typeof WorkingStateSchema.infer

export const PaginatedWorkingStateListSchema = type(WorkingStateSchema).array()

export type PaginatedWorkingStateList = typeof PaginatedWorkingStateListSchema.infer

export const PasswordChangeSchema = type({
  new_password1: 'string',
  new_password2: 'string',
  old_password: 'string',
})

export type PasswordChange = typeof PasswordChangeSchema.infer

export const PasswordResetSchema = type({ email: 'string.email' })

export type PasswordReset = typeof PasswordResetSchema.infer

export const PasswordResetConfirmSchema = type({
  new_password1: 'string',
  new_password2: 'string',
  token: 'string',
  uidb64: 'string',
})

export type PasswordResetConfirm = typeof PasswordResetConfirmSchema.infer

export const PatchedAccountSchema = type({
  'address?': type(NestedAddressSchema).or('null'),
  'assignee_proximity_radius?': 'number.integer >= 0 & number.integer <= 2147483647',
  'auto_assign_max_distance?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('How far can a task be auto assigned to a worker in meters?'),
  'auto_assign_max_tasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('How many tasks can be auto assigned to a worker?'),
  'auto_assign_optimize?': type('boolean').describe(
    'Check the optimizer results before assignment?',
  ),
  'auto_assign_orders?': 'boolean',
  'auto_assign_rotate?': type(type({}))
    .or('null')
    .describe(
      'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
    ),
  'auto_assign_time_before?': 'string | null',
  'billing_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'billing_company?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'billing_country?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'billing_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'billing_method?': AccountBillingMethodEnumSchema,
  'billing_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'billing_phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'billing_vatin?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'calendar_task_template?': 'string',
  'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
  'custom_integration_url?': 'string.url',
  'dashboard_task_template?': 'string',
  'dashboard_worker_limit?': 'number.integer',
  'date_format?': DateFormatEnumSchema,
  'distance_units?': DistanceUnitsEnumSchema,
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
  'feature_app_task_search?': 'boolean',
  'feature_change_task_account?': 'boolean',
  'feature_document_signing?': type('boolean').describe('Allow choosing documents to sign.'),
  'feature_geocoding_country_code?': CountryCodeEnumSchema.describe(
    'Limit geocoding to the selected country.',
  ),
  'feature_navigation_app_selection?': 'boolean',
  'feature_navigation_use_address?': 'boolean',
  'feature_show_tutorial?': 'boolean',
  'feature_show_unassigned_to_workers?': 'boolean',
  'feature_task_accept?': 'boolean',
  'feature_task_created_sound?': 'boolean',
  'feature_task_reject?': 'boolean',
  'feature_tracker_reviews_allowed?': 'boolean',
  'id?': 'string.uuid',
  'language?': LanguageEnumSchema,
  'managers?': 'string.url',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'notification_emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  'optimization_objective?': ObjectiveEnumSchema.describe(
    'Specify the default objective for your optimizationions',
  ),
  'optimize_after_create?': 'boolean',
  'owner?': 'string.url',
  'reference_autogenerate?': 'boolean',
  'reference_length?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reference_offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reference_prefix?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'registry_code?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'review_emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  'route_end_address?': type(NestedAddressSchema).or('null'),
  'route_start_address?': type(NestedAddressSchema).or('null'),
  'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
  'state?': AccountStateEnumSchema,
  'stripe_customer_id?': 'string',
  'stripe_payment_method_id?': type('string').describe(
    'Reflects current default payment method. For reference only. ',
  ),
  'task_duration?': type({}),
  'task_expiry_duration_from_complete_after?': type(type({})).or('null').describe('HH:mm:ss'),
  'task_expiry_duration_from_complete_before?': type(type({})).or('null').describe('HH:mm:ss'),
  'task_expiry_state?': TaskExpiryStateEnumSchema,
  'time_format?': TimeFormatEnumSchema,
  'timezone?': TimezoneEnumSchema,
  'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
  'url?': 'string.url',
  'vatin?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'website?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'workers?': 'string.url',
})

export type PatchedAccount = typeof PatchedAccountSchema.infer

export const PatchedAccountRoleSchema = type({
  'account?': 'string.url',
  'activated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'display_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'email?': 'string.email',
  'id?': 'string.uuid',
  'is_active?': 'boolean',
  'is_integration?': 'boolean',
  'is_manager?': 'boolean',
  'is_on_duty?': 'boolean',
  'is_worker?': 'boolean',
  'last_time_location?': 'string.url',
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'route_end_address?': type(NestedAddressSchema).or('null'),
  'route_start_address?': type(NestedAddressSchema).or('null'),
  'show_unassigned?': 'boolean',
  'signature_image?': 'string.url',
  'state?': AccountRoleStateEnumSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'user?': 'string.url',
  'vehicle_capacity?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'vehicle_profile?': VehicleProfileEnumSchema,
  'vehicle_registration_number?': type('string').narrow(
    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
  ),
  'vehicle_service_time_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
  'vehicle_speed_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
})

export type PatchedAccountRole = typeof PatchedAccountRoleSchema.infer

export const PatchedAuthenticatedUserUpdateSchema = type({
  'address?': NestedAddressSchema,
  'display_name?': 'string',
  'email?': 'string.email',
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'id?': 'string.uuid',
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'url?': 'string.url',
})

export type PatchedAuthenticatedUserUpdate = typeof PatchedAuthenticatedUserUpdateSchema.infer

export const PatchedBraintreeCustomerSchema = type({
  'account?': 'string.url',
  'braintree_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
    ),
  ).or('null'),
  'company?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'first_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'id?': 'string.uuid',
  'last_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'payment_method_nonce?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'vat?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'website?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type PatchedBraintreeCustomer = typeof PatchedBraintreeCustomerSchema.infer

export const PatchedClientSchema = type({
  'account?': 'string.url',
  'archived?': 'boolean',
  'contact_addresses?': type(type({ '[string]': 'unknown' })).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type PatchedClient = typeof PatchedClientSchema.infer

export const PatchedClientRoleSchema = type({
  'account?': 'string.url',
  'client?': 'string.url',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string.uuid',
  'is_active?': type('boolean').describe(
    'Designates whether this Client Role should be treated as active.',
  ),
  'is_manager?': 'boolean',
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'user?': 'string.url',
})

export type PatchedClientRole = typeof PatchedClientRoleSchema.infer

export const PatchedContactAddressSchema = type({
  'account?': 'string.url',
  'address?': NestedAddressSchema,
  'client?': 'string.url',
  'contact?': NestedContactSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'id?': 'string.uuid',
  'is_orderer?': 'boolean',
  'is_receiver?': 'boolean',
  'source?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type PatchedContactAddress = typeof PatchedContactAddressSchema.infer

export const PatchedEmailSchema = type({
  'account?': 'string.url',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'external_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
  ),
  'failed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'from_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'id?': 'string.uuid',
  'message?': 'string',
  'notification?': 'string.url',
  'received_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reply_to_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'sender?': 'string.url',
  'sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': EmailStateEnumSchema,
  'subject?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'to_emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  'url?': 'string.url',
})

export type PatchedEmail = typeof PatchedEmailSchema.infer

export const PatchedExportSchema = type({
  'account?': 'string.url',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'export_model?': ExportModelEnumSchema,
  'field_names?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    ).array(),
  ).or('null'),
  'format?': FormatEnumSchema,
  'id?': 'string.uuid',
  'link?': 'string.url',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type PatchedExport = typeof PatchedExportSchema.infer

export const PatchedFormRuleSchema = type({
  'account?': 'string.url',
  'edit_url?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'string.uuid',
  'is_active?': 'boolean',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'pdf_url?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  'rules?': type({ '[string]': 'unknown' }),
  'url?': 'string.url',
  'view_url?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
})

export type PatchedFormRule = typeof PatchedFormRuleSchema.infer

export const PatchedInvoiceSchema = type({
  'account?': InvoiceAccountSchema,
  'billing_method?': InvoiceBillingMethodEnumSchema,
  'confirmed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'confirmed_by?': 'string.url',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'currency?': 'string',
  'due_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'id?': 'string.uuid',
  'items?': type(InvoiceItemSchema).array(),
  'paid_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'period?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .array()
    .describe('Indicates what period the price was calculated for'),
  'pricing?': 'string.uuid',
  'state?': InvoiceStateEnumSchema,
  'total_no_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  'total_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  'total_with_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'vat?': 'boolean',
})

export type PatchedInvoice = typeof PatchedInvoiceSchema.infer

export const PatchedMetafieldSchema = type({
  'account?': 'string.url',
  'choices?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    ).array(),
  ).or('null'),
  'choices_url?': type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'field_name?': 'string',
  'id?': 'string.uuid',
  'is_editable?': type('boolean').describe('Editable by manager'),
  'is_editable_assignee?': type('boolean').describe('Editable by assignee'),
  'is_persistent?': type('boolean').describe('Metadata, that will be copied to on recurrence.'),
  'is_required?': 'boolean',
  'is_searchable?': 'boolean',
  'key?': type('string')
    .and(/[a-z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  'label?': type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
  'namespace?': type('string')
    .and(/[a-z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  'ordering?': 'number.integer >= 0 & number.integer <= 2147483647',
  'show_in_detail_view?': 'boolean',
  'show_in_list_view?': 'boolean',
  'show_in_mobile_app?': 'boolean',
  'show_in_pod?': 'boolean',
  'show_when_task_type_assignment?': 'boolean',
  'show_when_task_type_drop_off?': 'boolean',
  'show_when_task_type_pick_up?': 'boolean',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'value_type?': ValueTypeEnumSchema,
})

export type PatchedMetafield = typeof PatchedMetafieldSchema.infer

export const PatchedNotificationTemplateSchema = type({
  'account?': 'string.url',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email_reply_to?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  'event?': type(EventEnumSchema).or(BlankEnumSchema),
  'id?': 'string.uuid',
  'is_active?': 'boolean',
  'message?': 'string',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'phones?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).array(),
  'recipient?': type(type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
    'null',
  ),
  'scheduled_time_change?': 'boolean',
  'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
  'task_category?': type(
    type(type(TaskCategoryEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
  ).or('null'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'via_app?': 'boolean',
  'via_email?': 'boolean',
  'via_sms?': 'boolean',
})

export type PatchedNotificationTemplate = typeof PatchedNotificationTemplateSchema.infer

export const PatchedOrderSerializerV2Schema = type({
  'account?': 'string.url',
  'auto_assign?': 'boolean',
  'client?': 'string.url',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string.url',
  'description?': 'string',
  'documents?': 'string.url[]',
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'id?': 'string.uuid | null',
  'orderer?': NestedContactSchema,
  'reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'tasks?': 'string.url[]',
  'tasks_data?': type(TaskSerializerV2Schema).array(),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type PatchedOrderSerializerV2 = typeof PatchedOrderSerializerV2Schema.infer

export const PatchedPushNotificationSchema = type({
  'account?': 'string.url',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string | null',
  'event?': type(type(type(EventEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or('null'),
  'external_id?': 'string.uuid | null',
  'failed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string.uuid',
  'message?': 'string',
  'notification?': 'string.url',
  'pending_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'recipient?': 'string.url',
  'sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': PushNotificationStateEnumSchema,
  'subject?': 'string',
  'task?': 'string.url',
  'url?': 'string.url',
})

export type PatchedPushNotification = typeof PatchedPushNotificationSchema.infer

export const PatchedRecurrenceSchema = type({
  'account?': 'string.url',
  'assignee?': 'string.url | null',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string.url',
  'id?': 'string.uuid',
  'is_active?': 'boolean',
  'last_recurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_scheduled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'next_scheduled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'order?': 'string.url',
  'rrule?': 'string',
  'tasks_data?': type({ '[string]': 'unknown' }),
  'timezone?': TimezoneEnumSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type PatchedRecurrence = typeof PatchedRecurrenceSchema.infer

export const PatchedRouteSchema = type({
  'account?': 'string.url',
  'assignee?': 'string.url',
  'code?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'end_location?': type(LocationSchema).or('null'),
  'end_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'id?': 'string.uuid',
  'start_location?': type(LocationSchema).or('null'),
  'start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type PatchedRoute = typeof PatchedRouteSchema.infer

export const PatchedSMSSchema = type({
  'account?': 'string.url',
  'alphanumeric_sender_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string | null',
  'external_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
  ),
  'failed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string.uuid',
  'message?': 'string | null',
  'notification?': 'string.url',
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'received_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'segments_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sender?': 'string.url',
  'sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': EmailStateEnumSchema,
  'url?': 'string.url',
})

export type PatchedSMS = typeof PatchedSMSSchema.infer

export const PatchedTaskFormSchema = type({
  'completed?': 'boolean',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'edit_url?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'id?': 'string.uuid',
  'link?': 'string.url',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'pdf_url?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'task?': 'string.url',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'view_url?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
})

export type PatchedTaskForm = typeof PatchedTaskFormSchema.infer

export const PatchedTaskSerializerV2Schema = type({
  'account?': 'string.url',
  'actions?': type({ '[string]': 'unknown' }),
  'address?': NestedAddressSchema,
  'assignee?': 'string.url | null',
  'assignee_proximity?': AssigneeProximityEnumSchema,
  'auto_assign?': 'boolean',
  'barcodes?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  ).array(),
  'cancelled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'category?': TaskCategoryEnumSchema,
  'complete_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'complete_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contact?': NestedContactSchema,
  'contact_address?': 'string.url | null',
  'contact_address_external_id?': 'string | null',
  'counts?': type({ '[string]': 'unknown' }),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'documents?': 'string.url[]',
  'duration?': type(type({})).or('null'),
  'external_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'forms?': type({ '[string]': 'unknown' }),
  'id?': 'string.uuid | null',
  'issues?': 'string[]',
  'metafields?': type({ '[string]': 'unknown' }),
  'order?': 'string.url | null',
  'orderer?': 'string.url | null',
  'orderer_name?': 'string',
  'position?': 'number >= 0 & number <= 253402300799 | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'reference?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'route?': 'string.url | null',
  'scheduled_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'signatures?': 'string.url[]',
  'size?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'state?': TaskStateEnumSchema,
  'trackers?': 'string.url[]',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})

export type PatchedTaskSerializerV2 = typeof PatchedTaskSerializerV2Schema.infer

export const PatchedTimeLocationFeatureSchema = type({
  'accuracy?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'altitude?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'heading?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'string.uuid',
  'location?': LocationSchema,
  'model?': 'string',
  'source?': 'string',
  'speed?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'state?': TimeLocationStateEnumSchema,
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': 'string.url',
}).describe(
  'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
)

export type PatchedTimeLocationFeature = typeof PatchedTimeLocationFeatureSchema.infer

export const PatchedTrackerSchema = type({
  'account?': 'string.url',
  'active_from?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'active_states?': type(TaskStateEnumSchema).array(),
  'active_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'autozoom?': 'boolean',
  'created_by?': 'string.url',
  'id?': 'string.uuid',
  'max_zoom_level?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'queued_states?': type(TaskStateEnumSchema).array(),
  'reviewed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reviews_allowed?': 'boolean',
  'show_call_action?': 'boolean',
  'show_destination?': 'boolean',
  'show_driver_info?': 'boolean',
  'show_eta?': 'boolean',
  'show_logo?': 'boolean',
  'show_path?': 'boolean',
  'show_predicted_delivery?': 'boolean',
  'show_sms_action?': 'boolean',
  'tasks?': 'string.url[]',
  'tracking_page_url?': 'string.url',
  'url?': 'string.url',
})

export type PatchedTracker = typeof PatchedTrackerSchema.infer

export const PatchedWebhookSchema = type({
  'account?': 'string.url',
  'activated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'disable_message?': 'string',
  'disabled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'document_events?': 'boolean',
  'failure_count?': 'number.integer',
  'headers?': type({ '[string]': 'unknown' }),
  'id?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'notification_emails?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
    ),
  ).array(),
  'review_events?': 'boolean',
  'shared_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
  'signature_events?': 'boolean',
  'state?': WebhookStateEnumSchema,
  'target?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'task_events?': 'boolean',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'version?': VersionEnumSchema,
})

export type PatchedWebhook = typeof PatchedWebhookSchema.infer

export const RegistrationAccountSchema = type({
  'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
  id: 'string.uuid',
  'language?': LanguageEnumSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'timezone?': type(type(type(TimezoneEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
    'null',
  ),
  'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
  url: 'string.url',
  'website?': type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
})

export type RegistrationAccount = typeof RegistrationAccountSchema.infer

export const RegistrationUserSchema = type({
  email: 'string.email',
  id: 'string.uuid',
  name: 'string',
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'phone?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  url: 'string.url',
})

export type RegistrationUser = typeof RegistrationUserSchema.infer

export const RegistrationSchema = type({
  account: RegistrationAccountSchema,
  token: 'string',
  user: RegistrationUserSchema,
})

export type Registration = typeof RegistrationSchema.infer

export const RenderRequestSchema = type({ task: 'string.url' })

export type RenderRequest = typeof RenderRequestSchema.infer

export const SignatureDeleteActionSchema = type({
  account: 'string.url',
  signatures: 'string.url[]',
})

export type SignatureDeleteAction = typeof SignatureDeleteActionSchema.infer

export const TaskAccountChangeSchema = type({ account: 'string.url' })

export type TaskAccountChange = typeof TaskAccountChangeSchema.infer

export const TaskActionSchema = type({
  'location?': type(LocationSchema).or('null'),
  'notes?': 'string',
})

export type TaskAction = typeof TaskActionSchema.infer

export const TaskAssignSchema = type({
  assignee: 'string.url',
  'location?': type(LocationSchema).or('null'),
  'notes?': 'string',
})

export type TaskAssign = typeof TaskAssignSchema.infer

export const TaskListReorderRequestSchema = type({
  account: 'string.url',
  assign_tasks: 'string.url[]',
  assignee: 'string.url | null',
  reorder_tasks: 'string.url[]',
})

export type TaskListReorderRequest = typeof TaskListReorderRequestSchema.infer

export const TasksStatesCountSchema = type({
  accepted: 'number.integer',
  active: 'number.integer',
  assigned: 'number.integer',
  cancelled: 'number.integer',
  completed: 'number.integer',
  failed: 'number.integer',
  transit: 'number.integer',
  unassigned: 'number.integer',
})

export type TasksStatesCount = typeof TasksStatesCountSchema.infer

export const TasksStatesCountResponseSchema = type({
  dates: type({ '[string]': TasksStatesCountSchema }),
})

export type TasksStatesCountResponse = typeof TasksStatesCountResponseSchema.infer

export const UserActivationSchema = type({ 'password?': 'string', token: 'string.uuid' })

export type UserActivation = typeof UserActivationSchema.infer

export const WorkerTrackSchema = type({
  end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  track: LocationSchema,
  user: 'string.uuid',
}).describe(
  'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
)

export type WorkerTrack = typeof WorkerTrackSchema.infer

export const TokenAuthSecurityScheme = {
  description: 'Token-based authentication with required prefix "Token"',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const getAccountRolesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'activated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'activated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'activated_at__gt?': 'string',
      'activated_at__gt_or_isnull?': 'string',
      'activated_at__gte?': 'string',
      'activated_at__gte_or_isnull?': 'string',
      'activated_at__lt?': 'string',
      'activated_at__lt_or_isnull?': 'string',
      'activated_at__lte?': 'string',
      'activated_at__lte_or_isnull?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'deleted_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'deleted_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'deleted_at__gt?': 'string',
      'deleted_at__gt_or_isnull?': 'string',
      'deleted_at__gte?': 'string',
      'deleted_at__gte_or_isnull?': 'string',
      'deleted_at__lt?': 'string',
      'deleted_at__lt_or_isnull?': 'string',
      'deleted_at__lte?': 'string',
      'deleted_at__lte_or_isnull?': 'string',
      'display_name?': 'string',
      'format?': "'json' | 'xml'",
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_integration?': 'string',
      'is_manager?': 'string',
      'is_worker?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'state?': "'inactive' | 'active' | 'deleted'",
      'state__in?': 'string',
      'state__in_or_isnull?': 'string',
      'state__not_in?': 'string',
      'state__not_in_or_isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'user?': 'string',
    })['~standard'],
  },
})

export const postAccountRolesIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': AccountRoleSchema['~standard'] },
})

export const getAccountRolesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const putAccountRolesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': AccountRoleSchema['~standard'] },
})

export const deleteAccountRolesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const patchAccountRolesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': PatchedAccountRoleSchema['~standard'] },
})

export const postAccountRolesIdActivateIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': AccountRoleActivationSchema['~standard'] },
})

export const postAccountRolesIdNotifyIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const getAccountRolesIdTokenIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const getAccountsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const getAccountsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putAccountsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'address?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'apartment_number?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).or('null'),
            'city?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
            ),
            'formatted_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            geocode_failed_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            geocoded_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'google_place_id?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'house_number?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'location?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type({
                  coordinates: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ).and(type('unknown[] == 2')),
                  ),
                  type: LocationTypeEnumSchema,
                }),
              ).or('null'),
            ),
            'point_of_interest?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'postal_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'raw_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'state?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'street?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
          }),
        ).or('null'),
      ),
      'assignee_proximity_radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'auto_assign_max_distance?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('How far can a task be auto assigned to a worker in meters?'),
      ),
      'auto_assign_max_tasks?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('How many tasks can be auto assigned to a worker?'),
      ),
      'auto_assign_optimize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Check the optimizer results before assignment?'),
      'auto_assign_orders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'auto_assign_rotate?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(type({}))
          .or('null')
          .describe(
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          ),
      ),
      'auto_assign_time_before?': 'string | null',
      'billing_address?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'billing_company?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_country?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      billing_method: AccountBillingMethodEnumSchema,
      'billing_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'billing_vatin?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      calendar_task_template: 'string',
      'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
      custom_integration_url: 'string.url',
      dashboard_task_template: 'string',
      dashboard_worker_limit: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_format?': DateFormatEnumSchema,
      'distance_units?': DistanceUnitsEnumSchema,
      'email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
      'feature_app_task_search?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      feature_change_task_account: type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_document_signing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow choosing documents to sign.'),
      feature_geocoding_country_code: CountryCodeEnumSchema.describe(
        'Limit geocoding to the selected country.',
      ),
      'feature_navigation_app_selection?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_navigation_use_address?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_show_tutorial?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_show_unassigned_to_workers?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_task_accept?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'feature_task_created_sound?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_task_reject?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'feature_tracker_reviews_allowed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      id: 'string.uuid',
      'language?': LanguageEnumSchema,
      managers: 'string.url',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'notification_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'optimization_objective?': ObjectiveEnumSchema.describe(
        'Specify the default objective for your optimizationions',
      ),
      'optimize_after_create?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      owner: 'string.url',
      'reference_autogenerate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'reference_length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference_offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference_prefix?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'registry_code?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'review_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'route_end_address?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'apartment_number?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).or('null'),
            'city?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
            ),
            'formatted_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            geocode_failed_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            geocoded_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'google_place_id?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'house_number?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'location?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type({
                  coordinates: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ).and(type('unknown[] == 2')),
                  ),
                  type: LocationTypeEnumSchema,
                }),
              ).or('null'),
            ),
            'point_of_interest?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'postal_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'raw_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'state?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'street?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
          }),
        ).or('null'),
      ),
      'route_start_address?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'apartment_number?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).or('null'),
            'city?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
            ),
            'formatted_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            geocode_failed_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            geocoded_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'google_place_id?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'house_number?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'location?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type({
                  coordinates: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ).and(type('unknown[] == 2')),
                  ),
                  type: LocationTypeEnumSchema,
                }),
              ).or('null'),
            ),
            'point_of_interest?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'postal_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'raw_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'state?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'street?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
          }),
        ).or('null'),
      ),
      slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
      state: AccountStateEnumSchema,
      stripe_customer_id: 'string',
      stripe_payment_method_id: type('string').describe(
        'Reflects current default payment method. For reference only. ',
      ),
      'task_duration?': type({}),
      'task_expiry_duration_from_complete_after?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(type({})).or('null').describe('HH:mm:ss'),
      ),
      'task_expiry_duration_from_complete_before?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(type({})).or('null').describe('HH:mm:ss'),
      ),
      'task_expiry_state?': TaskExpiryStateEnumSchema,
      'time_format?': TimeFormatEnumSchema,
      'timezone?': TimezoneEnumSchema,
      'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
      url: 'string.url',
      'vatin?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'website?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      workers: 'string.url',
    })['~standard'],
  },
  json: { '~standard': AccountSchema['~standard'] },
})

export const patchAccountsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'address?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'apartment_number?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).or('null'),
            'city?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
            ),
            'formatted_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            geocode_failed_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            geocoded_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'google_place_id?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'house_number?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'location?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type({
                  coordinates: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ).and(type('unknown[] == 2')),
                  ),
                  type: LocationTypeEnumSchema,
                }),
              ).or('null'),
            ),
            'point_of_interest?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'postal_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'raw_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'state?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'street?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
          }),
        ).or('null'),
      ),
      'assignee_proximity_radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'auto_assign_max_distance?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('How far can a task be auto assigned to a worker in meters?'),
      ),
      'auto_assign_max_tasks?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('How many tasks can be auto assigned to a worker?'),
      ),
      'auto_assign_optimize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Check the optimizer results before assignment?'),
      'auto_assign_orders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'auto_assign_rotate?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(type({}))
          .or('null')
          .describe(
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          ),
      ),
      'auto_assign_time_before?': 'string | null',
      'billing_address?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'billing_company?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_country?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'billing_method?': AccountBillingMethodEnumSchema,
      'billing_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'billing_phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'billing_vatin?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'calendar_task_template?': 'string',
      'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
      'custom_integration_url?': 'string.url',
      'dashboard_task_template?': 'string',
      'dashboard_worker_limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_format?': DateFormatEnumSchema,
      'distance_units?': DistanceUnitsEnumSchema,
      'email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
      'feature_app_task_search?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_change_task_account?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_document_signing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow choosing documents to sign.'),
      'feature_geocoding_country_code?': CountryCodeEnumSchema.describe(
        'Limit geocoding to the selected country.',
      ),
      'feature_navigation_app_selection?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_navigation_use_address?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_show_tutorial?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_show_unassigned_to_workers?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_task_accept?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'feature_task_created_sound?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'feature_task_reject?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'feature_tracker_reviews_allowed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'id?': 'string.uuid',
      'language?': LanguageEnumSchema,
      'managers?': 'string.url',
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'notification_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'optimization_objective?': ObjectiveEnumSchema.describe(
        'Specify the default objective for your optimizationions',
      ),
      'optimize_after_create?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'owner?': 'string.url',
      'reference_autogenerate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'reference_length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference_offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reference_prefix?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'registry_code?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'review_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'route_end_address?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'apartment_number?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).or('null'),
            'city?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
            ),
            'formatted_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            geocode_failed_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            geocoded_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'google_place_id?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'house_number?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'location?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type({
                  coordinates: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ).and(type('unknown[] == 2')),
                  ),
                  type: LocationTypeEnumSchema,
                }),
              ).or('null'),
            ),
            'point_of_interest?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'postal_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'raw_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'state?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'street?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
          }),
        ).or('null'),
      ),
      'route_start_address?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'apartment_number?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).or('null'),
            'city?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'country_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
            ),
            'formatted_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            geocode_failed_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            geocoded_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'google_place_id?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'house_number?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'location?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type({
                  coordinates: type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ).and(type('unknown[] == 2')),
                  ),
                  type: LocationTypeEnumSchema,
                }),
              ).or('null'),
            ),
            'point_of_interest?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'postal_code?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'raw_address?': type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
            'state?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'street?': type('string').narrow(
              (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
            ),
          }),
        ).or('null'),
      ),
      'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
      'state?': AccountStateEnumSchema,
      'stripe_customer_id?': 'string',
      'stripe_payment_method_id?': type('string').describe(
        'Reflects current default payment method. For reference only. ',
      ),
      'task_duration?': type({}),
      'task_expiry_duration_from_complete_after?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(type({})).or('null').describe('HH:mm:ss'),
      ),
      'task_expiry_duration_from_complete_before?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(type({})).or('null').describe('HH:mm:ss'),
      ),
      'task_expiry_state?': TaskExpiryStateEnumSchema,
      'time_format?': TimeFormatEnumSchema,
      'timezone?': TimezoneEnumSchema,
      'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
      'url?': 'string.url',
      'vatin?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'website?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'workers?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedAccountSchema['~standard'] },
})

export const getAccountsIdBraintreeCustomerIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const postAccountsIdChangeOwnerIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': AccountOwnerChangeSchema['~standard'] },
  json: { '~standard': AccountOwnerChangeSchema['~standard'] },
})

export const getAccountsIdManagersIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const postAccountsIdManagersIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      display_name: 'string',
      email: 'string.email',
      first_name: 'string',
      id: 'string.uuid',
      is_on_duty: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      last_name: 'string',
      phone: 'string',
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': AccountUserSchema['~standard'] },
})

export const deleteAccountsIdManagersIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putAccountsIdStripeAttachPaymentMethodIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'set_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stripe_customer_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      stripe_payment_method_id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Reflects current default payment method. For reference only. '),
    })['~standard'],
  },
  json: { '~standard': AccountStripePaymentMethodAttachSchema['~standard'] },
})

export const putAccountsIdStripeCreateSetupIntentIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': AccountStripeSetupIntentCreateSchema['~standard'] },
  json: { '~standard': AccountStripeSetupIntentCreateSchema['~standard'] },
})

export const postAccountsIdStripeCreateSetupIntentIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': AccountStripeSetupIntentCreateSchema['~standard'] },
  json: { '~standard': AccountStripeSetupIntentCreateSchema['~standard'] },
})

export const putAccountsIdStripeDetachPaymentMethodIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': AccountStripePaymentMethodDetachSchema['~standard'] },
  json: { '~standard': AccountStripePaymentMethodDetachSchema['~standard'] },
})

export const getAccountsIdStripeGetPaymentMethodIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getAccountsIdStripeGetSetupAttemptIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getAccountsIdStripeGetSetupIntentIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getAccountsIdStripePaymentMethodsIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putAccountsIdStripeSetDefaultPaymentMethodIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': AccountStripePaymentMethodSetDefaultSchema['~standard'] },
  json: { '~standard': AccountStripePaymentMethodSetDefaultSchema['~standard'] },
})

export const getAccountsIdStripeSetupIntentsIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getAccountsIdWorkersIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const postAccountsIdWorkersIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      display_name: 'string',
      email: 'string.email',
      first_name: 'string',
      id: 'string.uuid',
      is_on_duty: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      last_name: 'string',
      phone: 'string',
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': AccountUserSchema['~standard'] },
})

export const deleteAccountsIdWorkersIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getAddonsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getAddonsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const postAuthenticateIndexHandler = defineHandler({
  form: { '~standard': AuthTokenSchema['~standard'] },
  json: { '~standard': AuthTokenSchema['~standard'] },
  response: { '~standard': AuthTokenSchema['~standard'] },
})

export const getBillingCustomersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postBillingCustomersIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': BraintreeCustomerSchema['~standard'] },
  json: { '~standard': BraintreeCustomerSchema['~standard'] },
})

export const getBillingCustomersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putBillingCustomersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': BraintreeCustomerSchema['~standard'] },
  json: { '~standard': BraintreeCustomerSchema['~standard'] },
})

export const patchBillingCustomersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': PatchedBraintreeCustomerSchema['~standard'] },
  json: { '~standard': PatchedBraintreeCustomerSchema['~standard'] },
})

export const getBillingCustomersIdClientTokenIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getBillingInvoicesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'billing_method?': "'braintree' | 'invoice' | 'stripe'",
      'confirmed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'confirmed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'confirmed_at__gt?': 'string',
      'confirmed_at__gt_or_isnull?': 'string',
      'confirmed_at__gte?': 'string',
      'confirmed_at__gte_or_isnull?': 'string',
      'confirmed_at__lt?': 'string',
      'confirmed_at__lt_or_isnull?': 'string',
      'confirmed_at__lte?': 'string',
      'confirmed_at__lte_or_isnull?': 'string',
      'created_at?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': "'draft' | 'confirmed' | 'overdue' | 'paid' | 'cancelled'",
    })['~standard'],
  },
})

export const getBillingInvoicesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putBillingInvoicesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: type({
        'billing_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'billing_reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'billing_vat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'registry_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
        'vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
      }),
      billing_method: InvoiceBillingMethodEnumSchema,
      confirmed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      confirmed_by: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      currency: 'string',
      'due_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      id: 'string.uuid',
      items: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InvoiceItemSchema).array(),
      ),
      paid_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      period: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).array(),
        )
        .describe('Indicates what period the price was calculated for'),
      pricing: 'string.uuid',
      state: InvoiceStateEnumSchema,
      total_no_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
      total_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
      total_with_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      vat: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': InvoiceSchema['~standard'] },
})

export const patchBillingInvoicesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': type({
        'billing_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'billing_reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'billing_vat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'registry_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
        'vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
      }),
      'billing_method?': InvoiceBillingMethodEnumSchema,
      'confirmed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'confirmed_by?': 'string.url',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'currency?': 'string',
      'due_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'id?': 'string.uuid',
      'items?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InvoiceItemSchema).array(),
      ),
      'paid_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'period?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).array(),
        )
        .describe('Indicates what period the price was calculated for'),
      'pricing?': 'string.uuid',
      'state?': InvoiceStateEnumSchema,
      'total_no_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
      'total_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
      'total_with_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
      'vat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchedInvoiceSchema['~standard'] },
})

export const postBillingInvoicesIdMarkAsPaidIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: type({
        'billing_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'billing_reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'billing_vat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'registry_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
        'vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
      }),
      billing_method: InvoiceBillingMethodEnumSchema,
      confirmed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      confirmed_by: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      currency: 'string',
      'due_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      id: 'string.uuid',
      items: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(InvoiceItemSchema).array(),
      ),
      paid_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      period: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).array(),
        )
        .describe('Indicates what period the price was calculated for'),
      pricing: 'string.uuid',
      state: InvoiceStateEnumSchema,
      total_no_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
      total_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
      total_with_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      vat: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': InvoiceSchema['~standard'] },
})

export const getBillingStripePaymentsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'billable_account?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'invoice?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'retried' | 'cancelled'",
      'stripe_state?':
        "null | 'requires_payment_method' | 'requires_confirmation' | 'requires_capture' | 'requires_action' | 'processing' | 'succeeded' | 'canceled'",
    })['~standard'],
  },
})

export const getBillingStripePaymentsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getBillingTransactionsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'customer?': 'string',
      'format?': "'json' | 'xlsx'",
      'invoice__account?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?':
        "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'voided' | 'refunded' | 'retried' | 'cancelled' | 'imported'",
    })['~standard'],
  },
})

export const getBillingTransactionsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getClientRolesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'client?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'is_active?': 'string',
      'is_manager?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'user?': 'string',
    })['~standard'],
  },
})

export const postClientRolesIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      client: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Designates whether this Client Role should be treated as active.'),
      'is_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      user: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ClientRoleSchema['~standard'] },
})

export const getClientRolesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putClientRolesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      client: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Designates whether this Client Role should be treated as active.'),
      'is_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      user: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ClientRoleSchema['~standard'] },
})

export const patchClientRolesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'client?': 'string.url',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Designates whether this Client Role should be treated as active.'),
      'is_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
      'user?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedClientRoleSchema['~standard'] },
})

export const postClientRolesIdNotifyIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      client: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Designates whether this Client Role should be treated as active.'),
      'is_manager?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      user: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ClientRoleSchema['~standard'] },
})

export const getClientsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'slug?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postClientsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      contact_addresses: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({ '[string]': 'unknown' })).array(),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ClientSchema['~standard'] },
})

export const getClientsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putClientsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      contact_addresses: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({ '[string]': 'unknown' })).array(),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ClientSchema['~standard'] },
})

export const patchClientsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'contact_addresses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({ '[string]': 'unknown' })).array(),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': 'string.uuid',
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedClientSchema['~standard'] },
})

export const getConfigurationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getContactAddressExportsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'address__apartment_number?': 'string',
      'address__apartment_number__icontains?': 'string',
      'address__apartment_number__iexact?': 'string',
      'address__apartment_number__iregex?': 'string',
      'address__apartment_number__istartswith?': 'string',
      'address__apartment_number__search?': 'string',
      'address__city?': 'string',
      'address__city__icontains?': 'string',
      'address__city__iexact?': 'string',
      'address__city__iregex?': 'string',
      'address__city__istartswith?': 'string',
      'address__city__search?': 'string',
      'address__country?': 'string',
      'address__country__icontains?': 'string',
      'address__country__iexact?': 'string',
      'address__country__iregex?': 'string',
      'address__country__istartswith?': 'string',
      'address__country__search?': 'string',
      'address__country_code?': 'string',
      'address__country_code__icontains?': 'string',
      'address__country_code__iexact?': 'string',
      'address__country_code__iregex?': 'string',
      'address__country_code__istartswith?': 'string',
      'address__country_code__search?': 'string',
      'address__formatted_address?': 'string',
      'address__formatted_address__icontains?': 'string',
      'address__formatted_address__iexact?': 'string',
      'address__formatted_address__iregex?': 'string',
      'address__formatted_address__istartswith?': 'string',
      'address__formatted_address__search?': 'string',
      'address__postal_code?': 'string',
      'address__postal_code__icontains?': 'string',
      'address__postal_code__iexact?': 'string',
      'address__postal_code__iregex?': 'string',
      'address__postal_code__istartswith?': 'string',
      'address__postal_code__search?': 'string',
      'address__state?': 'string',
      'address__state__icontains?': 'string',
      'address__state__iexact?': 'string',
      'address__state__iregex?': 'string',
      'address__state__istartswith?': 'string',
      'address__state__search?': 'string',
      'address__street?': 'string',
      'address__street__icontains?': 'string',
      'address__street__iexact?': 'string',
      'address__street__iregex?': 'string',
      'address__street__istartswith?': 'string',
      'address__street__search?': 'string',
      'contact__company?': 'string',
      'contact__company__icontains?': 'string',
      'contact__company__iexact?': 'string',
      'contact__company__iregex?': 'string',
      'contact__company__istartswith?': 'string',
      'contact__company__search?': 'string',
      'contact__emails__contained_by?': 'string',
      'contact__emails__contains?': 'string',
      'contact__emails__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__emails__overlap?': 'string',
      'contact__name?': 'string',
      'contact__notes?': 'string',
      'contact__notes__icontains?': 'string',
      'contact__notes__iexact?': 'string',
      'contact__notes__iregex?': 'string',
      'contact__notes__istartswith?': 'string',
      'contact__notes__search?': 'string',
      'contact__phones__contained_by?': 'string',
      'contact__phones__contains?': 'string',
      'contact__phones__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__phones__overlap?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'fields?': 'string',
      'format?': "'json' | 'xlsx'",
      'is_orderer?': 'string',
      'is_receiver?': 'string',
      'ordering?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'source?': 'string',
      'sourcecontact__name__icontains?': 'string',
      'sourcecontact__name__iexact?': 'string',
      'sourcecontact__name__iregex?': 'string',
      'sourcecontact__name__istartswith?': 'string',
      'sourcecontact__name__search?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const getContactAddressImportIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__gt?': 'string',
      'completed_at__gt_or_isnull?': 'string',
      'completed_at__gte?': 'string',
      'completed_at__gte_or_isnull?': 'string',
      'completed_at__lt?': 'string',
      'completed_at__lt_or_isnull?': 'string',
      'completed_at__lte?': 'string',
      'completed_at__lte_or_isnull?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__gt?': 'string',
      'failed_at__gt_or_isnull?': 'string',
      'failed_at__gte?': 'string',
      'failed_at__gte_or_isnull?': 'string',
      'failed_at__lt?': 'string',
      'failed_at__lt_or_isnull?': 'string',
      'failed_at__lte?': 'string',
      'failed_at__lte_or_isnull?': 'string',
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'started_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'started_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'started_at__gt?': 'string',
      'started_at__gt_or_isnull?': 'string',
      'started_at__gte?': 'string',
      'started_at__gte_or_isnull?': 'string',
      'started_at__lt?': 'string',
      'started_at__lt_or_isnull?': 'string',
      'started_at__lte?': 'string',
      'started_at__lte_or_isnull?': 'string',
      'state?': "'pending' | 'started' | 'completed' | 'failed'",
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postContactAddressImportIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      celery_task_id: 'string',
      completed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      contact_addresses_created: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      contact_addresses_data: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({ '[string]': 'unknown' })).array(),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: 'string.url',
      errors: type({ '[string]': 'unknown' }),
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      started_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: TasksBackgroundImportStateEnumSchema,
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ContactAddressBackgroundImportSchema['~standard'] },
})

export const getContactAddressImportIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getContactAddressesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'address__apartment_number?': 'string',
      'address__apartment_number__icontains?': 'string',
      'address__apartment_number__iexact?': 'string',
      'address__apartment_number__iregex?': 'string',
      'address__apartment_number__istartswith?': 'string',
      'address__apartment_number__search?': 'string',
      'address__city?': 'string',
      'address__city__icontains?': 'string',
      'address__city__iexact?': 'string',
      'address__city__iregex?': 'string',
      'address__city__istartswith?': 'string',
      'address__city__search?': 'string',
      'address__country?': 'string',
      'address__country__icontains?': 'string',
      'address__country__iexact?': 'string',
      'address__country__iregex?': 'string',
      'address__country__istartswith?': 'string',
      'address__country__search?': 'string',
      'address__country_code?': 'string',
      'address__country_code__icontains?': 'string',
      'address__country_code__iexact?': 'string',
      'address__country_code__iregex?': 'string',
      'address__country_code__istartswith?': 'string',
      'address__country_code__search?': 'string',
      'address__formatted_address?': 'string',
      'address__formatted_address__icontains?': 'string',
      'address__formatted_address__iexact?': 'string',
      'address__formatted_address__iregex?': 'string',
      'address__formatted_address__istartswith?': 'string',
      'address__formatted_address__search?': 'string',
      'address__postal_code?': 'string',
      'address__postal_code__icontains?': 'string',
      'address__postal_code__iexact?': 'string',
      'address__postal_code__iregex?': 'string',
      'address__postal_code__istartswith?': 'string',
      'address__postal_code__search?': 'string',
      'address__state?': 'string',
      'address__state__icontains?': 'string',
      'address__state__iexact?': 'string',
      'address__state__iregex?': 'string',
      'address__state__istartswith?': 'string',
      'address__state__search?': 'string',
      'address__street?': 'string',
      'address__street__icontains?': 'string',
      'address__street__iexact?': 'string',
      'address__street__iregex?': 'string',
      'address__street__istartswith?': 'string',
      'address__street__search?': 'string',
      'client?': 'string',
      'contact__company?': 'string',
      'contact__company__icontains?': 'string',
      'contact__company__iexact?': 'string',
      'contact__company__iregex?': 'string',
      'contact__company__istartswith?': 'string',
      'contact__company__search?': 'string',
      'contact__emails__contained_by?': 'string',
      'contact__emails__contains?': 'string',
      'contact__emails__icontains?': 'string',
      'contact__emails__iexact?': 'string',
      'contact__emails__iregex?': 'string',
      'contact__emails__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__emails__istartswith?': 'string',
      'contact__emails__overlap?': 'string',
      'contact__emails__search?': 'string',
      'contact__name?': 'string',
      'contact__name__icontains?': 'string',
      'contact__name__iexact?': 'string',
      'contact__name__iregex?': 'string',
      'contact__name__istartswith?': 'string',
      'contact__name__search?': 'string',
      'contact__notes?': 'string',
      'contact__notes__icontains?': 'string',
      'contact__notes__iexact?': 'string',
      'contact__notes__iregex?': 'string',
      'contact__notes__istartswith?': 'string',
      'contact__notes__search?': 'string',
      'contact__phones__contained_by?': 'string',
      'contact__phones__contains?': 'string',
      'contact__phones__icontains?': 'string',
      'contact__phones__iexact?': 'string',
      'contact__phones__iregex?': 'string',
      'contact__phones__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__phones__istartswith?': 'string',
      'contact__phones__overlap?': 'string',
      'contact__phones__search?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'is_orderer?': 'string',
      'is_receiver?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'source?': 'string',
      'source__icontains?': 'string',
      'source__iexact?': 'string',
      'source__iregex?': 'string',
      'source__istartswith?': 'string',
      'source__search?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postContactAddressesIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      address: type({
        'apartment_number?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'city?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'country?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'country_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
        'formatted_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        geocode_failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        geocoded_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'google_place_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'house_number?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'location?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              coordinates: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  ).array(),
                ).and(type('unknown[] == 2')),
              ),
              type: LocationTypeEnumSchema,
            }),
          ).or('null'),
        ),
        'point_of_interest?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'postal_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'raw_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'state?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'street?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      }),
      'client?': 'string.url',
      contact: type({
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'notes?': 'string',
        'phones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
      }),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      id: 'string.uuid',
      'is_orderer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_receiver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'source?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ContactAddressSchema['~standard'] },
})

export const getContactAddressesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putContactAddressesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      address: type({
        'apartment_number?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'city?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'country?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'country_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
        'formatted_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        geocode_failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        geocoded_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'google_place_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'house_number?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'location?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              coordinates: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  ).array(),
                ).and(type('unknown[] == 2')),
              ),
              type: LocationTypeEnumSchema,
            }),
          ).or('null'),
        ),
        'point_of_interest?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'postal_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'raw_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'state?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'street?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      }),
      'client?': 'string.url',
      contact: type({
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'notes?': 'string',
        'phones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
      }),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      id: 'string.uuid',
      'is_orderer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_receiver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'source?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ContactAddressSchema['~standard'] },
})

export const patchContactAddressesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'address?': type({
        'apartment_number?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'city?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'country?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'country_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
        'formatted_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        geocode_failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        geocoded_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'google_place_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'house_number?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'location?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              coordinates: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  ).array(),
                ).and(type('unknown[] == 2')),
              ),
              type: LocationTypeEnumSchema,
            }),
          ).or('null'),
        ),
        'point_of_interest?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'postal_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'raw_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'state?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'street?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      }),
      'client?': 'string.url',
      'contact?': type({
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'notes?': 'string',
        'phones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
      }),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'id?': 'string.uuid',
      'is_orderer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_receiver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'source?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedContactAddressSchema['~standard'] },
})

export const getDevicesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'user?': 'string',
      'user__account_roles__account?': 'string',
    })['~standard'],
  },
})

export const postDevicesIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'battery_level?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'brand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'build_number?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'device_country?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
      ).or('null'),
      'device_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'device_locale?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'free_disk_storage?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow(
              (data, ctx) =>
                data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
            )
            .narrow(
              (data, ctx) =>
                data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
            ),
        ).or('null'),
      ),
      id: 'string.uuid',
      'ios_app_tracking_permission?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'is_charging?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
      'location_permission?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'manufacturer?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'model?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'motion_permission?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'notification_permission?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'readable_version?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'system_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'system_version?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'timezone?': type(TimezoneEnumSchema).or(BlankEnumSchema),
      url: 'string.url',
      user: 'string.url',
      'version?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
    })['~standard'],
  },
  json: { '~standard': DeviceSchema['~standard'] },
})

export const getDevicesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getDocsSchemaIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'yaml'",
      'lang?': "'de' | 'en' | 'es' | 'et' | 'fi' | 'fr' | 'it' | 'lt' | 'lv' | 'pl' | 'ru' | 'sv'",
    })['~standard'],
  },
})

export const getDocumentsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'created_by?': 'string.uuid',
      'created_by__in?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'filename__icontains?': 'string',
      'filename__iexact?': 'string',
      'filename__iregex?': 'string',
      'filename__istartswith?': 'string',
      'filename__search?': 'string',
      'format?': "'json' | 'xlsx'",
      'mimetype?': 'string',
      'order?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'source?': "'web' | 'mobile' | 'integration'",
      'task?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postDocumentsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: 'string.url',
      'description?': 'string',
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      file: 'string.url',
      file_name: 'string',
      'file_upload?': 'string.url | null',
      id: 'string.uuid',
      mimetype: 'string',
      'order?': 'string.url | null',
      'source?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              SourceEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'task?': 'string.url | null',
      thumbnail: 'string.url',
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'visible_to_client?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'visible_to_worker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DocumentSchema['~standard'] },
})

export const postDocumentsBatchDeleteIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      documents: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
    })['~standard'],
  },
  json: { '~standard': DocumentDeleteActionSchema['~standard'] },
})

export const getDocumentsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const deleteDocumentsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getEmailsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_id?': 'string',
      'external_id__icontains?': 'string',
      'failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__gt?': 'string',
      'failed_at__gt_or_isnull?': 'string',
      'failed_at__gte?': 'string',
      'failed_at__gte_or_isnull?': 'string',
      'failed_at__lt?': 'string',
      'failed_at__lt_or_isnull?': 'string',
      'failed_at__lte?': 'string',
      'failed_at__lte_or_isnull?': 'string',
      'format?': "'json' | 'xlsx'",
      'from_email?': 'string',
      'from_email__icontains?': 'string',
      'id?': 'string',
      'message?': 'string',
      'message__icontains?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'received_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'received_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'received_at__gt?': 'string',
      'received_at__gt_or_isnull?': 'string',
      'received_at__gte?': 'string',
      'received_at__gte_or_isnull?': 'string',
      'received_at__lt?': 'string',
      'received_at__lt_or_isnull?': 'string',
      'received_at__lte?': 'string',
      'received_at__lte_or_isnull?': 'string',
      'reply_to_email?': 'string',
      'reply_to_email__icontains?': 'string',
      'search?': 'string',
      'sent_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__gt?': 'string',
      'sent_at__gt_or_isnull?': 'string',
      'sent_at__gte?': 'string',
      'sent_at__gte_or_isnull?': 'string',
      'sent_at__lt?': 'string',
      'sent_at__lt_or_isnull?': 'string',
      'sent_at__lte?': 'string',
      'sent_at__lte_or_isnull?': 'string',
      'state?': "'queued' | 'over_quota' | 'sent' | 'failed' | 'received'",
      'state__in?': 'string',
      'subject?': 'string',
      'subject__icontains?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postEmailsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
      ),
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'from_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      id: 'string.uuid',
      message: 'string',
      notification: 'string.url',
      received_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reply_to_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      sender: 'string.url',
      sent_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: EmailStateEnumSchema,
      subject: type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
      'to_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': EmailSchema['~standard'] },
})

export const getEmailsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putEmailsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
      ),
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'from_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      id: 'string.uuid',
      message: 'string',
      notification: 'string.url',
      received_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reply_to_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      sender: 'string.url',
      sent_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: EmailStateEnumSchema,
      subject: type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
      'to_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': EmailSchema['~standard'] },
})

export const deleteEmailsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchEmailsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
      ),
      'failed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'from_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'id?': 'string.uuid',
      'message?': 'string',
      'notification?': 'string.url',
      'received_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reply_to_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'sender?': 'string.url',
      'sent_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'state?': EmailStateEnumSchema,
      'subject?': type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
      'to_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedEmailSchema['~standard'] },
})

export const postEmailsIdResendIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
      ),
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'from_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      id: 'string.uuid',
      message: 'string',
      notification: 'string.url',
      received_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reply_to_email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      sender: 'string.url',
      sent_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: EmailStateEnumSchema,
      subject: type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
      'to_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': EmailSchema['~standard'] },
})

export const getExportsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postExportsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      export_model: ExportModelEnumSchema,
      'field_names?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
        ).or('null'),
      ),
      format: FormatEnumSchema,
      id: 'string.uuid',
      link: 'string.url',
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ExportSchema['~standard'] },
})

export const getExportsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putExportsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      export_model: ExportModelEnumSchema,
      'field_names?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
        ).or('null'),
      ),
      format: FormatEnumSchema,
      id: 'string.uuid',
      link: 'string.url',
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ExportSchema['~standard'] },
})

export const deleteExportsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchExportsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'export_model?': ExportModelEnumSchema,
      'field_names?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
        ).or('null'),
      ),
      'format?': FormatEnumSchema,
      'id?': 'string.uuid',
      'link?': 'string.url',
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedExportSchema['~standard'] },
})

export const getFileUploadsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'created_by?': 'string.uuid',
      'created_by__in?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'filename__icontains?': 'string',
      'filename__iexact?': 'string',
      'filename__iregex?': 'string',
      'filename__istartswith?': 'string',
      'filename__search?': 'string',
      'format?': "'json' | 'xlsx'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': "'web' | 'mobile' | 'integration'",
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postFileUploadsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: 'string.url',
      file: 'string.url',
      file_name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      file_type: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      id: 'string.uuid',
      s3_signature: type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(type({ '[string]': 'unknown' })).or('null'),
      ),
      'source?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              SourceEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    }).describe(
      'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
    )['~standard'],
  },
  json: { '~standard': S3FileUploadSchema['~standard'] },
})

export const getFileUploadsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getFormrulesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
    })['~standard'],
  },
})

export const postFormrulesIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      edit_url: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      id: 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'pdf_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      rules: type({ '[string]': 'unknown' }),
      url: 'string.url',
      'view_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
    })['~standard'],
  },
  json: { '~standard': FormRuleSchema['~standard'] },
})

export const getFormrulesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putFormrulesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      edit_url: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      id: 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'pdf_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      rules: type({ '[string]': 'unknown' }),
      url: 'string.url',
      'view_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
    })['~standard'],
  },
  json: { '~standard': FormRuleSchema['~standard'] },
})

export const deleteFormrulesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchFormrulesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'edit_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'id?': 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'pdf_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      'rules?': type({ '[string]': 'unknown' }),
      'url?': 'string.url',
      'view_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
    })['~standard'],
  },
  json: { '~standard': PatchedFormRuleSchema['~standard'] },
})

export const postIntegrationsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': IntegrationRequestSchema['~standard'] },
  json: { '~standard': IntegrationRequestSchema['~standard'] },
})

export const getMetafieldsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'is_editable?': 'string',
      'is_editable_assignee?': 'string',
      'is_persistent?': 'string',
      'is_required?': 'string',
      'is_searchable?': 'string',
      'key?': 'string',
      'label?': 'string',
      'namespace?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'show_in_detail_view?': 'string',
      'show_in_list_view?': 'string',
      'show_in_mobile_app?': 'string',
      'show_in_pod?': 'string',
      'show_when_task_type_assignment?': 'string',
      'show_when_task_type_drop_off?': 'string',
      'show_when_task_type_pick_up?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'value_type?': "'string' | 'integer' | 'decimal' | 'choice'",
    })['~standard'],
  },
})

export const postMetafieldsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'choices?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
        ).or('null'),
      ),
      'choices_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      field_name: 'string',
      id: 'string.uuid',
      'is_editable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Editable by manager'),
      'is_editable_assignee?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Editable by assignee'),
      'is_persistent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Metadata, that will be copied to on recurrence.'),
      'is_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_searchable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      key: type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'namespace?': type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'ordering?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'show_in_detail_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_in_list_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_in_mobile_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_in_pod?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_when_task_type_assignment?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'show_when_task_type_drop_off?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'show_when_task_type_pick_up?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'value_type?': ValueTypeEnumSchema,
    })['~standard'],
  },
  json: { '~standard': MetafieldSchema['~standard'] },
})

export const getMetafieldsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putMetafieldsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'choices?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
        ).or('null'),
      ),
      'choices_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      field_name: 'string',
      id: 'string.uuid',
      'is_editable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Editable by manager'),
      'is_editable_assignee?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Editable by assignee'),
      'is_persistent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Metadata, that will be copied to on recurrence.'),
      'is_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_searchable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      key: type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'namespace?': type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'ordering?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'show_in_detail_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_in_list_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_in_mobile_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_in_pod?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_when_task_type_assignment?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'show_when_task_type_drop_off?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'show_when_task_type_pick_up?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'value_type?': ValueTypeEnumSchema,
    })['~standard'],
  },
  json: { '~standard': MetafieldSchema['~standard'] },
})

export const deleteMetafieldsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchMetafieldsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'choices?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).array(),
          ),
        ).or('null'),
      ),
      'choices_url?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      ).or('null'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'field_name?': 'string',
      'id?': 'string.uuid',
      'is_editable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Editable by manager'),
      'is_editable_assignee?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Editable by assignee'),
      'is_persistent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Metadata, that will be copied to on recurrence.'),
      'is_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_searchable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'key?': type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'label?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'namespace?': type('string')
        .and(/[a-z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'ordering?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
      'show_in_detail_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_in_list_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_in_mobile_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_in_pod?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_when_task_type_assignment?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'show_when_task_type_drop_off?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'show_when_task_type_pick_up?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
      'value_type?': ValueTypeEnumSchema,
    })['~standard'],
  },
  json: { '~standard': PatchedMetafieldSchema['~standard'] },
})

export const getNotificationTemplatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'event?':
        "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
      'format?': "'json' | 'xlsx'",
      'is_active?': 'string',
      'name?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'recipient?': "'account' | 'assignee' | 'orderer' | 'contact' | 'client'",
      'search?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'via_app?': 'string',
      'via_email?': 'string',
      'via_sms?': 'string',
    })['~standard'],
  },
})

export const postNotificationTemplatesIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'email_reply_to?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'event?': type(EventEnumSchema).or(BlankEnumSchema),
      id: 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      message: 'string',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'phones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
      ),
      'recipient?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              RecipientEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'scheduled_time_change?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
      'task_category?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              TaskCategoryEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'via_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'via_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'via_sms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationTemplateSchema['~standard'] },
})

export const getNotificationTemplatesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putNotificationTemplatesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'email_reply_to?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'event?': type(EventEnumSchema).or(BlankEnumSchema),
      id: 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      message: 'string',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'phones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
      ),
      'recipient?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              RecipientEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'scheduled_time_change?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
      'task_category?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              TaskCategoryEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'via_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'via_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'via_sms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationTemplateSchema['~standard'] },
})

export const deleteNotificationTemplatesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchNotificationTemplatesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'email_reply_to?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'event?': type(EventEnumSchema).or(BlankEnumSchema),
      'id?': 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'message?': 'string',
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'phones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
      ),
      'recipient?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              RecipientEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'scheduled_time_change?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
      'task_category?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              TaskCategoryEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
      'via_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'via_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'via_sms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchedNotificationTemplateSchema['~standard'] },
})

export const postNotificationTemplatesIdRenderIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': RenderRequestSchema['~standard'] },
  json: { '~standard': RenderRequestSchema['~standard'] },
})

export const getNotificationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'event?':
        "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
      'format?': "'json' | 'xlsx'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'recipient?': "'account' | 'assignee' | 'orderer' | 'contact' | 'client'",
      'search?': 'string',
      'sent_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__gt?': 'string',
      'sent_at__gt_or_isnull?': 'string',
      'sent_at__gte?': 'string',
      'sent_at__gte_or_isnull?': 'string',
      'sent_at__lt?': 'string',
      'sent_at__lt_or_isnull?': 'string',
      'sent_at__lte?': 'string',
      'sent_at__lte_or_isnull?': 'string',
      'task?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'via_app?': 'string',
      'via_email?': 'string',
      'via_sms?': 'string',
    })['~standard'],
  },
})

export const postNotificationsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'add_tracking_link?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'assignee_proximity?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              AssigneeProximityEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'emails?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.email[]'),
        ).or('null'),
      ),
      'event?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              EventEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      id: 'string.uuid',
      'message?': 'string',
      method: MethodEnumSchema,
      'phones?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
      ),
      'recipient?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              RecipientEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'sent_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      sms_count: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              TaskStateEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      task: 'string.url',
      'template?': 'string.url | null',
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      via_app: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      via_email: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      via_sms: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationSchema['~standard'] },
})

export const getNotificationsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getOrdersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_id?': 'string',
      'id?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reference?': 'string',
      'search?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postOrdersIndexHandler = defineHandler({
  form: {
    '~standard': type({
      account: 'string.url',
      'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'client?': 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: 'string.url',
      'description?': 'string',
      documents: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'id?': 'string.uuid | null',
      'orderer?': type({
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'notes?': 'string',
        'phones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
      }),
      'reference?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'tasks?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      'tasks_data?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            account: 'string.url',
            actions: type({ '[string]': 'unknown' }),
            'address?': type({
              'apartment_number?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
              ),
              'formatted_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              geocode_failed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              geocoded_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'google_place_id?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'house_number?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'location?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type({
                    coordinates: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        ).array(),
                      ).and(type('unknown[] == 2')),
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                ).or('null'),
              ),
              'point_of_interest?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'raw_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'street?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            }),
            'assignee?': 'string.url | null',
            assignee_proximity: AssigneeProximityEnumSchema,
            'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'barcodes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                ),
              ).array(),
            ),
            cancelled_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'category?': TaskCategoryEnumSchema,
            'complete_after?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'complete_before?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            completed_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'contact?': type({
              'company?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
              'emails?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  ),
                ).array(),
              ),
              'name?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
              'notes?': 'string',
              'phones?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  ),
                ).array(),
              ),
            }),
            'contact_address?': 'string.url | null',
            'contact_address_external_id?': 'string | null',
            counts: type({ '[string]': 'unknown' }),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'description?': 'string',
            'documents?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
            'duration?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(type({})).or('null'),
            ),
            'external_id?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).or('null'),
            forms: type({ '[string]': 'unknown' }),
            'id?': 'string.uuid | null',
            issues: type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
            'metafields?': type({ '[string]': 'unknown' }),
            'order?': 'string.url | null',
            'orderer?': 'string.url | null',
            orderer_name: 'string',
            'position?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .to('number >= 0 & number <= 253402300799'),
              ).or('null'),
            ),
            'priority?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'reference?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'route?': 'string.url | null',
            'scheduled_time?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'signatures?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
            'size?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                  ).array(),
                ),
              ).or('null'),
            ),
            state: TaskStateEnumSchema,
            trackers: type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
            updated_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            url: 'string.url',
          }),
        ).array(),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': OrderSerializerV2Schema['~standard'] },
})

export const getOrdersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const putOrdersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'client?': 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: 'string.url',
      'description?': 'string',
      documents: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'id?': 'string.uuid | null',
      'orderer?': type({
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'notes?': 'string',
        'phones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
      }),
      'reference?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'tasks?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      'tasks_data?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            account: 'string.url',
            actions: type({ '[string]': 'unknown' }),
            'address?': type({
              'apartment_number?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
              ),
              'formatted_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              geocode_failed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              geocoded_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'google_place_id?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'house_number?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'location?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type({
                    coordinates: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        ).array(),
                      ).and(type('unknown[] == 2')),
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                ).or('null'),
              ),
              'point_of_interest?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'raw_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'street?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            }),
            'assignee?': 'string.url | null',
            assignee_proximity: AssigneeProximityEnumSchema,
            'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'barcodes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                ),
              ).array(),
            ),
            cancelled_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'category?': TaskCategoryEnumSchema,
            'complete_after?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'complete_before?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            completed_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'contact?': type({
              'company?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
              'emails?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  ),
                ).array(),
              ),
              'name?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
              'notes?': 'string',
              'phones?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  ),
                ).array(),
              ),
            }),
            'contact_address?': 'string.url | null',
            'contact_address_external_id?': 'string | null',
            counts: type({ '[string]': 'unknown' }),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'description?': 'string',
            'documents?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
            'duration?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(type({})).or('null'),
            ),
            'external_id?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).or('null'),
            forms: type({ '[string]': 'unknown' }),
            'id?': 'string.uuid | null',
            issues: type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
            'metafields?': type({ '[string]': 'unknown' }),
            'order?': 'string.url | null',
            'orderer?': 'string.url | null',
            orderer_name: 'string',
            'position?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .to('number >= 0 & number <= 253402300799'),
              ).or('null'),
            ),
            'priority?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'reference?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'route?': 'string.url | null',
            'scheduled_time?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'signatures?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
            'size?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                  ).array(),
                ),
              ).or('null'),
            ),
            state: TaskStateEnumSchema,
            trackers: type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
            updated_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            url: 'string.url',
          }),
        ).array(),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': OrderSerializerV2Schema['~standard'] },
})

export const patchOrdersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'client?': 'string.url',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_by?': 'string.url',
      'description?': 'string',
      'documents?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'id?': 'string.uuid | null',
      'orderer?': type({
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'notes?': 'string',
        'phones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
      }),
      'reference?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'tasks?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      'tasks_data?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            account: 'string.url',
            actions: type({ '[string]': 'unknown' }),
            'address?': type({
              'apartment_number?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                ),
              ).or('null'),
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'country_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
              ),
              'formatted_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              geocode_failed_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              geocoded_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'google_place_id?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'house_number?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'location?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type({
                    coordinates: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        ).array(),
                      ).and(type('unknown[] == 2')),
                    ),
                    type: LocationTypeEnumSchema,
                  }),
                ).or('null'),
              ),
              'point_of_interest?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'raw_address?': type('string').narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
              'street?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            }),
            'assignee?': 'string.url | null',
            assignee_proximity: AssigneeProximityEnumSchema,
            'auto_assign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'barcodes?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                ),
              ).array(),
            ),
            cancelled_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'category?': TaskCategoryEnumSchema,
            'complete_after?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'complete_before?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            completed_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'contact?': type({
              'company?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
              'emails?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  ),
                ).array(),
              ),
              'name?': type('string').narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
              'notes?': 'string',
              'phones?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  ),
                ).array(),
              ),
            }),
            'contact_address?': 'string.url | null',
            'contact_address_external_id?': 'string | null',
            counts: type({ '[string]': 'unknown' }),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'description?': 'string',
            'documents?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
            'duration?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(type({})).or('null'),
            ),
            'external_id?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
            ).or('null'),
            forms: type({ '[string]': 'unknown' }),
            'id?': 'string.uuid | null',
            issues: type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
            'metafields?': type({ '[string]': 'unknown' }),
            'order?': 'string.url | null',
            'orderer?': 'string.url | null',
            orderer_name: 'string',
            'position?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .to('number >= 0 & number <= 253402300799'),
              ).or('null'),
            ),
            'priority?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'reference?': type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            'route?': 'string.url | null',
            'scheduled_time?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'signatures?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
            'size?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                  ).array(),
                ),
              ).or('null'),
            ),
            state: TaskStateEnumSchema,
            trackers: type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
            updated_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            url: 'string.url',
          }),
        ).array(),
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedOrderSerializerV2Schema['~standard'] },
})

export const postPasswordChangeIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': PasswordChangeSchema['~standard'] },
  json: { '~standard': PasswordChangeSchema['~standard'] },
})

export const postPasswordResetIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': PasswordResetSchema['~standard'] },
  json: { '~standard': PasswordResetSchema['~standard'] },
})

export const postPasswordResetConfirmIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': PasswordResetConfirmSchema['~standard'] },
  json: { '~standard': PasswordResetConfirmSchema['~standard'] },
})

export const getPushNotificationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'event?':
        "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
      'event__in?': 'string',
      'external_id?': 'string',
      'external_id__icontains?': 'string',
      'failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__gt?': 'string',
      'failed_at__gt_or_isnull?': 'string',
      'failed_at__gte?': 'string',
      'failed_at__gte_or_isnull?': 'string',
      'failed_at__lt?': 'string',
      'failed_at__lt_or_isnull?': 'string',
      'failed_at__lte?': 'string',
      'failed_at__lte_or_isnull?': 'string',
      'format?': "'json' | 'xlsx'",
      'id?': 'string',
      'message?': 'string',
      'message__icontains?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pending_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'pending_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'pending_at__gt?': 'string',
      'pending_at__gt_or_isnull?': 'string',
      'pending_at__gte?': 'string',
      'pending_at__gte_or_isnull?': 'string',
      'pending_at__lt?': 'string',
      'pending_at__lt_or_isnull?': 'string',
      'pending_at__lte?': 'string',
      'pending_at__lte_or_isnull?': 'string',
      'search?': 'string',
      'state?': "'queued' | 'pending' | 'failed' | 'sent'",
      'state__in?': 'string',
      'subject?': 'string',
      'subject__icontains?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postPushNotificationsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error?': 'string | null',
      'event?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              EventEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'external_id?': 'string.uuid | null',
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      message: 'string',
      notification: 'string.url',
      pending_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      recipient: 'string.url',
      sent_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: PushNotificationStateEnumSchema,
      'subject?': 'string',
      task: 'string.url',
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': PushNotificationSchema['~standard'] },
})

export const getPushNotificationsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putPushNotificationsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error?': 'string | null',
      'event?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              EventEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'external_id?': 'string.uuid | null',
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      message: 'string',
      notification: 'string.url',
      pending_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      recipient: 'string.url',
      sent_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: PushNotificationStateEnumSchema,
      'subject?': 'string',
      task: 'string.url',
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': PushNotificationSchema['~standard'] },
})

export const deletePushNotificationsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchPushNotificationsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error?': 'string | null',
      'event?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              EventEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'external_id?': 'string.uuid | null',
      'failed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': 'string.uuid',
      'message?': 'string',
      'notification?': 'string.url',
      'pending_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'recipient?': 'string.url',
      'sent_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'state?': PushNotificationStateEnumSchema,
      'subject?': 'string',
      'task?': 'string.url',
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedPushNotificationSchema['~standard'] },
})

export const postPushNotificationsIdResendIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error?': 'string | null',
      'event?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              EventEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'external_id?': 'string.uuid | null',
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      message: 'string',
      notification: 'string.url',
      pending_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      recipient: 'string.url',
      sent_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: PushNotificationStateEnumSchema,
      'subject?': 'string',
      task: 'string.url',
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': PushNotificationSchema['~standard'] },
})

export const getRecurrencesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string.uuid',
      'account__in?': 'string',
      'assign_worker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'assignee?': 'string.uuid',
      'assignee__in?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'created_by?': 'string.uuid',
      'created_by__in?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_active?': 'string',
      'last_errored_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_errored_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_errored_at__gt?': 'string',
      'last_errored_at__gt_or_isnull?': 'string',
      'last_errored_at__gte?': 'string',
      'last_errored_at__gte_or_isnull?': 'string',
      'last_errored_at__lt?': 'string',
      'last_errored_at__lt_or_isnull?': 'string',
      'last_errored_at__lte?': 'string',
      'last_errored_at__lte_or_isnull?': 'string',
      'last_recurred_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_recurred_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_recurred_at__gt?': 'string',
      'last_recurred_at__gt_or_isnull?': 'string',
      'last_recurred_at__gte?': 'string',
      'last_recurred_at__gte_or_isnull?': 'string',
      'last_recurred_at__lt?': 'string',
      'last_recurred_at__lt_or_isnull?': 'string',
      'last_recurred_at__lte?': 'string',
      'last_recurred_at__lte_or_isnull?': 'string',
      'last_scheduled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_scheduled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_scheduled_at__gt?': 'string',
      'last_scheduled_at__gt_or_isnull?': 'string',
      'last_scheduled_at__gte?': 'string',
      'last_scheduled_at__gte_or_isnull?': 'string',
      'last_scheduled_at__lt?': 'string',
      'last_scheduled_at__lt_or_isnull?': 'string',
      'last_scheduled_at__lte?': 'string',
      'last_scheduled_at__lte_or_isnull?': 'string',
      'next_scheduled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'next_scheduled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'next_scheduled_at__gt?': 'string',
      'next_scheduled_at__gt_or_isnull?': 'string',
      'next_scheduled_at__gte?': 'string',
      'next_scheduled_at__gte_or_isnull?': 'string',
      'next_scheduled_at__lt?': 'string',
      'next_scheduled_at__lt_or_isnull?': 'string',
      'next_scheduled_at__lte?': 'string',
      'next_scheduled_at__lte_or_isnull?': 'string',
      'order?': 'string.uuid',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'tasks_data__address__formatted_address__exact?': 'string',
      'tasks_data__address__formatted_address__icontains?': 'string',
      'tasks_data__address__formatted_address__in?': 'string',
      'tasks_data__category__exact?': 'string',
      'tasks_data__category__in?': 'string',
      'tasks_data__contact__company__exact?': 'string',
      'tasks_data__contact__company__icontains?': 'string',
      'tasks_data__contact__company__in?': 'string',
      'tasks_data__contact__emails__contains?': 'string',
      'tasks_data__contact__emails__isnull?': 'string',
      'tasks_data__contact__name__exact?': 'string',
      'tasks_data__contact__name__icontains?': 'string',
      'tasks_data__contact__name__in?': 'string',
      'tasks_data__contact__notes__exact?': 'string',
      'tasks_data__contact__notes__icontains?': 'string',
      'tasks_data__contact__phones__contains?': 'string',
      'tasks_data__contact__phones__isnull?': 'string',
      'tasks_data__description__icontains?': 'string',
      'tasks_data__state__exact?': 'string',
      'tasks_data__state__in?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postRecurrencesIndexHandler = defineHandler({
  form: {
    '~standard': type({
      account: 'string.url',
      'assignee?': 'string.url | null',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: 'string.url',
      id: 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      last_recurred_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      last_scheduled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      next_scheduled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      order: 'string.url',
      rrule: 'string',
      'tasks_data?': type({ '[string]': 'unknown' }),
      'timezone?': TimezoneEnumSchema,
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': RecurrenceSchema['~standard'] },
})

export const getRecurrencesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const putRecurrencesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'assignee?': 'string.url | null',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: 'string.url',
      id: 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      last_recurred_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      last_scheduled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      next_scheduled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      order: 'string.url',
      rrule: 'string',
      'tasks_data?': type({ '[string]': 'unknown' }),
      'timezone?': TimezoneEnumSchema,
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': RecurrenceSchema['~standard'] },
})

export const patchRecurrencesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'assignee?': 'string.url | null',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_by?': 'string.url',
      'id?': 'string.uuid',
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_recurred_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_scheduled_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'next_scheduled_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'order?': 'string.url',
      'rrule?': 'string',
      'tasks_data?': type({ '[string]': 'unknown' }),
      'timezone?': TimezoneEnumSchema,
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedRecurrenceSchema['~standard'] },
})

export const postRegisterIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: type({
        'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
        id: 'string.uuid',
        'language?': LanguageEnumSchema,
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'timezone?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                TimezoneEnumSchema,
                BlankEnumSchema,
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
        url: 'string.url',
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      }),
      token: 'string',
      user: RegistrationUserSchema,
    })['~standard'],
  },
  json: { '~standard': RegistrationSchema['~standard'] },
})

export const getReportsTasksStatesCountIndexHandler = defineHandler({
  query: {
    '~standard': type({
      account: 'string.uuid',
      'assignee?': 'string.uuid',
      'assignee__in?': 'string',
      date_from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      date_until: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'format?': "'json' | 'xlsx'",
      'timezone?': type.enumerated(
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
      ),
    })['~standard'],
  },
})

export const getReviewsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tracker?': 'string',
    })['~standard'],
  },
})

export const postReviewsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'comment?': 'string',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      last_assignee: 'string.url',
      last_task: 'string.url',
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5'),
      tracker: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ReviewSchema['~standard'] },
})

export const getReviewsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getRouteOptimizationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'assignees__id__in?': 'string',
      'commited_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'commited_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'commited_at__gt?': 'string',
      'commited_at__gt_or_isnull?': 'string',
      'commited_at__gte?': 'string',
      'commited_at__gte_or_isnull?': 'string',
      'commited_at__lt?': 'string',
      'commited_at__lt_or_isnull?': 'string',
      'commited_at__lte?': 'string',
      'commited_at__lte_or_isnull?': 'string',
      'completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__gt?': 'string',
      'completed_at__gt_or_isnull?': 'string',
      'completed_at__gte?': 'string',
      'completed_at__gte_or_isnull?': 'string',
      'completed_at__lt?': 'string',
      'completed_at__lt_or_isnull?': 'string',
      'completed_at__lte?': 'string',
      'completed_at__lte_or_isnull?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__gt?': 'string',
      'failed_at__gt_or_isnull?': 'string',
      'failed_at__gte?': 'string',
      'failed_at__gte_or_isnull?': 'string',
      'failed_at__lt?': 'string',
      'failed_at__lt_or_isnull?': 'string',
      'failed_at__lte?': 'string',
      'failed_at__lte_or_isnull?': 'string',
      'format?': "'json' | 'xml'",
      'id?': 'string',
      'objective?': "'vehicles' | 'transport_time' | 'completion_time'",
      'objective__in?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ready_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ready_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ready_at__gt?': 'string',
      'ready_at__gt_or_isnull?': 'string',
      'ready_at__gte?': 'string',
      'ready_at__gte_or_isnull?': 'string',
      'ready_at__lt?': 'string',
      'ready_at__lt_or_isnull?': 'string',
      'ready_at__lte?': 'string',
      'ready_at__lte_or_isnull?': 'string',
      'scheduled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_at__gt?': 'string',
      'scheduled_at__gt_or_isnull?': 'string',
      'scheduled_at__gte?': 'string',
      'scheduled_at__gte_or_isnull?': 'string',
      'scheduled_at__lt?': 'string',
      'scheduled_at__lt_or_isnull?': 'string',
      'scheduled_at__lte?': 'string',
      'scheduled_at__lte_or_isnull?': 'string',
      'started_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'started_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'started_at__gt?': 'string',
      'started_at__gt_or_isnull?': 'string',
      'started_at__gte?': 'string',
      'started_at__gte_or_isnull?': 'string',
      'started_at__lt?': 'string',
      'started_at__lt_or_isnull?': 'string',
      'started_at__lte?': 'string',
      'started_at__lte_or_isnull?': 'string',
      'state?': "'pending' | 'started' | 'ready' | 'completed' | 'over_quota' | 'failed'",
      'state__in?': 'string',
      'total_distance__gt?': 'string',
      'total_distance__gte?': 'string',
      'total_distance__lt?': 'string',
      'total_distance__lte?': 'string',
      'total_duration__gt?': 'string',
      'total_duration__gte?': 'string',
      'total_duration__lt?': 'string',
      'total_duration__lte?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postRouteOptimizationsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': RouteOptimizationSerializerV2Schema['~standard'] },
})

export const getRouteOptimizationsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const postRouteOptimizationsIdCommitIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': RouteOptimizationSerializerV2Schema['~standard'] },
})

export const getRouteOptimizationsIdResultsIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const getRouteOptimizationsIdRoutesIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const postRouteOptimizationsIdRoutesIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': RouteOptimizationSerializerV2Schema['~standard'] },
})

export const postRouteOptimizationsIdScheduleIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': RouteOptimizationSerializerV2Schema['~standard'] },
})

export const getRoutesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'assignee?': 'string',
      'code?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postRoutesIndexHandler = defineHandler({
  form: {
    '~standard': type({
      account: 'string.url',
      'assignee?': 'string.url',
      code: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': 'string',
      'end_location?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            coordinates: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
            type: LocationTypeEnumSchema,
          }),
        ).or('null'),
      ),
      'end_time?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      id: 'string.uuid',
      'start_location?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            coordinates: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
            type: LocationTypeEnumSchema,
          }),
        ).or('null'),
      ),
      'start_time?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': RouteSchema['~standard'] },
})

export const getRoutesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const putRoutesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'assignee?': 'string.url',
      code: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': 'string',
      'end_location?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            coordinates: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
            type: LocationTypeEnumSchema,
          }),
        ).or('null'),
      ),
      'end_time?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      id: 'string.uuid',
      'start_location?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            coordinates: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
            type: LocationTypeEnumSchema,
          }),
        ).or('null'),
      ),
      'start_time?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': RouteSchema['~standard'] },
})

export const deleteRoutesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
})

export const patchRoutesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'assignee?': 'string.url',
      'code?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': 'string',
      'end_location?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            coordinates: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
            type: LocationTypeEnumSchema,
          }),
        ).or('null'),
      ),
      'end_time?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'id?': 'string.uuid',
      'start_location?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            coordinates: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
            type: LocationTypeEnumSchema,
          }),
        ).or('null'),
      ),
      'start_time?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedRouteSchema['~standard'] },
})

export const getScenesDashboardIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string.uuid',
      'account__in?': 'string',
      'address__apartment_number?': 'string',
      'address__apartment_number__icontains?': 'string',
      'address__apartment_number__in?': 'string',
      'address__apartment_number__iregex?': 'string',
      'address__apartment_number__istartswith?': 'string',
      'address__apartment_number__search?': 'string',
      'address__city?': 'string',
      'address__city__icontains?': 'string',
      'address__city__in?': 'string',
      'address__city__iregex?': 'string',
      'address__city__istartswith?': 'string',
      'address__city__search?': 'string',
      'address__country?': 'string',
      'address__country__icontains?': 'string',
      'address__country__in?': 'string',
      'address__country__iregex?': 'string',
      'address__country__istartswith?': 'string',
      'address__country__search?': 'string',
      'address__country_code?': 'string',
      'address__country_code__icontains?': 'string',
      'address__country_code__in?': 'string',
      'address__country_code__iregex?': 'string',
      'address__country_code__istartswith?': 'string',
      'address__country_code__search?': 'string',
      'address__formatted_address?': 'string',
      'address__formatted_address__icontains?': 'string',
      'address__formatted_address__in?': 'string',
      'address__formatted_address__iregex?': 'string',
      'address__formatted_address__istartswith?': 'string',
      'address__formatted_address__search?': 'string',
      'address__geocode_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__gt?': 'string',
      'address__geocode_failed_at__gt_or_isnull?': 'string',
      'address__geocode_failed_at__gte?': 'string',
      'address__geocode_failed_at__gte_or_isnull?': 'string',
      'address__geocode_failed_at__lt?': 'string',
      'address__geocode_failed_at__lt_or_isnull?': 'string',
      'address__geocode_failed_at__lte?': 'string',
      'address__geocode_failed_at__lte_or_isnull?': 'string',
      'address__geocoded_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__gt?': 'string',
      'address__geocoded_at__gt_or_isnull?': 'string',
      'address__geocoded_at__gte?': 'string',
      'address__geocoded_at__gte_or_isnull?': 'string',
      'address__geocoded_at__lt?': 'string',
      'address__geocoded_at__lt_or_isnull?': 'string',
      'address__geocoded_at__lte?': 'string',
      'address__geocoded_at__lte_or_isnull?': 'string',
      'address__google_place_id?': 'string',
      'address__google_place_id__icontains?': 'string',
      'address__google_place_id__in?': 'string',
      'address__google_place_id__iregex?': 'string',
      'address__google_place_id__istartswith?': 'string',
      'address__google_place_id__search?': 'string',
      'address__house_number?': 'string',
      'address__house_number__icontains?': 'string',
      'address__house_number__in?': 'string',
      'address__house_number__iregex?': 'string',
      'address__house_number__istartswith?': 'string',
      'address__house_number__search?': 'string',
      'address__point_of_interest?': 'string',
      'address__point_of_interest__icontains?': 'string',
      'address__point_of_interest__in?': 'string',
      'address__point_of_interest__iregex?': 'string',
      'address__point_of_interest__istartswith?': 'string',
      'address__point_of_interest__search?': 'string',
      'address__postal_code?': 'string',
      'address__postal_code__icontains?': 'string',
      'address__postal_code__in?': 'string',
      'address__postal_code__iregex?': 'string',
      'address__postal_code__istartswith?': 'string',
      'address__postal_code__search?': 'string',
      'address__raw_address?': 'string',
      'address__raw_address__icontains?': 'string',
      'address__raw_address__in?': 'string',
      'address__raw_address__iregex?': 'string',
      'address__raw_address__istartswith?': 'string',
      'address__raw_address__search?': 'string',
      'address__state?': 'string',
      'address__state__icontains?': 'string',
      'address__state__in?': 'string',
      'address__state__iregex?': 'string',
      'address__state__istartswith?': 'string',
      'address__state__search?': 'string',
      'address__street?': 'string',
      'address__street__icontains?': 'string',
      'address__street__in?': 'string',
      'address__street__iregex?': 'string',
      'address__street__istartswith?': 'string',
      'address__street__search?': 'string',
      'address_data?': 'string',
      'address_id?': 'string',
      'address_id__in?': 'string',
      'address_id__isnull?': 'string',
      'assignee?': 'string.uuid',
      'assignee__email?': 'string',
      'assignee__email__icontains?': 'string',
      'assignee__email__iregex?': 'string',
      'assignee__email__isnull?': 'string',
      'assignee__email__istartswith?': 'string',
      'assignee__email__search?': 'string',
      'assignee__first_name?': 'string',
      'assignee__first_name__icontains?': 'string',
      'assignee__first_name__iregex?': 'string',
      'assignee__first_name__isnull?': 'string',
      'assignee__first_name__istartswith?': 'string',
      'assignee__first_name__search?': 'string',
      'assignee__in?': 'string',
      'assignee__last_name?': 'string',
      'assignee__last_name__icontains?': 'string',
      'assignee__last_name__iregex?': 'string',
      'assignee__last_name__isnull?': 'string',
      'assignee__last_name__istartswith?': 'string',
      'assignee__last_name__search?': 'string',
      'assignee__phone?': 'string',
      'assignee__phone__icontains?': 'string',
      'assignee__phone__iregex?': 'string',
      'assignee__phone__isnull?': 'string',
      'assignee__phone__istartswith?': 'string',
      'assignee__phone__search?': 'string',
      'assignee_id?': 'string',
      'assignee_id__in?': 'string',
      'assignee_id__isnull?': 'string',
      'assignee_proximity?': "'away' | 'near'",
      'assignee_proximity__in?': 'string',
      'barcodes__contained_by?': 'string',
      'barcodes__contains?': 'string',
      'barcodes__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'barcodes__overlap?': 'string',
      'cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__gt?': 'string',
      'cancelled_at__gt_or_isnull?': 'string',
      'cancelled_at__gte?': 'string',
      'cancelled_at__gte_or_isnull?': 'string',
      'cancelled_at__lt?': 'string',
      'cancelled_at__lt_or_isnull?': 'string',
      'cancelled_at__lte?': 'string',
      'cancelled_at__lte_or_isnull?': 'string',
      'category?': "'assignment' | 'pick_up' | 'drop_off' | 'warehouse'",
      'category__in?': 'string',
      'complete_after__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__gt?': 'string',
      'complete_after__gt_or_isnull?': 'string',
      'complete_after__gte?': 'string',
      'complete_after__gte_or_isnull?': 'string',
      'complete_after__lt?': 'string',
      'complete_after__lt_or_isnull?': 'string',
      'complete_after__lte?': 'string',
      'complete_after__lte_or_isnull?': 'string',
      'complete_before__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__gt?': 'string',
      'complete_before__gt_or_isnull?': 'string',
      'complete_before__gte?': 'string',
      'complete_before__gte_or_isnull?': 'string',
      'complete_before__lt?': 'string',
      'complete_before__lt_or_isnull?': 'string',
      'complete_before__lte?': 'string',
      'complete_before__lte_or_isnull?': 'string',
      'completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__gt?': 'string',
      'completed_at__gt_or_isnull?': 'string',
      'completed_at__gte?': 'string',
      'completed_at__gte_or_isnull?': 'string',
      'completed_at__lt?': 'string',
      'completed_at__lt_or_isnull?': 'string',
      'completed_at__lte?': 'string',
      'completed_at__lte_or_isnull?': 'string',
      'contact__company__icontains?': 'string',
      'contact__company__in?': 'string',
      'contact__company__iregex?': 'string',
      'contact__company__istartswith?': 'string',
      'contact__company__search?': 'string',
      'contact__email?': 'string',
      'contact__email__icontains?': 'string',
      'contact__email__in?': 'string',
      'contact__email__iregex?': 'string',
      'contact__email__istartswith?': 'string',
      'contact__email__search?': 'string',
      'contact__emails__contained_by?': 'string',
      'contact__emails__contains?': 'string',
      'contact__emails__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__emails__overlap?': 'string',
      'contact__name?': 'string',
      'contact__name__icontains?': 'string',
      'contact__name__in?': 'string',
      'contact__name__iregex?': 'string',
      'contact__name__istartswith?': 'string',
      'contact__name__search?': 'string',
      'contact__notes?': 'string',
      'contact__notes__icontains?': 'string',
      'contact__notes__in?': 'string',
      'contact__notes__iregex?': 'string',
      'contact__notes__istartswith?': 'string',
      'contact__notes__search?': 'string',
      'contact__phone?': 'string',
      'contact__phone__icontains?': 'string',
      'contact__phone__in?': 'string',
      'contact__phone__iregex?': 'string',
      'contact__phone__istartswith?': 'string',
      'contact__phone__search?': 'string',
      'contact__phones__contained_by?': 'string',
      'contact__phones__contains?': 'string',
      'contact__phones__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__phones__overlap?': 'string',
      'contact_data?': 'string',
      'contact_id?': 'string',
      'contact_id__in?': 'string',
      'contact_id__isnull?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'created_by?': 'string',
      'created_by__in?': 'string',
      'created_by__isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'description?': 'string',
      'description__icontains?': 'string',
      'description__iregex?': 'string',
      'description__istartswith?': 'string',
      'description__search?': 'string',
      'duration?': 'string',
      'duration__gt?': 'string',
      'duration__gte?': 'string',
      'duration__lt?': 'string',
      'duration__lte?': 'string',
      'external_id?': 'string',
      'external_id__icontains?': 'string',
      'external_id__in?': 'string',
      'external_id__iregex?': 'string',
      'external_id__isnull?': 'string',
      'external_id__istartswith?': 'string',
      'external_id__search?': 'string',
      'format?': "'json' | 'xml'",
      'id?': 'string',
      'id__in?': 'string',
      'is_optimal?': 'string',
      'is_optimal__isnull?': 'string',
      'metadata__accepted_distance?': 'string',
      'metadata__accepted_distance__gt?': 'string',
      'metadata__accepted_distance__gte?': 'string',
      'metadata__accepted_distance__lt?': 'string',
      'metadata__accepted_distance__lte?': 'string',
      'metadata__accepted_duration?': 'string',
      'metadata__accepted_duration__gt?': 'string',
      'metadata__accepted_duration__gte?': 'string',
      'metadata__accepted_duration__lt?': 'string',
      'metadata__accepted_duration__lte?': 'string',
      'metadata__active_distance?': 'string',
      'metadata__active_distance__gt?': 'string',
      'metadata__active_distance__gte?': 'string',
      'metadata__active_distance__lt?': 'string',
      'metadata__active_distance__lte?': 'string',
      'metadata__active_duration?': 'string',
      'metadata__active_duration__gt?': 'string',
      'metadata__active_duration__gte?': 'string',
      'metadata__active_duration__lt?': 'string',
      'metadata__active_duration__lte?': 'string',
      'metadata__assigned_distance?': 'string',
      'metadata__assigned_distance__gt?': 'string',
      'metadata__assigned_distance__gte?': 'string',
      'metadata__assigned_distance__lt?': 'string',
      'metadata__assigned_distance__lte?': 'string',
      'metadata__assigned_duration?': 'string',
      'metadata__assigned_duration__gt?': 'string',
      'metadata__assigned_duration__gte?': 'string',
      'metadata__assigned_duration__lt?': 'string',
      'metadata__assigned_duration__lte?': 'string',
      'metadata__cancelled_distance?': 'string',
      'metadata__cancelled_distance__gt?': 'string',
      'metadata__cancelled_distance__gte?': 'string',
      'metadata__cancelled_distance__lt?': 'string',
      'metadata__cancelled_distance__lte?': 'string',
      'metadata__cancelled_duration?': 'string',
      'metadata__cancelled_duration__gt?': 'string',
      'metadata__cancelled_duration__gte?': 'string',
      'metadata__cancelled_duration__lt?': 'string',
      'metadata__cancelled_duration__lte?': 'string',
      'metadata__completed_distance?': 'string',
      'metadata__completed_distance__gt?': 'string',
      'metadata__completed_distance__gte?': 'string',
      'metadata__completed_distance__lt?': 'string',
      'metadata__completed_distance__lte?': 'string',
      'metadata__completed_duration?': 'string',
      'metadata__completed_duration__gt?': 'string',
      'metadata__completed_duration__gte?': 'string',
      'metadata__completed_duration__lt?': 'string',
      'metadata__completed_duration__lte?': 'string',
      'metadata__documents_count?': 'string',
      'metadata__documents_count__gt?': 'string',
      'metadata__documents_count__gte?': 'string',
      'metadata__documents_count__lt?': 'string',
      'metadata__documents_count__lte?': 'string',
      'metadata__events_count?': 'string',
      'metadata__events_count__gt?': 'string',
      'metadata__events_count__gte?': 'string',
      'metadata__events_count__lt?': 'string',
      'metadata__events_count__lte?': 'string',
      'metadata__failed_distance?': 'string',
      'metadata__failed_distance__gt?': 'string',
      'metadata__failed_distance__gte?': 'string',
      'metadata__failed_distance__lt?': 'string',
      'metadata__failed_distance__lte?': 'string',
      'metadata__failed_duration?': 'string',
      'metadata__failed_duration__gt?': 'string',
      'metadata__failed_duration__gte?': 'string',
      'metadata__failed_duration__lt?': 'string',
      'metadata__failed_duration__lte?': 'string',
      'metadata__forms_completed_count?': 'string',
      'metadata__forms_completed_count__gt?': 'string',
      'metadata__forms_completed_count__gte?': 'string',
      'metadata__forms_completed_count__lt?': 'string',
      'metadata__forms_completed_count__lte?': 'string',
      'metadata__forms_count?': 'string',
      'metadata__forms_count__gt?': 'string',
      'metadata__forms_count__gte?': 'string',
      'metadata__forms_count__lt?': 'string',
      'metadata__forms_count__lte?': 'string',
      'metadata__last_accepted_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__gt?': 'string',
      'metadata__last_accepted_at__gt_or_isnull?': 'string',
      'metadata__last_accepted_at__gte?': 'string',
      'metadata__last_accepted_at__gte_or_isnull?': 'string',
      'metadata__last_accepted_at__lt?': 'string',
      'metadata__last_accepted_at__lt_or_isnull?': 'string',
      'metadata__last_accepted_at__lte?': 'string',
      'metadata__last_accepted_at__lte_or_isnull?': 'string',
      'metadata__last_active_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__gt?': 'string',
      'metadata__last_active_at__gt_or_isnull?': 'string',
      'metadata__last_active_at__gte?': 'string',
      'metadata__last_active_at__gte_or_isnull?': 'string',
      'metadata__last_active_at__lt?': 'string',
      'metadata__last_active_at__lt_or_isnull?': 'string',
      'metadata__last_active_at__lte?': 'string',
      'metadata__last_active_at__lte_or_isnull?': 'string',
      'metadata__last_assigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__gt?': 'string',
      'metadata__last_assigned_at__gt_or_isnull?': 'string',
      'metadata__last_assigned_at__gte?': 'string',
      'metadata__last_assigned_at__gte_or_isnull?': 'string',
      'metadata__last_assigned_at__lt?': 'string',
      'metadata__last_assigned_at__lt_or_isnull?': 'string',
      'metadata__last_assigned_at__lte?': 'string',
      'metadata__last_assigned_at__lte_or_isnull?': 'string',
      'metadata__last_cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__gt?': 'string',
      'metadata__last_cancelled_at__gt_or_isnull?': 'string',
      'metadata__last_cancelled_at__gte?': 'string',
      'metadata__last_cancelled_at__gte_or_isnull?': 'string',
      'metadata__last_cancelled_at__lt?': 'string',
      'metadata__last_cancelled_at__lt_or_isnull?': 'string',
      'metadata__last_cancelled_at__lte?': 'string',
      'metadata__last_cancelled_at__lte_or_isnull?': 'string',
      'metadata__last_completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__gt?': 'string',
      'metadata__last_completed_at__gt_or_isnull?': 'string',
      'metadata__last_completed_at__gte?': 'string',
      'metadata__last_completed_at__gte_or_isnull?': 'string',
      'metadata__last_completed_at__lt?': 'string',
      'metadata__last_completed_at__lt_or_isnull?': 'string',
      'metadata__last_completed_at__lte?': 'string',
      'metadata__last_completed_at__lte_or_isnull?': 'string',
      'metadata__last_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__gt?': 'string',
      'metadata__last_failed_at__gt_or_isnull?': 'string',
      'metadata__last_failed_at__gte?': 'string',
      'metadata__last_failed_at__gte_or_isnull?': 'string',
      'metadata__last_failed_at__lt?': 'string',
      'metadata__last_failed_at__lt_or_isnull?': 'string',
      'metadata__last_failed_at__lte?': 'string',
      'metadata__last_failed_at__lte_or_isnull?': 'string',
      'metadata__last_transit_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__gt?': 'string',
      'metadata__last_transit_at__gt_or_isnull?': 'string',
      'metadata__last_transit_at__gte?': 'string',
      'metadata__last_transit_at__gte_or_isnull?': 'string',
      'metadata__last_transit_at__lt?': 'string',
      'metadata__last_transit_at__lt_or_isnull?': 'string',
      'metadata__last_transit_at__lte?': 'string',
      'metadata__last_transit_at__lte_or_isnull?': 'string',
      'metadata__last_unassigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__gt?': 'string',
      'metadata__last_unassigned_at__gt_or_isnull?': 'string',
      'metadata__last_unassigned_at__gte?': 'string',
      'metadata__last_unassigned_at__gte_or_isnull?': 'string',
      'metadata__last_unassigned_at__lt?': 'string',
      'metadata__last_unassigned_at__lt_or_isnull?': 'string',
      'metadata__last_unassigned_at__lte?': 'string',
      'metadata__last_unassigned_at__lte_or_isnull?': 'string',
      'metadata__signatures_count?': 'string',
      'metadata__signatures_count__gt?': 'string',
      'metadata__signatures_count__gte?': 'string',
      'metadata__signatures_count__lt?': 'string',
      'metadata__signatures_count__lte?': 'string',
      'metadata__task_event_notes_count?': 'string',
      'metadata__task_event_notes_count__gt?': 'string',
      'metadata__task_event_notes_count__gte?': 'string',
      'metadata__task_event_notes_count__lt?': 'string',
      'metadata__task_event_notes_count__lte?': 'string',
      'metadata__transit_distance?': 'string',
      'metadata__transit_distance__gt?': 'string',
      'metadata__transit_distance__gte?': 'string',
      'metadata__transit_distance__lt?': 'string',
      'metadata__transit_distance__lte?': 'string',
      'metadata__transit_duration?': 'string',
      'metadata__transit_duration__gt?': 'string',
      'metadata__transit_duration__gte?': 'string',
      'metadata__transit_duration__lt?': 'string',
      'metadata__transit_duration__lte?': 'string',
      'metadata__unassigned_distance?': 'string',
      'metadata__unassigned_distance__gt?': 'string',
      'metadata__unassigned_distance__gte?': 'string',
      'metadata__unassigned_distance__lt?': 'string',
      'metadata__unassigned_distance__lte?': 'string',
      'metadata__unassigned_duration?': 'string',
      'metadata__unassigned_duration__gt?': 'string',
      'metadata__unassigned_duration__gte?': 'string',
      'metadata__unassigned_duration__lt?': 'string',
      'metadata__unassigned_duration__lte?': 'string',
      'metafields__namespace:key?': 'string',
      'order?': 'string.uuid',
      'order__auto_assign?': 'string',
      'order__created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__gt?': 'string',
      'order__created_at__gt_or_isnull?': 'string',
      'order__created_at__gte?': 'string',
      'order__created_at__gte_or_isnull?': 'string',
      'order__created_at__lt?': 'string',
      'order__created_at__lt_or_isnull?': 'string',
      'order__created_at__lte?': 'string',
      'order__created_at__lte_or_isnull?': 'string',
      'order__created_by?': 'string',
      'order__created_by__in?': 'string',
      'order__created_by__isnull?': 'string',
      'order__external_id?': 'string',
      'order__external_id__icontains?': 'string',
      'order__external_id__in?': 'string',
      'order__external_id__iregex?': 'string',
      'order__external_id__isnull?': 'string',
      'order__external_id__istartswith?': 'string',
      'order__external_id__search?': 'string',
      'order__in?': 'string',
      'order__orderer?': 'string',
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
      'order__reference?': 'string',
      'order__reference__icontains?': 'string',
      'order__reference__in?': 'string',
      'order__reference__iregex?': 'string',
      'order__reference__istartswith?': 'string',
      'order__reference__search?': 'string',
      'order_id?': 'string',
      'order_id__in?': 'string',
      'order_id__isnull?': 'string',
      'orderer?': 'string.uuid',
      'orderer__id?': 'string',
      'orderer__id__in?': 'string',
      'orderer__id__isnull?': 'string',
      'orderer__in?': 'string',
      'orderer__name?': 'string',
      'orderer__name__icontains?': 'string',
      'orderer_id?': 'string',
      'orderer_id__in?': 'string',
      'orderer_id__isnull?': 'string',
      'ordering?': 'string',
      'owner_id?': 'string',
      'owner_id__in?': 'string',
      'owner_id__isnull?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'position__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__gt?': 'string',
      'position__gt_or_isnull?': 'string',
      'position__gte?': 'string',
      'position__gte_or_isnull?': 'string',
      'position__lt?': 'string',
      'position__lt_or_isnull?': 'string',
      'position__lte?': 'string',
      'position__lte_or_isnull?': 'string',
      'previous_assignees__contained_by?': 'string',
      'previous_assignees__contains?': 'string',
      'previous_assignees__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'previous_assignees__overlap?': 'string',
      'priority?': 'string',
      'priority__gt?': 'string',
      'priority__gte?': 'string',
      'priority__in?': 'string',
      'priority__lt?': 'string',
      'priority__lte?': 'string',
      'receiver?': 'string.uuid',
      'receiver__in?': 'string',
      'receiver_id?': 'string',
      'receiver_id__in?': 'string',
      'receiver_id__isnull?': 'string',
      'reference?': 'string',
      'reference__icontains?': 'string',
      'reference__in?': 'string',
      'reference__iregex?': 'string',
      'reference__istartswith?': 'string',
      'reference__search?': 'string',
      'route?': 'string.uuid',
      'route__in?': 'string',
      'route_id?': 'string',
      'route_id__in?': 'string',
      'route_id__isnull?': 'string',
      'scheduled_time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__gt?': 'string',
      'scheduled_time__gt_or_isnull?': 'string',
      'scheduled_time__gte?': 'string',
      'scheduled_time__gte_or_isnull?': 'string',
      'scheduled_time__lt?': 'string',
      'scheduled_time__lt_or_isnull?': 'string',
      'scheduled_time__lte?': 'string',
      'scheduled_time__lte_or_isnull?': 'string',
      'search?': 'string',
      'size__contained_by?': 'string',
      'size__contains?': 'string',
      'size__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'size__overlap?': 'string',
      'state?':
        "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
      'state__in?': 'string',
      'state__in_or_isnull?': 'string',
      'state__not_in?': 'string',
      'state__not_in_or_isnull?': 'string',
      'task_import?': 'string.uuid',
      'task_import__in?': 'string',
      'unassignee_id?': 'string',
      'unassignee_id__in?': 'string',
      'unassignee_id__isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'updated_at_delay_latest?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getScenesOrderListIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_id?': 'string',
      'id?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reference?': 'string',
      'search?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const getScenesRecurrenceListIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string.uuid',
      'account__in?': 'string',
      'assign_worker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'assignee?': 'string.uuid',
      'assignee__in?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'created_by?': 'string.uuid',
      'created_by__in?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_active?': 'string',
      'last_errored_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_errored_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_errored_at__gt?': 'string',
      'last_errored_at__gt_or_isnull?': 'string',
      'last_errored_at__gte?': 'string',
      'last_errored_at__gte_or_isnull?': 'string',
      'last_errored_at__lt?': 'string',
      'last_errored_at__lt_or_isnull?': 'string',
      'last_errored_at__lte?': 'string',
      'last_errored_at__lte_or_isnull?': 'string',
      'last_recurred_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_recurred_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_recurred_at__gt?': 'string',
      'last_recurred_at__gt_or_isnull?': 'string',
      'last_recurred_at__gte?': 'string',
      'last_recurred_at__gte_or_isnull?': 'string',
      'last_recurred_at__lt?': 'string',
      'last_recurred_at__lt_or_isnull?': 'string',
      'last_recurred_at__lte?': 'string',
      'last_recurred_at__lte_or_isnull?': 'string',
      'last_scheduled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_scheduled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_scheduled_at__gt?': 'string',
      'last_scheduled_at__gt_or_isnull?': 'string',
      'last_scheduled_at__gte?': 'string',
      'last_scheduled_at__gte_or_isnull?': 'string',
      'last_scheduled_at__lt?': 'string',
      'last_scheduled_at__lt_or_isnull?': 'string',
      'last_scheduled_at__lte?': 'string',
      'last_scheduled_at__lte_or_isnull?': 'string',
      'next_scheduled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'next_scheduled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'next_scheduled_at__gt?': 'string',
      'next_scheduled_at__gt_or_isnull?': 'string',
      'next_scheduled_at__gte?': 'string',
      'next_scheduled_at__gte_or_isnull?': 'string',
      'next_scheduled_at__lt?': 'string',
      'next_scheduled_at__lt_or_isnull?': 'string',
      'next_scheduled_at__lte?': 'string',
      'next_scheduled_at__lte_or_isnull?': 'string',
      'order?': 'string.uuid',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'tasks_data__address__formatted_address__exact?': 'string',
      'tasks_data__address__formatted_address__icontains?': 'string',
      'tasks_data__address__formatted_address__in?': 'string',
      'tasks_data__category__exact?': 'string',
      'tasks_data__category__in?': 'string',
      'tasks_data__contact__company__exact?': 'string',
      'tasks_data__contact__company__icontains?': 'string',
      'tasks_data__contact__company__in?': 'string',
      'tasks_data__contact__emails__contains?': 'string',
      'tasks_data__contact__emails__isnull?': 'string',
      'tasks_data__contact__name__exact?': 'string',
      'tasks_data__contact__name__icontains?': 'string',
      'tasks_data__contact__name__in?': 'string',
      'tasks_data__contact__notes__exact?': 'string',
      'tasks_data__contact__notes__icontains?': 'string',
      'tasks_data__contact__phones__contains?': 'string',
      'tasks_data__contact__phones__isnull?': 'string',
      'tasks_data__description__icontains?': 'string',
      'tasks_data__state__exact?': 'string',
      'tasks_data__state__in?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const getScenesTaskListIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string.uuid',
      'account__in?': 'string',
      'address__apartment_number?': 'string',
      'address__apartment_number__icontains?': 'string',
      'address__apartment_number__in?': 'string',
      'address__apartment_number__iregex?': 'string',
      'address__apartment_number__istartswith?': 'string',
      'address__apartment_number__search?': 'string',
      'address__city?': 'string',
      'address__city__icontains?': 'string',
      'address__city__in?': 'string',
      'address__city__iregex?': 'string',
      'address__city__istartswith?': 'string',
      'address__city__search?': 'string',
      'address__country?': 'string',
      'address__country__icontains?': 'string',
      'address__country__in?': 'string',
      'address__country__iregex?': 'string',
      'address__country__istartswith?': 'string',
      'address__country__search?': 'string',
      'address__country_code?': 'string',
      'address__country_code__icontains?': 'string',
      'address__country_code__in?': 'string',
      'address__country_code__iregex?': 'string',
      'address__country_code__istartswith?': 'string',
      'address__country_code__search?': 'string',
      'address__formatted_address?': 'string',
      'address__formatted_address__icontains?': 'string',
      'address__formatted_address__in?': 'string',
      'address__formatted_address__iregex?': 'string',
      'address__formatted_address__istartswith?': 'string',
      'address__formatted_address__search?': 'string',
      'address__geocode_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__gt?': 'string',
      'address__geocode_failed_at__gt_or_isnull?': 'string',
      'address__geocode_failed_at__gte?': 'string',
      'address__geocode_failed_at__gte_or_isnull?': 'string',
      'address__geocode_failed_at__lt?': 'string',
      'address__geocode_failed_at__lt_or_isnull?': 'string',
      'address__geocode_failed_at__lte?': 'string',
      'address__geocode_failed_at__lte_or_isnull?': 'string',
      'address__geocoded_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__gt?': 'string',
      'address__geocoded_at__gt_or_isnull?': 'string',
      'address__geocoded_at__gte?': 'string',
      'address__geocoded_at__gte_or_isnull?': 'string',
      'address__geocoded_at__lt?': 'string',
      'address__geocoded_at__lt_or_isnull?': 'string',
      'address__geocoded_at__lte?': 'string',
      'address__geocoded_at__lte_or_isnull?': 'string',
      'address__google_place_id?': 'string',
      'address__google_place_id__icontains?': 'string',
      'address__google_place_id__in?': 'string',
      'address__google_place_id__iregex?': 'string',
      'address__google_place_id__istartswith?': 'string',
      'address__google_place_id__search?': 'string',
      'address__house_number?': 'string',
      'address__house_number__icontains?': 'string',
      'address__house_number__in?': 'string',
      'address__house_number__iregex?': 'string',
      'address__house_number__istartswith?': 'string',
      'address__house_number__search?': 'string',
      'address__point_of_interest?': 'string',
      'address__point_of_interest__icontains?': 'string',
      'address__point_of_interest__in?': 'string',
      'address__point_of_interest__iregex?': 'string',
      'address__point_of_interest__istartswith?': 'string',
      'address__point_of_interest__search?': 'string',
      'address__postal_code?': 'string',
      'address__postal_code__icontains?': 'string',
      'address__postal_code__in?': 'string',
      'address__postal_code__iregex?': 'string',
      'address__postal_code__istartswith?': 'string',
      'address__postal_code__search?': 'string',
      'address__raw_address?': 'string',
      'address__raw_address__icontains?': 'string',
      'address__raw_address__in?': 'string',
      'address__raw_address__iregex?': 'string',
      'address__raw_address__istartswith?': 'string',
      'address__raw_address__search?': 'string',
      'address__state?': 'string',
      'address__state__icontains?': 'string',
      'address__state__in?': 'string',
      'address__state__iregex?': 'string',
      'address__state__istartswith?': 'string',
      'address__state__search?': 'string',
      'address__street?': 'string',
      'address__street__icontains?': 'string',
      'address__street__in?': 'string',
      'address__street__iregex?': 'string',
      'address__street__istartswith?': 'string',
      'address__street__search?': 'string',
      'address_data?': 'string',
      'address_id?': 'string',
      'address_id__in?': 'string',
      'address_id__isnull?': 'string',
      'assignee?': 'string.uuid',
      'assignee__email?': 'string',
      'assignee__email__icontains?': 'string',
      'assignee__email__iregex?': 'string',
      'assignee__email__isnull?': 'string',
      'assignee__email__istartswith?': 'string',
      'assignee__email__search?': 'string',
      'assignee__first_name?': 'string',
      'assignee__first_name__icontains?': 'string',
      'assignee__first_name__iregex?': 'string',
      'assignee__first_name__isnull?': 'string',
      'assignee__first_name__istartswith?': 'string',
      'assignee__first_name__search?': 'string',
      'assignee__in?': 'string',
      'assignee__last_name?': 'string',
      'assignee__last_name__icontains?': 'string',
      'assignee__last_name__iregex?': 'string',
      'assignee__last_name__isnull?': 'string',
      'assignee__last_name__istartswith?': 'string',
      'assignee__last_name__search?': 'string',
      'assignee__phone?': 'string',
      'assignee__phone__icontains?': 'string',
      'assignee__phone__iregex?': 'string',
      'assignee__phone__isnull?': 'string',
      'assignee__phone__istartswith?': 'string',
      'assignee__phone__search?': 'string',
      'assignee_id?': 'string',
      'assignee_id__in?': 'string',
      'assignee_id__isnull?': 'string',
      'assignee_proximity?': "'away' | 'near'",
      'assignee_proximity__in?': 'string',
      'barcodes__contained_by?': 'string',
      'barcodes__contains?': 'string',
      'barcodes__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'barcodes__overlap?': 'string',
      'cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__gt?': 'string',
      'cancelled_at__gt_or_isnull?': 'string',
      'cancelled_at__gte?': 'string',
      'cancelled_at__gte_or_isnull?': 'string',
      'cancelled_at__lt?': 'string',
      'cancelled_at__lt_or_isnull?': 'string',
      'cancelled_at__lte?': 'string',
      'cancelled_at__lte_or_isnull?': 'string',
      'category?': "'assignment' | 'pick_up' | 'drop_off' | 'warehouse'",
      'category__in?': 'string',
      'complete_after__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__gt?': 'string',
      'complete_after__gt_or_isnull?': 'string',
      'complete_after__gte?': 'string',
      'complete_after__gte_or_isnull?': 'string',
      'complete_after__lt?': 'string',
      'complete_after__lt_or_isnull?': 'string',
      'complete_after__lte?': 'string',
      'complete_after__lte_or_isnull?': 'string',
      'complete_before__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__gt?': 'string',
      'complete_before__gt_or_isnull?': 'string',
      'complete_before__gte?': 'string',
      'complete_before__gte_or_isnull?': 'string',
      'complete_before__lt?': 'string',
      'complete_before__lt_or_isnull?': 'string',
      'complete_before__lte?': 'string',
      'complete_before__lte_or_isnull?': 'string',
      'completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__gt?': 'string',
      'completed_at__gt_or_isnull?': 'string',
      'completed_at__gte?': 'string',
      'completed_at__gte_or_isnull?': 'string',
      'completed_at__lt?': 'string',
      'completed_at__lt_or_isnull?': 'string',
      'completed_at__lte?': 'string',
      'completed_at__lte_or_isnull?': 'string',
      'contact__company__icontains?': 'string',
      'contact__company__in?': 'string',
      'contact__company__iregex?': 'string',
      'contact__company__istartswith?': 'string',
      'contact__company__search?': 'string',
      'contact__email?': 'string',
      'contact__email__icontains?': 'string',
      'contact__email__in?': 'string',
      'contact__email__iregex?': 'string',
      'contact__email__istartswith?': 'string',
      'contact__email__search?': 'string',
      'contact__emails__contained_by?': 'string',
      'contact__emails__contains?': 'string',
      'contact__emails__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__emails__overlap?': 'string',
      'contact__name?': 'string',
      'contact__name__icontains?': 'string',
      'contact__name__in?': 'string',
      'contact__name__iregex?': 'string',
      'contact__name__istartswith?': 'string',
      'contact__name__search?': 'string',
      'contact__notes?': 'string',
      'contact__notes__icontains?': 'string',
      'contact__notes__in?': 'string',
      'contact__notes__iregex?': 'string',
      'contact__notes__istartswith?': 'string',
      'contact__notes__search?': 'string',
      'contact__phone?': 'string',
      'contact__phone__icontains?': 'string',
      'contact__phone__in?': 'string',
      'contact__phone__iregex?': 'string',
      'contact__phone__istartswith?': 'string',
      'contact__phone__search?': 'string',
      'contact__phones__contained_by?': 'string',
      'contact__phones__contains?': 'string',
      'contact__phones__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__phones__overlap?': 'string',
      'contact_data?': 'string',
      'contact_id?': 'string',
      'contact_id__in?': 'string',
      'contact_id__isnull?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'created_by?': 'string',
      'created_by__in?': 'string',
      'created_by__isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'description?': 'string',
      'description__icontains?': 'string',
      'description__iregex?': 'string',
      'description__istartswith?': 'string',
      'description__search?': 'string',
      'duration?': 'string',
      'duration__gt?': 'string',
      'duration__gte?': 'string',
      'duration__lt?': 'string',
      'duration__lte?': 'string',
      'external_id?': 'string',
      'external_id__icontains?': 'string',
      'external_id__in?': 'string',
      'external_id__iregex?': 'string',
      'external_id__isnull?': 'string',
      'external_id__istartswith?': 'string',
      'external_id__search?': 'string',
      'format?': "'json' | 'xml'",
      'id?': 'string',
      'id__in?': 'string',
      'is_optimal?': 'string',
      'is_optimal__isnull?': 'string',
      'metadata__accepted_distance?': 'string',
      'metadata__accepted_distance__gt?': 'string',
      'metadata__accepted_distance__gte?': 'string',
      'metadata__accepted_distance__lt?': 'string',
      'metadata__accepted_distance__lte?': 'string',
      'metadata__accepted_duration?': 'string',
      'metadata__accepted_duration__gt?': 'string',
      'metadata__accepted_duration__gte?': 'string',
      'metadata__accepted_duration__lt?': 'string',
      'metadata__accepted_duration__lte?': 'string',
      'metadata__active_distance?': 'string',
      'metadata__active_distance__gt?': 'string',
      'metadata__active_distance__gte?': 'string',
      'metadata__active_distance__lt?': 'string',
      'metadata__active_distance__lte?': 'string',
      'metadata__active_duration?': 'string',
      'metadata__active_duration__gt?': 'string',
      'metadata__active_duration__gte?': 'string',
      'metadata__active_duration__lt?': 'string',
      'metadata__active_duration__lte?': 'string',
      'metadata__assigned_distance?': 'string',
      'metadata__assigned_distance__gt?': 'string',
      'metadata__assigned_distance__gte?': 'string',
      'metadata__assigned_distance__lt?': 'string',
      'metadata__assigned_distance__lte?': 'string',
      'metadata__assigned_duration?': 'string',
      'metadata__assigned_duration__gt?': 'string',
      'metadata__assigned_duration__gte?': 'string',
      'metadata__assigned_duration__lt?': 'string',
      'metadata__assigned_duration__lte?': 'string',
      'metadata__cancelled_distance?': 'string',
      'metadata__cancelled_distance__gt?': 'string',
      'metadata__cancelled_distance__gte?': 'string',
      'metadata__cancelled_distance__lt?': 'string',
      'metadata__cancelled_distance__lte?': 'string',
      'metadata__cancelled_duration?': 'string',
      'metadata__cancelled_duration__gt?': 'string',
      'metadata__cancelled_duration__gte?': 'string',
      'metadata__cancelled_duration__lt?': 'string',
      'metadata__cancelled_duration__lte?': 'string',
      'metadata__completed_distance?': 'string',
      'metadata__completed_distance__gt?': 'string',
      'metadata__completed_distance__gte?': 'string',
      'metadata__completed_distance__lt?': 'string',
      'metadata__completed_distance__lte?': 'string',
      'metadata__completed_duration?': 'string',
      'metadata__completed_duration__gt?': 'string',
      'metadata__completed_duration__gte?': 'string',
      'metadata__completed_duration__lt?': 'string',
      'metadata__completed_duration__lte?': 'string',
      'metadata__documents_count?': 'string',
      'metadata__documents_count__gt?': 'string',
      'metadata__documents_count__gte?': 'string',
      'metadata__documents_count__lt?': 'string',
      'metadata__documents_count__lte?': 'string',
      'metadata__events_count?': 'string',
      'metadata__events_count__gt?': 'string',
      'metadata__events_count__gte?': 'string',
      'metadata__events_count__lt?': 'string',
      'metadata__events_count__lte?': 'string',
      'metadata__failed_distance?': 'string',
      'metadata__failed_distance__gt?': 'string',
      'metadata__failed_distance__gte?': 'string',
      'metadata__failed_distance__lt?': 'string',
      'metadata__failed_distance__lte?': 'string',
      'metadata__failed_duration?': 'string',
      'metadata__failed_duration__gt?': 'string',
      'metadata__failed_duration__gte?': 'string',
      'metadata__failed_duration__lt?': 'string',
      'metadata__failed_duration__lte?': 'string',
      'metadata__forms_completed_count?': 'string',
      'metadata__forms_completed_count__gt?': 'string',
      'metadata__forms_completed_count__gte?': 'string',
      'metadata__forms_completed_count__lt?': 'string',
      'metadata__forms_completed_count__lte?': 'string',
      'metadata__forms_count?': 'string',
      'metadata__forms_count__gt?': 'string',
      'metadata__forms_count__gte?': 'string',
      'metadata__forms_count__lt?': 'string',
      'metadata__forms_count__lte?': 'string',
      'metadata__last_accepted_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__gt?': 'string',
      'metadata__last_accepted_at__gt_or_isnull?': 'string',
      'metadata__last_accepted_at__gte?': 'string',
      'metadata__last_accepted_at__gte_or_isnull?': 'string',
      'metadata__last_accepted_at__lt?': 'string',
      'metadata__last_accepted_at__lt_or_isnull?': 'string',
      'metadata__last_accepted_at__lte?': 'string',
      'metadata__last_accepted_at__lte_or_isnull?': 'string',
      'metadata__last_active_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__gt?': 'string',
      'metadata__last_active_at__gt_or_isnull?': 'string',
      'metadata__last_active_at__gte?': 'string',
      'metadata__last_active_at__gte_or_isnull?': 'string',
      'metadata__last_active_at__lt?': 'string',
      'metadata__last_active_at__lt_or_isnull?': 'string',
      'metadata__last_active_at__lte?': 'string',
      'metadata__last_active_at__lte_or_isnull?': 'string',
      'metadata__last_assigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__gt?': 'string',
      'metadata__last_assigned_at__gt_or_isnull?': 'string',
      'metadata__last_assigned_at__gte?': 'string',
      'metadata__last_assigned_at__gte_or_isnull?': 'string',
      'metadata__last_assigned_at__lt?': 'string',
      'metadata__last_assigned_at__lt_or_isnull?': 'string',
      'metadata__last_assigned_at__lte?': 'string',
      'metadata__last_assigned_at__lte_or_isnull?': 'string',
      'metadata__last_cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__gt?': 'string',
      'metadata__last_cancelled_at__gt_or_isnull?': 'string',
      'metadata__last_cancelled_at__gte?': 'string',
      'metadata__last_cancelled_at__gte_or_isnull?': 'string',
      'metadata__last_cancelled_at__lt?': 'string',
      'metadata__last_cancelled_at__lt_or_isnull?': 'string',
      'metadata__last_cancelled_at__lte?': 'string',
      'metadata__last_cancelled_at__lte_or_isnull?': 'string',
      'metadata__last_completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__gt?': 'string',
      'metadata__last_completed_at__gt_or_isnull?': 'string',
      'metadata__last_completed_at__gte?': 'string',
      'metadata__last_completed_at__gte_or_isnull?': 'string',
      'metadata__last_completed_at__lt?': 'string',
      'metadata__last_completed_at__lt_or_isnull?': 'string',
      'metadata__last_completed_at__lte?': 'string',
      'metadata__last_completed_at__lte_or_isnull?': 'string',
      'metadata__last_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__gt?': 'string',
      'metadata__last_failed_at__gt_or_isnull?': 'string',
      'metadata__last_failed_at__gte?': 'string',
      'metadata__last_failed_at__gte_or_isnull?': 'string',
      'metadata__last_failed_at__lt?': 'string',
      'metadata__last_failed_at__lt_or_isnull?': 'string',
      'metadata__last_failed_at__lte?': 'string',
      'metadata__last_failed_at__lte_or_isnull?': 'string',
      'metadata__last_transit_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__gt?': 'string',
      'metadata__last_transit_at__gt_or_isnull?': 'string',
      'metadata__last_transit_at__gte?': 'string',
      'metadata__last_transit_at__gte_or_isnull?': 'string',
      'metadata__last_transit_at__lt?': 'string',
      'metadata__last_transit_at__lt_or_isnull?': 'string',
      'metadata__last_transit_at__lte?': 'string',
      'metadata__last_transit_at__lte_or_isnull?': 'string',
      'metadata__last_unassigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__gt?': 'string',
      'metadata__last_unassigned_at__gt_or_isnull?': 'string',
      'metadata__last_unassigned_at__gte?': 'string',
      'metadata__last_unassigned_at__gte_or_isnull?': 'string',
      'metadata__last_unassigned_at__lt?': 'string',
      'metadata__last_unassigned_at__lt_or_isnull?': 'string',
      'metadata__last_unassigned_at__lte?': 'string',
      'metadata__last_unassigned_at__lte_or_isnull?': 'string',
      'metadata__signatures_count?': 'string',
      'metadata__signatures_count__gt?': 'string',
      'metadata__signatures_count__gte?': 'string',
      'metadata__signatures_count__lt?': 'string',
      'metadata__signatures_count__lte?': 'string',
      'metadata__task_event_notes_count?': 'string',
      'metadata__task_event_notes_count__gt?': 'string',
      'metadata__task_event_notes_count__gte?': 'string',
      'metadata__task_event_notes_count__lt?': 'string',
      'metadata__task_event_notes_count__lte?': 'string',
      'metadata__transit_distance?': 'string',
      'metadata__transit_distance__gt?': 'string',
      'metadata__transit_distance__gte?': 'string',
      'metadata__transit_distance__lt?': 'string',
      'metadata__transit_distance__lte?': 'string',
      'metadata__transit_duration?': 'string',
      'metadata__transit_duration__gt?': 'string',
      'metadata__transit_duration__gte?': 'string',
      'metadata__transit_duration__lt?': 'string',
      'metadata__transit_duration__lte?': 'string',
      'metadata__unassigned_distance?': 'string',
      'metadata__unassigned_distance__gt?': 'string',
      'metadata__unassigned_distance__gte?': 'string',
      'metadata__unassigned_distance__lt?': 'string',
      'metadata__unassigned_distance__lte?': 'string',
      'metadata__unassigned_duration?': 'string',
      'metadata__unassigned_duration__gt?': 'string',
      'metadata__unassigned_duration__gte?': 'string',
      'metadata__unassigned_duration__lt?': 'string',
      'metadata__unassigned_duration__lte?': 'string',
      'metafields__namespace:key?': 'string',
      'order?': 'string.uuid',
      'order__auto_assign?': 'string',
      'order__created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__gt?': 'string',
      'order__created_at__gt_or_isnull?': 'string',
      'order__created_at__gte?': 'string',
      'order__created_at__gte_or_isnull?': 'string',
      'order__created_at__lt?': 'string',
      'order__created_at__lt_or_isnull?': 'string',
      'order__created_at__lte?': 'string',
      'order__created_at__lte_or_isnull?': 'string',
      'order__created_by?': 'string',
      'order__created_by__in?': 'string',
      'order__created_by__isnull?': 'string',
      'order__external_id?': 'string',
      'order__external_id__icontains?': 'string',
      'order__external_id__in?': 'string',
      'order__external_id__iregex?': 'string',
      'order__external_id__isnull?': 'string',
      'order__external_id__istartswith?': 'string',
      'order__external_id__search?': 'string',
      'order__in?': 'string',
      'order__orderer?': 'string',
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
      'order__reference?': 'string',
      'order__reference__icontains?': 'string',
      'order__reference__in?': 'string',
      'order__reference__iregex?': 'string',
      'order__reference__istartswith?': 'string',
      'order__reference__search?': 'string',
      'order_id?': 'string',
      'order_id__in?': 'string',
      'order_id__isnull?': 'string',
      'orderer?': 'string.uuid',
      'orderer__id?': 'string',
      'orderer__id__in?': 'string',
      'orderer__id__isnull?': 'string',
      'orderer__in?': 'string',
      'orderer__name?': 'string',
      'orderer__name__icontains?': 'string',
      'orderer_id?': 'string',
      'orderer_id__in?': 'string',
      'orderer_id__isnull?': 'string',
      'ordering?': 'string',
      'owner_id?': 'string',
      'owner_id__in?': 'string',
      'owner_id__isnull?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'position__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__gt?': 'string',
      'position__gt_or_isnull?': 'string',
      'position__gte?': 'string',
      'position__gte_or_isnull?': 'string',
      'position__lt?': 'string',
      'position__lt_or_isnull?': 'string',
      'position__lte?': 'string',
      'position__lte_or_isnull?': 'string',
      'previous_assignees__contained_by?': 'string',
      'previous_assignees__contains?': 'string',
      'previous_assignees__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'previous_assignees__overlap?': 'string',
      'priority?': 'string',
      'priority__gt?': 'string',
      'priority__gte?': 'string',
      'priority__in?': 'string',
      'priority__lt?': 'string',
      'priority__lte?': 'string',
      'receiver?': 'string.uuid',
      'receiver__in?': 'string',
      'receiver_id?': 'string',
      'receiver_id__in?': 'string',
      'receiver_id__isnull?': 'string',
      'reference?': 'string',
      'reference__icontains?': 'string',
      'reference__in?': 'string',
      'reference__iregex?': 'string',
      'reference__istartswith?': 'string',
      'reference__search?': 'string',
      'route?': 'string.uuid',
      'route__in?': 'string',
      'route_id?': 'string',
      'route_id__in?': 'string',
      'route_id__isnull?': 'string',
      'scheduled_time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__gt?': 'string',
      'scheduled_time__gt_or_isnull?': 'string',
      'scheduled_time__gte?': 'string',
      'scheduled_time__gte_or_isnull?': 'string',
      'scheduled_time__lt?': 'string',
      'scheduled_time__lt_or_isnull?': 'string',
      'scheduled_time__lte?': 'string',
      'scheduled_time__lte_or_isnull?': 'string',
      'search?': 'string',
      'size__contained_by?': 'string',
      'size__contains?': 'string',
      'size__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'size__overlap?': 'string',
      'state?':
        "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
      'state__in?': 'string',
      'state__in_or_isnull?': 'string',
      'state__not_in?': 'string',
      'state__not_in_or_isnull?': 'string',
      'task_import?': 'string.uuid',
      'task_import__in?': 'string',
      'unassignee_id?': 'string',
      'unassignee_id__in?': 'string',
      'unassignee_id__isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'updated_at_delay_latest?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getSignaturesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'created_by?': 'string.uuid',
      'created_by__in?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': 'string',
      'filename__icontains?': 'string',
      'filename__iexact?': 'string',
      'filename__iregex?': 'string',
      'filename__istartswith?': 'string',
      'filename__search?': 'string',
      'format?': "'json' | 'xlsx'",
      'mimetype?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'source?': "'web' | 'mobile' | 'integration'",
      'task?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postSignaturesIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: 'string.url',
      'documents?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      file: 'string.url',
      file_name: 'string',
      file_upload: 'string.url',
      id: 'string.uuid',
      'location?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            coordinates: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
            type: LocationTypeEnumSchema,
          }),
        ).or('null'),
      ),
      mimetype: 'string',
      signer: type({
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'emails?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'notes?': 'string',
        'phones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ),
      }),
      'source?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              SourceEnumSchema,
              BlankEnumSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      task: 'string.url',
      thumbnail: 'string.url',
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': SignatureSchema['~standard'] },
})

export const postSignaturesBatchDeleteIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      signatures: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
    })['~standard'],
  },
  json: { '~standard': SignatureDeleteActionSchema['~standard'] },
})

export const getSignaturesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const deleteSignaturesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getSmsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'alphanumeric_sender_id?': 'string',
      'alphanumeric_sender_id__icontains?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__gt?': 'string',
      'failed_at__gt_or_isnull?': 'string',
      'failed_at__gte?': 'string',
      'failed_at__gte_or_isnull?': 'string',
      'failed_at__lt?': 'string',
      'failed_at__lt_or_isnull?': 'string',
      'failed_at__lte?': 'string',
      'failed_at__lte_or_isnull?': 'string',
      'format?': "'json' | 'xlsx'",
      'id?': 'string',
      'message?': 'string',
      'message__icontains?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'phone?': 'string',
      'phone__icontains?': 'string',
      'price?': 'string',
      'price__gt?': 'string',
      'price__gte?': 'string',
      'price__lt?': 'string',
      'price__lte?': 'string',
      'provider?': "'twilio' | 'smsapi'",
      'provider__in?': 'string',
      'received_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'received_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'received_at__gt?': 'string',
      'received_at__gt_or_isnull?': 'string',
      'received_at__gte?': 'string',
      'received_at__gte_or_isnull?': 'string',
      'received_at__lt?': 'string',
      'received_at__lt_or_isnull?': 'string',
      'received_at__lte?': 'string',
      'received_at__lte_or_isnull?': 'string',
      'search?': 'string',
      'segments_count?': 'string',
      'segments_count__gt?': 'string',
      'segments_count__gte?': 'string',
      'segments_count__lt?': 'string',
      'segments_count__lte?': 'string',
      'sent_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__gt?': 'string',
      'sent_at__gt_or_isnull?': 'string',
      'sent_at__gte?': 'string',
      'sent_at__gte_or_isnull?': 'string',
      'sent_at__lt?': 'string',
      'sent_at__lt_or_isnull?': 'string',
      'sent_at__lte?': 'string',
      'sent_at__lte_or_isnull?': 'string',
      'state?': "'queued' | 'over_quota' | 'sent' | 'failed' | 'received'",
      'state__in?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postSmsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'alphanumeric_sender_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error?': 'string | null',
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
      ),
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      'message?': 'string | null',
      notification: 'string.url',
      phone: type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      received_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'segments_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sender: 'string.url',
      sent_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: EmailStateEnumSchema,
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': SMSSchema['~standard'] },
})

export const getSmsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putSmsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'alphanumeric_sender_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error?': 'string | null',
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
      ),
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      'message?': 'string | null',
      notification: 'string.url',
      phone: type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      received_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'segments_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sender: 'string.url',
      sent_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: EmailStateEnumSchema,
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': SMSSchema['~standard'] },
})

export const deleteSmsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchSmsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'alphanumeric_sender_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error?': 'string | null',
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
      ),
      'failed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': 'string.uuid',
      'message?': 'string | null',
      'notification?': 'string.url',
      'phone?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'received_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'segments_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sender?': 'string.url',
      'sent_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'state?': EmailStateEnumSchema,
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedSMSSchema['~standard'] },
})

export const postSmsIdResendIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'alphanumeric_sender_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error?': 'string | null',
      'external_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
      ),
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      'message?': 'string | null',
      notification: 'string.url',
      phone: type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      received_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'segments_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sender: 'string.url',
      sent_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: EmailStateEnumSchema,
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': SMSSchema['~standard'] },
})

export const getTaskAddressFeaturesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'assignee?': 'string',
      'category?': "'assignment' | 'pick_up' | 'drop_off' | 'warehouse'",
      'complete_after__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__gt?': 'string',
      'complete_after__gt_or_isnull?': 'string',
      'complete_after__gte?': 'string',
      'complete_after__gte_or_isnull?': 'string',
      'complete_after__lt?': 'string',
      'complete_after__lt_or_isnull?': 'string',
      'complete_after__lte?': 'string',
      'complete_after__lte_or_isnull?': 'string',
      'complete_before__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__gt?': 'string',
      'complete_before__gt_or_isnull?': 'string',
      'complete_before__gte?': 'string',
      'complete_before__gte_or_isnull?': 'string',
      'complete_before__lt?': 'string',
      'complete_before__lt_or_isnull?': 'string',
      'complete_before__lte?': 'string',
      'complete_before__lte_or_isnull?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'owner?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'position__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__gt?': 'string',
      'position__gt_or_isnull?': 'string',
      'position__gte?': 'string',
      'position__gte_or_isnull?': 'string',
      'position__lt?': 'string',
      'position__lt_or_isnull?': 'string',
      'position__lte?': 'string',
      'position__lte_or_isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const getTaskAddressFeaturesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getTaskCommandsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'accepted_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'accepted_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'accepted_at__gt?': 'string',
      'accepted_at__gt_or_isnull?': 'string',
      'accepted_at__gte?': 'string',
      'accepted_at__gte_or_isnull?': 'string',
      'accepted_at__lt?': 'string',
      'accepted_at__lt_or_isnull?': 'string',
      'accepted_at__lte?': 'string',
      'accepted_at__lte_or_isnull?': 'string',
      'action?':
        "'update' | 'reassign' | 'assign' | 'accept' | 'unaccept' | 'reject' | 'unassign' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away'",
      'assignee?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rejected_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'rejected_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'rejected_at__gt?': 'string',
      'rejected_at__gt_or_isnull?': 'string',
      'rejected_at__gte?': 'string',
      'rejected_at__gte_or_isnull?': 'string',
      'rejected_at__lt?': 'string',
      'rejected_at__lt_or_isnull?': 'string',
      'rejected_at__lte?': 'string',
      'rejected_at__lte_or_isnull?': 'string',
      'state?': "'pending' | 'accepted' | 'rejected'",
      'task?': 'string',
      'task__account?': 'string',
      'time?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'user?': 'string',
    })['~standard'],
  },
})

export const postTaskCommandsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'accepted_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      account: 'string.url',
      action: ActionEnumSchema,
      'assignee?': 'string.url | null',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error_message?': 'string',
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      id: 'string.uuid',
      'location?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            coordinates: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
            type: LocationTypeEnumSchema,
          }),
        ).or('null'),
      ),
      'notes?': type('string').describe('Task command notes'),
      'rejected_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'state?': TaskCommandStateEnumSchema,
      task: 'string.url',
      'task_data?': type({
        'address?': type({
          'apartment_number?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).or('null'),
          'city?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'country?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'country_code?': type('string').narrow(
            (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
          ),
          'formatted_address?': type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
          geocode_failed_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          geocoded_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'google_place_id?': type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
          'house_number?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'location?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type({
                coordinates: type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ).and(type('unknown[] == 2')),
                ),
                type: LocationTypeEnumSchema,
              }),
            ).or('null'),
          ),
          'point_of_interest?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'postal_code?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'raw_address?': type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
          'state?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'street?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        }),
        'metafields?': type({ '[string]': 'unknown' }),
        'position?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 253402300799'),
        'scheduled_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      user: 'string.url',
    })['~standard'],
  },
  json: { '~standard': TaskCommandSchema['~standard'] },
})

export const getTaskCommandsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putTaskCommandsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'accepted_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      account: 'string.url',
      action: ActionEnumSchema,
      'assignee?': 'string.url | null',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'error_message?': 'string',
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      id: 'string.uuid',
      'location?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            coordinates: type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
            type: LocationTypeEnumSchema,
          }),
        ).or('null'),
      ),
      'notes?': type('string').describe('Task command notes'),
      'rejected_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'state?': TaskCommandStateEnumSchema,
      task: 'string.url',
      'task_data?': type({
        'address?': type({
          'apartment_number?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).or('null'),
          'city?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'country?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'country_code?': type('string').narrow(
            (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
          ),
          'formatted_address?': type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
          geocode_failed_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          geocoded_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'google_place_id?': type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
          'house_number?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'location?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type({
                coordinates: type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    ).array(),
                  ).and(type('unknown[] == 2')),
                ),
                type: LocationTypeEnumSchema,
              }),
            ).or('null'),
          ),
          'point_of_interest?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'postal_code?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'raw_address?': type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
          'state?': type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
          'street?': type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        }),
        'metafields?': type({ '[string]': 'unknown' }),
        'position?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 253402300799'),
        'scheduled_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      user: 'string.url',
    })['~standard'],
  },
  json: { '~standard': TaskCommandSchema['~standard'] },
})

export const getTaskEventTracksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'assignee?': 'string.uuid',
      'assignee__in?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'event?':
        "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
      'format?': "'json' | 'xlsx'",
      'from_state?':
        "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task?': 'string.uuid',
      'task__in?': 'string',
      'to_state?':
        "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'user?': 'string.uuid',
      'user__in?': 'string',
    })['~standard'],
  },
})

export const getTaskEventTracksIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getTaskEventsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'assignee?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'event?':
        "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
      'event__in?': 'string',
      'field?': "'' | 'state' | 'assignee_proximity'",
      'format?': "'json' | 'xlsx'",
      'from_state?':
        "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
      'from_state__in?': 'string',
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task?': 'string',
      'task__account?': 'string',
      'to_state?':
        "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
      'to_state__in?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'user?': 'string',
    })['~standard'],
  },
})

export const getTaskEventsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getTaskExportsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string.uuid',
      'account__in?': 'string',
      'address__apartment_number?': 'string',
      'address__apartment_number__icontains?': 'string',
      'address__apartment_number__in?': 'string',
      'address__apartment_number__iregex?': 'string',
      'address__apartment_number__istartswith?': 'string',
      'address__apartment_number__search?': 'string',
      'address__city?': 'string',
      'address__city__icontains?': 'string',
      'address__city__in?': 'string',
      'address__city__iregex?': 'string',
      'address__city__istartswith?': 'string',
      'address__city__search?': 'string',
      'address__country?': 'string',
      'address__country__icontains?': 'string',
      'address__country__in?': 'string',
      'address__country__iregex?': 'string',
      'address__country__istartswith?': 'string',
      'address__country__search?': 'string',
      'address__country_code?': 'string',
      'address__country_code__icontains?': 'string',
      'address__country_code__in?': 'string',
      'address__country_code__iregex?': 'string',
      'address__country_code__istartswith?': 'string',
      'address__country_code__search?': 'string',
      'address__formatted_address?': 'string',
      'address__formatted_address__icontains?': 'string',
      'address__formatted_address__in?': 'string',
      'address__formatted_address__iregex?': 'string',
      'address__formatted_address__istartswith?': 'string',
      'address__formatted_address__search?': 'string',
      'address__geocode_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__gt?': 'string',
      'address__geocode_failed_at__gt_or_isnull?': 'string',
      'address__geocode_failed_at__gte?': 'string',
      'address__geocode_failed_at__gte_or_isnull?': 'string',
      'address__geocode_failed_at__lt?': 'string',
      'address__geocode_failed_at__lt_or_isnull?': 'string',
      'address__geocode_failed_at__lte?': 'string',
      'address__geocode_failed_at__lte_or_isnull?': 'string',
      'address__geocoded_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__gt?': 'string',
      'address__geocoded_at__gt_or_isnull?': 'string',
      'address__geocoded_at__gte?': 'string',
      'address__geocoded_at__gte_or_isnull?': 'string',
      'address__geocoded_at__lt?': 'string',
      'address__geocoded_at__lt_or_isnull?': 'string',
      'address__geocoded_at__lte?': 'string',
      'address__geocoded_at__lte_or_isnull?': 'string',
      'address__google_place_id?': 'string',
      'address__google_place_id__icontains?': 'string',
      'address__google_place_id__in?': 'string',
      'address__google_place_id__iregex?': 'string',
      'address__google_place_id__istartswith?': 'string',
      'address__google_place_id__search?': 'string',
      'address__house_number?': 'string',
      'address__house_number__icontains?': 'string',
      'address__house_number__in?': 'string',
      'address__house_number__iregex?': 'string',
      'address__house_number__istartswith?': 'string',
      'address__house_number__search?': 'string',
      'address__point_of_interest?': 'string',
      'address__point_of_interest__icontains?': 'string',
      'address__point_of_interest__in?': 'string',
      'address__point_of_interest__iregex?': 'string',
      'address__point_of_interest__istartswith?': 'string',
      'address__point_of_interest__search?': 'string',
      'address__postal_code?': 'string',
      'address__postal_code__icontains?': 'string',
      'address__postal_code__in?': 'string',
      'address__postal_code__iregex?': 'string',
      'address__postal_code__istartswith?': 'string',
      'address__postal_code__search?': 'string',
      'address__raw_address?': 'string',
      'address__raw_address__icontains?': 'string',
      'address__raw_address__in?': 'string',
      'address__raw_address__iregex?': 'string',
      'address__raw_address__istartswith?': 'string',
      'address__raw_address__search?': 'string',
      'address__state?': 'string',
      'address__state__icontains?': 'string',
      'address__state__in?': 'string',
      'address__state__iregex?': 'string',
      'address__state__istartswith?': 'string',
      'address__state__search?': 'string',
      'address__street?': 'string',
      'address__street__icontains?': 'string',
      'address__street__in?': 'string',
      'address__street__iregex?': 'string',
      'address__street__istartswith?': 'string',
      'address__street__search?': 'string',
      'address_data?': 'string',
      'address_id?': 'string',
      'address_id__in?': 'string',
      'address_id__isnull?': 'string',
      'assignee?': 'string.uuid',
      'assignee__email?': 'string',
      'assignee__email__icontains?': 'string',
      'assignee__email__iregex?': 'string',
      'assignee__email__isnull?': 'string',
      'assignee__email__istartswith?': 'string',
      'assignee__email__search?': 'string',
      'assignee__first_name?': 'string',
      'assignee__first_name__icontains?': 'string',
      'assignee__first_name__iregex?': 'string',
      'assignee__first_name__isnull?': 'string',
      'assignee__first_name__istartswith?': 'string',
      'assignee__first_name__search?': 'string',
      'assignee__in?': 'string',
      'assignee__last_name?': 'string',
      'assignee__last_name__icontains?': 'string',
      'assignee__last_name__iregex?': 'string',
      'assignee__last_name__isnull?': 'string',
      'assignee__last_name__istartswith?': 'string',
      'assignee__last_name__search?': 'string',
      'assignee__phone?': 'string',
      'assignee__phone__icontains?': 'string',
      'assignee__phone__iregex?': 'string',
      'assignee__phone__isnull?': 'string',
      'assignee__phone__istartswith?': 'string',
      'assignee__phone__search?': 'string',
      'assignee_id?': 'string',
      'assignee_id__in?': 'string',
      'assignee_id__isnull?': 'string',
      'assignee_proximity?': "'away' | 'near'",
      'assignee_proximity__in?': 'string',
      'barcodes__contained_by?': 'string',
      'barcodes__contains?': 'string',
      'barcodes__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'barcodes__overlap?': 'string',
      'cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__gt?': 'string',
      'cancelled_at__gt_or_isnull?': 'string',
      'cancelled_at__gte?': 'string',
      'cancelled_at__gte_or_isnull?': 'string',
      'cancelled_at__lt?': 'string',
      'cancelled_at__lt_or_isnull?': 'string',
      'cancelled_at__lte?': 'string',
      'cancelled_at__lte_or_isnull?': 'string',
      'category?': "'assignment' | 'pick_up' | 'drop_off' | 'warehouse'",
      'category__in?': 'string',
      'complete_after__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__gt?': 'string',
      'complete_after__gt_or_isnull?': 'string',
      'complete_after__gte?': 'string',
      'complete_after__gte_or_isnull?': 'string',
      'complete_after__lt?': 'string',
      'complete_after__lt_or_isnull?': 'string',
      'complete_after__lte?': 'string',
      'complete_after__lte_or_isnull?': 'string',
      'complete_before__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__gt?': 'string',
      'complete_before__gt_or_isnull?': 'string',
      'complete_before__gte?': 'string',
      'complete_before__gte_or_isnull?': 'string',
      'complete_before__lt?': 'string',
      'complete_before__lt_or_isnull?': 'string',
      'complete_before__lte?': 'string',
      'complete_before__lte_or_isnull?': 'string',
      'completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__gt?': 'string',
      'completed_at__gt_or_isnull?': 'string',
      'completed_at__gte?': 'string',
      'completed_at__gte_or_isnull?': 'string',
      'completed_at__lt?': 'string',
      'completed_at__lt_or_isnull?': 'string',
      'completed_at__lte?': 'string',
      'completed_at__lte_or_isnull?': 'string',
      'contact__company__icontains?': 'string',
      'contact__company__in?': 'string',
      'contact__company__iregex?': 'string',
      'contact__company__istartswith?': 'string',
      'contact__company__search?': 'string',
      'contact__email?': 'string',
      'contact__email__icontains?': 'string',
      'contact__email__in?': 'string',
      'contact__email__iregex?': 'string',
      'contact__email__istartswith?': 'string',
      'contact__email__search?': 'string',
      'contact__emails__contained_by?': 'string',
      'contact__emails__contains?': 'string',
      'contact__emails__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__emails__overlap?': 'string',
      'contact__name?': 'string',
      'contact__name__icontains?': 'string',
      'contact__name__in?': 'string',
      'contact__name__iregex?': 'string',
      'contact__name__istartswith?': 'string',
      'contact__name__search?': 'string',
      'contact__notes?': 'string',
      'contact__notes__icontains?': 'string',
      'contact__notes__in?': 'string',
      'contact__notes__iregex?': 'string',
      'contact__notes__istartswith?': 'string',
      'contact__notes__search?': 'string',
      'contact__phone?': 'string',
      'contact__phone__icontains?': 'string',
      'contact__phone__in?': 'string',
      'contact__phone__iregex?': 'string',
      'contact__phone__istartswith?': 'string',
      'contact__phone__search?': 'string',
      'contact__phones__contained_by?': 'string',
      'contact__phones__contains?': 'string',
      'contact__phones__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__phones__overlap?': 'string',
      'contact_data?': 'string',
      'contact_id?': 'string',
      'contact_id__in?': 'string',
      'contact_id__isnull?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'created_by?': 'string',
      'created_by__in?': 'string',
      'created_by__isnull?': 'string',
      'description?': 'string',
      'description__icontains?': 'string',
      'description__iregex?': 'string',
      'description__istartswith?': 'string',
      'description__search?': 'string',
      'duration?': 'string',
      'duration__gt?': 'string',
      'duration__gte?': 'string',
      'duration__lt?': 'string',
      'duration__lte?': 'string',
      'external_id?': 'string',
      'external_id__icontains?': 'string',
      'external_id__in?': 'string',
      'external_id__iregex?': 'string',
      'external_id__isnull?': 'string',
      'external_id__istartswith?': 'string',
      'external_id__search?': 'string',
      'fields?': 'string',
      'format?': "'json' | 'xlsx'",
      'id?': 'string',
      'id__in?': 'string',
      'is_optimal?': 'string',
      'is_optimal__isnull?': 'string',
      'metadata__accepted_distance?': 'string',
      'metadata__accepted_distance__gt?': 'string',
      'metadata__accepted_distance__gte?': 'string',
      'metadata__accepted_distance__lt?': 'string',
      'metadata__accepted_distance__lte?': 'string',
      'metadata__accepted_duration?': 'string',
      'metadata__accepted_duration__gt?': 'string',
      'metadata__accepted_duration__gte?': 'string',
      'metadata__accepted_duration__lt?': 'string',
      'metadata__accepted_duration__lte?': 'string',
      'metadata__active_distance?': 'string',
      'metadata__active_distance__gt?': 'string',
      'metadata__active_distance__gte?': 'string',
      'metadata__active_distance__lt?': 'string',
      'metadata__active_distance__lte?': 'string',
      'metadata__active_duration?': 'string',
      'metadata__active_duration__gt?': 'string',
      'metadata__active_duration__gte?': 'string',
      'metadata__active_duration__lt?': 'string',
      'metadata__active_duration__lte?': 'string',
      'metadata__assigned_distance?': 'string',
      'metadata__assigned_distance__gt?': 'string',
      'metadata__assigned_distance__gte?': 'string',
      'metadata__assigned_distance__lt?': 'string',
      'metadata__assigned_distance__lte?': 'string',
      'metadata__assigned_duration?': 'string',
      'metadata__assigned_duration__gt?': 'string',
      'metadata__assigned_duration__gte?': 'string',
      'metadata__assigned_duration__lt?': 'string',
      'metadata__assigned_duration__lte?': 'string',
      'metadata__cancelled_distance?': 'string',
      'metadata__cancelled_distance__gt?': 'string',
      'metadata__cancelled_distance__gte?': 'string',
      'metadata__cancelled_distance__lt?': 'string',
      'metadata__cancelled_distance__lte?': 'string',
      'metadata__cancelled_duration?': 'string',
      'metadata__cancelled_duration__gt?': 'string',
      'metadata__cancelled_duration__gte?': 'string',
      'metadata__cancelled_duration__lt?': 'string',
      'metadata__cancelled_duration__lte?': 'string',
      'metadata__completed_distance?': 'string',
      'metadata__completed_distance__gt?': 'string',
      'metadata__completed_distance__gte?': 'string',
      'metadata__completed_distance__lt?': 'string',
      'metadata__completed_distance__lte?': 'string',
      'metadata__completed_duration?': 'string',
      'metadata__completed_duration__gt?': 'string',
      'metadata__completed_duration__gte?': 'string',
      'metadata__completed_duration__lt?': 'string',
      'metadata__completed_duration__lte?': 'string',
      'metadata__documents_count?': 'string',
      'metadata__documents_count__gt?': 'string',
      'metadata__documents_count__gte?': 'string',
      'metadata__documents_count__lt?': 'string',
      'metadata__documents_count__lte?': 'string',
      'metadata__events_count?': 'string',
      'metadata__events_count__gt?': 'string',
      'metadata__events_count__gte?': 'string',
      'metadata__events_count__lt?': 'string',
      'metadata__events_count__lte?': 'string',
      'metadata__failed_distance?': 'string',
      'metadata__failed_distance__gt?': 'string',
      'metadata__failed_distance__gte?': 'string',
      'metadata__failed_distance__lt?': 'string',
      'metadata__failed_distance__lte?': 'string',
      'metadata__failed_duration?': 'string',
      'metadata__failed_duration__gt?': 'string',
      'metadata__failed_duration__gte?': 'string',
      'metadata__failed_duration__lt?': 'string',
      'metadata__failed_duration__lte?': 'string',
      'metadata__forms_completed_count?': 'string',
      'metadata__forms_completed_count__gt?': 'string',
      'metadata__forms_completed_count__gte?': 'string',
      'metadata__forms_completed_count__lt?': 'string',
      'metadata__forms_completed_count__lte?': 'string',
      'metadata__forms_count?': 'string',
      'metadata__forms_count__gt?': 'string',
      'metadata__forms_count__gte?': 'string',
      'metadata__forms_count__lt?': 'string',
      'metadata__forms_count__lte?': 'string',
      'metadata__last_accepted_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__gt?': 'string',
      'metadata__last_accepted_at__gt_or_isnull?': 'string',
      'metadata__last_accepted_at__gte?': 'string',
      'metadata__last_accepted_at__gte_or_isnull?': 'string',
      'metadata__last_accepted_at__lt?': 'string',
      'metadata__last_accepted_at__lt_or_isnull?': 'string',
      'metadata__last_accepted_at__lte?': 'string',
      'metadata__last_accepted_at__lte_or_isnull?': 'string',
      'metadata__last_active_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__gt?': 'string',
      'metadata__last_active_at__gt_or_isnull?': 'string',
      'metadata__last_active_at__gte?': 'string',
      'metadata__last_active_at__gte_or_isnull?': 'string',
      'metadata__last_active_at__lt?': 'string',
      'metadata__last_active_at__lt_or_isnull?': 'string',
      'metadata__last_active_at__lte?': 'string',
      'metadata__last_active_at__lte_or_isnull?': 'string',
      'metadata__last_assigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__gt?': 'string',
      'metadata__last_assigned_at__gt_or_isnull?': 'string',
      'metadata__last_assigned_at__gte?': 'string',
      'metadata__last_assigned_at__gte_or_isnull?': 'string',
      'metadata__last_assigned_at__lt?': 'string',
      'metadata__last_assigned_at__lt_or_isnull?': 'string',
      'metadata__last_assigned_at__lte?': 'string',
      'metadata__last_assigned_at__lte_or_isnull?': 'string',
      'metadata__last_cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__gt?': 'string',
      'metadata__last_cancelled_at__gt_or_isnull?': 'string',
      'metadata__last_cancelled_at__gte?': 'string',
      'metadata__last_cancelled_at__gte_or_isnull?': 'string',
      'metadata__last_cancelled_at__lt?': 'string',
      'metadata__last_cancelled_at__lt_or_isnull?': 'string',
      'metadata__last_cancelled_at__lte?': 'string',
      'metadata__last_cancelled_at__lte_or_isnull?': 'string',
      'metadata__last_completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__gt?': 'string',
      'metadata__last_completed_at__gt_or_isnull?': 'string',
      'metadata__last_completed_at__gte?': 'string',
      'metadata__last_completed_at__gte_or_isnull?': 'string',
      'metadata__last_completed_at__lt?': 'string',
      'metadata__last_completed_at__lt_or_isnull?': 'string',
      'metadata__last_completed_at__lte?': 'string',
      'metadata__last_completed_at__lte_or_isnull?': 'string',
      'metadata__last_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__gt?': 'string',
      'metadata__last_failed_at__gt_or_isnull?': 'string',
      'metadata__last_failed_at__gte?': 'string',
      'metadata__last_failed_at__gte_or_isnull?': 'string',
      'metadata__last_failed_at__lt?': 'string',
      'metadata__last_failed_at__lt_or_isnull?': 'string',
      'metadata__last_failed_at__lte?': 'string',
      'metadata__last_failed_at__lte_or_isnull?': 'string',
      'metadata__last_transit_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__gt?': 'string',
      'metadata__last_transit_at__gt_or_isnull?': 'string',
      'metadata__last_transit_at__gte?': 'string',
      'metadata__last_transit_at__gte_or_isnull?': 'string',
      'metadata__last_transit_at__lt?': 'string',
      'metadata__last_transit_at__lt_or_isnull?': 'string',
      'metadata__last_transit_at__lte?': 'string',
      'metadata__last_transit_at__lte_or_isnull?': 'string',
      'metadata__last_unassigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__gt?': 'string',
      'metadata__last_unassigned_at__gt_or_isnull?': 'string',
      'metadata__last_unassigned_at__gte?': 'string',
      'metadata__last_unassigned_at__gte_or_isnull?': 'string',
      'metadata__last_unassigned_at__lt?': 'string',
      'metadata__last_unassigned_at__lt_or_isnull?': 'string',
      'metadata__last_unassigned_at__lte?': 'string',
      'metadata__last_unassigned_at__lte_or_isnull?': 'string',
      'metadata__signatures_count?': 'string',
      'metadata__signatures_count__gt?': 'string',
      'metadata__signatures_count__gte?': 'string',
      'metadata__signatures_count__lt?': 'string',
      'metadata__signatures_count__lte?': 'string',
      'metadata__task_event_notes_count?': 'string',
      'metadata__task_event_notes_count__gt?': 'string',
      'metadata__task_event_notes_count__gte?': 'string',
      'metadata__task_event_notes_count__lt?': 'string',
      'metadata__task_event_notes_count__lte?': 'string',
      'metadata__transit_distance?': 'string',
      'metadata__transit_distance__gt?': 'string',
      'metadata__transit_distance__gte?': 'string',
      'metadata__transit_distance__lt?': 'string',
      'metadata__transit_distance__lte?': 'string',
      'metadata__transit_duration?': 'string',
      'metadata__transit_duration__gt?': 'string',
      'metadata__transit_duration__gte?': 'string',
      'metadata__transit_duration__lt?': 'string',
      'metadata__transit_duration__lte?': 'string',
      'metadata__unassigned_distance?': 'string',
      'metadata__unassigned_distance__gt?': 'string',
      'metadata__unassigned_distance__gte?': 'string',
      'metadata__unassigned_distance__lt?': 'string',
      'metadata__unassigned_distance__lte?': 'string',
      'metadata__unassigned_duration?': 'string',
      'metadata__unassigned_duration__gt?': 'string',
      'metadata__unassigned_duration__gte?': 'string',
      'metadata__unassigned_duration__lt?': 'string',
      'metadata__unassigned_duration__lte?': 'string',
      'metafields__namespace:key?': 'string',
      'order?': 'string.uuid',
      'order__auto_assign?': 'string',
      'order__created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__gt?': 'string',
      'order__created_at__gt_or_isnull?': 'string',
      'order__created_at__gte?': 'string',
      'order__created_at__gte_or_isnull?': 'string',
      'order__created_at__lt?': 'string',
      'order__created_at__lt_or_isnull?': 'string',
      'order__created_at__lte?': 'string',
      'order__created_at__lte_or_isnull?': 'string',
      'order__created_by?': 'string',
      'order__created_by__in?': 'string',
      'order__created_by__isnull?': 'string',
      'order__external_id?': 'string',
      'order__external_id__icontains?': 'string',
      'order__external_id__in?': 'string',
      'order__external_id__iregex?': 'string',
      'order__external_id__isnull?': 'string',
      'order__external_id__istartswith?': 'string',
      'order__external_id__search?': 'string',
      'order__in?': 'string',
      'order__orderer?': 'string',
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
      'order__reference?': 'string',
      'order__reference__icontains?': 'string',
      'order__reference__in?': 'string',
      'order__reference__iregex?': 'string',
      'order__reference__istartswith?': 'string',
      'order__reference__search?': 'string',
      'order_id?': 'string',
      'order_id__in?': 'string',
      'order_id__isnull?': 'string',
      'orderer?': 'string.uuid',
      'orderer__id?': 'string',
      'orderer__id__in?': 'string',
      'orderer__id__isnull?': 'string',
      'orderer__in?': 'string',
      'orderer__name?': 'string',
      'orderer__name__icontains?': 'string',
      'orderer_id?': 'string',
      'orderer_id__in?': 'string',
      'orderer_id__isnull?': 'string',
      'ordering?': 'string',
      'owner_id?': 'string',
      'owner_id__in?': 'string',
      'owner_id__isnull?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'position__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__gt?': 'string',
      'position__gt_or_isnull?': 'string',
      'position__gte?': 'string',
      'position__gte_or_isnull?': 'string',
      'position__lt?': 'string',
      'position__lt_or_isnull?': 'string',
      'position__lte?': 'string',
      'position__lte_or_isnull?': 'string',
      'previous_assignees__contained_by?': 'string',
      'previous_assignees__contains?': 'string',
      'previous_assignees__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'previous_assignees__overlap?': 'string',
      'priority?': 'string',
      'priority__gt?': 'string',
      'priority__gte?': 'string',
      'priority__in?': 'string',
      'priority__lt?': 'string',
      'priority__lte?': 'string',
      'receiver?': 'string.uuid',
      'receiver__in?': 'string',
      'receiver_id?': 'string',
      'receiver_id__in?': 'string',
      'receiver_id__isnull?': 'string',
      'reference?': 'string',
      'reference__icontains?': 'string',
      'reference__in?': 'string',
      'reference__iregex?': 'string',
      'reference__istartswith?': 'string',
      'reference__search?': 'string',
      'route?': 'string.uuid',
      'route__in?': 'string',
      'route_id?': 'string',
      'route_id__in?': 'string',
      'route_id__isnull?': 'string',
      'scheduled_time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__gt?': 'string',
      'scheduled_time__gt_or_isnull?': 'string',
      'scheduled_time__gte?': 'string',
      'scheduled_time__gte_or_isnull?': 'string',
      'scheduled_time__lt?': 'string',
      'scheduled_time__lt_or_isnull?': 'string',
      'scheduled_time__lte?': 'string',
      'scheduled_time__lte_or_isnull?': 'string',
      'search?': 'string',
      'size__contained_by?': 'string',
      'size__contains?': 'string',
      'size__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'size__overlap?': 'string',
      'state?':
        "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
      'state__in?': 'string',
      'state__in_or_isnull?': 'string',
      'state__not_in?': 'string',
      'state__not_in_or_isnull?': 'string',
      'task_import?': 'string.uuid',
      'task_import__in?': 'string',
      'unassignee_id?': 'string',
      'unassignee_id__in?': 'string',
      'unassignee_id__isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'updated_at_delay_latest?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getTaskFormsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'completed?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postTaskFormsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      edit_url: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      id: 'string.uuid',
      link: 'string.url',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'pdf_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      task: 'string.url',
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'view_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': TaskFormSchema['~standard'] },
})

export const getTaskFormsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putTaskFormsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      edit_url: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      id: 'string.uuid',
      link: 'string.url',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'pdf_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      task: 'string.url',
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'view_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': TaskFormSchema['~standard'] },
})

export const deleteTaskFormsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchTaskFormsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'edit_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'id?': 'string.uuid',
      'link?': 'string.url',
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      'pdf_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'task?': 'string.url',
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
      'view_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchedTaskFormSchema['~standard'] },
})

export const getTaskImportIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__gt?': 'string',
      'completed_at__gt_or_isnull?': 'string',
      'completed_at__gte?': 'string',
      'completed_at__gte_or_isnull?': 'string',
      'completed_at__lt?': 'string',
      'completed_at__lt_or_isnull?': 'string',
      'completed_at__lte?': 'string',
      'completed_at__lte_or_isnull?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__gt?': 'string',
      'failed_at__gt_or_isnull?': 'string',
      'failed_at__gte?': 'string',
      'failed_at__gte_or_isnull?': 'string',
      'failed_at__lt?': 'string',
      'failed_at__lt_or_isnull?': 'string',
      'failed_at__lte?': 'string',
      'failed_at__lte_or_isnull?': 'string',
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'started_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'started_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'started_at__gt?': 'string',
      'started_at__gt_or_isnull?': 'string',
      'started_at__gte?': 'string',
      'started_at__gte_or_isnull?': 'string',
      'started_at__lt?': 'string',
      'started_at__lt_or_isnull?': 'string',
      'started_at__lte?': 'string',
      'started_at__lte_or_isnull?': 'string',
      'state?': "'pending' | 'started' | 'completed' | 'failed'",
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postTaskImportIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      assignees: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      'celery_task_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      ).or('null'),
      completed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_by: 'string.url',
      'errors?': type({ '[string]': 'unknown' }),
      failed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      id: 'string.uuid',
      'mapping?': 'string.url | null',
      started_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      state: TasksBackgroundImportStateEnumSchema,
      tasks_created: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      tasks_data: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({ '[string]': 'unknown' })).array(),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': TasksBackgroundImportSchema['~standard'] },
})

export const getTaskImportIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getTaskImportMappingIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'field_names__contained_by?': 'string',
      'field_names__contains?': 'string',
      'field_names__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'field_names__overlap?': 'string',
      'format?': "'json' | 'xlsx'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postTaskImportMappingIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      field_names: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      id: 'string.uuid',
      lines: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ImportMappingLineSchema).array(),
      ),
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': ImportMappingSchema['~standard'] },
})

export const getTaskImportMappingIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getTaskMetadatasIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const getTaskMetadatasIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getTasksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string.uuid',
      'account__in?': 'string',
      'address__apartment_number?': 'string',
      'address__apartment_number__icontains?': 'string',
      'address__apartment_number__in?': 'string',
      'address__apartment_number__iregex?': 'string',
      'address__apartment_number__istartswith?': 'string',
      'address__apartment_number__search?': 'string',
      'address__city?': 'string',
      'address__city__icontains?': 'string',
      'address__city__in?': 'string',
      'address__city__iregex?': 'string',
      'address__city__istartswith?': 'string',
      'address__city__search?': 'string',
      'address__country?': 'string',
      'address__country__icontains?': 'string',
      'address__country__in?': 'string',
      'address__country__iregex?': 'string',
      'address__country__istartswith?': 'string',
      'address__country__search?': 'string',
      'address__country_code?': 'string',
      'address__country_code__icontains?': 'string',
      'address__country_code__in?': 'string',
      'address__country_code__iregex?': 'string',
      'address__country_code__istartswith?': 'string',
      'address__country_code__search?': 'string',
      'address__formatted_address?': 'string',
      'address__formatted_address__icontains?': 'string',
      'address__formatted_address__in?': 'string',
      'address__formatted_address__iregex?': 'string',
      'address__formatted_address__istartswith?': 'string',
      'address__formatted_address__search?': 'string',
      'address__geocode_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__gt?': 'string',
      'address__geocode_failed_at__gt_or_isnull?': 'string',
      'address__geocode_failed_at__gte?': 'string',
      'address__geocode_failed_at__gte_or_isnull?': 'string',
      'address__geocode_failed_at__lt?': 'string',
      'address__geocode_failed_at__lt_or_isnull?': 'string',
      'address__geocode_failed_at__lte?': 'string',
      'address__geocode_failed_at__lte_or_isnull?': 'string',
      'address__geocoded_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__gt?': 'string',
      'address__geocoded_at__gt_or_isnull?': 'string',
      'address__geocoded_at__gte?': 'string',
      'address__geocoded_at__gte_or_isnull?': 'string',
      'address__geocoded_at__lt?': 'string',
      'address__geocoded_at__lt_or_isnull?': 'string',
      'address__geocoded_at__lte?': 'string',
      'address__geocoded_at__lte_or_isnull?': 'string',
      'address__google_place_id?': 'string',
      'address__google_place_id__icontains?': 'string',
      'address__google_place_id__in?': 'string',
      'address__google_place_id__iregex?': 'string',
      'address__google_place_id__istartswith?': 'string',
      'address__google_place_id__search?': 'string',
      'address__house_number?': 'string',
      'address__house_number__icontains?': 'string',
      'address__house_number__in?': 'string',
      'address__house_number__iregex?': 'string',
      'address__house_number__istartswith?': 'string',
      'address__house_number__search?': 'string',
      'address__point_of_interest?': 'string',
      'address__point_of_interest__icontains?': 'string',
      'address__point_of_interest__in?': 'string',
      'address__point_of_interest__iregex?': 'string',
      'address__point_of_interest__istartswith?': 'string',
      'address__point_of_interest__search?': 'string',
      'address__postal_code?': 'string',
      'address__postal_code__icontains?': 'string',
      'address__postal_code__in?': 'string',
      'address__postal_code__iregex?': 'string',
      'address__postal_code__istartswith?': 'string',
      'address__postal_code__search?': 'string',
      'address__raw_address?': 'string',
      'address__raw_address__icontains?': 'string',
      'address__raw_address__in?': 'string',
      'address__raw_address__iregex?': 'string',
      'address__raw_address__istartswith?': 'string',
      'address__raw_address__search?': 'string',
      'address__state?': 'string',
      'address__state__icontains?': 'string',
      'address__state__in?': 'string',
      'address__state__iregex?': 'string',
      'address__state__istartswith?': 'string',
      'address__state__search?': 'string',
      'address__street?': 'string',
      'address__street__icontains?': 'string',
      'address__street__in?': 'string',
      'address__street__iregex?': 'string',
      'address__street__istartswith?': 'string',
      'address__street__search?': 'string',
      'address_data?': 'string',
      'address_id?': 'string',
      'address_id__in?': 'string',
      'address_id__isnull?': 'string',
      'assignee?': 'string.uuid',
      'assignee__email?': 'string',
      'assignee__email__icontains?': 'string',
      'assignee__email__iregex?': 'string',
      'assignee__email__isnull?': 'string',
      'assignee__email__istartswith?': 'string',
      'assignee__email__search?': 'string',
      'assignee__first_name?': 'string',
      'assignee__first_name__icontains?': 'string',
      'assignee__first_name__iregex?': 'string',
      'assignee__first_name__isnull?': 'string',
      'assignee__first_name__istartswith?': 'string',
      'assignee__first_name__search?': 'string',
      'assignee__in?': 'string',
      'assignee__last_name?': 'string',
      'assignee__last_name__icontains?': 'string',
      'assignee__last_name__iregex?': 'string',
      'assignee__last_name__isnull?': 'string',
      'assignee__last_name__istartswith?': 'string',
      'assignee__last_name__search?': 'string',
      'assignee__phone?': 'string',
      'assignee__phone__icontains?': 'string',
      'assignee__phone__iregex?': 'string',
      'assignee__phone__isnull?': 'string',
      'assignee__phone__istartswith?': 'string',
      'assignee__phone__search?': 'string',
      'assignee_id?': 'string',
      'assignee_id__in?': 'string',
      'assignee_id__isnull?': 'string',
      'assignee_proximity?': "'away' | 'near'",
      'assignee_proximity__in?': 'string',
      'barcodes__contained_by?': 'string',
      'barcodes__contains?': 'string',
      'barcodes__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'barcodes__overlap?': 'string',
      'cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__gt?': 'string',
      'cancelled_at__gt_or_isnull?': 'string',
      'cancelled_at__gte?': 'string',
      'cancelled_at__gte_or_isnull?': 'string',
      'cancelled_at__lt?': 'string',
      'cancelled_at__lt_or_isnull?': 'string',
      'cancelled_at__lte?': 'string',
      'cancelled_at__lte_or_isnull?': 'string',
      'category?': "'assignment' | 'pick_up' | 'drop_off' | 'warehouse'",
      'category__in?': 'string',
      'complete_after__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__gt?': 'string',
      'complete_after__gt_or_isnull?': 'string',
      'complete_after__gte?': 'string',
      'complete_after__gte_or_isnull?': 'string',
      'complete_after__lt?': 'string',
      'complete_after__lt_or_isnull?': 'string',
      'complete_after__lte?': 'string',
      'complete_after__lte_or_isnull?': 'string',
      'complete_before__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__gt?': 'string',
      'complete_before__gt_or_isnull?': 'string',
      'complete_before__gte?': 'string',
      'complete_before__gte_or_isnull?': 'string',
      'complete_before__lt?': 'string',
      'complete_before__lt_or_isnull?': 'string',
      'complete_before__lte?': 'string',
      'complete_before__lte_or_isnull?': 'string',
      'completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__gt?': 'string',
      'completed_at__gt_or_isnull?': 'string',
      'completed_at__gte?': 'string',
      'completed_at__gte_or_isnull?': 'string',
      'completed_at__lt?': 'string',
      'completed_at__lt_or_isnull?': 'string',
      'completed_at__lte?': 'string',
      'completed_at__lte_or_isnull?': 'string',
      'contact__company__icontains?': 'string',
      'contact__company__in?': 'string',
      'contact__company__iregex?': 'string',
      'contact__company__istartswith?': 'string',
      'contact__company__search?': 'string',
      'contact__email?': 'string',
      'contact__email__icontains?': 'string',
      'contact__email__in?': 'string',
      'contact__email__iregex?': 'string',
      'contact__email__istartswith?': 'string',
      'contact__email__search?': 'string',
      'contact__emails__contained_by?': 'string',
      'contact__emails__contains?': 'string',
      'contact__emails__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__emails__overlap?': 'string',
      'contact__name?': 'string',
      'contact__name__icontains?': 'string',
      'contact__name__in?': 'string',
      'contact__name__iregex?': 'string',
      'contact__name__istartswith?': 'string',
      'contact__name__search?': 'string',
      'contact__notes?': 'string',
      'contact__notes__icontains?': 'string',
      'contact__notes__in?': 'string',
      'contact__notes__iregex?': 'string',
      'contact__notes__istartswith?': 'string',
      'contact__notes__search?': 'string',
      'contact__phone?': 'string',
      'contact__phone__icontains?': 'string',
      'contact__phone__in?': 'string',
      'contact__phone__iregex?': 'string',
      'contact__phone__istartswith?': 'string',
      'contact__phone__search?': 'string',
      'contact__phones__contained_by?': 'string',
      'contact__phones__contains?': 'string',
      'contact__phones__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__phones__overlap?': 'string',
      'contact_data?': 'string',
      'contact_id?': 'string',
      'contact_id__in?': 'string',
      'contact_id__isnull?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'created_by?': 'string',
      'created_by__in?': 'string',
      'created_by__isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'description?': 'string',
      'description__icontains?': 'string',
      'description__iregex?': 'string',
      'description__istartswith?': 'string',
      'description__search?': 'string',
      'duration?': 'string',
      'duration__gt?': 'string',
      'duration__gte?': 'string',
      'duration__lt?': 'string',
      'duration__lte?': 'string',
      'external_id?': 'string',
      'external_id__icontains?': 'string',
      'external_id__in?': 'string',
      'external_id__iregex?': 'string',
      'external_id__isnull?': 'string',
      'external_id__istartswith?': 'string',
      'external_id__search?': 'string',
      'format?': "'json' | 'xml'",
      'id?': 'string',
      'id__in?': 'string',
      'is_optimal?': 'string',
      'is_optimal__isnull?': 'string',
      'metadata__accepted_distance?': 'string',
      'metadata__accepted_distance__gt?': 'string',
      'metadata__accepted_distance__gte?': 'string',
      'metadata__accepted_distance__lt?': 'string',
      'metadata__accepted_distance__lte?': 'string',
      'metadata__accepted_duration?': 'string',
      'metadata__accepted_duration__gt?': 'string',
      'metadata__accepted_duration__gte?': 'string',
      'metadata__accepted_duration__lt?': 'string',
      'metadata__accepted_duration__lte?': 'string',
      'metadata__active_distance?': 'string',
      'metadata__active_distance__gt?': 'string',
      'metadata__active_distance__gte?': 'string',
      'metadata__active_distance__lt?': 'string',
      'metadata__active_distance__lte?': 'string',
      'metadata__active_duration?': 'string',
      'metadata__active_duration__gt?': 'string',
      'metadata__active_duration__gte?': 'string',
      'metadata__active_duration__lt?': 'string',
      'metadata__active_duration__lte?': 'string',
      'metadata__assigned_distance?': 'string',
      'metadata__assigned_distance__gt?': 'string',
      'metadata__assigned_distance__gte?': 'string',
      'metadata__assigned_distance__lt?': 'string',
      'metadata__assigned_distance__lte?': 'string',
      'metadata__assigned_duration?': 'string',
      'metadata__assigned_duration__gt?': 'string',
      'metadata__assigned_duration__gte?': 'string',
      'metadata__assigned_duration__lt?': 'string',
      'metadata__assigned_duration__lte?': 'string',
      'metadata__cancelled_distance?': 'string',
      'metadata__cancelled_distance__gt?': 'string',
      'metadata__cancelled_distance__gte?': 'string',
      'metadata__cancelled_distance__lt?': 'string',
      'metadata__cancelled_distance__lte?': 'string',
      'metadata__cancelled_duration?': 'string',
      'metadata__cancelled_duration__gt?': 'string',
      'metadata__cancelled_duration__gte?': 'string',
      'metadata__cancelled_duration__lt?': 'string',
      'metadata__cancelled_duration__lte?': 'string',
      'metadata__completed_distance?': 'string',
      'metadata__completed_distance__gt?': 'string',
      'metadata__completed_distance__gte?': 'string',
      'metadata__completed_distance__lt?': 'string',
      'metadata__completed_distance__lte?': 'string',
      'metadata__completed_duration?': 'string',
      'metadata__completed_duration__gt?': 'string',
      'metadata__completed_duration__gte?': 'string',
      'metadata__completed_duration__lt?': 'string',
      'metadata__completed_duration__lte?': 'string',
      'metadata__documents_count?': 'string',
      'metadata__documents_count__gt?': 'string',
      'metadata__documents_count__gte?': 'string',
      'metadata__documents_count__lt?': 'string',
      'metadata__documents_count__lte?': 'string',
      'metadata__events_count?': 'string',
      'metadata__events_count__gt?': 'string',
      'metadata__events_count__gte?': 'string',
      'metadata__events_count__lt?': 'string',
      'metadata__events_count__lte?': 'string',
      'metadata__failed_distance?': 'string',
      'metadata__failed_distance__gt?': 'string',
      'metadata__failed_distance__gte?': 'string',
      'metadata__failed_distance__lt?': 'string',
      'metadata__failed_distance__lte?': 'string',
      'metadata__failed_duration?': 'string',
      'metadata__failed_duration__gt?': 'string',
      'metadata__failed_duration__gte?': 'string',
      'metadata__failed_duration__lt?': 'string',
      'metadata__failed_duration__lte?': 'string',
      'metadata__forms_completed_count?': 'string',
      'metadata__forms_completed_count__gt?': 'string',
      'metadata__forms_completed_count__gte?': 'string',
      'metadata__forms_completed_count__lt?': 'string',
      'metadata__forms_completed_count__lte?': 'string',
      'metadata__forms_count?': 'string',
      'metadata__forms_count__gt?': 'string',
      'metadata__forms_count__gte?': 'string',
      'metadata__forms_count__lt?': 'string',
      'metadata__forms_count__lte?': 'string',
      'metadata__last_accepted_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__gt?': 'string',
      'metadata__last_accepted_at__gt_or_isnull?': 'string',
      'metadata__last_accepted_at__gte?': 'string',
      'metadata__last_accepted_at__gte_or_isnull?': 'string',
      'metadata__last_accepted_at__lt?': 'string',
      'metadata__last_accepted_at__lt_or_isnull?': 'string',
      'metadata__last_accepted_at__lte?': 'string',
      'metadata__last_accepted_at__lte_or_isnull?': 'string',
      'metadata__last_active_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__gt?': 'string',
      'metadata__last_active_at__gt_or_isnull?': 'string',
      'metadata__last_active_at__gte?': 'string',
      'metadata__last_active_at__gte_or_isnull?': 'string',
      'metadata__last_active_at__lt?': 'string',
      'metadata__last_active_at__lt_or_isnull?': 'string',
      'metadata__last_active_at__lte?': 'string',
      'metadata__last_active_at__lte_or_isnull?': 'string',
      'metadata__last_assigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__gt?': 'string',
      'metadata__last_assigned_at__gt_or_isnull?': 'string',
      'metadata__last_assigned_at__gte?': 'string',
      'metadata__last_assigned_at__gte_or_isnull?': 'string',
      'metadata__last_assigned_at__lt?': 'string',
      'metadata__last_assigned_at__lt_or_isnull?': 'string',
      'metadata__last_assigned_at__lte?': 'string',
      'metadata__last_assigned_at__lte_or_isnull?': 'string',
      'metadata__last_cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__gt?': 'string',
      'metadata__last_cancelled_at__gt_or_isnull?': 'string',
      'metadata__last_cancelled_at__gte?': 'string',
      'metadata__last_cancelled_at__gte_or_isnull?': 'string',
      'metadata__last_cancelled_at__lt?': 'string',
      'metadata__last_cancelled_at__lt_or_isnull?': 'string',
      'metadata__last_cancelled_at__lte?': 'string',
      'metadata__last_cancelled_at__lte_or_isnull?': 'string',
      'metadata__last_completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__gt?': 'string',
      'metadata__last_completed_at__gt_or_isnull?': 'string',
      'metadata__last_completed_at__gte?': 'string',
      'metadata__last_completed_at__gte_or_isnull?': 'string',
      'metadata__last_completed_at__lt?': 'string',
      'metadata__last_completed_at__lt_or_isnull?': 'string',
      'metadata__last_completed_at__lte?': 'string',
      'metadata__last_completed_at__lte_or_isnull?': 'string',
      'metadata__last_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__gt?': 'string',
      'metadata__last_failed_at__gt_or_isnull?': 'string',
      'metadata__last_failed_at__gte?': 'string',
      'metadata__last_failed_at__gte_or_isnull?': 'string',
      'metadata__last_failed_at__lt?': 'string',
      'metadata__last_failed_at__lt_or_isnull?': 'string',
      'metadata__last_failed_at__lte?': 'string',
      'metadata__last_failed_at__lte_or_isnull?': 'string',
      'metadata__last_transit_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__gt?': 'string',
      'metadata__last_transit_at__gt_or_isnull?': 'string',
      'metadata__last_transit_at__gte?': 'string',
      'metadata__last_transit_at__gte_or_isnull?': 'string',
      'metadata__last_transit_at__lt?': 'string',
      'metadata__last_transit_at__lt_or_isnull?': 'string',
      'metadata__last_transit_at__lte?': 'string',
      'metadata__last_transit_at__lte_or_isnull?': 'string',
      'metadata__last_unassigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__gt?': 'string',
      'metadata__last_unassigned_at__gt_or_isnull?': 'string',
      'metadata__last_unassigned_at__gte?': 'string',
      'metadata__last_unassigned_at__gte_or_isnull?': 'string',
      'metadata__last_unassigned_at__lt?': 'string',
      'metadata__last_unassigned_at__lt_or_isnull?': 'string',
      'metadata__last_unassigned_at__lte?': 'string',
      'metadata__last_unassigned_at__lte_or_isnull?': 'string',
      'metadata__signatures_count?': 'string',
      'metadata__signatures_count__gt?': 'string',
      'metadata__signatures_count__gte?': 'string',
      'metadata__signatures_count__lt?': 'string',
      'metadata__signatures_count__lte?': 'string',
      'metadata__task_event_notes_count?': 'string',
      'metadata__task_event_notes_count__gt?': 'string',
      'metadata__task_event_notes_count__gte?': 'string',
      'metadata__task_event_notes_count__lt?': 'string',
      'metadata__task_event_notes_count__lte?': 'string',
      'metadata__transit_distance?': 'string',
      'metadata__transit_distance__gt?': 'string',
      'metadata__transit_distance__gte?': 'string',
      'metadata__transit_distance__lt?': 'string',
      'metadata__transit_distance__lte?': 'string',
      'metadata__transit_duration?': 'string',
      'metadata__transit_duration__gt?': 'string',
      'metadata__transit_duration__gte?': 'string',
      'metadata__transit_duration__lt?': 'string',
      'metadata__transit_duration__lte?': 'string',
      'metadata__unassigned_distance?': 'string',
      'metadata__unassigned_distance__gt?': 'string',
      'metadata__unassigned_distance__gte?': 'string',
      'metadata__unassigned_distance__lt?': 'string',
      'metadata__unassigned_distance__lte?': 'string',
      'metadata__unassigned_duration?': 'string',
      'metadata__unassigned_duration__gt?': 'string',
      'metadata__unassigned_duration__gte?': 'string',
      'metadata__unassigned_duration__lt?': 'string',
      'metadata__unassigned_duration__lte?': 'string',
      'metafields__namespace:key?': 'string',
      'order?': 'string.uuid',
      'order__auto_assign?': 'string',
      'order__created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__gt?': 'string',
      'order__created_at__gt_or_isnull?': 'string',
      'order__created_at__gte?': 'string',
      'order__created_at__gte_or_isnull?': 'string',
      'order__created_at__lt?': 'string',
      'order__created_at__lt_or_isnull?': 'string',
      'order__created_at__lte?': 'string',
      'order__created_at__lte_or_isnull?': 'string',
      'order__created_by?': 'string',
      'order__created_by__in?': 'string',
      'order__created_by__isnull?': 'string',
      'order__external_id?': 'string',
      'order__external_id__icontains?': 'string',
      'order__external_id__in?': 'string',
      'order__external_id__iregex?': 'string',
      'order__external_id__isnull?': 'string',
      'order__external_id__istartswith?': 'string',
      'order__external_id__search?': 'string',
      'order__in?': 'string',
      'order__orderer?': 'string',
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
      'order__reference?': 'string',
      'order__reference__icontains?': 'string',
      'order__reference__in?': 'string',
      'order__reference__iregex?': 'string',
      'order__reference__istartswith?': 'string',
      'order__reference__search?': 'string',
      'order_id?': 'string',
      'order_id__in?': 'string',
      'order_id__isnull?': 'string',
      'orderer?': 'string.uuid',
      'orderer__id?': 'string',
      'orderer__id__in?': 'string',
      'orderer__id__isnull?': 'string',
      'orderer__in?': 'string',
      'orderer__name?': 'string',
      'orderer__name__icontains?': 'string',
      'orderer_id?': 'string',
      'orderer_id__in?': 'string',
      'orderer_id__isnull?': 'string',
      'ordering?': 'string',
      'owner_id?': 'string',
      'owner_id__in?': 'string',
      'owner_id__isnull?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'position__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__gt?': 'string',
      'position__gt_or_isnull?': 'string',
      'position__gte?': 'string',
      'position__gte_or_isnull?': 'string',
      'position__lt?': 'string',
      'position__lt_or_isnull?': 'string',
      'position__lte?': 'string',
      'position__lte_or_isnull?': 'string',
      'previous_assignees__contained_by?': 'string',
      'previous_assignees__contains?': 'string',
      'previous_assignees__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'previous_assignees__overlap?': 'string',
      'priority?': 'string',
      'priority__gt?': 'string',
      'priority__gte?': 'string',
      'priority__in?': 'string',
      'priority__lt?': 'string',
      'priority__lte?': 'string',
      'receiver?': 'string.uuid',
      'receiver__in?': 'string',
      'receiver_id?': 'string',
      'receiver_id__in?': 'string',
      'receiver_id__isnull?': 'string',
      'reference?': 'string',
      'reference__icontains?': 'string',
      'reference__in?': 'string',
      'reference__iregex?': 'string',
      'reference__istartswith?': 'string',
      'reference__search?': 'string',
      'route?': 'string.uuid',
      'route__in?': 'string',
      'route_id?': 'string',
      'route_id__in?': 'string',
      'route_id__isnull?': 'string',
      'scheduled_time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__gt?': 'string',
      'scheduled_time__gt_or_isnull?': 'string',
      'scheduled_time__gte?': 'string',
      'scheduled_time__gte_or_isnull?': 'string',
      'scheduled_time__lt?': 'string',
      'scheduled_time__lt_or_isnull?': 'string',
      'scheduled_time__lte?': 'string',
      'scheduled_time__lte_or_isnull?': 'string',
      'search?': 'string',
      'size__contained_by?': 'string',
      'size__contains?': 'string',
      'size__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'size__overlap?': 'string',
      'state?':
        "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
      'state__in?': 'string',
      'state__in_or_isnull?': 'string',
      'state__not_in?': 'string',
      'state__not_in_or_isnull?': 'string',
      'task_import?': 'string.uuid',
      'task_import__in?': 'string',
      'unassignee_id?': 'string',
      'unassignee_id__in?': 'string',
      'unassignee_id__isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'updated_at_delay_latest?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const postTasksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskSerializerV2Schema['~standard'] },
})

export const postTasksReorderIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskListReorderRequestSchema['~standard'] },
})

export const postTasksRepositionIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskSerializerV2Schema['~standard'] },
})

export const getTasksIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
})

export const putTasksIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskSerializerV2Schema['~standard'] },
})

export const patchTasksIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': PatchedTaskSerializerV2Schema['~standard'] },
})

export const postTasksIdAcceptIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskActionSchema['~standard'] },
})

export const postTasksIdAccountChangeIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskAccountChangeSchema['~standard'] },
})

export const postTasksIdActivateIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskActionSchema['~standard'] },
})

export const postTasksIdAssignIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskAssignSchema['~standard'] },
})

export const postTasksIdCancelIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskActionSchema['~standard'] },
})

export const postTasksIdCompleteIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskActionSchema['~standard'] },
})

export const getTasksIdDocumentsIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
})

export const getTasksIdEventsIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
})

export const postTasksIdFailIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskActionSchema['~standard'] },
})

export const postTasksIdRejectIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskActionSchema['~standard'] },
})

export const getTasksIdSignaturesIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
})

export const postTasksIdTransitIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskActionSchema['~standard'] },
})

export const postTasksIdUnacceptIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskActionSchema['~standard'] },
})

export const postTasksIdUnassignIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'format?': "'json' | 'xml'",
      'order__orderer__company?': 'string',
      'order__orderer__company__icontains?': 'string',
      'order__orderer__company__iexact?': 'string',
      'order__orderer__company__istartswith?': 'string',
      'order__orderer__emails__contained_by?': 'string',
      'order__orderer__emails__contains?': 'string',
      'order__orderer__emails__overlap?': 'string',
      'order__orderer__name?': 'string',
      'order__orderer__name__icontains?': 'string',
      'order__orderer__name__iexact?': 'string',
      'order__orderer__name__istartswith?': 'string',
      'order__orderer__notes?': 'string',
      'order__orderer__notes__icontains?': 'string',
      'order__orderer__notes__iexact?': 'string',
      'order__orderer__notes__istartswith?': 'string',
      'order__orderer__phones__contained_by?': 'string',
      'order__orderer__phones__contains?': 'string',
      'order__orderer__phones__overlap?': 'string',
    })['~standard'],
  },
  json: { '~standard': TaskActionSchema['~standard'] },
})

export const getTimeLocationFeaturesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': "'unknown' | 'stopped' | 'moving'",
      'time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'time__gt?': 'string',
      'time__gt_or_isnull?': 'string',
      'time__gte?': 'string',
      'time__gte_or_isnull?': 'string',
      'time__lt?': 'string',
      'time__lt_or_isnull?': 'string',
      'time__lte?': 'string',
      'time__lte_or_isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'user?': 'string',
    })['~standard'],
  },
})

export const postTimeLocationFeaturesIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'accuracy?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'altitude?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'heading?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      id: 'string.uuid',
      location: type({
        coordinates: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
        type: LocationTypeEnumSchema,
      }),
      model: 'string',
      source: 'string',
      'speed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'state?': TimeLocationStateEnumSchema,
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      user: 'string.url',
    }).describe(
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    )['~standard'],
  },
  json: { '~standard': TimeLocationFeatureSchema['~standard'] },
})

export const getTimeLocationFeaturesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putTimeLocationFeaturesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'accuracy?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'altitude?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'heading?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      id: 'string.uuid',
      location: type({
        coordinates: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
        type: LocationTypeEnumSchema,
      }),
      model: 'string',
      source: 'string',
      'speed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'state?': TimeLocationStateEnumSchema,
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      user: 'string.url',
    }).describe(
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    )['~standard'],
  },
  json: { '~standard': TimeLocationFeatureSchema['~standard'] },
})

export const deleteTimeLocationFeaturesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchTimeLocationFeaturesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'accuracy?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'altitude?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'heading?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'id?': 'string.uuid',
      'location?': type({
        coordinates: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
        type: LocationTypeEnumSchema,
      }),
      'model?': 'string',
      'source?': 'string',
      'speed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'state?': TimeLocationStateEnumSchema,
      'time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': 'string.url',
    }).describe(
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    )['~standard'],
  },
  json: { '~standard': PatchedTimeLocationFeatureSchema['~standard'] },
})

export const getTimeLocationsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': "'unknown' | 'stopped' | 'moving'",
      'time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'time__gt?': 'string',
      'time__gt_or_isnull?': 'string',
      'time__gte?': 'string',
      'time__gte_or_isnull?': 'string',
      'time__lt?': 'string',
      'time__lt_or_isnull?': 'string',
      'time__lte?': 'string',
      'time__lte_or_isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'user?': 'string',
    })['~standard'],
  },
})

export const postTimeLocationsIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'accuracy?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'altitude?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'heading?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      id: 'string.uuid',
      location: type({
        coordinates: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
        type: LocationTypeEnumSchema,
      }),
      source: 'string',
      'speed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'state?': TimeLocationStateEnumSchema,
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      user: 'string.url',
    })['~standard'],
  },
  json: { '~standard': TimeLocationSchema['~standard'] },
})

export const getTimeLocationsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getTrackersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const postTrackersIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'active_from?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'active_states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TaskStateEnumSchema).array(),
      ),
      'active_until?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'autozoom?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      created_by: 'string.url',
      id: 'string.uuid',
      'max_zoom_level?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'queued_states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TaskStateEnumSchema).array(),
      ),
      reviewed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reviews_allowed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_call_action?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_destination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_driver_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_eta?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_logo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_path?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_predicted_delivery?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'show_sms_action?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      tasks: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      tracking_page_url: 'string.url',
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': TrackerSchema['~standard'] },
})

export const getTrackersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putTrackersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      'active_from?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'active_states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TaskStateEnumSchema).array(),
      ),
      'active_until?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'autozoom?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      created_by: 'string.url',
      id: 'string.uuid',
      'max_zoom_level?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'queued_states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TaskStateEnumSchema).array(),
      ),
      reviewed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reviews_allowed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_call_action?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_destination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_driver_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_eta?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_logo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_path?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_predicted_delivery?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'show_sms_action?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      tasks: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      tracking_page_url: 'string.url',
      url: 'string.url',
    })['~standard'],
  },
  json: { '~standard': TrackerSchema['~standard'] },
})

export const patchTrackersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'active_from?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'active_states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TaskStateEnumSchema).array(),
      ),
      'active_until?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'autozoom?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_by?': 'string.url',
      'id?': 'string.uuid',
      'max_zoom_level?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).or('null'),
      ),
      'queued_states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TaskStateEnumSchema).array(),
      ),
      'reviewed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'reviews_allowed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_call_action?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_destination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_driver_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_eta?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_logo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_path?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'show_predicted_delivery?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'show_sms_action?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tasks?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.url[]'),
      'tracking_page_url?': 'string.url',
      'url?': 'string.url',
    })['~standard'],
  },
  json: { '~standard': PatchedTrackerSchema['~standard'] },
})

export const getTrackersIdPublicIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getUsersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xml'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
    })['~standard'],
  },
})

export const postUsersIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': AuthenticatedUserCreateSchema['~standard'] },
})

export const getUsersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const putUsersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': AuthenticatedUserUpdateSchema['~standard'] },
})

export const deleteUsersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const patchUsersIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': PatchedAuthenticatedUserUpdateSchema['~standard'] },
})

export const postUsersIdActivateIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': UserActivationSchema['~standard'] },
})

export const getUsersIdOnDutyIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const putUsersIdOnDutyIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
  json: { '~standard': OnDutySchema['~standard'] },
})

export const deleteUsersIdOnDutyIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const getUsersOnDutyLogIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'account_role?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'mode?': "'online' | 'offline'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'on_duty' | 'off_duty'",
      'timestamp__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timestamp__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timestamp__gt?': 'string',
      'timestamp__gt_or_isnull?': 'string',
      'timestamp__gte?': 'string',
      'timestamp__gte_or_isnull?': 'string',
      'timestamp__lt?': 'string',
      'timestamp__lt_or_isnull?': 'string',
      'timestamp__lte?': 'string',
      'timestamp__lte_or_isnull?': 'string',
      'user?': 'string',
    })['~standard'],
  },
})

export const postUsersOnDutyLogIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': WorkingStateSchema['~standard'] },
  json: { '~standard': WorkingStateSchema['~standard'] },
})

export const getUsersOnDutyLogIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getWebhooksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'document_events?': 'string',
      'format?': "'json' | 'xlsx'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'review_events?': 'string',
      'search?': 'string',
      'signature_events?': 'string',
      'state?': "'inactive' | 'active' | 'disabled'",
      'task_events?': 'string',
      'version?': 'string',
    })['~standard'],
  },
})

export const postWebhooksIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      activated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      disable_message: 'string',
      disabled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'document_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      failure_count: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'headers?': type({ '[string]': 'unknown' }),
      id: 'string.uuid',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'notification_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'review_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shared_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'signature_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      state: WebhookStateEnumSchema,
      target: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'task_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'version?': VersionEnumSchema,
    })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const putWebhooksIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      activated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      disable_message: 'string',
      disabled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'document_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      failure_count: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'headers?': type({ '[string]': 'unknown' }),
      id: 'string.uuid',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'notification_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'review_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shared_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'signature_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      state: WebhookStateEnumSchema,
      target: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'task_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'version?': VersionEnumSchema,
    })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const patchWebhooksIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      'account?': 'string.url',
      'activated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'disable_message?': 'string',
      'disabled_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'document_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'failure_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'headers?': type({ '[string]': 'unknown' }),
      'id?': 'string.uuid',
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'notification_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'review_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shared_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'signature_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': WebhookStateEnumSchema,
      'target?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'task_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
      'version?': VersionEnumSchema,
    })['~standard'],
  },
  json: { '~standard': PatchedWebhookSchema['~standard'] },
})

export const postWebhooksIdActiveIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      activated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      disable_message: 'string',
      disabled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'document_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      failure_count: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'headers?': type({ '[string]': 'unknown' }),
      id: 'string.uuid',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'notification_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'review_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shared_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'signature_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      state: WebhookStateEnumSchema,
      target: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'task_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'version?': VersionEnumSchema,
    })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
})

export const postWebhooksIdInactiveIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: {
    '~standard': type({
      account: 'string.url',
      activated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      disable_message: 'string',
      disabled_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'document_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      failure_count: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'headers?': type({ '[string]': 'unknown' }),
      id: 'string.uuid',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'notification_emails?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
      ),
      'review_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shared_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
      'signature_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      state: WebhookStateEnumSchema,
      target: type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'task_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: 'string.url',
      'version?': VersionEnumSchema,
    })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
})

export const getWorkerFeaturesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string.uuid',
      'account__in?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'state?': "'unknown' | 'stopped' | 'moving'",
      'time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'time__gt?': 'string',
      'time__gt_or_isnull?': 'string',
      'time__gte?': 'string',
      'time__gte_or_isnull?': 'string',
      'time__lt?': 'string',
      'time__lt_or_isnull?': 'string',
      'time__lte?': 'string',
      'time__lte_or_isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
      'user?': 'string.uuid',
      'user__in?': 'string',
    })['~standard'],
  },
})

export const getWorkerFeaturesUserIdIndexHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})

export const getWorkerTracksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'end_time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_time__gt?': 'string',
      'end_time__gt_or_isnull?': 'string',
      'end_time__gte?': 'string',
      'end_time__gte_or_isnull?': 'string',
      'end_time__lt?': 'string',
      'end_time__lt_or_isnull?': 'string',
      'end_time__lte?': 'string',
      'end_time__lte_or_isnull?': 'string',
      'format?': "'json' | 'xlsx'",
      'start_time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_time__gt?': 'string',
      'start_time__gt_or_isnull?': 'string',
      'start_time__gte?': 'string',
      'start_time__gte_or_isnull?': 'string',
      'start_time__lt?': 'string',
      'start_time__lt_or_isnull?': 'string',
      'start_time__lte?': 'string',
      'start_time__lte_or_isnull?': 'string',
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': 'string',
      'updated_at__gt_or_isnull?': 'string',
      'updated_at__gte?': 'string',
      'updated_at__gte_or_isnull?': 'string',
      'updated_at__lt?': 'string',
      'updated_at__lt_or_isnull?': 'string',
      'updated_at__lte?': 'string',
      'updated_at__lte_or_isnull?': 'string',
    })['~standard'],
  },
})

export const getWorkingStateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': 'string',
      'account_role?': 'string',
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': 'string',
      'created_at__gt_or_isnull?': 'string',
      'created_at__gte?': 'string',
      'created_at__gte_or_isnull?': 'string',
      'created_at__lt?': 'string',
      'created_at__lt_or_isnull?': 'string',
      'created_at__lte?': 'string',
      'created_at__lte_or_isnull?': 'string',
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'mode?': "'online' | 'offline'",
      'ordering?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'on_duty' | 'off_duty'",
      'timestamp__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timestamp__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timestamp__gt?': 'string',
      'timestamp__gt_or_isnull?': 'string',
      'timestamp__gte?': 'string',
      'timestamp__gte_or_isnull?': 'string',
      'timestamp__lt?': 'string',
      'timestamp__lt_or_isnull?': 'string',
      'timestamp__lte?': 'string',
      'timestamp__lte_or_isnull?': 'string',
      'user?': 'string',
    })['~standard'],
  },
})

export const postWorkingStateIndexHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
  form: { '~standard': WorkingStateSchema['~standard'] },
  json: { '~standard': WorkingStateSchema['~standard'] },
})

export const getWorkingStateIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'format?': "'json' | 'xlsx'" })['~standard'] },
})
