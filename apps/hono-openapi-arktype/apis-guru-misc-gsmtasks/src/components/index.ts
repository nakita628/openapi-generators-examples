import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const LocationTypeEnumSchema = type("'Point'").configure({ ref: 'LocationTypeEnum' })

export type LocationTypeEnum = typeof LocationTypeEnumSchema.infer

export const LocationSchema = type({
  coordinates: type('number[]').and(type('unknown[] == 2')),
  type: LocationTypeEnumSchema,
}).configure({ ref: 'Location' })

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
}).configure({ ref: 'NestedAddress' })

export type NestedAddress = typeof NestedAddressSchema.infer

export const AccountBillingMethodEnumSchema = type(
  "'braintree' | 'free' | 'invoice' | 'stripe' | 'trial'",
).configure({ ref: 'AccountBillingMethodEnum' })

export type AccountBillingMethodEnum = typeof AccountBillingMethodEnumSchema.infer

export const CountryCodeEnumSchema = type
  .enumerated(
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
  .configure({ ref: 'CountryCodeEnum' })

export type CountryCodeEnum = typeof CountryCodeEnumSchema.infer

export const BlankEnumSchema = type("''").configure({ ref: 'BlankEnum' })

export type BlankEnum = typeof BlankEnumSchema.infer

export const DateFormatEnumSchema = type(
  "'DD.MM.YYYY' | 'YYYY-MM-DD' | 'DD/MM/YYYY' | 'MM/DD/YYYY'",
).configure({ ref: 'DateFormatEnum' })

export type DateFormatEnum = typeof DateFormatEnumSchema.infer

export const DistanceUnitsEnumSchema = type("'kilometers' | 'miles'").configure({
  ref: 'DistanceUnitsEnum',
})

export type DistanceUnitsEnum = typeof DistanceUnitsEnumSchema.infer

export const FeatureAddressAutosuggestProviderEnumSchema = type(
  "'google' | 'heremaps' | 'regio' | 'janaseta'",
).configure({ ref: 'FeatureAddressAutosuggestProviderEnum' })

export type FeatureAddressAutosuggestProviderEnum =
  typeof FeatureAddressAutosuggestProviderEnumSchema.infer

export const LanguageEnumSchema = type
  .enumerated(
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
  .configure({ ref: 'LanguageEnum' })

export type LanguageEnum = typeof LanguageEnumSchema.infer

export const ObjectiveEnumSchema = type(
  "'vehicles' | 'transport_time' | 'completion_time'",
).configure({ ref: 'ObjectiveEnum' })

export type ObjectiveEnum = typeof ObjectiveEnumSchema.infer

export const AccountStateEnumSchema = type(
  "'active' | 'deactive' | 'trial_expired' | 'payment_overdue'",
).configure({ ref: 'AccountStateEnum' })

export type AccountStateEnum = typeof AccountStateEnumSchema.infer

export const TaskExpiryStateEnumSchema = type("'cancelled' | 'completed'").configure({
  ref: 'TaskExpiryStateEnum',
})

export type TaskExpiryStateEnum = typeof TaskExpiryStateEnumSchema.infer

export const TimeFormatEnumSchema = type("'HH:mm' | 'h:mm A'").configure({ ref: 'TimeFormatEnum' })

export type TimeFormatEnum = typeof TimeFormatEnumSchema.infer

export const TimezoneEnumSchema = type
  .enumerated(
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
  .configure({ ref: 'TimezoneEnum' })

export type TimezoneEnum = typeof TimezoneEnumSchema.infer

export const Type21dEnumSchema = type("'service' | 'delivery'").configure({ ref: 'Type21dEnum' })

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
}).configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const AccountOwnerChangeSchema = type({ owner: 'string.url' }).configure({
  ref: 'AccountOwnerChange',
})

export type AccountOwnerChange = typeof AccountOwnerChangeSchema.infer

export const AccountRoleStateEnumSchema = type("'inactive' | 'active' | 'deleted'").configure({
  ref: 'AccountRoleStateEnum',
})

export type AccountRoleStateEnum = typeof AccountRoleStateEnumSchema.infer

export const VehicleProfileEnumSchema = type(
  "'bike' | 'bus' | 'car' | 'foot' | 'scooter' | 'small_truck' | 'truck'",
).configure({ ref: 'VehicleProfileEnum' })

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
}).configure({ ref: 'AccountRole' })

export type AccountRole = typeof AccountRoleSchema.infer

export const AccountRoleActivationSchema = type({ token: 'string.uuid' }).configure({
  ref: 'AccountRoleActivation',
})

export type AccountRoleActivation = typeof AccountRoleActivationSchema.infer

export const AccountRoleTokenSchema = type({ token: 'string.uuid' }).configure({
  ref: 'AccountRoleToken',
})

export type AccountRoleToken = typeof AccountRoleTokenSchema.infer

export const AccountStripePaymentMethodAttachSchema = type({
  'set_default?': 'boolean',
  'stripe_customer_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  stripe_payment_method_id: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Reflects current default payment method. For reference only. '),
}).configure({ ref: 'AccountStripePaymentMethodAttach' })

export type AccountStripePaymentMethodAttach = typeof AccountStripePaymentMethodAttachSchema.infer

export const AccountStripePaymentMethodDetachSchema = type({
  stripe_payment_method_id: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Reflects current default payment method. For reference only. '),
}).configure({ ref: 'AccountStripePaymentMethodDetach' })

export type AccountStripePaymentMethodDetach = typeof AccountStripePaymentMethodDetachSchema.infer

export const AccountStripePaymentMethodGetSchema = type({
  payment_method_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'AccountStripePaymentMethodGet' })

export type AccountStripePaymentMethodGet = typeof AccountStripePaymentMethodGetSchema.infer

export const AccountStripePaymentMethodSetDefaultSchema = type({
  stripe_payment_method_id: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Reflects current default payment method. For reference only. '),
}).configure({ ref: 'AccountStripePaymentMethodSetDefault' })

export type AccountStripePaymentMethodSetDefault =
  typeof AccountStripePaymentMethodSetDefaultSchema.infer

export const AccountStripePaymentMethodsSchema = type({
  default_payment_method_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'AccountStripePaymentMethods' })

export type AccountStripePaymentMethods = typeof AccountStripePaymentMethodsSchema.infer

export const AccountStripeSetupAttemptGetSchema = type({
  setup_attempt_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'AccountStripeSetupAttemptGet' })

export type AccountStripeSetupAttemptGet = typeof AccountStripeSetupAttemptGetSchema.infer

export const AccountStripeSetupIntentCreateSchema = type({
  payment_method_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'AccountStripeSetupIntentCreate' })

export type AccountStripeSetupIntentCreate = typeof AccountStripeSetupIntentCreateSchema.infer

export const AccountStripeSetupIntentGetSchema = type({
  setup_intent_id: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).configure({ ref: 'AccountStripeSetupIntentGet' })

export type AccountStripeSetupIntentGet = typeof AccountStripeSetupIntentGetSchema.infer

export const AccountStripeSetupIntentsGetSchema = type({
  'payment_method_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
}).configure({ ref: 'AccountStripeSetupIntentsGet' })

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
}).configure({ ref: 'AccountUser' })

export type AccountUser = typeof AccountUserSchema.infer

export const ActionEnumSchema = type(
  "'update' | 'reassign' | 'assign' | 'accept' | 'unaccept' | 'reject' | 'unassign' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away'",
).configure({ ref: 'ActionEnum' })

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
}).configure({ ref: 'Addon' })

export type Addon = typeof AddonSchema.infer

export const AppEnumSchema = type("'android' | 'ios' | 'web'").configure({ ref: 'AppEnum' })

export type AppEnum = typeof AppEnumSchema.infer

export const AssigneeProximityEnumSchema = type("'away' | 'near'").configure({
  ref: 'AssigneeProximityEnum',
})

export type AssigneeProximityEnum = typeof AssigneeProximityEnumSchema.infer

export const AuthTokenSchema = type({
  password: 'string',
  token: 'string',
  username: 'string',
}).configure({ ref: 'AuthToken' })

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
}).configure({ ref: 'AuthenticatedUserCreate' })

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
}).configure({ ref: 'AuthenticatedUserUpdate' })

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
}).configure({ ref: 'BraintreeCustomer' })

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
}).configure({ ref: 'BraintreeTransaction' })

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
}).configure({ ref: 'Client' })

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
}).configure({ ref: 'ClientRole' })

export type ClientRole = typeof ClientRoleSchema.infer

export const ConfigurationDefaultsSchema = type({
  distance_units: 'string',
  task_duration: type({}),
}).configure({ ref: 'ConfigurationDefaults' })

export type ConfigurationDefaults = typeof ConfigurationDefaultsSchema.infer

export const LevelEnumSchema = type("'danger' | 'warning' | 'success'").configure({
  ref: 'LevelEnum',
})

export type LevelEnum = typeof LevelEnumSchema.infer

export const ConfigurationNotificationSchema = type({
  level: LevelEnumSchema,
  message: 'string',
  'open_in_new_window?': 'boolean',
  'persist?': 'boolean',
  url: 'string.url | null',
}).configure({ ref: 'ConfigurationNotification' })

export type ConfigurationNotification = typeof ConfigurationNotificationSchema.infer

export const ConfigurationSettingsSchema = type({
  date_format: 'string',
  task_command_queue_limit: type({}),
  time_format: 'string',
}).configure({ ref: 'ConfigurationSettings' })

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
}).configure({ ref: 'ReadableUser' })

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
}).configure({ ref: 'ConfigurationSerializerV2' })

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
}).configure({ ref: 'NestedContact' })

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
}).configure({ ref: 'ContactAddress' })

export type ContactAddress = typeof ContactAddressSchema.infer

export const TasksBackgroundImportStateEnumSchema = type(
  "'pending' | 'started' | 'completed' | 'failed'",
).configure({ ref: 'TasksBackgroundImportStateEnum' })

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
}).configure({ ref: 'ContactAddressBackgroundImport' })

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
}).configure({ ref: 'ContactAddressExport' })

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
}).configure({ ref: 'Order' })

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
}).configure({ ref: 'TaskMetadata' })

export type TaskMetadata = typeof TaskMetadataSchema.infer

export const TaskCategoryEnumSchema = type(
  "'assignment' | 'pick_up' | 'drop_off' | 'warehouse'",
).configure({ ref: 'TaskCategoryEnum' })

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
})
  .describe(
    'Support depreciated fields phone and email\n\nwrite to new fields phones[0] and emails[0]',
  )
  .configure({ ref: 'LegacyNestedContact' })

export type LegacyNestedContact = typeof LegacyNestedContactSchema.infer

export const TaskStateEnumSchema = type(
  "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
).configure({ ref: 'TaskStateEnum' })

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
}).configure({ ref: 'LegacyTask' })

export type LegacyTask = typeof LegacyTaskSchema.infer

export const TimeLocationStateEnumSchema = type("'unknown' | 'stopped' | 'moving'").configure({
  ref: 'TimeLocationStateEnum',
})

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
})
  .describe(
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  )
  .configure({ ref: 'WorkerFeature' })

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
}).configure({ ref: 'DashboardScene' })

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
}).configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const SourceEnumSchema = type("'web' | 'mobile' | 'integration'").configure({
  ref: 'SourceEnum',
})

export type SourceEnum = typeof SourceEnumSchema.infer

export const NullEnumSchema = type('null').configure({ ref: 'NullEnum' })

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
}).configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const DocumentDeleteActionSchema = type({
  account: 'string.url',
  documents: 'string.url[]',
}).configure({ ref: 'DocumentDeleteAction' })

export type DocumentDeleteAction = typeof DocumentDeleteActionSchema.infer

export const EmailStateEnumSchema = type(
  "'queued' | 'over_quota' | 'sent' | 'failed' | 'received'",
).configure({ ref: 'EmailStateEnum' })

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
}).configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const EventEnumSchema = type(
  "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
).configure({ ref: 'EventEnum' })

export type EventEnum = typeof EventEnumSchema.infer

export const ExportModelEnumSchema = type("'tasks'").configure({ ref: 'ExportModelEnum' })

export type ExportModelEnum = typeof ExportModelEnumSchema.infer

export const FormatEnumSchema = type("'json' | 'xlsx'").configure({ ref: 'FormatEnum' })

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
}).configure({ ref: 'Export' })

export type Export = typeof ExportSchema.infer

export const FieldEnumSchema = type("'state' | 'assignee_proximity'").configure({
  ref: 'FieldEnum',
})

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
}).configure({ ref: 'FormRule' })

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
}).configure({ ref: 'ImportMappingLine' })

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
}).configure({ ref: 'ImportMapping' })

export type ImportMapping = typeof ImportMappingSchema.infer

export const IntegrationRequestSchema = type({
  account: 'string.url',
  id: 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'notes?': 'string',
  user: 'string.url',
}).configure({ ref: 'IntegrationRequest' })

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
}).configure({ ref: 'InvoiceAccount' })

export type InvoiceAccount = typeof InvoiceAccountSchema.infer

export const InvoiceBillingMethodEnumSchema = type("'braintree' | 'invoice' | 'stripe'").configure({
  ref: 'InvoiceBillingMethodEnum',
})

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
}).configure({ ref: 'InvoiceItem' })

export type InvoiceItem = typeof InvoiceItemSchema.infer

export const InvoiceStateEnumSchema = type(
  "'draft' | 'confirmed' | 'overdue' | 'paid' | 'cancelled'",
).configure({ ref: 'InvoiceStateEnum' })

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
}).configure({ ref: 'Invoice' })

export type Invoice = typeof InvoiceSchema.infer

export const ValueTypeEnumSchema = type("'string' | 'integer' | 'decimal' | 'choice'").configure({
  ref: 'ValueTypeEnum',
})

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
}).configure({ ref: 'Metafield' })

export type Metafield = typeof MetafieldSchema.infer

export const MethodEnumSchema = type("'app' | 'email' | 'sms'").configure({ ref: 'MethodEnum' })

export type MethodEnum = typeof MethodEnumSchema.infer

export const ModeEnumSchema = type("'online' | 'offline'").configure({ ref: 'ModeEnum' })

export type ModeEnum = typeof ModeEnumSchema.infer

export const RecipientEnumSchema = type(
  "'account' | 'assignee' | 'orderer' | 'contact' | 'client'",
).configure({ ref: 'RecipientEnum' })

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
}).configure({ ref: 'Notification' })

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
}).configure({ ref: 'NotificationTemplate' })

export type NotificationTemplate = typeof NotificationTemplateSchema.infer

export const OnDutySchema = type({ account: 'string.url' }).configure({ ref: 'OnDuty' })

export type OnDuty = typeof OnDutySchema.infer

export const PublicUserSchema = type({
  display_name: 'string',
  email: 'string.email',
  id: 'string.uuid',
  url: 'string.url',
}).configure({ ref: 'PublicUser' })

export type PublicUser = typeof PublicUserSchema.infer

export const OrderListSceneSchema = type({
  assignees: type(PublicUserSchema).array(),
  clients: type(ClientSchema).array(),
  orders: type(OrderSchema).array(),
  tasks: type(LegacyTaskSchema).array(),
}).configure({ ref: 'OrderListScene' })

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
}).configure({ ref: 'TaskSerializerV2' })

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
}).configure({ ref: 'OrderSerializerV2' })

export type OrderSerializerV2 = typeof OrderSerializerV2Schema.infer

export const PaginatedAccountListSchema = type(AccountSchema)
  .array()
  .configure({ ref: 'PaginatedAccountList' })

export type PaginatedAccountList = typeof PaginatedAccountListSchema.infer

export const PaginatedAccountRoleListSchema = type(AccountRoleSchema)
  .array()
  .configure({ ref: 'PaginatedAccountRoleList' })

export type PaginatedAccountRoleList = typeof PaginatedAccountRoleListSchema.infer

export const PaginatedAddonListSchema = type(AddonSchema)
  .array()
  .configure({ ref: 'PaginatedAddonList' })

export type PaginatedAddonList = typeof PaginatedAddonListSchema.infer

export const PaginatedBraintreeCustomerListSchema = type(BraintreeCustomerSchema)
  .array()
  .configure({ ref: 'PaginatedBraintreeCustomerList' })

export type PaginatedBraintreeCustomerList = typeof PaginatedBraintreeCustomerListSchema.infer

export const PaginatedBraintreeTransactionListSchema = type(BraintreeTransactionSchema)
  .array()
  .configure({ ref: 'PaginatedBraintreeTransactionList' })

export type PaginatedBraintreeTransactionList = typeof PaginatedBraintreeTransactionListSchema.infer

export const PaginatedClientListSchema = type(ClientSchema)
  .array()
  .configure({ ref: 'PaginatedClientList' })

export type PaginatedClientList = typeof PaginatedClientListSchema.infer

export const PaginatedClientRoleListSchema = type(ClientRoleSchema)
  .array()
  .configure({ ref: 'PaginatedClientRoleList' })

export type PaginatedClientRoleList = typeof PaginatedClientRoleListSchema.infer

export const PaginatedConfigurationSerializerV2ListSchema = type(ConfigurationSerializerV2Schema)
  .array()
  .configure({ ref: 'PaginatedConfigurationSerializerV2List' })

export type PaginatedConfigurationSerializerV2List =
  typeof PaginatedConfigurationSerializerV2ListSchema.infer

export const PaginatedContactAddressBackgroundImportListSchema = type(
  ContactAddressBackgroundImportSchema,
)
  .array()
  .configure({ ref: 'PaginatedContactAddressBackgroundImportList' })

export type PaginatedContactAddressBackgroundImportList =
  typeof PaginatedContactAddressBackgroundImportListSchema.infer

export const PaginatedContactAddressExportListSchema = type(ContactAddressExportSchema)
  .array()
  .configure({ ref: 'PaginatedContactAddressExportList' })

export type PaginatedContactAddressExportList = typeof PaginatedContactAddressExportListSchema.infer

export const PaginatedContactAddressListSchema = type(ContactAddressSchema)
  .array()
  .configure({ ref: 'PaginatedContactAddressList' })

export type PaginatedContactAddressList = typeof PaginatedContactAddressListSchema.infer

export const PaginatedDashboardSceneListSchema = type(DashboardSceneSchema)
  .array()
  .configure({ ref: 'PaginatedDashboardSceneList' })

export type PaginatedDashboardSceneList = typeof PaginatedDashboardSceneListSchema.infer

export const PaginatedDeviceListSchema = type(DeviceSchema)
  .array()
  .configure({ ref: 'PaginatedDeviceList' })

export type PaginatedDeviceList = typeof PaginatedDeviceListSchema.infer

export const PaginatedDocumentListSchema = type(DocumentSchema)
  .array()
  .configure({ ref: 'PaginatedDocumentList' })

export type PaginatedDocumentList = typeof PaginatedDocumentListSchema.infer

export const PaginatedEmailListSchema = type(EmailSchema)
  .array()
  .configure({ ref: 'PaginatedEmailList' })

export type PaginatedEmailList = typeof PaginatedEmailListSchema.infer

export const PaginatedExportListSchema = type(ExportSchema)
  .array()
  .configure({ ref: 'PaginatedExportList' })

export type PaginatedExportList = typeof PaginatedExportListSchema.infer

export const PaginatedFormRuleListSchema = type(FormRuleSchema)
  .array()
  .configure({ ref: 'PaginatedFormRuleList' })

export type PaginatedFormRuleList = typeof PaginatedFormRuleListSchema.infer

export const PaginatedImportMappingListSchema = type(ImportMappingSchema)
  .array()
  .configure({ ref: 'PaginatedImportMappingList' })

export type PaginatedImportMappingList = typeof PaginatedImportMappingListSchema.infer

export const PaginatedInvoiceListSchema = type(InvoiceSchema)
  .array()
  .configure({ ref: 'PaginatedInvoiceList' })

export type PaginatedInvoiceList = typeof PaginatedInvoiceListSchema.infer

export const PaginatedMetafieldListSchema = type(MetafieldSchema)
  .array()
  .configure({ ref: 'PaginatedMetafieldList' })

export type PaginatedMetafieldList = typeof PaginatedMetafieldListSchema.infer

export const PaginatedNotificationListSchema = type(NotificationSchema)
  .array()
  .configure({ ref: 'PaginatedNotificationList' })

export type PaginatedNotificationList = typeof PaginatedNotificationListSchema.infer

export const PaginatedNotificationTemplateListSchema = type(NotificationTemplateSchema)
  .array()
  .configure({ ref: 'PaginatedNotificationTemplateList' })

export type PaginatedNotificationTemplateList = typeof PaginatedNotificationTemplateListSchema.infer

export const PaginatedOrderListSceneListSchema = type(OrderListSceneSchema)
  .array()
  .configure({ ref: 'PaginatedOrderListSceneList' })

export type PaginatedOrderListSceneList = typeof PaginatedOrderListSceneListSchema.infer

export const PaginatedOrderSerializerV2ListSchema = type(OrderSerializerV2Schema)
  .array()
  .configure({ ref: 'PaginatedOrderSerializerV2List' })

export type PaginatedOrderSerializerV2List = typeof PaginatedOrderSerializerV2ListSchema.infer

export const PushNotificationStateEnumSchema = type(
  "'queued' | 'pending' | 'failed' | 'sent'",
).configure({ ref: 'PushNotificationStateEnum' })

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
}).configure({ ref: 'PushNotification' })

export type PushNotification = typeof PushNotificationSchema.infer

export const PaginatedPushNotificationListSchema = type(PushNotificationSchema)
  .array()
  .configure({ ref: 'PaginatedPushNotificationList' })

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
}).configure({ ref: 'Recurrence' })

export type Recurrence = typeof RecurrenceSchema.infer

export const PaginatedRecurrenceListSchema = type(RecurrenceSchema)
  .array()
  .configure({ ref: 'PaginatedRecurrenceList' })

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
}).configure({ ref: 'Task' })

export type Task = typeof TaskSchema.infer

export const RecurrenceListSceneSchema = type({
  assignees: type(ReadableUserSchema).array(),
  clients: type(ClientSchema).array(),
  orders: type(OrderSchema).array(),
  recurrences: type(RecurrenceSchema).array(),
  tasks: type(TaskSchema).array(),
}).configure({ ref: 'RecurrenceListScene' })

export type RecurrenceListScene = typeof RecurrenceListSceneSchema.infer

export const PaginatedRecurrenceListSceneListSchema = type(RecurrenceListSceneSchema)
  .array()
  .configure({ ref: 'PaginatedRecurrenceListSceneList' })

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
}).configure({ ref: 'Review' })

export type Review = typeof ReviewSchema.infer

export const PaginatedReviewListSchema = type(ReviewSchema)
  .array()
  .configure({ ref: 'PaginatedReviewList' })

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
}).configure({ ref: 'Route' })

export type Route = typeof RouteSchema.infer

export const PaginatedRouteListSchema = type(RouteSchema)
  .array()
  .configure({ ref: 'PaginatedRouteList' })

export type PaginatedRouteList = typeof PaginatedRouteListSchema.infer

export const RouteOptimizationSerializerV2StateEnumSchema = type(
  "'pending' | 'started' | 'ready' | 'completed' | 'over_quota' | 'failed'",
).configure({ ref: 'RouteOptimizationSerializerV2StateEnum' })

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
}).configure({ ref: 'RouteOptimizationSerializerV2' })

export type RouteOptimizationSerializerV2 = typeof RouteOptimizationSerializerV2Schema.infer

export const PaginatedRouteOptimizationSerializerV2ListSchema = type(
  RouteOptimizationSerializerV2Schema,
)
  .array()
  .configure({ ref: 'PaginatedRouteOptimizationSerializerV2List' })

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
})
  .describe(
    'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
  )
  .configure({ ref: 'S3FileUpload' })

export type S3FileUpload = typeof S3FileUploadSchema.infer

export const PaginatedS3FileUploadListSchema = type(S3FileUploadSchema)
  .array()
  .configure({ ref: 'PaginatedS3FileUploadList' })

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
}).configure({ ref: 'SMS' })

export type SMS = typeof SMSSchema.infer

export const PaginatedSMSListSchema = type(SMSSchema).array().configure({ ref: 'PaginatedSMSList' })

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
}).configure({ ref: 'Signature' })

export type Signature = typeof SignatureSchema.infer

export const PaginatedSignatureListSchema = type(SignatureSchema)
  .array()
  .configure({ ref: 'PaginatedSignatureList' })

export type PaginatedSignatureList = typeof PaginatedSignatureListSchema.infer

export const StripePaymentStateEnumSchema = type(
  "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'retried' | 'cancelled'",
).configure({ ref: 'StripePaymentStateEnum' })

export type StripePaymentStateEnum = typeof StripePaymentStateEnumSchema.infer

export const StripeStateEnumSchema = type(
  "'requires_payment_method' | 'requires_confirmation' | 'requires_capture' | 'requires_action' | 'processing' | 'succeeded' | 'canceled'",
).configure({ ref: 'StripeStateEnum' })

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
}).configure({ ref: 'StripePayment' })

export type StripePayment = typeof StripePaymentSchema.infer

export const PaginatedStripePaymentListSchema = type(StripePaymentSchema)
  .array()
  .configure({ ref: 'PaginatedStripePaymentList' })

export type PaginatedStripePaymentList = typeof PaginatedStripePaymentListSchema.infer

export const TaskAddressFeatureSchema = type({
  'category?': TaskCategoryEnumSchema,
  formatted_address: 'string',
  geometry: LocationSchema,
  id: 'string.uuid',
  model: 'string',
  'state?': TaskStateEnumSchema,
  task: 'string.url',
})
  .describe(
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  )
  .configure({ ref: 'TaskAddressFeature' })

export type TaskAddressFeature = typeof TaskAddressFeatureSchema.infer

export const PaginatedTaskAddressFeatureListSchema = type(TaskAddressFeatureSchema)
  .array()
  .configure({ ref: 'PaginatedTaskAddressFeatureList' })

export type PaginatedTaskAddressFeatureList = typeof PaginatedTaskAddressFeatureListSchema.infer

export const TaskCommandStateEnumSchema = type("'pending' | 'accepted' | 'rejected'").configure({
  ref: 'TaskCommandStateEnum',
})

export type TaskCommandStateEnum = typeof TaskCommandStateEnumSchema.infer

export const TaskCommandTaskDataSchema = type({
  'address?': NestedAddressSchema,
  'metafields?': type({ '[string]': 'unknown' }),
  'position?': 'number >= 0 & number <= 253402300799',
  'scheduled_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'TaskCommandTaskData' })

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
}).configure({ ref: 'TaskCommand' })

export type TaskCommand = typeof TaskCommandSchema.infer

export const PaginatedTaskCommandListSchema = type(TaskCommandSchema)
  .array()
  .configure({ ref: 'PaginatedTaskCommandList' })

export type PaginatedTaskCommandList = typeof PaginatedTaskCommandListSchema.infer

export const TaskEventTransitionStatesEnumSchema = type(
  "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
).configure({ ref: 'TaskEventTransitionStatesEnum' })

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
}).configure({ ref: 'TaskEventTask' })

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
}).configure({ ref: 'TaskEventSerializerV2' })

export type TaskEventSerializerV2 = typeof TaskEventSerializerV2Schema.infer

export const PaginatedTaskEventSerializerV2ListSchema = type(TaskEventSerializerV2Schema)
  .array()
  .configure({ ref: 'PaginatedTaskEventSerializerV2List' })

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
})
  .describe(
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  )
  .configure({ ref: 'TaskEventTrack' })

export type TaskEventTrack = typeof TaskEventTrackSchema.infer

export const PaginatedTaskEventTrackListSchema = type(TaskEventTrackSchema)
  .array()
  .configure({ ref: 'PaginatedTaskEventTrackList' })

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
}).configure({ ref: 'TaskExport' })

export type TaskExport = typeof TaskExportSchema.infer

export const PaginatedTaskExportListSchema = type(TaskExportSchema)
  .array()
  .configure({ ref: 'PaginatedTaskExportList' })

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
}).configure({ ref: 'TaskForm' })

export type TaskForm = typeof TaskFormSchema.infer

export const PaginatedTaskFormListSchema = type(TaskFormSchema)
  .array()
  .configure({ ref: 'PaginatedTaskFormList' })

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
}).configure({ ref: 'TaskEvent' })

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
}).configure({ ref: 'TaskListScene' })

export type TaskListScene = typeof TaskListSceneSchema.infer

export const PaginatedTaskListSceneListSchema = type(TaskListSceneSchema)
  .array()
  .configure({ ref: 'PaginatedTaskListSceneList' })

export type PaginatedTaskListSceneList = typeof PaginatedTaskListSceneListSchema.infer

export const PaginatedTaskMetadataListSchema = type(TaskMetadataSchema)
  .array()
  .configure({ ref: 'PaginatedTaskMetadataList' })

export type PaginatedTaskMetadataList = typeof PaginatedTaskMetadataListSchema.infer

export const PaginatedTaskSerializerV2ListSchema = type(TaskSerializerV2Schema)
  .array()
  .configure({ ref: 'PaginatedTaskSerializerV2List' })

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
}).configure({ ref: 'TasksBackgroundImport' })

export type TasksBackgroundImport = typeof TasksBackgroundImportSchema.infer

export const PaginatedTasksBackgroundImportListSchema = type(TasksBackgroundImportSchema)
  .array()
  .configure({ ref: 'PaginatedTasksBackgroundImportList' })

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
})
  .describe(
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  )
  .configure({ ref: 'TimeLocationFeature' })

export type TimeLocationFeature = typeof TimeLocationFeatureSchema.infer

export const PaginatedTimeLocationFeatureListSchema = type(TimeLocationFeatureSchema)
  .array()
  .configure({ ref: 'PaginatedTimeLocationFeatureList' })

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
}).configure({ ref: 'TimeLocation' })

export type TimeLocation = typeof TimeLocationSchema.infer

export const PaginatedTimeLocationListSchema = type(TimeLocationSchema)
  .array()
  .configure({ ref: 'PaginatedTimeLocationList' })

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
}).configure({ ref: 'Tracker' })

export type Tracker = typeof TrackerSchema.infer

export const PaginatedTrackerListSchema = type(TrackerSchema)
  .array()
  .configure({ ref: 'PaginatedTrackerList' })

export type PaginatedTrackerList = typeof PaginatedTrackerListSchema.infer

export const UserSchema = type(
  type(type(OnDutySchema).or(AuthenticatedUserCreateSchema)).or(AuthenticatedUserUpdateSchema),
)
  .or(ReadableUserSchema)
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const PaginatedUserListSchema = type(UserSchema)
  .array()
  .configure({ ref: 'PaginatedUserList' })

export type PaginatedUserList = typeof PaginatedUserListSchema.infer

export const WebhookStateEnumSchema = type("'inactive' | 'active' | 'disabled'").configure({
  ref: 'WebhookStateEnum',
})

export type WebhookStateEnum = typeof WebhookStateEnumSchema.infer

export const VersionEnumSchema = type
  .enumerated(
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
  .configure({ ref: 'VersionEnum' })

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
}).configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const PaginatedWebhookListSchema = type(WebhookSchema)
  .array()
  .configure({ ref: 'PaginatedWebhookList' })

export type PaginatedWebhookList = typeof PaginatedWebhookListSchema.infer

export const PaginatedWorkerFeatureListSchema = type(WorkerFeatureSchema)
  .array()
  .configure({ ref: 'PaginatedWorkerFeatureList' })

export type PaginatedWorkerFeatureList = typeof PaginatedWorkerFeatureListSchema.infer

export const StatusEnumSchema = type("'on_duty' | 'off_duty'").configure({ ref: 'StatusEnum' })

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
}).configure({ ref: 'WorkingState' })

export type WorkingState = typeof WorkingStateSchema.infer

export const PaginatedWorkingStateListSchema = type(WorkingStateSchema)
  .array()
  .configure({ ref: 'PaginatedWorkingStateList' })

export type PaginatedWorkingStateList = typeof PaginatedWorkingStateListSchema.infer

export const PasswordChangeSchema = type({
  new_password1: 'string',
  new_password2: 'string',
  old_password: 'string',
}).configure({ ref: 'PasswordChange' })

export type PasswordChange = typeof PasswordChangeSchema.infer

export const PasswordResetSchema = type({ email: 'string.email' }).configure({
  ref: 'PasswordReset',
})

export type PasswordReset = typeof PasswordResetSchema.infer

export const PasswordResetConfirmSchema = type({
  new_password1: 'string',
  new_password2: 'string',
  token: 'string',
  uidb64: 'string',
}).configure({ ref: 'PasswordResetConfirm' })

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
}).configure({ ref: 'PatchedAccount' })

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
}).configure({ ref: 'PatchedAccountRole' })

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
}).configure({ ref: 'PatchedAuthenticatedUserUpdate' })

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
}).configure({ ref: 'PatchedBraintreeCustomer' })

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
}).configure({ ref: 'PatchedClient' })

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
}).configure({ ref: 'PatchedClientRole' })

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
}).configure({ ref: 'PatchedContactAddress' })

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
}).configure({ ref: 'PatchedEmail' })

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
}).configure({ ref: 'PatchedExport' })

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
}).configure({ ref: 'PatchedFormRule' })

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
}).configure({ ref: 'PatchedInvoice' })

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
}).configure({ ref: 'PatchedMetafield' })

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
}).configure({ ref: 'PatchedNotificationTemplate' })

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
}).configure({ ref: 'PatchedOrderSerializerV2' })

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
}).configure({ ref: 'PatchedPushNotification' })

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
}).configure({ ref: 'PatchedRecurrence' })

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
}).configure({ ref: 'PatchedRoute' })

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
}).configure({ ref: 'PatchedSMS' })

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
}).configure({ ref: 'PatchedTaskForm' })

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
}).configure({ ref: 'PatchedTaskSerializerV2' })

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
})
  .describe(
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  )
  .configure({ ref: 'PatchedTimeLocationFeature' })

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
}).configure({ ref: 'PatchedTracker' })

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
}).configure({ ref: 'PatchedWebhook' })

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
}).configure({ ref: 'RegistrationAccount' })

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
}).configure({ ref: 'RegistrationUser' })

export type RegistrationUser = typeof RegistrationUserSchema.infer

export const RegistrationSchema = type({
  account: RegistrationAccountSchema,
  token: 'string',
  user: RegistrationUserSchema,
}).configure({ ref: 'Registration' })

export type Registration = typeof RegistrationSchema.infer

export const RenderRequestSchema = type({ task: 'string.url' }).configure({ ref: 'RenderRequest' })

export type RenderRequest = typeof RenderRequestSchema.infer

export const SignatureDeleteActionSchema = type({
  account: 'string.url',
  signatures: 'string.url[]',
}).configure({ ref: 'SignatureDeleteAction' })

export type SignatureDeleteAction = typeof SignatureDeleteActionSchema.infer

export const TaskAccountChangeSchema = type({ account: 'string.url' }).configure({
  ref: 'TaskAccountChange',
})

export type TaskAccountChange = typeof TaskAccountChangeSchema.infer

export const TaskActionSchema = type({
  'location?': type(LocationSchema).or('null'),
  'notes?': 'string',
}).configure({ ref: 'TaskAction' })

export type TaskAction = typeof TaskActionSchema.infer

export const TaskAssignSchema = type({
  assignee: 'string.url',
  'location?': type(LocationSchema).or('null'),
  'notes?': 'string',
}).configure({ ref: 'TaskAssign' })

export type TaskAssign = typeof TaskAssignSchema.infer

export const TaskListReorderRequestSchema = type({
  account: 'string.url',
  assign_tasks: 'string.url[]',
  assignee: 'string.url | null',
  reorder_tasks: 'string.url[]',
}).configure({ ref: 'TaskListReorderRequest' })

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
}).configure({ ref: 'TasksStatesCount' })

export type TasksStatesCount = typeof TasksStatesCountSchema.infer

export const TasksStatesCountResponseSchema = type({
  dates: type({ '[string]': TasksStatesCountSchema }),
}).configure({ ref: 'TasksStatesCountResponse' })

export type TasksStatesCountResponse = typeof TasksStatesCountResponseSchema.infer

export const UserActivationSchema = type({ 'password?': 'string', token: 'string.uuid' }).configure(
  { ref: 'UserActivation' },
)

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
})
  .describe(
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  )
  .configure({ ref: 'WorkerTrack' })

export type WorkerTrack = typeof WorkerTrackSchema.infer

export const TokenAuthSecurityScheme = {
  description: 'Token-based authentication with required prefix "Token"',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
