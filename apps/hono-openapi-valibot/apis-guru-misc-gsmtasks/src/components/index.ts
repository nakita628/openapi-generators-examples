import * as v from 'valibot'

export const LocationTypeEnumSchema = v.pipe(
  v.literal('Point'),
  v.metadata({ ref: 'LocationTypeEnum' }),
)

export type LocationTypeEnum = v.InferOutput<typeof LocationTypeEnumSchema>

export const LocationSchema = v.pipe(
  v.object({ coordinates: v.pipe(v.array(v.number()), v.length(2)), type: LocationTypeEnumSchema }),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const NestedAddressSchema = v.pipe(
  v.object({
    apartment_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    city: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    country_code: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
    formatted_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    geocode_failed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    geocoded_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    google_place_id: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    house_number: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    location: v.optional(v.nullable(LocationSchema)),
    point_of_interest: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    raw_address: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    state: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    street: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  }),
  v.metadata({ ref: 'NestedAddress' }),
)

export type NestedAddress = v.InferOutput<typeof NestedAddressSchema>

export const AccountBillingMethodEnumSchema = v.pipe(
  v.picklist(['braintree', 'free', 'invoice', 'stripe', 'trial']),
  v.metadata({ ref: 'AccountBillingMethodEnum' }),
)

export type AccountBillingMethodEnum = v.InferOutput<typeof AccountBillingMethodEnumSchema>

export const CountryCodeEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CountryCodeEnum' }),
)

export type CountryCodeEnum = v.InferOutput<typeof CountryCodeEnumSchema>

export const BlankEnumSchema = v.pipe(v.literal(''), v.metadata({ ref: 'BlankEnum' }))

export type BlankEnum = v.InferOutput<typeof BlankEnumSchema>

export const DateFormatEnumSchema = v.pipe(
  v.picklist(['DD.MM.YYYY', 'YYYY-MM-DD', 'DD/MM/YYYY', 'MM/DD/YYYY']),
  v.metadata({ ref: 'DateFormatEnum' }),
)

export type DateFormatEnum = v.InferOutput<typeof DateFormatEnumSchema>

export const DistanceUnitsEnumSchema = v.pipe(
  v.picklist(['kilometers', 'miles']),
  v.metadata({ ref: 'DistanceUnitsEnum' }),
)

export type DistanceUnitsEnum = v.InferOutput<typeof DistanceUnitsEnumSchema>

export const FeatureAddressAutosuggestProviderEnumSchema = v.pipe(
  v.picklist(['google', 'heremaps', 'regio', 'janaseta']),
  v.metadata({ ref: 'FeatureAddressAutosuggestProviderEnum' }),
)

export type FeatureAddressAutosuggestProviderEnum = v.InferOutput<
  typeof FeatureAddressAutosuggestProviderEnumSchema
>

export const LanguageEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'LanguageEnum' }),
)

export type LanguageEnum = v.InferOutput<typeof LanguageEnumSchema>

export const ObjectiveEnumSchema = v.pipe(
  v.picklist(['vehicles', 'transport_time', 'completion_time']),
  v.metadata({ ref: 'ObjectiveEnum' }),
)

export type ObjectiveEnum = v.InferOutput<typeof ObjectiveEnumSchema>

export const AccountStateEnumSchema = v.pipe(
  v.picklist(['active', 'deactive', 'trial_expired', 'payment_overdue']),
  v.metadata({ ref: 'AccountStateEnum' }),
)

export type AccountStateEnum = v.InferOutput<typeof AccountStateEnumSchema>

export const TaskExpiryStateEnumSchema = v.pipe(
  v.picklist(['cancelled', 'completed']),
  v.metadata({ ref: 'TaskExpiryStateEnum' }),
)

export type TaskExpiryStateEnum = v.InferOutput<typeof TaskExpiryStateEnumSchema>

export const TimeFormatEnumSchema = v.pipe(
  v.picklist(['HH:mm', 'h:mm A']),
  v.metadata({ ref: 'TimeFormatEnum' }),
)

export type TimeFormatEnum = v.InferOutput<typeof TimeFormatEnumSchema>

export const TimezoneEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TimezoneEnum' }),
)

export type TimezoneEnum = v.InferOutput<typeof TimezoneEnumSchema>

export const Type21dEnumSchema = v.pipe(
  v.picklist(['service', 'delivery']),
  v.metadata({ ref: 'Type21dEnum' }),
)

export type Type21dEnum = v.InferOutput<typeof Type21dEnumSchema>

export const AccountSchema = v.pipe(
  v.object({
    address: v.optional(v.nullable(NestedAddressSchema)),
    assignee_proximity_radius: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    ),
    auto_assign_max_distance: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('How far can a task be auto assigned to a worker in meters?'),
      ),
    ),
    auto_assign_max_tasks: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('How many tasks can be auto assigned to a worker?'),
      ),
    ),
    auto_assign_optimize: v.optional(
      v.pipe(v.boolean(), v.description('Check the optimizer results before assignment?')),
    ),
    auto_assign_orders: v.optional(v.boolean()),
    auto_assign_rotate: v.optional(
      v.pipe(
        v.nullable(v.object({})),
        v.description(
          'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
        ),
      ),
    ),
    auto_assign_time_before: v.optional(v.nullable(v.string())),
    billing_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    billing_company: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    billing_country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    billing_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    billing_method: v.pipe(AccountBillingMethodEnumSchema, v.metadata({ readOnly: true })),
    billing_name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    billing_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    billing_vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    calendar_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
    country_code: v.optional(v.union([CountryCodeEnumSchema, BlankEnumSchema])),
    custom_integration_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    dashboard_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
    dashboard_worker_limit: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    date_format: v.optional(DateFormatEnumSchema),
    distance_units: v.optional(DistanceUnitsEnumSchema),
    email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    feature_address_autosuggest_provider: v.optional(FeatureAddressAutosuggestProviderEnumSchema),
    feature_app_task_search: v.optional(v.boolean()),
    feature_change_task_account: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    feature_document_signing: v.optional(
      v.pipe(v.boolean(), v.description('Allow choosing documents to sign.')),
    ),
    feature_geocoding_country_code: v.pipe(
      CountryCodeEnumSchema,
      v.description('Limit geocoding to the selected country.'),
      v.metadata({ readOnly: true }),
    ),
    feature_navigation_app_selection: v.optional(v.boolean()),
    feature_navigation_use_address: v.optional(v.boolean()),
    feature_show_tutorial: v.optional(v.boolean()),
    feature_show_unassigned_to_workers: v.optional(v.boolean()),
    feature_task_accept: v.optional(v.boolean()),
    feature_task_created_sound: v.optional(v.boolean()),
    feature_task_reject: v.optional(v.boolean()),
    feature_tracker_reviews_allowed: v.optional(v.boolean()),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    language: v.optional(LanguageEnumSchema),
    managers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    name: v.pipe(v.string(), v.maxCodePoints(100)),
    notification_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
    optimization_objective: v.optional(
      v.pipe(
        ObjectiveEnumSchema,
        v.description('Specify the default objective for your optimizationions'),
      ),
    ),
    optimize_after_create: v.optional(v.boolean()),
    owner: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    reference_autogenerate: v.optional(v.boolean()),
    reference_length: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    reference_offset: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    reference_prefix: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    registry_code: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    review_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
    route_end_address: v.optional(v.nullable(NestedAddressSchema)),
    route_start_address: v.optional(v.nullable(NestedAddressSchema)),
    slug: v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
    state: v.pipe(AccountStateEnumSchema, v.metadata({ readOnly: true })),
    stripe_customer_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    stripe_payment_method_id: v.pipe(
      v.string(),
      v.description('Reflects current default payment method. For reference only. '),
      v.metadata({ readOnly: true }),
    ),
    task_duration: v.optional(v.object({})),
    task_expiry_duration_from_complete_after: v.optional(
      v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
    ),
    task_expiry_duration_from_complete_before: v.optional(
      v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
    ),
    task_expiry_state: v.optional(TaskExpiryStateEnumSchema),
    time_format: v.optional(TimeFormatEnumSchema),
    timezone: v.optional(TimezoneEnumSchema),
    type: v.optional(v.union([Type21dEnumSchema, BlankEnumSchema])),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    website: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
    workers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountOwnerChangeSchema = v.pipe(
  v.object({ owner: v.pipe(v.string(), v.url()) }),
  v.metadata({ ref: 'AccountOwnerChange' }),
)

export type AccountOwnerChange = v.InferOutput<typeof AccountOwnerChangeSchema>

export const AccountRoleStateEnumSchema = v.pipe(
  v.picklist(['inactive', 'active', 'deleted']),
  v.metadata({ ref: 'AccountRoleStateEnum' }),
)

export type AccountRoleStateEnum = v.InferOutput<typeof AccountRoleStateEnumSchema>

export const VehicleProfileEnumSchema = v.pipe(
  v.picklist(['bike', 'bus', 'car', 'foot', 'scooter', 'small_truck', 'truck']),
  v.metadata({ ref: 'VehicleProfileEnum' }),
)

export type VehicleProfileEnum = v.InferOutput<typeof VehicleProfileEnumSchema>

export const AccountRoleSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    activated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    deleted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    display_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    email: v.pipe(v.pipe(v.string(), v.email()), v.metadata({ readOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_active: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    is_integration: v.optional(v.boolean()),
    is_manager: v.optional(v.boolean()),
    is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    is_worker: v.optional(v.boolean()),
    last_time_location: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    route_end_address: v.optional(v.nullable(NestedAddressSchema)),
    route_start_address: v.optional(v.nullable(NestedAddressSchema)),
    show_unassigned: v.optional(v.boolean()),
    signature_image: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    state: v.pipe(AccountRoleStateEnumSchema, v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    user: v.optional(v.pipe(v.string(), v.url())),
    vehicle_capacity: v.optional(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    ),
    vehicle_profile: v.optional(VehicleProfileEnumSchema),
    vehicle_registration_number: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
    vehicle_service_time_factor: v.optional(
      v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
    ),
    vehicle_speed_factor: v.optional(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/))),
  }),
  v.metadata({ ref: 'AccountRole' }),
)

export type AccountRole = v.InferOutput<typeof AccountRoleSchema>

export const AccountRoleActivationSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'AccountRoleActivation' }),
)

export type AccountRoleActivation = v.InferOutput<typeof AccountRoleActivationSchema>

export const AccountRoleTokenSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'AccountRoleToken' }),
)

export type AccountRoleToken = v.InferOutput<typeof AccountRoleTokenSchema>

export const AccountStripePaymentMethodAttachSchema = v.pipe(
  v.object({
    set_default: v.optional(v.boolean(), true),
    stripe_customer_id: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    stripe_payment_method_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Reflects current default payment method. For reference only. '),
    ),
  }),
  v.metadata({ ref: 'AccountStripePaymentMethodAttach' }),
)

export type AccountStripePaymentMethodAttach = v.InferOutput<
  typeof AccountStripePaymentMethodAttachSchema
>

export const AccountStripePaymentMethodDetachSchema = v.pipe(
  v.object({
    stripe_payment_method_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Reflects current default payment method. For reference only. '),
    ),
  }),
  v.metadata({ ref: 'AccountStripePaymentMethodDetach' }),
)

export type AccountStripePaymentMethodDetach = v.InferOutput<
  typeof AccountStripePaymentMethodDetachSchema
>

export const AccountStripePaymentMethodGetSchema = v.pipe(
  v.object({ payment_method_id: v.pipe(v.string(), v.maxCodePoints(100)) }),
  v.metadata({ ref: 'AccountStripePaymentMethodGet' }),
)

export type AccountStripePaymentMethodGet = v.InferOutput<
  typeof AccountStripePaymentMethodGetSchema
>

export const AccountStripePaymentMethodSetDefaultSchema = v.pipe(
  v.object({
    stripe_payment_method_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Reflects current default payment method. For reference only. '),
    ),
  }),
  v.metadata({ ref: 'AccountStripePaymentMethodSetDefault' }),
)

export type AccountStripePaymentMethodSetDefault = v.InferOutput<
  typeof AccountStripePaymentMethodSetDefaultSchema
>

export const AccountStripePaymentMethodsSchema = v.pipe(
  v.object({
    default_payment_method_id: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'AccountStripePaymentMethods' }),
)

export type AccountStripePaymentMethods = v.InferOutput<typeof AccountStripePaymentMethodsSchema>

export const AccountStripeSetupAttemptGetSchema = v.pipe(
  v.object({ setup_attempt_id: v.pipe(v.string(), v.maxCodePoints(100)) }),
  v.metadata({ ref: 'AccountStripeSetupAttemptGet' }),
)

export type AccountStripeSetupAttemptGet = v.InferOutput<typeof AccountStripeSetupAttemptGetSchema>

export const AccountStripeSetupIntentCreateSchema = v.pipe(
  v.object({ payment_method_id: v.pipe(v.string(), v.maxCodePoints(100)) }),
  v.metadata({ ref: 'AccountStripeSetupIntentCreate' }),
)

export type AccountStripeSetupIntentCreate = v.InferOutput<
  typeof AccountStripeSetupIntentCreateSchema
>

export const AccountStripeSetupIntentGetSchema = v.pipe(
  v.object({ setup_intent_id: v.pipe(v.string(), v.maxCodePoints(100)) }),
  v.metadata({ ref: 'AccountStripeSetupIntentGet' }),
)

export type AccountStripeSetupIntentGet = v.InferOutput<typeof AccountStripeSetupIntentGetSchema>

export const AccountStripeSetupIntentsGetSchema = v.pipe(
  v.partial(v.object({ payment_method_id: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))) })),
  v.metadata({ ref: 'AccountStripeSetupIntentsGet' }),
)

export type AccountStripeSetupIntentsGet = v.InferOutput<typeof AccountStripeSetupIntentsGetSchema>

export const AccountUserSchema = v.pipe(
  v.object({
    display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    email: v.pipe(v.string(), v.email()),
    first_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    last_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    phone: v.pipe(v.string(), v.metadata({ readOnly: true })),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'AccountUser' }),
)

export type AccountUser = v.InferOutput<typeof AccountUserSchema>

export const ActionEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ActionEnum' }),
)

export type ActionEnum = v.InferOutput<typeof ActionEnumSchema>

export const AddonSchema = v.pipe(
  v.object({
    description: v.string(),
    icon: v.string(),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.maxCodePoints(100)),
    price: v.pipe(v.string(), v.maxCodePoints(50)),
    short_description: v.string(),
    unit: v.pipe(v.string(), v.maxCodePoints(50)),
  }),
  v.metadata({ ref: 'Addon' }),
)

export type Addon = v.InferOutput<typeof AddonSchema>

export const AppEnumSchema = v.pipe(
  v.picklist(['android', 'ios', 'web']),
  v.metadata({ ref: 'AppEnum' }),
)

export type AppEnum = v.InferOutput<typeof AppEnumSchema>

export const AssigneeProximityEnumSchema = v.pipe(
  v.picklist(['away', 'near']),
  v.metadata({ ref: 'AssigneeProximityEnum' }),
)

export type AssigneeProximityEnum = v.InferOutput<typeof AssigneeProximityEnumSchema>

export const AuthTokenSchema = v.pipe(
  v.object({
    password: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    token: v.pipe(v.string(), v.metadata({ readOnly: true })),
    username: v.pipe(v.string(), v.metadata({ writeOnly: true })),
  }),
  v.metadata({ ref: 'AuthToken' }),
)

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>

export const AuthenticatedUserCreateSchema = v.pipe(
  v.object({
    address: v.optional(NestedAddressSchema),
    display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    email: v.pipe(v.string(), v.email()),
    first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
    password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
    phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'AuthenticatedUserCreate' }),
)

export type AuthenticatedUserCreate = v.InferOutput<typeof AuthenticatedUserCreateSchema>

export const AuthenticatedUserUpdateSchema = v.pipe(
  v.object({
    address: v.optional(NestedAddressSchema),
    display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    email: v.pipe(v.string(), v.email()),
    first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
    phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'AuthenticatedUserUpdate' }),
)

export type AuthenticatedUserUpdate = v.InferOutput<typeof AuthenticatedUserUpdateSchema>

export const BraintreeCustomerSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    braintree_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(36)))),
    company: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    payment_method_nonce: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
    phone: v.optional(v.pipe(v.string(), v.maxCodePoints(14))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    vat: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    website: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  }),
  v.metadata({ ref: 'BraintreeCustomer' }),
)

export type BraintreeCustomer = v.InferOutput<typeof BraintreeCustomerSchema>

export const BraintreeTransactionSchema = v.pipe(
  v.object({
    amount: v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    currency: v.optional(v.pipe(v.string(), v.maxCodePoints(3))),
    customer: v.pipe(v.string(), v.url()),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    invoice: v.pipe(v.string(), v.url()),
    response: v.pipe(v.string(), v.metadata({ readOnly: true })),
    status: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    type: v.optional(v.pipe(v.string(), v.maxCodePoints(6))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'BraintreeTransaction' }),
)

export type BraintreeTransaction = v.InferOutput<typeof BraintreeTransactionSchema>

export const ClientSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    archived: v.optional(v.boolean()),
    contact_addresses: v.pipe(
      v.array(v.record(v.string(), v.any())),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.maxCodePoints(200)),
    slug: v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Client' }),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const ClientRoleSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    client: v.pipe(v.string(), v.url()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Designates whether this Client Role should be treated as active.'),
      ),
    ),
    is_manager: v.optional(v.boolean()),
    phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    user: v.pipe(v.string(), v.url()),
  }),
  v.metadata({ ref: 'ClientRole' }),
)

export type ClientRole = v.InferOutput<typeof ClientRoleSchema>

export const ConfigurationDefaultsSchema = v.pipe(
  v.object({ distance_units: v.string(), task_duration: v.object({}) }),
  v.metadata({ ref: 'ConfigurationDefaults' }),
)

export type ConfigurationDefaults = v.InferOutput<typeof ConfigurationDefaultsSchema>

export const LevelEnumSchema = v.pipe(
  v.picklist(['danger', 'warning', 'success']),
  v.metadata({ ref: 'LevelEnum' }),
)

export type LevelEnum = v.InferOutput<typeof LevelEnumSchema>

export const ConfigurationNotificationSchema = v.pipe(
  v.object({
    level: LevelEnumSchema,
    message: v.string(),
    open_in_new_window: v.optional(v.boolean(), false),
    persist: v.optional(v.boolean(), false),
    url: v.nullable(v.pipe(v.string(), v.url())),
  }),
  v.metadata({ ref: 'ConfigurationNotification' }),
)

export type ConfigurationNotification = v.InferOutput<typeof ConfigurationNotificationSchema>

export const ConfigurationSettingsSchema = v.pipe(
  v.object({
    date_format: v.string(),
    task_command_queue_limit: v.object({}),
    time_format: v.string(),
  }),
  v.metadata({ ref: 'ConfigurationSettings' }),
)

export type ConfigurationSettings = v.InferOutput<typeof ConfigurationSettingsSchema>

export const ReadableUserSchema = v.pipe(
  v.object({
    display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    email: v.pipe(v.string(), v.email()),
    first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    intercom_hash: v.pipe(v.string(), v.metadata({ readOnly: true })),
    last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
    phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    signature_image: v.optional(v.pipe(v.string(), v.url())),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'ReadableUser' }),
)

export type ReadableUser = v.InferOutput<typeof ReadableUserSchema>

export const ConfigurationSerializerV2Schema = v.pipe(
  v.object({
    account: v.pipe(AccountSchema, v.metadata({ readOnly: true })),
    app: v.pipe(AppEnumSchema, v.metadata({ readOnly: true })),
    auth: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    billing: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    defaults: v.pipe(ConfigurationDefaultsSchema, v.metadata({ readOnly: true })),
    features: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    is_client_role: v.optional(v.boolean(), false),
    is_staff: v.optional(v.boolean(), false),
    legacy_views: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    location: v.pipe(LocationSchema, v.metadata({ readOnly: true })),
    notifications: v.pipe(v.array(ConfigurationNotificationSchema), v.metadata({ readOnly: true })),
    permissions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    settings: v.pipe(ConfigurationSettingsSchema, v.metadata({ readOnly: true })),
    templates: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    tracking: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    user: v.pipe(ReadableUserSchema, v.metadata({ readOnly: true })),
    version: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'ConfigurationSerializerV2' }),
)

export type ConfigurationSerializerV2 = v.InferOutput<typeof ConfigurationSerializerV2Schema>

export const NestedContactSchema = v.pipe(
  v.partial(
    v.object({
      company: v.pipe(v.string(), v.maxCodePoints(200)),
      emails: v.array(v.pipe(v.string(), v.maxCodePoints(100))),
      name: v.pipe(v.string(), v.maxCodePoints(200)),
      notes: v.string(),
      phones: v.array(v.pipe(v.string(), v.maxCodePoints(100))),
    }),
  ),
  v.metadata({ ref: 'NestedContact' }),
)

export type NestedContact = v.InferOutput<typeof NestedContactSchema>

export const ContactAddressSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    address: NestedAddressSchema,
    client: v.optional(v.pipe(v.string(), v.url())),
    contact: NestedContactSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_orderer: v.optional(v.boolean()),
    is_receiver: v.optional(v.boolean()),
    source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'ContactAddress' }),
)

export type ContactAddress = v.InferOutput<typeof ContactAddressSchema>

export const TasksBackgroundImportStateEnumSchema = v.pipe(
  v.picklist(['pending', 'started', 'completed', 'failed']),
  v.metadata({ ref: 'TasksBackgroundImportStateEnum' }),
)

export type TasksBackgroundImportStateEnum = v.InferOutput<
  typeof TasksBackgroundImportStateEnumSchema
>

export const ContactAddressBackgroundImportSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    celery_task_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
    completed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    contact_addresses_created: v.pipe(
      v.array(v.pipe(v.string(), v.url())),
      v.metadata({ readOnly: true }),
    ),
    contact_addresses_data: v.pipe(
      v.array(v.record(v.string(), v.any())),
      v.metadata({ writeOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    errors: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    failed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    started_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(TasksBackgroundImportStateEnumSchema, v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'ContactAddressBackgroundImport' }),
)

export type ContactAddressBackgroundImport = v.InferOutput<
  typeof ContactAddressBackgroundImportSchema
>

export const ContactAddressExportSchema = v.pipe(
  v.object({
    account__name: v.optional(v.string(), ''),
    address__apartment_number: v.optional(v.string(), ''),
    address__city: v.optional(v.string(), ''),
    address__country: v.optional(v.string(), ''),
    address__country_code: v.optional(v.string(), ''),
    address__formatted_address: v.optional(v.string(), ''),
    address__google_place_id: v.optional(v.string(), ''),
    address__house_number: v.optional(v.string(), ''),
    address__location: LocationSchema,
    address__point_of_interest: v.optional(v.string(), ''),
    address__postal_code: v.optional(v.string(), ''),
    address__raw_address: v.optional(v.string(), ''),
    address__state: v.optional(v.string(), ''),
    address__street: v.optional(v.string(), ''),
    contact__company: v.optional(v.string(), ''),
    contact__emails: v.optional(v.array(v.optional(v.string(), ''))),
    contact__name: v.optional(v.string(), ''),
    contact__notes: v.optional(v.string(), ''),
    contact__phones: v.optional(v.array(v.optional(v.string(), ''))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_orderer: v.optional(v.boolean()),
    is_receiver: v.optional(v.boolean()),
    source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'ContactAddressExport' }),
)

export type ContactAddressExport = v.InferOutput<typeof ContactAddressExportSchema>

export const OrderSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    auto_assign: v.optional(v.boolean()),
    client: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    tasks: v.array(v.pipe(v.string(), v.url())),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const TaskMetadataSchema = v.pipe(
  v.object({
    accepted_distance: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
    accepted_duration: v.optional(v.nullable(v.object({}))),
    active_distance: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
    active_duration: v.optional(v.nullable(v.object({}))),
    assigned_distance: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
    assigned_duration: v.optional(v.nullable(v.object({}))),
    cancelled_distance: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
    cancelled_duration: v.optional(v.nullable(v.object({}))),
    completed_distance: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
    completed_duration: v.optional(v.nullable(v.object({}))),
    documents_count: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    ),
    events_count: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    ),
    failed_distance: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
    failed_duration: v.optional(v.nullable(v.object({}))),
    forms_completed_count: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    ),
    forms_count: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_accepted_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    last_active_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    last_assigned_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    last_cancelled_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    last_completed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    last_failed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    last_task_event_notes: v.optional(v.string()),
    last_transit_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    last_unassigned_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    signatures_count: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    ),
    task: v.pipe(v.string(), v.url()),
    task_event_notes_count: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    ),
    transit_distance: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
    transit_duration: v.optional(v.nullable(v.object({}))),
    unassigned_distance: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
    unassigned_duration: v.optional(v.nullable(v.object({}))),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TaskMetadata' }),
)

export type TaskMetadata = v.InferOutput<typeof TaskMetadataSchema>

export const TaskCategoryEnumSchema = v.pipe(
  v.picklist(['assignment', 'pick_up', 'drop_off', 'warehouse']),
  v.metadata({ ref: 'TaskCategoryEnum' }),
)

export type TaskCategoryEnum = v.InferOutput<typeof TaskCategoryEnumSchema>

export const LegacyNestedContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        company: v.pipe(v.string(), v.maxCodePoints(200)),
        email: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        emails: v.array(v.pipe(v.string(), v.maxCodePoints(100))),
        name: v.pipe(v.string(), v.maxCodePoints(200)),
        notes: v.string(),
        phone: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        phones: v.array(v.pipe(v.string(), v.maxCodePoints(100))),
      }),
    ),
    v.description(
      'Support depreciated fields phone and email\n\nwrite to new fields phones[0] and emails[0]',
    ),
  ),
  v.metadata({ ref: 'LegacyNestedContact' }),
)

export type LegacyNestedContact = v.InferOutput<typeof LegacyNestedContactSchema>

export const TaskStateEnumSchema = v.pipe(
  v.picklist([
    'unassigned',
    'assigned',
    'accepted',
    'transit',
    'active',
    'completed',
    'failed',
    'cancelled',
  ]),
  v.metadata({ ref: 'TaskStateEnum' }),
)

export type TaskStateEnum = v.InferOutput<typeof TaskStateEnumSchema>

export const LegacyTaskSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    address: NestedAddressSchema,
    assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
    auto_assign: v.optional(v.boolean()),
    cancelled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    category: v.optional(TaskCategoryEnumSchema),
    complete_after: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    complete_before: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    completed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    contact: v.optional(LegacyNestedContactSchema),
    counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    description: v.optional(v.string()),
    documents: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    duration: v.optional(v.nullable(v.object({}))),
    events: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    is_full_load: v.optional(v.boolean()),
    issues: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
    metafields: v.optional(v.record(v.string(), v.any())),
    order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    order_reference: v.pipe(v.string(), v.metadata({ readOnly: true })),
    orderer: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)))),
    priority: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    receiver: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    scheduled_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    signatures: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    size: v.optional(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    ),
    state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'LegacyTask' }),
)

export type LegacyTask = v.InferOutput<typeof LegacyTaskSchema>

export const TimeLocationStateEnumSchema = v.pipe(
  v.picklist(['unknown', 'stopped', 'moving']),
  v.metadata({ ref: 'TimeLocationStateEnum' }),
)

export type TimeLocationStateEnum = v.InferOutput<typeof TimeLocationStateEnumSchema>

export const WorkerFeatureSchema = v.pipe(
  v.pipe(
    v.object({
      accuracy: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      altitude: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      battery_level: v.optional(
        v.nullable(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      heading: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      location: LocationSchema,
      model: v.pipe(v.string(), v.metadata({ readOnly: true })),
      source: v.pipe(v.string(), v.metadata({ readOnly: true })),
      speed: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      state: v.optional(TimeLocationStateEnumSchema),
      time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      time_location: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      user_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
    v.description(
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    ),
  ),
  v.metadata({ ref: 'WorkerFeature' }),
)

export type WorkerFeature = v.InferOutput<typeof WorkerFeatureSchema>

export const DashboardSceneSchema = v.pipe(
  v.object({
    assigned_task_counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    orders: v.array(OrderSchema),
    task_metadatas: v.array(TaskMetadataSchema),
    tasks: v.array(LegacyTaskSchema),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    worker_features: v.array(WorkerFeatureSchema),
    workers: v.array(AccountUserSchema),
  }),
  v.metadata({ ref: 'DashboardScene' }),
)

export type DashboardScene = v.InferOutput<typeof DashboardSceneSchema>

export const DeviceSchema = v.pipe(
  v.object({
    battery_level: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    ),
    brand: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    build_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    device_country: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(2)))),
    device_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    device_locale: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    free_disk_storage: v.optional(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775808n),
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    ios_app_tracking_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    is_charging: v.optional(v.nullable(v.boolean())),
    location_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    manufacturer: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    model: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    motion_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    notification_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    readable_version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    system_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    system_version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    timezone: v.optional(v.union([TimezoneEnumSchema, BlankEnumSchema])),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    user: v.pipe(v.string(), v.url()),
    version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
  }),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const SourceEnumSchema = v.pipe(
  v.picklist(['web', 'mobile', 'integration']),
  v.metadata({ ref: 'SourceEnum' }),
)

export type SourceEnum = v.InferOutput<typeof SourceEnumSchema>

export const NullEnumSchema = v.pipe(v.null(), v.metadata({ ref: 'NullEnum' }))

export type NullEnum = v.InferOutput<typeof NullEnumSchema>

export const DocumentSchema = v.pipe(
  v.object({
    account: v.optional(v.pipe(v.string(), v.url())),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    description: v.optional(v.string()),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    file: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    file_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    file_upload: v.optional(
      v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    mimetype: v.pipe(v.string(), v.metadata({ readOnly: true })),
    order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    source: v.optional(v.nullable(v.union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]))),
    task: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    thumbnail: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    visible_to_client: v.optional(v.boolean()),
    visible_to_worker: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentDeleteActionSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    documents: v.array(v.pipe(v.string(), v.url())),
  }),
  v.metadata({ ref: 'DocumentDeleteAction' }),
)

export type DocumentDeleteAction = v.InferOutput<typeof DocumentDeleteActionSchema>

export const EmailStateEnumSchema = v.pipe(
  v.picklist(['queued', 'over_quota', 'sent', 'failed', 'received']),
  v.metadata({ ref: 'EmailStateEnum' }),
)

export type EmailStateEnum = v.InferOutput<typeof EmailStateEnumSchema>

export const EmailSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
    failed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    from_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    message: v.string(),
    notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    received_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    reply_to_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    sent_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
    subject: v.pipe(v.string(), v.maxCodePoints(250)),
    to_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const EventEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EventEnum' }),
)

export type EventEnum = v.InferOutput<typeof EventEnumSchema>

export const ExportModelEnumSchema = v.pipe(
  v.literal('tasks'),
  v.metadata({ ref: 'ExportModelEnum' }),
)

export type ExportModelEnum = v.InferOutput<typeof ExportModelEnumSchema>

export const FormatEnumSchema = v.pipe(
  v.picklist(['json', 'xlsx']),
  v.metadata({ ref: 'FormatEnum' }),
)

export type FormatEnum = v.InferOutput<typeof FormatEnumSchema>

export const ExportSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    export_model: ExportModelEnumSchema,
    field_names: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
    format: FormatEnumSchema,
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    link: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Export' }),
)

export type Export = v.InferOutput<typeof ExportSchema>

export const FieldEnumSchema = v.pipe(
  v.picklist(['state', 'assignee_proximity']),
  v.metadata({ ref: 'FieldEnum' }),
)

export type FieldEnum = v.InferOutput<typeof FieldEnumSchema>

export const FormRuleSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_active: v.optional(v.boolean()),
    name: v.pipe(v.string(), v.maxCodePoints(50)),
    pdf_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
    rules: v.record(v.string(), v.any()),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    view_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
  }),
  v.metadata({ ref: 'FormRule' }),
)

export type FormRule = v.InferOutput<typeof FormRuleSchema>

export const ImportMappingLineSchema = v.pipe(
  v.object({
    format: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(200)))),
    from_field: v.pipe(v.string(), v.maxCodePoints(100)),
    to_field: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  }),
  v.metadata({ ref: 'ImportMappingLine' }),
)

export type ImportMappingLine = v.InferOutput<typeof ImportMappingLineSchema>

export const ImportMappingSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    field_names: v.pipe(v.array(v.string()), v.metadata({ writeOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    lines: v.array(ImportMappingLineSchema),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'ImportMapping' }),
)

export type ImportMapping = v.InferOutput<typeof ImportMappingSchema>

export const IntegrationRequestSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.maxCodePoints(200)),
    notes: v.optional(v.string()),
    user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'IntegrationRequest' }),
)

export type IntegrationRequest = v.InferOutput<typeof IntegrationRequestSchema>

export const InvoiceAccountSchema = v.pipe(
  v.object({
    billing_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    billing_reference: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    billing_vat: v.optional(v.boolean()),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.maxCodePoints(100)),
    registry_code: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    slug: v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
    vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
  }),
  v.metadata({ ref: 'InvoiceAccount' }),
)

export type InvoiceAccount = v.InferOutput<typeof InvoiceAccountSchema>

export const InvoiceBillingMethodEnumSchema = v.pipe(
  v.picklist(['braintree', 'invoice', 'stripe']),
  v.metadata({ ref: 'InvoiceBillingMethodEnum' }),
)

export type InvoiceBillingMethodEnum = v.InferOutput<typeof InvoiceBillingMethodEnumSchema>

export const InvoiceItemSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    invoice: v.pipe(v.string(), v.url()),
    name: v.pipe(v.string(), v.maxCodePoints(200)),
    quantity: v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,4})?$/)),
    total: v.pipe(
      v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
      v.metadata({ readOnly: true }),
    ),
    unit: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    unit_price: v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'InvoiceItem' }),
)

export type InvoiceItem = v.InferOutput<typeof InvoiceItemSchema>

export const InvoiceStateEnumSchema = v.pipe(
  v.picklist(['draft', 'confirmed', 'overdue', 'paid', 'cancelled']),
  v.metadata({ ref: 'InvoiceStateEnum' }),
)

export type InvoiceStateEnum = v.InferOutput<typeof InvoiceStateEnumSchema>

export const InvoiceSchema = v.pipe(
  v.object({
    account: v.pipe(InvoiceAccountSchema, v.metadata({ readOnly: true })),
    billing_method: v.pipe(InvoiceBillingMethodEnumSchema, v.metadata({ readOnly: true })),
    confirmed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    confirmed_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    currency: v.pipe(v.string(), v.metadata({ readOnly: true })),
    due_date: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    items: v.pipe(v.array(InvoiceItemSchema), v.metadata({ readOnly: true })),
    paid_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    period: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Indicates what period the price was calculated for'),
      v.metadata({ readOnly: true }),
    ),
    pricing: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(InvoiceStateEnumSchema, v.metadata({ readOnly: true })),
    total_no_vat: v.pipe(
      v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
      v.metadata({ readOnly: true }),
    ),
    total_vat: v.pipe(
      v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
      v.metadata({ readOnly: true }),
    ),
    total_with_vat: v.pipe(
      v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
      v.metadata({ readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    vat: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Invoice' }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const ValueTypeEnumSchema = v.pipe(
  v.picklist(['string', 'integer', 'decimal', 'choice']),
  v.metadata({ ref: 'ValueTypeEnum' }),
)

export type ValueTypeEnum = v.InferOutput<typeof ValueTypeEnumSchema>

export const MetafieldSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    choices: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
    choices_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    field_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_editable: v.optional(v.pipe(v.boolean(), v.description('Editable by manager'))),
    is_editable_assignee: v.optional(v.pipe(v.boolean(), v.description('Editable by assignee'))),
    is_persistent: v.optional(
      v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
    ),
    is_required: v.optional(v.boolean()),
    is_searchable: v.optional(v.boolean()),
    key: v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
    label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
      'gsmtasks',
    ),
    ordering: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    show_in_detail_view: v.optional(v.boolean()),
    show_in_list_view: v.optional(v.boolean()),
    show_in_mobile_app: v.optional(v.boolean()),
    show_in_pod: v.optional(v.boolean()),
    show_when_task_type_assignment: v.optional(v.boolean()),
    show_when_task_type_drop_off: v.optional(v.boolean()),
    show_when_task_type_pick_up: v.optional(v.boolean()),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    value_type: v.optional(ValueTypeEnumSchema),
  }),
  v.metadata({ ref: 'Metafield' }),
)

export type Metafield = v.InferOutput<typeof MetafieldSchema>

export const MethodEnumSchema = v.pipe(
  v.picklist(['app', 'email', 'sms']),
  v.metadata({ ref: 'MethodEnum' }),
)

export type MethodEnum = v.InferOutput<typeof MethodEnumSchema>

export const ModeEnumSchema = v.pipe(
  v.picklist(['online', 'offline']),
  v.metadata({ ref: 'ModeEnum' }),
)

export type ModeEnum = v.InferOutput<typeof ModeEnumSchema>

export const RecipientEnumSchema = v.pipe(
  v.picklist(['account', 'assignee', 'orderer', 'contact', 'client']),
  v.metadata({ ref: 'RecipientEnum' }),
)

export type RecipientEnum = v.InferOutput<typeof RecipientEnumSchema>

export const NotificationSchema = v.pipe(
  v.object({
    add_tracking_link: v.optional(v.boolean()),
    assignee_proximity: v.optional(
      v.nullable(v.union([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema])),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    emails: v.optional(v.nullable(v.array(v.pipe(v.string(), v.email())))),
    event: v.optional(v.nullable(v.union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    message: v.optional(v.string()),
    method: v.pipe(MethodEnumSchema, v.metadata({ readOnly: true })),
    phones: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
    recipient: v.optional(
      v.nullable(v.union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
    ),
    sent_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    sms_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    state: v.optional(v.nullable(v.union([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema]))),
    task: v.pipe(v.string(), v.url()),
    template: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    via_app: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    via_email: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    via_sms: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationTemplateSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    email_reply_to: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
    event: v.optional(v.union([EventEnumSchema, BlankEnumSchema])),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_active: v.optional(v.boolean()),
    message: v.string(),
    name: v.pipe(v.string(), v.maxCodePoints(100)),
    phones: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
    recipient: v.optional(
      v.nullable(v.union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
    ),
    scheduled_time_change: v.optional(v.boolean()),
    state: v.optional(v.union([TaskStateEnumSchema, BlankEnumSchema])),
    task_category: v.optional(
      v.nullable(v.union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    via_app: v.optional(v.boolean()),
    via_email: v.optional(v.boolean()),
    via_sms: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'NotificationTemplate' }),
)

export type NotificationTemplate = v.InferOutput<typeof NotificationTemplateSchema>

export const OnDutySchema = v.pipe(
  v.object({ account: v.pipe(v.string(), v.url()) }),
  v.metadata({ ref: 'OnDuty' }),
)

export type OnDuty = v.InferOutput<typeof OnDutySchema>

export const PublicUserSchema = v.pipe(
  v.object({
    display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    email: v.pipe(v.string(), v.email()),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'PublicUser' }),
)

export type PublicUser = v.InferOutput<typeof PublicUserSchema>

export const OrderListSceneSchema = v.pipe(
  v.object({
    assignees: v.array(PublicUserSchema),
    clients: v.array(ClientSchema),
    orders: v.array(OrderSchema),
    tasks: v.array(LegacyTaskSchema),
  }),
  v.metadata({ ref: 'OrderListScene' }),
)

export type OrderListScene = v.InferOutput<typeof OrderListSceneSchema>

export const TaskSerializerV2Schema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    address: v.optional(NestedAddressSchema),
    assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
    auto_assign: v.optional(v.boolean()),
    barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
    cancelled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    category: v.optional(TaskCategoryEnumSchema),
    complete_after: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    complete_before: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    completed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    contact: v.optional(NestedContactSchema),
    contact_address: v.optional(
      v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
    ),
    contact_address_external_id: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
    ),
    counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    description: v.optional(v.string()),
    documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
    duration: v.optional(v.nullable(v.object({}))),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    issues: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
    metafields: v.optional(v.record(v.string(), v.any())),
    order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    orderer: v.optional(
      v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
    ),
    orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)))),
    priority: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    scheduled_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
    size: v.optional(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    ),
    state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
    trackers: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TaskSerializerV2' }),
)

export type TaskSerializerV2 = v.InferOutput<typeof TaskSerializerV2Schema>

export const OrderSerializerV2Schema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    auto_assign: v.optional(v.boolean()),
    client: v.optional(v.pipe(v.string(), v.url())),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    description: v.optional(v.string()),
    documents: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    orderer: v.optional(NestedContactSchema),
    reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    tasks: v.optional(v.array(v.pipe(v.string(), v.url()))),
    tasks_data: v.optional(
      v.pipe(v.array(TaskSerializerV2Schema), v.metadata({ writeOnly: true })),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'OrderSerializerV2' }),
)

export type OrderSerializerV2 = v.InferOutput<typeof OrderSerializerV2Schema>

export const PaginatedAccountListSchema = v.pipe(
  v.array(AccountSchema),
  v.metadata({ ref: 'PaginatedAccountList' }),
)

export type PaginatedAccountList = v.InferOutput<typeof PaginatedAccountListSchema>

export const PaginatedAccountRoleListSchema = v.pipe(
  v.array(AccountRoleSchema),
  v.metadata({ ref: 'PaginatedAccountRoleList' }),
)

export type PaginatedAccountRoleList = v.InferOutput<typeof PaginatedAccountRoleListSchema>

export const PaginatedAddonListSchema = v.pipe(
  v.array(AddonSchema),
  v.metadata({ ref: 'PaginatedAddonList' }),
)

export type PaginatedAddonList = v.InferOutput<typeof PaginatedAddonListSchema>

export const PaginatedBraintreeCustomerListSchema = v.pipe(
  v.array(BraintreeCustomerSchema),
  v.metadata({ ref: 'PaginatedBraintreeCustomerList' }),
)

export type PaginatedBraintreeCustomerList = v.InferOutput<
  typeof PaginatedBraintreeCustomerListSchema
>

export const PaginatedBraintreeTransactionListSchema = v.pipe(
  v.array(BraintreeTransactionSchema),
  v.metadata({ ref: 'PaginatedBraintreeTransactionList' }),
)

export type PaginatedBraintreeTransactionList = v.InferOutput<
  typeof PaginatedBraintreeTransactionListSchema
>

export const PaginatedClientListSchema = v.pipe(
  v.array(ClientSchema),
  v.metadata({ ref: 'PaginatedClientList' }),
)

export type PaginatedClientList = v.InferOutput<typeof PaginatedClientListSchema>

export const PaginatedClientRoleListSchema = v.pipe(
  v.array(ClientRoleSchema),
  v.metadata({ ref: 'PaginatedClientRoleList' }),
)

export type PaginatedClientRoleList = v.InferOutput<typeof PaginatedClientRoleListSchema>

export const PaginatedConfigurationSerializerV2ListSchema = v.pipe(
  v.array(ConfigurationSerializerV2Schema),
  v.metadata({ ref: 'PaginatedConfigurationSerializerV2List' }),
)

export type PaginatedConfigurationSerializerV2List = v.InferOutput<
  typeof PaginatedConfigurationSerializerV2ListSchema
>

export const PaginatedContactAddressBackgroundImportListSchema = v.pipe(
  v.array(ContactAddressBackgroundImportSchema),
  v.metadata({ ref: 'PaginatedContactAddressBackgroundImportList' }),
)

export type PaginatedContactAddressBackgroundImportList = v.InferOutput<
  typeof PaginatedContactAddressBackgroundImportListSchema
>

export const PaginatedContactAddressExportListSchema = v.pipe(
  v.array(ContactAddressExportSchema),
  v.metadata({ ref: 'PaginatedContactAddressExportList' }),
)

export type PaginatedContactAddressExportList = v.InferOutput<
  typeof PaginatedContactAddressExportListSchema
>

export const PaginatedContactAddressListSchema = v.pipe(
  v.array(ContactAddressSchema),
  v.metadata({ ref: 'PaginatedContactAddressList' }),
)

export type PaginatedContactAddressList = v.InferOutput<typeof PaginatedContactAddressListSchema>

export const PaginatedDashboardSceneListSchema = v.pipe(
  v.array(DashboardSceneSchema),
  v.metadata({ ref: 'PaginatedDashboardSceneList' }),
)

export type PaginatedDashboardSceneList = v.InferOutput<typeof PaginatedDashboardSceneListSchema>

export const PaginatedDeviceListSchema = v.pipe(
  v.array(DeviceSchema),
  v.metadata({ ref: 'PaginatedDeviceList' }),
)

export type PaginatedDeviceList = v.InferOutput<typeof PaginatedDeviceListSchema>

export const PaginatedDocumentListSchema = v.pipe(
  v.array(DocumentSchema),
  v.metadata({ ref: 'PaginatedDocumentList' }),
)

export type PaginatedDocumentList = v.InferOutput<typeof PaginatedDocumentListSchema>

export const PaginatedEmailListSchema = v.pipe(
  v.array(EmailSchema),
  v.metadata({ ref: 'PaginatedEmailList' }),
)

export type PaginatedEmailList = v.InferOutput<typeof PaginatedEmailListSchema>

export const PaginatedExportListSchema = v.pipe(
  v.array(ExportSchema),
  v.metadata({ ref: 'PaginatedExportList' }),
)

export type PaginatedExportList = v.InferOutput<typeof PaginatedExportListSchema>

export const PaginatedFormRuleListSchema = v.pipe(
  v.array(FormRuleSchema),
  v.metadata({ ref: 'PaginatedFormRuleList' }),
)

export type PaginatedFormRuleList = v.InferOutput<typeof PaginatedFormRuleListSchema>

export const PaginatedImportMappingListSchema = v.pipe(
  v.array(ImportMappingSchema),
  v.metadata({ ref: 'PaginatedImportMappingList' }),
)

export type PaginatedImportMappingList = v.InferOutput<typeof PaginatedImportMappingListSchema>

export const PaginatedInvoiceListSchema = v.pipe(
  v.array(InvoiceSchema),
  v.metadata({ ref: 'PaginatedInvoiceList' }),
)

export type PaginatedInvoiceList = v.InferOutput<typeof PaginatedInvoiceListSchema>

export const PaginatedMetafieldListSchema = v.pipe(
  v.array(MetafieldSchema),
  v.metadata({ ref: 'PaginatedMetafieldList' }),
)

export type PaginatedMetafieldList = v.InferOutput<typeof PaginatedMetafieldListSchema>

export const PaginatedNotificationListSchema = v.pipe(
  v.array(NotificationSchema),
  v.metadata({ ref: 'PaginatedNotificationList' }),
)

export type PaginatedNotificationList = v.InferOutput<typeof PaginatedNotificationListSchema>

export const PaginatedNotificationTemplateListSchema = v.pipe(
  v.array(NotificationTemplateSchema),
  v.metadata({ ref: 'PaginatedNotificationTemplateList' }),
)

export type PaginatedNotificationTemplateList = v.InferOutput<
  typeof PaginatedNotificationTemplateListSchema
>

export const PaginatedOrderListSceneListSchema = v.pipe(
  v.array(OrderListSceneSchema),
  v.metadata({ ref: 'PaginatedOrderListSceneList' }),
)

export type PaginatedOrderListSceneList = v.InferOutput<typeof PaginatedOrderListSceneListSchema>

export const PaginatedOrderSerializerV2ListSchema = v.pipe(
  v.array(OrderSerializerV2Schema),
  v.metadata({ ref: 'PaginatedOrderSerializerV2List' }),
)

export type PaginatedOrderSerializerV2List = v.InferOutput<
  typeof PaginatedOrderSerializerV2ListSchema
>

export const PushNotificationStateEnumSchema = v.pipe(
  v.picklist(['queued', 'pending', 'failed', 'sent']),
  v.metadata({ ref: 'PushNotificationStateEnum' }),
)

export type PushNotificationStateEnum = v.InferOutput<typeof PushNotificationStateEnumSchema>

export const PushNotificationSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    error: v.optional(v.nullable(v.string())),
    event: v.optional(v.nullable(v.union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]))),
    external_id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    failed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    message: v.string(),
    notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    pending_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    recipient: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    sent_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(PushNotificationStateEnumSchema, v.metadata({ readOnly: true })),
    subject: v.optional(v.string()),
    task: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'PushNotification' }),
)

export type PushNotification = v.InferOutput<typeof PushNotificationSchema>

export const PaginatedPushNotificationListSchema = v.pipe(
  v.array(PushNotificationSchema),
  v.metadata({ ref: 'PaginatedPushNotificationList' }),
)

export type PaginatedPushNotificationList = v.InferOutput<
  typeof PaginatedPushNotificationListSchema
>

export const RecurrenceSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_active: v.optional(v.boolean(), true),
    last_recurred_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_scheduled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    next_scheduled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    order: v.pipe(v.string(), v.url()),
    rrule: v.string(),
    tasks_data: v.optional(v.record(v.string(), v.any())),
    timezone: v.optional(TimezoneEnumSchema),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Recurrence' }),
)

export type Recurrence = v.InferOutput<typeof RecurrenceSchema>

export const PaginatedRecurrenceListSchema = v.pipe(
  v.array(RecurrenceSchema),
  v.metadata({ ref: 'PaginatedRecurrenceList' }),
)

export type PaginatedRecurrenceList = v.InferOutput<typeof PaginatedRecurrenceListSchema>

export const TaskSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    address: NestedAddressSchema,
    assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
    auto_assign: v.optional(v.boolean()),
    cancelled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    category: v.optional(TaskCategoryEnumSchema),
    complete_after: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    complete_before: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    completed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    contact: v.optional(NestedContactSchema),
    counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    description: v.optional(v.string()),
    documents: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    duration: v.optional(v.nullable(v.object({}))),
    events: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    is_full_load: v.optional(v.boolean()),
    issues: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
    metafields: v.optional(v.record(v.string(), v.any())),
    order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    order_reference: v.pipe(v.string(), v.metadata({ readOnly: true })),
    orderer: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)))),
    priority: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    receiver: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    scheduled_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    signatures: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    size: v.optional(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    ),
    state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Task' }),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const RecurrenceListSceneSchema = v.pipe(
  v.object({
    assignees: v.array(ReadableUserSchema),
    clients: v.array(ClientSchema),
    orders: v.array(OrderSchema),
    recurrences: v.array(RecurrenceSchema),
    tasks: v.array(TaskSchema),
  }),
  v.metadata({ ref: 'RecurrenceListScene' }),
)

export type RecurrenceListScene = v.InferOutput<typeof RecurrenceListSceneSchema>

export const PaginatedRecurrenceListSceneListSchema = v.pipe(
  v.array(RecurrenceListSceneSchema),
  v.metadata({ ref: 'PaginatedRecurrenceListSceneList' }),
)

export type PaginatedRecurrenceListSceneList = v.InferOutput<
  typeof PaginatedRecurrenceListSceneListSchema
>

export const ReviewSchema = v.pipe(
  v.object({
    comment: v.optional(v.string()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_assignee: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    last_task: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    rating: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
    tracker: v.pipe(v.string(), v.url()),
  }),
  v.metadata({ ref: 'Review' }),
)

export type Review = v.InferOutput<typeof ReviewSchema>

export const PaginatedReviewListSchema = v.pipe(
  v.array(ReviewSchema),
  v.metadata({ ref: 'PaginatedReviewList' }),
)

export type PaginatedReviewList = v.InferOutput<typeof PaginatedReviewListSchema>

export const RouteSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    assignee: v.optional(v.pipe(v.string(), v.url())),
    code: v.pipe(v.string(), v.maxCodePoints(100)),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    description: v.optional(v.string()),
    end_location: v.optional(v.nullable(LocationSchema)),
    end_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    start_location: v.optional(v.nullable(LocationSchema)),
    start_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Route' }),
)

export type Route = v.InferOutput<typeof RouteSchema>

export const PaginatedRouteListSchema = v.pipe(
  v.array(RouteSchema),
  v.metadata({ ref: 'PaginatedRouteList' }),
)

export type PaginatedRouteList = v.InferOutput<typeof PaginatedRouteListSchema>

export const RouteOptimizationSerializerV2StateEnumSchema = v.pipe(
  v.picklist(['pending', 'started', 'ready', 'completed', 'over_quota', 'failed']),
  v.metadata({ ref: 'RouteOptimizationSerializerV2StateEnum' }),
)

export type RouteOptimizationSerializerV2StateEnum = v.InferOutput<
  typeof RouteOptimizationSerializerV2StateEnumSchema
>

export const RouteOptimizationSerializerV2Schema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    assignees: v.array(v.pipe(v.string(), v.url())),
    commit: v.optional(v.boolean()),
    commited_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    completed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.optional(v.pipe(v.string(), v.url())),
    end_location: v.optional(v.nullable(LocationSchema)),
    errors: v.pipe(v.string(), v.metadata({ readOnly: true })),
    failed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    objective: v.optional(v.nullable(v.union([ObjectiveEnumSchema, NullEnumSchema]))),
    ready_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    scheduled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    start_location: v.optional(v.nullable(LocationSchema)),
    start_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    started_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(RouteOptimizationSerializerV2StateEnumSchema, v.metadata({ readOnly: true })),
    tasks: v.array(v.pipe(v.string(), v.url())),
    total_distance: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    total_duration: v.pipe(v.object({}), v.metadata({ readOnly: true })),
    unassign_not_optimal: v.optional(v.boolean()),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'RouteOptimizationSerializerV2' }),
)

export type RouteOptimizationSerializerV2 = v.InferOutput<
  typeof RouteOptimizationSerializerV2Schema
>

export const PaginatedRouteOptimizationSerializerV2ListSchema = v.pipe(
  v.array(RouteOptimizationSerializerV2Schema),
  v.metadata({ ref: 'PaginatedRouteOptimizationSerializerV2List' }),
)

export type PaginatedRouteOptimizationSerializerV2List = v.InferOutput<
  typeof PaginatedRouteOptimizationSerializerV2ListSchema
>

export const S3FileUploadSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      file: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      file_name: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.metadata({ writeOnly: true })),
      file_type: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.metadata({ writeOnly: true })),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      s3_signature: v.pipe(
        v.nullable(v.record(v.string(), v.any())),
        v.metadata({ readOnly: true }),
      ),
      source: v.optional(v.nullable(v.union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]))),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
    v.description(
      'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
    ),
  ),
  v.metadata({ ref: 'S3FileUpload' }),
)

export type S3FileUpload = v.InferOutput<typeof S3FileUploadSchema>

export const PaginatedS3FileUploadListSchema = v.pipe(
  v.array(S3FileUploadSchema),
  v.metadata({ ref: 'PaginatedS3FileUploadList' }),
)

export type PaginatedS3FileUploadList = v.InferOutput<typeof PaginatedS3FileUploadListSchema>

export const SMSSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    alphanumeric_sender_id: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    error: v.optional(v.nullable(v.string())),
    external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
    failed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    message: v.optional(v.nullable(v.string())),
    notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    phone: v.pipe(v.string(), v.maxCodePoints(128)),
    received_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    segments_count: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    sent_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'SMS' }),
)

export type SMS = v.InferOutput<typeof SMSSchema>

export const PaginatedSMSListSchema = v.pipe(
  v.array(SMSSchema),
  v.metadata({ ref: 'PaginatedSMSList' }),
)

export type PaginatedSMSList = v.InferOutput<typeof PaginatedSMSListSchema>

export const SignatureSchema = v.pipe(
  v.object({
    account: v.optional(v.pipe(v.string(), v.url())),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
    file: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    file_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    file_upload: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ writeOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    location: v.optional(v.nullable(LocationSchema)),
    mimetype: v.pipe(v.string(), v.metadata({ readOnly: true })),
    signer: NestedContactSchema,
    source: v.optional(v.nullable(v.union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]))),
    task: v.pipe(v.string(), v.url()),
    thumbnail: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Signature' }),
)

export type Signature = v.InferOutput<typeof SignatureSchema>

export const PaginatedSignatureListSchema = v.pipe(
  v.array(SignatureSchema),
  v.metadata({ ref: 'PaginatedSignatureList' }),
)

export type PaginatedSignatureList = v.InferOutput<typeof PaginatedSignatureListSchema>

export const StripePaymentStateEnumSchema = v.pipe(
  v.picklist(['draft', 'failed', 'saved', 'settled', 'rejected', 'retried', 'cancelled']),
  v.metadata({ ref: 'StripePaymentStateEnum' }),
)

export type StripePaymentStateEnum = v.InferOutput<typeof StripePaymentStateEnumSchema>

export const StripeStateEnumSchema = v.pipe(
  v.picklist([
    'requires_payment_method',
    'requires_confirmation',
    'requires_capture',
    'requires_action',
    'processing',
    'succeeded',
    'canceled',
  ]),
  v.metadata({ ref: 'StripeStateEnum' }),
)

export type StripeStateEnum = v.InferOutput<typeof StripeStateEnumSchema>

export const StripePaymentSchema = v.pipe(
  v.object({
    amount: v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
    billable_account: v.pipe(v.string(), v.url()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    currency: v.optional(v.pipe(v.string(), v.maxCodePoints(3))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    invoice: v.nullable(v.pipe(v.string(), v.url())),
    response: v.optional(v.nullable(v.string())),
    state: v.optional(StripePaymentStateEnumSchema),
    stripe_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(36)))),
    stripe_state: v.optional(v.nullable(v.union([StripeStateEnumSchema, NullEnumSchema]))),
    timestamp: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'StripePayment' }),
)

export type StripePayment = v.InferOutput<typeof StripePaymentSchema>

export const PaginatedStripePaymentListSchema = v.pipe(
  v.array(StripePaymentSchema),
  v.metadata({ ref: 'PaginatedStripePaymentList' }),
)

export type PaginatedStripePaymentList = v.InferOutput<typeof PaginatedStripePaymentListSchema>

export const TaskAddressFeatureSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.optional(TaskCategoryEnumSchema),
      formatted_address: v.pipe(v.string(), v.metadata({ readOnly: true })),
      geometry: LocationSchema,
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      model: v.pipe(v.string(), v.metadata({ readOnly: true })),
      state: v.optional(TaskStateEnumSchema),
      task: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
    v.description(
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    ),
  ),
  v.metadata({ ref: 'TaskAddressFeature' }),
)

export type TaskAddressFeature = v.InferOutput<typeof TaskAddressFeatureSchema>

export const PaginatedTaskAddressFeatureListSchema = v.pipe(
  v.array(TaskAddressFeatureSchema),
  v.metadata({ ref: 'PaginatedTaskAddressFeatureList' }),
)

export type PaginatedTaskAddressFeatureList = v.InferOutput<
  typeof PaginatedTaskAddressFeatureListSchema
>

export const TaskCommandStateEnumSchema = v.pipe(
  v.picklist(['pending', 'accepted', 'rejected']),
  v.metadata({ ref: 'TaskCommandStateEnum' }),
)

export type TaskCommandStateEnum = v.InferOutput<typeof TaskCommandStateEnumSchema>

export const TaskCommandTaskDataSchema = v.pipe(
  v.partial(
    v.object({
      address: NestedAddressSchema,
      metafields: v.record(v.string(), v.any()),
      position: v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)),
      scheduled_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TaskCommandTaskData' }),
)

export type TaskCommandTaskData = v.InferOutput<typeof TaskCommandTaskDataSchema>

export const TaskCommandSchema = v.pipe(
  v.object({
    accepted_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    account: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    action: ActionEnumSchema,
    assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    error_message: v.optional(v.string()),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    location: v.optional(v.nullable(LocationSchema)),
    notes: v.optional(v.pipe(v.string(), v.description('Task command notes'))),
    rejected_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    state: v.optional(TaskCommandStateEnumSchema),
    task: v.pipe(v.string(), v.url()),
    task_data: v.optional(TaskCommandTaskDataSchema),
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TaskCommand' }),
)

export type TaskCommand = v.InferOutput<typeof TaskCommandSchema>

export const PaginatedTaskCommandListSchema = v.pipe(
  v.array(TaskCommandSchema),
  v.metadata({ ref: 'PaginatedTaskCommandList' }),
)

export type PaginatedTaskCommandList = v.InferOutput<typeof PaginatedTaskCommandListSchema>

export const TaskEventTransitionStatesEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TaskEventTransitionStatesEnum' }),
)

export type TaskEventTransitionStatesEnum = v.InferOutput<
  typeof TaskEventTransitionStatesEnumSchema
>

export const TaskEventTaskSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    address: v.optional(NestedAddressSchema),
    assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
    auto_assign: v.optional(v.boolean()),
    barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
    cancelled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    category: v.optional(TaskCategoryEnumSchema),
    complete_after: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    complete_before: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    completed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    contact: v.optional(NestedContactSchema),
    contact_address: v.optional(
      v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
    ),
    contact_address_external_id: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    description: v.optional(v.string()),
    documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
    duration: v.optional(v.nullable(v.object({}))),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
    id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    issues: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
    metafields: v.optional(v.record(v.string(), v.any())),
    order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    orderer: v.optional(
      v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
    ),
    orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)))),
    priority: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    scheduled_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
    size: v.optional(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    ),
    state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
    trackers: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TaskEventTask' }),
)

export type TaskEventTask = v.InferOutput<typeof TaskEventTaskSchema>

export const TaskEventSerializerV2Schema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    assignee: v.pipe(v.string(), v.url()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    event: v.pipe(EventEnumSchema, v.metadata({ readOnly: true })),
    field: v.pipe(v.union([FieldEnumSchema, BlankEnumSchema]), v.metadata({ readOnly: true })),
    from_state: v.pipe(TaskEventTransitionStatesEnumSchema, v.metadata({ readOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    location: v.optional(v.nullable(LocationSchema)),
    notes: v.optional(v.pipe(v.string(), v.description('Event notes'))),
    task: TaskEventTaskSchema,
    task_command: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    to_state: v.pipe(TaskEventTransitionStatesEnumSchema, v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TaskEventSerializerV2' }),
)

export type TaskEventSerializerV2 = v.InferOutput<typeof TaskEventSerializerV2Schema>

export const PaginatedTaskEventSerializerV2ListSchema = v.pipe(
  v.array(TaskEventSerializerV2Schema),
  v.metadata({ ref: 'PaginatedTaskEventSerializerV2List' }),
)

export type PaginatedTaskEventSerializerV2List = v.InferOutput<
  typeof PaginatedTaskEventSerializerV2ListSchema
>

export const TaskEventTrackSchema = v.pipe(
  v.pipe(
    v.object({
      assignee: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      event: v.pipe(EventEnumSchema, v.metadata({ readOnly: true })),
      from_state: v.pipe(TaskEventTransitionStatesEnumSchema, v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      model: v.pipe(v.string(), v.metadata({ readOnly: true })),
      notes: v.optional(v.pipe(v.string(), v.description('Event notes'))),
      task: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      task_event: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      to_state: v.pipe(TaskEventTransitionStatesEnumSchema, v.metadata({ readOnly: true })),
      track: v.pipe(LocationSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description(
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    ),
  ),
  v.metadata({ ref: 'TaskEventTrack' }),
)

export type TaskEventTrack = v.InferOutput<typeof TaskEventTrackSchema>

export const PaginatedTaskEventTrackListSchema = v.pipe(
  v.array(TaskEventTrackSchema),
  v.metadata({ ref: 'PaginatedTaskEventTrackList' }),
)

export type PaginatedTaskEventTrackList = v.InferOutput<typeof PaginatedTaskEventTrackListSchema>

export const TaskExportSchema = v.pipe(
  v.object({
    account__name: v.string(),
    address__apartment_number: v.optional(v.string(), ''),
    address__city: v.optional(v.string(), ''),
    address__country: v.optional(v.string(), ''),
    address__country_code: v.optional(v.string(), ''),
    address__formatted_address: v.optional(v.string(), ''),
    address__geocode_failed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    address__geocoded_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    address__google_place_id: v.optional(v.string(), ''),
    address__house_number: v.optional(v.string(), ''),
    address__location: LocationSchema,
    address__point_of_interest: v.optional(v.string(), ''),
    address__postal_code: v.optional(v.string(), ''),
    address__raw_address: v.optional(v.string(), ''),
    address__state: v.optional(v.string(), ''),
    address__street: v.optional(v.string(), ''),
    assignee__display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    assignee__email: v.optional(v.pipe(v.string(), v.email()), ''),
    assignee__phone: v.optional(v.string(), ''),
    assignee_proximity: v.optional(AssigneeProximityEnumSchema),
    auto_assign: v.optional(v.boolean()),
    cancelled_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    category: v.optional(TaskCategoryEnumSchema),
    complete_after: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    complete_before: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    completed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    contact__company: v.optional(v.string(), ''),
    contact__emails: v.optional(v.array(v.optional(v.string(), ''))),
    contact__name: v.optional(v.string(), ''),
    contact__notes: v.optional(v.string(), ''),
    contact__phones: v.optional(v.array(v.optional(v.string(), ''))),
    contact_address_external_id: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by__display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    created_by__email: v.optional(v.pipe(v.string(), v.email()), ''),
    created_by__phone: v.optional(v.string(), ''),
    description: v.optional(v.string()),
    duration: v.optional(v.nullable(v.object({}))),
    external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    is_full_load: v.optional(v.boolean()),
    issues: v.optional(v.array(v.optional(v.string(), ''))),
    metadata__accepted_distance: v.pipe(v.number(), v.integer()),
    metadata__accepted_duration: v.object({}),
    metadata__active_distance: v.pipe(v.number(), v.integer()),
    metadata__active_duration: v.object({}),
    metadata__assigned_distance: v.pipe(v.number(), v.integer()),
    metadata__assigned_duration: v.object({}),
    metadata__cancelled_distance: v.pipe(v.number(), v.integer()),
    metadata__cancelled_duration: v.object({}),
    metadata__completed_distance: v.pipe(v.number(), v.integer()),
    metadata__completed_duration: v.object({}),
    metadata__documents_count: v.pipe(v.number(), v.integer()),
    metadata__events_count: v.pipe(v.number(), v.integer()),
    metadata__failed_distance: v.pipe(v.number(), v.integer()),
    metadata__failed_duration: v.object({}),
    metadata__forms_completed_count: v.pipe(v.number(), v.integer()),
    metadata__forms_count: v.pipe(v.number(), v.integer()),
    metadata__last_accepted_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    metadata__last_active_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    metadata__last_assigned_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    metadata__last_cancelled_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    metadata__last_completed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    metadata__last_failed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    metadata__last_task_event_notes: v.optional(v.string(), ''),
    metadata__last_transit_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    metadata__last_unassigned_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    metadata__signatures_count: v.pipe(v.number(), v.integer()),
    metadata__task_event_notes_count: v.optional(v.pipe(v.number(), v.integer()), 0),
    metadata__transit_distance: v.pipe(v.number(), v.integer()),
    metadata__transit_duration: v.object({}),
    metadata__unassigned_distance: v.pipe(v.number(), v.integer()),
    metadata__unassigned_duration: v.object({}),
    order__auto_assign: v.optional(v.string(), ''),
    order__created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    order__created_by: v.optional(v.string(), ''),
    order__external_id: v.optional(v.string(), ''),
    order__id: v.optional(v.string(), ''),
    order__orderer__company: v.optional(v.string(), ''),
    order__orderer__emails: v.optional(v.array(v.optional(v.string(), ''))),
    order__orderer__name: v.optional(v.string(), ''),
    order__orderer__notes: v.optional(v.string(), ''),
    order__orderer__phones: v.optional(v.array(v.optional(v.string(), ''))),
    order__reference: v.optional(v.string(), ''),
    orderer__name: v.optional(v.string(), ''),
    position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)))),
    priority: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    route__code: v.optional(v.string(), ''),
    route__description: v.optional(v.string(), ''),
    scheduled_time: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    size: v.optional(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
    ),
    state: v.string(),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TaskExport' }),
)

export type TaskExport = v.InferOutput<typeof TaskExportSchema>

export const PaginatedTaskExportListSchema = v.pipe(
  v.array(TaskExportSchema),
  v.metadata({ ref: 'PaginatedTaskExportList' }),
)

export type PaginatedTaskExportList = v.InferOutput<typeof PaginatedTaskExportListSchema>

export const TaskFormSchema = v.pipe(
  v.object({
    completed: v.optional(v.boolean()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    link: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    name: v.pipe(v.string(), v.maxCodePoints(50)),
    pdf_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
    task: v.pipe(v.string(), v.url()),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    view_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
  }),
  v.metadata({ ref: 'TaskForm' }),
)

export type TaskForm = v.InferOutput<typeof TaskFormSchema>

export const PaginatedTaskFormListSchema = v.pipe(
  v.array(TaskFormSchema),
  v.metadata({ ref: 'PaginatedTaskFormList' }),
)

export type PaginatedTaskFormList = v.InferOutput<typeof PaginatedTaskFormListSchema>

export const TaskEventSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    assignee: v.pipe(v.string(), v.url()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    event: v.pipe(EventEnumSchema, v.metadata({ readOnly: true })),
    field: v.pipe(v.union([FieldEnumSchema, BlankEnumSchema]), v.metadata({ readOnly: true })),
    from_state: v.pipe(TaskEventTransitionStatesEnumSchema, v.metadata({ readOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    location: v.optional(v.nullable(LocationSchema)),
    notes: v.optional(v.pipe(v.string(), v.description('Event notes'))),
    task: v.pipe(v.string(), v.url()),
    task_command: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    to_state: v.pipe(TaskEventTransitionStatesEnumSchema, v.metadata({ readOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TaskEvent' }),
)

export type TaskEvent = v.InferOutput<typeof TaskEventSchema>

export const TaskListSceneSchema = v.pipe(
  v.object({
    clients: v.array(ClientSchema),
    orders: v.array(OrderSchema),
    task_events_with_notes: v.array(TaskEventSchema),
    task_metadatas: v.array(TaskMetadataSchema),
    tasks: v.array(LegacyTaskSchema),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    users: v.array(PublicUserSchema),
  }),
  v.metadata({ ref: 'TaskListScene' }),
)

export type TaskListScene = v.InferOutput<typeof TaskListSceneSchema>

export const PaginatedTaskListSceneListSchema = v.pipe(
  v.array(TaskListSceneSchema),
  v.metadata({ ref: 'PaginatedTaskListSceneList' }),
)

export type PaginatedTaskListSceneList = v.InferOutput<typeof PaginatedTaskListSceneListSchema>

export const PaginatedTaskMetadataListSchema = v.pipe(
  v.array(TaskMetadataSchema),
  v.metadata({ ref: 'PaginatedTaskMetadataList' }),
)

export type PaginatedTaskMetadataList = v.InferOutput<typeof PaginatedTaskMetadataListSchema>

export const PaginatedTaskSerializerV2ListSchema = v.pipe(
  v.array(TaskSerializerV2Schema),
  v.metadata({ ref: 'PaginatedTaskSerializerV2List' }),
)

export type PaginatedTaskSerializerV2List = v.InferOutput<
  typeof PaginatedTaskSerializerV2ListSchema
>

export const TasksBackgroundImportSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    assignees: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
    celery_task_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
    completed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    errors: v.optional(v.record(v.string(), v.any())),
    failed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    mapping: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    started_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(TasksBackgroundImportStateEnumSchema, v.metadata({ readOnly: true })),
    tasks_created: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
    tasks_data: v.pipe(v.array(v.record(v.string(), v.any())), v.metadata({ writeOnly: true })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TasksBackgroundImport' }),
)

export type TasksBackgroundImport = v.InferOutput<typeof TasksBackgroundImportSchema>

export const PaginatedTasksBackgroundImportListSchema = v.pipe(
  v.array(TasksBackgroundImportSchema),
  v.metadata({ ref: 'PaginatedTasksBackgroundImportList' }),
)

export type PaginatedTasksBackgroundImportList = v.InferOutput<
  typeof PaginatedTasksBackgroundImportListSchema
>

export const TimeLocationFeatureSchema = v.pipe(
  v.pipe(
    v.object({
      accuracy: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      altitude: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      battery_level: v.optional(
        v.nullable(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      heading: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      location: LocationSchema,
      model: v.pipe(v.string(), v.metadata({ readOnly: true })),
      source: v.pipe(v.string(), v.metadata({ readOnly: true })),
      speed: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      state: v.optional(TimeLocationStateEnumSchema),
      time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
    v.description(
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    ),
  ),
  v.metadata({ ref: 'TimeLocationFeature' }),
)

export type TimeLocationFeature = v.InferOutput<typeof TimeLocationFeatureSchema>

export const PaginatedTimeLocationFeatureListSchema = v.pipe(
  v.array(TimeLocationFeatureSchema),
  v.metadata({ ref: 'PaginatedTimeLocationFeatureList' }),
)

export type PaginatedTimeLocationFeatureList = v.InferOutput<
  typeof PaginatedTimeLocationFeatureListSchema
>

export const TimeLocationSchema = v.pipe(
  v.object({
    accuracy: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    altitude: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    battery_level: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    heading: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    location: LocationSchema,
    source: v.pipe(v.string(), v.metadata({ readOnly: true })),
    speed: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    state: v.optional(TimeLocationStateEnumSchema),
    time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TimeLocation' }),
)

export type TimeLocation = v.InferOutput<typeof TimeLocationSchema>

export const PaginatedTimeLocationListSchema = v.pipe(
  v.array(TimeLocationSchema),
  v.metadata({ ref: 'PaginatedTimeLocationList' }),
)

export type PaginatedTimeLocationList = v.InferOutput<typeof PaginatedTimeLocationListSchema>

export const TrackerSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    active_from: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    active_states: v.optional(v.array(TaskStateEnumSchema)),
    active_until: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    autozoom: v.optional(v.boolean()),
    created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    max_zoom_level: v.optional(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    queued_states: v.optional(v.array(TaskStateEnumSchema)),
    reviewed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    reviews_allowed: v.optional(v.boolean()),
    show_call_action: v.optional(v.boolean()),
    show_destination: v.optional(v.boolean()),
    show_driver_info: v.optional(v.boolean()),
    show_eta: v.optional(v.boolean()),
    show_logo: v.optional(v.boolean()),
    show_path: v.optional(v.boolean()),
    show_predicted_delivery: v.optional(v.boolean()),
    show_sms_action: v.optional(v.boolean()),
    tasks: v.array(v.pipe(v.string(), v.url())),
    tracking_page_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'Tracker' }),
)

export type Tracker = v.InferOutput<typeof TrackerSchema>

export const PaginatedTrackerListSchema = v.pipe(
  v.array(TrackerSchema),
  v.metadata({ ref: 'PaginatedTrackerList' }),
)

export type PaginatedTrackerList = v.InferOutput<typeof PaginatedTrackerListSchema>

export const UserSchema = v.pipe(
  v.union([
    OnDutySchema,
    AuthenticatedUserCreateSchema,
    AuthenticatedUserUpdateSchema,
    ReadableUserSchema,
  ]),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const PaginatedUserListSchema = v.pipe(
  v.array(UserSchema),
  v.metadata({ ref: 'PaginatedUserList' }),
)

export type PaginatedUserList = v.InferOutput<typeof PaginatedUserListSchema>

export const WebhookStateEnumSchema = v.pipe(
  v.picklist(['inactive', 'active', 'disabled']),
  v.metadata({ ref: 'WebhookStateEnum' }),
)

export type WebhookStateEnum = v.InferOutput<typeof WebhookStateEnumSchema>

export const VersionEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'VersionEnum' }),
)

export type VersionEnum = v.InferOutput<typeof VersionEnumSchema>

export const WebhookSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    activated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    disable_message: v.pipe(v.string(), v.metadata({ readOnly: true })),
    disabled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    document_events: v.optional(v.boolean()),
    failure_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    headers: v.optional(v.record(v.string(), v.any())),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.maxCodePoints(100)),
    notification_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
    review_events: v.optional(v.boolean()),
    shared_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
    signature_events: v.optional(v.boolean()),
    state: v.pipe(WebhookStateEnumSchema, v.metadata({ readOnly: true })),
    target: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
    task_events: v.optional(v.boolean()),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    version: v.optional(VersionEnumSchema),
  }),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const PaginatedWebhookListSchema = v.pipe(
  v.array(WebhookSchema),
  v.metadata({ ref: 'PaginatedWebhookList' }),
)

export type PaginatedWebhookList = v.InferOutput<typeof PaginatedWebhookListSchema>

export const PaginatedWorkerFeatureListSchema = v.pipe(
  v.array(WorkerFeatureSchema),
  v.metadata({ ref: 'PaginatedWorkerFeatureList' }),
)

export type PaginatedWorkerFeatureList = v.InferOutput<typeof PaginatedWorkerFeatureListSchema>

export const StatusEnumSchema = v.pipe(
  v.picklist(['on_duty', 'off_duty']),
  v.metadata({ ref: 'StatusEnum' }),
)

export type StatusEnum = v.InferOutput<typeof StatusEnumSchema>

export const WorkingStateSchema = v.pipe(
  v.object({
    account: v.optional(v.pipe(v.string(), v.url())),
    account_role: v.optional(v.pipe(v.string(), v.url())),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: v.optional(ModeEnumSchema),
    status: StatusEnumSchema,
    timestamp: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    user: v.optional(v.pipe(v.string(), v.url())),
  }),
  v.metadata({ ref: 'WorkingState' }),
)

export type WorkingState = v.InferOutput<typeof WorkingStateSchema>

export const PaginatedWorkingStateListSchema = v.pipe(
  v.array(WorkingStateSchema),
  v.metadata({ ref: 'PaginatedWorkingStateList' }),
)

export type PaginatedWorkingStateList = v.InferOutput<typeof PaginatedWorkingStateListSchema>

export const PasswordChangeSchema = v.pipe(
  v.object({ new_password1: v.string(), new_password2: v.string(), old_password: v.string() }),
  v.metadata({ ref: 'PasswordChange' }),
)

export type PasswordChange = v.InferOutput<typeof PasswordChangeSchema>

export const PasswordResetSchema = v.pipe(
  v.object({ email: v.pipe(v.string(), v.email()) }),
  v.metadata({ ref: 'PasswordReset' }),
)

export type PasswordReset = v.InferOutput<typeof PasswordResetSchema>

export const PasswordResetConfirmSchema = v.pipe(
  v.object({
    new_password1: v.string(),
    new_password2: v.string(),
    token: v.string(),
    uidb64: v.string(),
  }),
  v.metadata({ ref: 'PasswordResetConfirm' }),
)

export type PasswordResetConfirm = v.InferOutput<typeof PasswordResetConfirmSchema>

export const PatchedAccountSchema = v.pipe(
  v.partial(
    v.object({
      address: v.nullable(NestedAddressSchema),
      assignee_proximity_radius: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      auto_assign_max_distance: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('How far can a task be auto assigned to a worker in meters?'),
      ),
      auto_assign_max_tasks: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('How many tasks can be auto assigned to a worker?'),
      ),
      auto_assign_optimize: v.pipe(
        v.boolean(),
        v.description('Check the optimizer results before assignment?'),
      ),
      auto_assign_orders: v.boolean(),
      auto_assign_rotate: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
        ),
      ),
      auto_assign_time_before: v.nullable(v.string()),
      billing_address: v.pipe(v.string(), v.maxCodePoints(200)),
      billing_company: v.pipe(v.string(), v.maxCodePoints(100)),
      billing_country: v.pipe(v.string(), v.maxCodePoints(100)),
      billing_email: v.pipe(v.string(), v.email(), v.maxCodePoints(254)),
      billing_method: v.pipe(AccountBillingMethodEnumSchema, v.metadata({ readOnly: true })),
      billing_name: v.pipe(v.string(), v.maxCodePoints(100)),
      billing_phone: v.pipe(v.string(), v.maxCodePoints(20)),
      billing_vatin: v.pipe(v.string(), v.maxCodePoints(20)),
      calendar_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
      country_code: v.union([CountryCodeEnumSchema, BlankEnumSchema]),
      custom_integration_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      dashboard_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
      dashboard_worker_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.metadata({ readOnly: true }),
      ),
      date_format: DateFormatEnumSchema,
      distance_units: DistanceUnitsEnumSchema,
      email: v.pipe(v.string(), v.email(), v.maxCodePoints(254)),
      feature_address_autosuggest_provider: FeatureAddressAutosuggestProviderEnumSchema,
      feature_app_task_search: v.boolean(),
      feature_change_task_account: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      feature_document_signing: v.pipe(
        v.boolean(),
        v.description('Allow choosing documents to sign.'),
      ),
      feature_geocoding_country_code: v.pipe(
        CountryCodeEnumSchema,
        v.description('Limit geocoding to the selected country.'),
        v.metadata({ readOnly: true }),
      ),
      feature_navigation_app_selection: v.boolean(),
      feature_navigation_use_address: v.boolean(),
      feature_show_tutorial: v.boolean(),
      feature_show_unassigned_to_workers: v.boolean(),
      feature_task_accept: v.boolean(),
      feature_task_created_sound: v.boolean(),
      feature_task_reject: v.boolean(),
      feature_tracker_reviews_allowed: v.boolean(),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      language: LanguageEnumSchema,
      managers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      name: v.pipe(v.string(), v.maxCodePoints(100)),
      notification_emails: v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      optimization_objective: v.pipe(
        ObjectiveEnumSchema,
        v.description('Specify the default objective for your optimizationions'),
      ),
      optimize_after_create: v.boolean(),
      owner: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      reference_autogenerate: v.boolean(),
      reference_length: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reference_offset: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reference_prefix: v.pipe(v.string(), v.maxCodePoints(50)),
      registry_code: v.pipe(v.string(), v.maxCodePoints(20)),
      review_emails: v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      route_end_address: v.nullable(NestedAddressSchema),
      route_start_address: v.nullable(NestedAddressSchema),
      slug: v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
      state: v.pipe(AccountStateEnumSchema, v.metadata({ readOnly: true })),
      stripe_customer_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      stripe_payment_method_id: v.pipe(
        v.string(),
        v.description('Reflects current default payment method. For reference only. '),
        v.metadata({ readOnly: true }),
      ),
      task_duration: v.object({}),
      task_expiry_duration_from_complete_after: v.pipe(
        v.nullable(v.object({})),
        v.description('HH:mm:ss'),
      ),
      task_expiry_duration_from_complete_before: v.pipe(
        v.nullable(v.object({})),
        v.description('HH:mm:ss'),
      ),
      task_expiry_state: TaskExpiryStateEnumSchema,
      time_format: TimeFormatEnumSchema,
      timezone: TimezoneEnumSchema,
      type: v.union([Type21dEnumSchema, BlankEnumSchema]),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      vatin: v.pipe(v.string(), v.maxCodePoints(20)),
      website: v.pipe(v.string(), v.maxCodePoints(200)),
      workers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedAccount' }),
)

export type PatchedAccount = v.InferOutput<typeof PatchedAccountSchema>

export const PatchedAccountRoleSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      activated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      deleted_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      display_name: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      email: v.pipe(v.pipe(v.string(), v.email()), v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      is_active: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      is_integration: v.boolean(),
      is_manager: v.boolean(),
      is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      is_worker: v.boolean(),
      last_time_location: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      phone: v.pipe(v.string(), v.maxCodePoints(128)),
      route_end_address: v.nullable(NestedAddressSchema),
      route_start_address: v.nullable(NestedAddressSchema),
      show_unassigned: v.boolean(),
      signature_image: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      state: v.pipe(AccountRoleStateEnumSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      user: v.pipe(v.string(), v.url()),
      vehicle_capacity: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      vehicle_profile: VehicleProfileEnumSchema,
      vehicle_registration_number: v.pipe(v.string(), v.maxCodePoints(32)),
      vehicle_service_time_factor: v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
      vehicle_speed_factor: v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
    }),
  ),
  v.metadata({ ref: 'PatchedAccountRole' }),
)

export type PatchedAccountRole = v.InferOutput<typeof PatchedAccountRoleSchema>

export const PatchedAuthenticatedUserUpdateSchema = v.pipe(
  v.partial(
    v.object({
      address: NestedAddressSchema,
      display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      email: v.pipe(v.string(), v.email()),
      first_name: v.pipe(v.string(), v.maxCodePoints(30)),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_name: v.pipe(v.string(), v.maxCodePoints(30)),
      phone: v.pipe(v.string(), v.maxCodePoints(128)),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedAuthenticatedUserUpdate' }),
)

export type PatchedAuthenticatedUserUpdate = v.InferOutput<
  typeof PatchedAuthenticatedUserUpdateSchema
>

export const PatchedBraintreeCustomerSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      braintree_id: v.nullable(v.pipe(v.string(), v.maxCodePoints(36))),
      company: v.pipe(v.string(), v.maxCodePoints(255)),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      email: v.pipe(v.string(), v.email(), v.maxCodePoints(254)),
      first_name: v.pipe(v.string(), v.maxCodePoints(255)),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_name: v.pipe(v.string(), v.maxCodePoints(255)),
      payment_method_nonce: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      phone: v.pipe(v.string(), v.maxCodePoints(14)),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      vat: v.pipe(v.string(), v.maxCodePoints(20)),
      website: v.pipe(v.string(), v.maxCodePoints(100)),
    }),
  ),
  v.metadata({ ref: 'PatchedBraintreeCustomer' }),
)

export type PatchedBraintreeCustomer = v.InferOutput<typeof PatchedBraintreeCustomerSchema>

export const PatchedClientSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      archived: v.boolean(),
      contact_addresses: v.pipe(
        v.array(v.record(v.string(), v.any())),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.maxCodePoints(200)),
      slug: v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedClient' }),
)

export type PatchedClient = v.InferOutput<typeof PatchedClientSchema>

export const PatchedClientRoleSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      client: v.pipe(v.string(), v.url()),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      is_active: v.pipe(
        v.boolean(),
        v.description('Designates whether this Client Role should be treated as active.'),
      ),
      is_manager: v.boolean(),
      phone: v.pipe(v.string(), v.maxCodePoints(128)),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      user: v.pipe(v.string(), v.url()),
    }),
  ),
  v.metadata({ ref: 'PatchedClientRole' }),
)

export type PatchedClientRole = v.InferOutput<typeof PatchedClientRoleSchema>

export const PatchedContactAddressSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      address: NestedAddressSchema,
      client: v.pipe(v.string(), v.url()),
      contact: NestedContactSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      external_id: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      is_orderer: v.boolean(),
      is_receiver: v.boolean(),
      source: v.pipe(v.string(), v.maxCodePoints(100)),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedContactAddress' }),
)

export type PatchedContactAddress = v.InferOutput<typeof PatchedContactAddressSchema>

export const PatchedEmailSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      external_id: v.pipe(v.string(), v.maxCodePoints(34)),
      failed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      from_email: v.pipe(v.string(), v.email(), v.maxCodePoints(254)),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      message: v.string(),
      notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      received_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      reply_to_email: v.pipe(v.string(), v.email(), v.maxCodePoints(254)),
      sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      sent_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
      subject: v.pipe(v.string(), v.maxCodePoints(250)),
      to_emails: v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedEmail' }),
)

export type PatchedEmail = v.InferOutput<typeof PatchedEmailSchema>

export const PatchedExportSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      export_model: ExportModelEnumSchema,
      field_names: v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100)))),
      format: FormatEnumSchema,
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      link: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedExport' }),
)

export type PatchedExport = v.InferOutput<typeof PatchedExportSchema>

export const PatchedFormRuleSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      is_active: v.boolean(),
      name: v.pipe(v.string(), v.maxCodePoints(50)),
      pdf_url: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
      rules: v.record(v.string(), v.any()),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      view_url: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
    }),
  ),
  v.metadata({ ref: 'PatchedFormRule' }),
)

export type PatchedFormRule = v.InferOutput<typeof PatchedFormRuleSchema>

export const PatchedInvoiceSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(InvoiceAccountSchema, v.metadata({ readOnly: true })),
      billing_method: v.pipe(InvoiceBillingMethodEnumSchema, v.metadata({ readOnly: true })),
      confirmed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      confirmed_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      currency: v.pipe(v.string(), v.metadata({ readOnly: true })),
      due_date: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      items: v.pipe(v.array(InvoiceItemSchema), v.metadata({ readOnly: true })),
      paid_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      period: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('Indicates what period the price was calculated for'),
        v.metadata({ readOnly: true }),
      ),
      pricing: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(InvoiceStateEnumSchema, v.metadata({ readOnly: true })),
      total_no_vat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
        v.metadata({ readOnly: true }),
      ),
      total_vat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
        v.metadata({ readOnly: true }),
      ),
      total_with_vat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      vat: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedInvoice' }),
)

export type PatchedInvoice = v.InferOutput<typeof PatchedInvoiceSchema>

export const PatchedMetafieldSchema = v.pipe(
  v.object({
    account: v.optional(v.pipe(v.string(), v.url())),
    choices: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
    choices_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    field_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    is_editable: v.optional(v.pipe(v.boolean(), v.description('Editable by manager'))),
    is_editable_assignee: v.optional(v.pipe(v.boolean(), v.description('Editable by assignee'))),
    is_persistent: v.optional(
      v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
    ),
    is_required: v.optional(v.boolean()),
    is_searchable: v.optional(v.boolean()),
    key: v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20))),
    label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
    namespace: v.optional(
      v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
      'gsmtasks',
    ),
    ordering: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    show_in_detail_view: v.optional(v.boolean()),
    show_in_list_view: v.optional(v.boolean()),
    show_in_mobile_app: v.optional(v.boolean()),
    show_in_pod: v.optional(v.boolean()),
    show_when_task_type_assignment: v.optional(v.boolean()),
    show_when_task_type_drop_off: v.optional(v.boolean()),
    show_when_task_type_pick_up: v.optional(v.boolean()),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    value_type: v.optional(ValueTypeEnumSchema),
  }),
  v.metadata({ ref: 'PatchedMetafield' }),
)

export type PatchedMetafield = v.InferOutput<typeof PatchedMetafieldSchema>

export const PatchedNotificationTemplateSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      email_reply_to: v.pipe(v.string(), v.email(), v.maxCodePoints(254)),
      emails: v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      event: v.union([EventEnumSchema, BlankEnumSchema]),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      is_active: v.boolean(),
      message: v.string(),
      name: v.pipe(v.string(), v.maxCodePoints(100)),
      phones: v.array(v.pipe(v.string(), v.maxCodePoints(128))),
      recipient: v.nullable(v.union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
      scheduled_time_change: v.boolean(),
      state: v.union([TaskStateEnumSchema, BlankEnumSchema]),
      task_category: v.nullable(v.union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      via_app: v.boolean(),
      via_email: v.boolean(),
      via_sms: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'PatchedNotificationTemplate' }),
)

export type PatchedNotificationTemplate = v.InferOutput<typeof PatchedNotificationTemplateSchema>

export const PatchedOrderSerializerV2Schema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      auto_assign: v.boolean(),
      client: v.pipe(v.string(), v.url()),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      description: v.string(),
      documents: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
      external_id: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      id: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      orderer: NestedContactSchema,
      reference: v.pipe(v.string(), v.maxCodePoints(100)),
      tasks: v.array(v.pipe(v.string(), v.url())),
      tasks_data: v.pipe(v.array(TaskSerializerV2Schema), v.metadata({ writeOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedOrderSerializerV2' }),
)

export type PatchedOrderSerializerV2 = v.InferOutput<typeof PatchedOrderSerializerV2Schema>

export const PatchedPushNotificationSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      error: v.nullable(v.string()),
      event: v.nullable(v.union([EventEnumSchema, BlankEnumSchema, NullEnumSchema])),
      external_id: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      failed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      message: v.string(),
      notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      pending_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      recipient: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      sent_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(PushNotificationStateEnumSchema, v.metadata({ readOnly: true })),
      subject: v.string(),
      task: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedPushNotification' }),
)

export type PatchedPushNotification = v.InferOutput<typeof PatchedPushNotificationSchema>

export const PatchedRecurrenceSchema = v.pipe(
  v.object({
    account: v.optional(v.pipe(v.string(), v.url())),
    assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_by: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    is_active: v.optional(v.boolean(), true),
    last_recurred_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    last_scheduled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    next_scheduled_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    order: v.optional(v.pipe(v.string(), v.url())),
    rrule: v.optional(v.string()),
    tasks_data: v.optional(v.record(v.string(), v.any())),
    timezone: v.optional(TimezoneEnumSchema),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'PatchedRecurrence' }),
)

export type PatchedRecurrence = v.InferOutput<typeof PatchedRecurrenceSchema>

export const PatchedRouteSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      assignee: v.pipe(v.string(), v.url()),
      code: v.pipe(v.string(), v.maxCodePoints(100)),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.string(),
      end_location: v.nullable(LocationSchema),
      end_time: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      external_id: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      start_location: v.nullable(LocationSchema),
      start_time: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedRoute' }),
)

export type PatchedRoute = v.InferOutput<typeof PatchedRouteSchema>

export const PatchedSMSSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      alphanumeric_sender_id: v.pipe(v.string(), v.maxCodePoints(20)),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      error: v.nullable(v.string()),
      external_id: v.pipe(v.string(), v.maxCodePoints(34)),
      failed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      message: v.nullable(v.string()),
      notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      phone: v.pipe(v.string(), v.maxCodePoints(128)),
      received_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      segments_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      sent_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedSMS' }),
)

export type PatchedSMS = v.InferOutput<typeof PatchedSMSSchema>

export const PatchedTaskFormSchema = v.pipe(
  v.partial(
    v.object({
      completed: v.boolean(),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      link: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      name: v.pipe(v.string(), v.maxCodePoints(50)),
      pdf_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
      task: v.pipe(v.string(), v.url()),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      view_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
    }),
  ),
  v.metadata({ ref: 'PatchedTaskForm' }),
)

export type PatchedTaskForm = v.InferOutput<typeof PatchedTaskFormSchema>

export const PatchedTaskSerializerV2Schema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
      address: NestedAddressSchema,
      assignee: v.nullable(v.pipe(v.string(), v.url())),
      assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
      auto_assign: v.boolean(),
      barcodes: v.array(v.pipe(v.string(), v.maxCodePoints(128))),
      cancelled_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      category: TaskCategoryEnumSchema,
      complete_after: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      complete_before: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      completed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      contact: NestedContactSchema,
      contact_address: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.metadata({ writeOnly: true }),
      ),
      contact_address_external_id: v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
      counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.string(),
      documents: v.array(v.pipe(v.string(), v.url())),
      duration: v.nullable(v.object({})),
      external_id: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
      id: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      issues: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.metadata({ readOnly: true }),
      ),
      metafields: v.record(v.string(), v.any()),
      order: v.nullable(v.pipe(v.string(), v.url())),
      orderer: v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
      orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      position: v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799))),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      reference: v.pipe(v.string(), v.maxCodePoints(100)),
      route: v.nullable(v.pipe(v.string(), v.url())),
      scheduled_time: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      signatures: v.array(v.pipe(v.string(), v.url())),
      size: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
      trackers: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedTaskSerializerV2' }),
)

export type PatchedTaskSerializerV2 = v.InferOutput<typeof PatchedTaskSerializerV2Schema>

export const PatchedTimeLocationFeatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accuracy: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        altitude: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        battery_level: v.nullable(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        heading: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        location: LocationSchema,
        model: v.pipe(v.string(), v.metadata({ readOnly: true })),
        source: v.pipe(v.string(), v.metadata({ readOnly: true })),
        speed: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        state: TimeLocationStateEnumSchema,
        time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
    v.description(
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    ),
  ),
  v.metadata({ ref: 'PatchedTimeLocationFeature' }),
)

export type PatchedTimeLocationFeature = v.InferOutput<typeof PatchedTimeLocationFeatureSchema>

export const PatchedTrackerSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      active_from: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      active_states: v.array(TaskStateEnumSchema),
      active_until: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      autozoom: v.boolean(),
      created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      max_zoom_level: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      queued_states: v.array(TaskStateEnumSchema),
      reviewed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      reviews_allowed: v.boolean(),
      show_call_action: v.boolean(),
      show_destination: v.boolean(),
      show_driver_info: v.boolean(),
      show_eta: v.boolean(),
      show_logo: v.boolean(),
      show_path: v.boolean(),
      show_predicted_delivery: v.boolean(),
      show_sms_action: v.boolean(),
      tasks: v.array(v.pipe(v.string(), v.url())),
      tracking_page_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PatchedTracker' }),
)

export type PatchedTracker = v.InferOutput<typeof PatchedTrackerSchema>

export const PatchedWebhookSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(v.string(), v.url()),
      activated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      disable_message: v.pipe(v.string(), v.metadata({ readOnly: true })),
      disabled_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      document_events: v.boolean(),
      failure_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      headers: v.record(v.string(), v.any()),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.maxCodePoints(100)),
      notification_emails: v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      review_events: v.boolean(),
      shared_secret: v.pipe(v.string(), v.maxCodePoints(40)),
      signature_events: v.boolean(),
      state: v.pipe(WebhookStateEnumSchema, v.metadata({ readOnly: true })),
      target: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
      task_events: v.boolean(),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      version: VersionEnumSchema,
    }),
  ),
  v.metadata({ ref: 'PatchedWebhook' }),
)

export type PatchedWebhook = v.InferOutput<typeof PatchedWebhookSchema>

export const RegistrationAccountSchema = v.pipe(
  v.object({
    country_code: v.optional(v.union([CountryCodeEnumSchema, BlankEnumSchema])),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    language: v.optional(LanguageEnumSchema),
    name: v.pipe(v.string(), v.maxCodePoints(100)),
    timezone: v.optional(
      v.nullable(v.union([TimezoneEnumSchema, BlankEnumSchema, NullEnumSchema])),
    ),
    type: v.optional(v.union([Type21dEnumSchema, BlankEnumSchema])),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
    website: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
  }),
  v.metadata({ ref: 'RegistrationAccount' }),
)

export type RegistrationAccount = v.InferOutput<typeof RegistrationAccountSchema>

export const RegistrationUserSchema = v.pipe(
  v.object({
    email: v.pipe(v.string(), v.email()),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.string(),
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(100)),
      v.metadata({ writeOnly: true }),
    ),
    phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
    url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'RegistrationUser' }),
)

export type RegistrationUser = v.InferOutput<typeof RegistrationUserSchema>

export const RegistrationSchema = v.pipe(
  v.object({
    account: RegistrationAccountSchema,
    token: v.pipe(v.string(), v.metadata({ readOnly: true })),
    user: RegistrationUserSchema,
  }),
  v.metadata({ ref: 'Registration' }),
)

export type Registration = v.InferOutput<typeof RegistrationSchema>

export const RenderRequestSchema = v.pipe(
  v.object({ task: v.pipe(v.string(), v.url()) }),
  v.metadata({ ref: 'RenderRequest' }),
)

export type RenderRequest = v.InferOutput<typeof RenderRequestSchema>

export const SignatureDeleteActionSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    signatures: v.array(v.pipe(v.string(), v.url())),
  }),
  v.metadata({ ref: 'SignatureDeleteAction' }),
)

export type SignatureDeleteAction = v.InferOutput<typeof SignatureDeleteActionSchema>

export const TaskAccountChangeSchema = v.pipe(
  v.object({ account: v.pipe(v.string(), v.url()) }),
  v.metadata({ ref: 'TaskAccountChange' }),
)

export type TaskAccountChange = v.InferOutput<typeof TaskAccountChangeSchema>

export const TaskActionSchema = v.pipe(
  v.partial(v.object({ location: v.nullable(LocationSchema), notes: v.string() })),
  v.metadata({ ref: 'TaskAction' }),
)

export type TaskAction = v.InferOutput<typeof TaskActionSchema>

export const TaskAssignSchema = v.pipe(
  v.object({
    assignee: v.pipe(v.string(), v.url()),
    location: v.optional(v.nullable(LocationSchema)),
    notes: v.optional(v.string()),
  }),
  v.metadata({ ref: 'TaskAssign' }),
)

export type TaskAssign = v.InferOutput<typeof TaskAssignSchema>

export const TaskListReorderRequestSchema = v.pipe(
  v.object({
    account: v.pipe(v.string(), v.url()),
    assign_tasks: v.array(v.pipe(v.string(), v.url())),
    assignee: v.nullable(v.pipe(v.string(), v.url())),
    reorder_tasks: v.array(v.pipe(v.string(), v.url())),
  }),
  v.metadata({ ref: 'TaskListReorderRequest' }),
)

export type TaskListReorderRequest = v.InferOutput<typeof TaskListReorderRequestSchema>

export const TasksStatesCountSchema = v.pipe(
  v.object({
    accepted: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.metadata({ readOnly: true }),
    ),
    active: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ readOnly: true })),
    assigned: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.metadata({ readOnly: true }),
    ),
    cancelled: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.metadata({ readOnly: true }),
    ),
    completed: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.metadata({ readOnly: true }),
    ),
    failed: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ readOnly: true })),
    transit: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 0), v.metadata({ readOnly: true })),
    unassigned: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TasksStatesCount' }),
)

export type TasksStatesCount = v.InferOutput<typeof TasksStatesCountSchema>

export const TasksStatesCountResponseSchema = v.pipe(
  v.object({
    dates: v.pipe(v.record(v.string(), TasksStatesCountSchema), v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TasksStatesCountResponse' }),
)

export type TasksStatesCountResponse = v.InferOutput<typeof TasksStatesCountResponseSchema>

export const UserActivationSchema = v.pipe(
  v.object({
    password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
    token: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'UserActivation' }),
)

export type UserActivation = v.InferOutput<typeof UserActivationSchema>

export const WorkerTrackSchema = v.pipe(
  v.pipe(
    v.object({
      end_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
      start_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      track: LocationSchema,
      user: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    v.description(
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
    ),
  ),
  v.metadata({ ref: 'WorkerTrack' }),
)

export type WorkerTrack = v.InferOutput<typeof WorkerTrackSchema>

export const TokenAuthSecurityScheme = {
  description: 'Token-based authentication with required prefix "Token"',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
