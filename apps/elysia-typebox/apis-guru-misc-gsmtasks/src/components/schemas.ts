import { t } from 'elysia'

export const LocationTypeEnumSchema = t.Literal('Point')

export const LocationSchema = t.Object({
  coordinates: t.Array(t.Number({ format: 'double' }), { minItems: 2, maxItems: 2 }),
  type: LocationTypeEnumSchema,
})

export const NestedAddressSchema = t.Object({
  apartment_number: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  city: t.Optional(t.String({ maxLength: 100 })),
  country: t.Optional(t.String({ maxLength: 100 })),
  country_code: t.Optional(t.String({ maxLength: 2 })),
  formatted_address: t.Optional(t.String({ maxLength: 250 })),
  geocode_failed_at: t.Readonly(t.Date({ readOnly: true })),
  geocoded_at: t.Readonly(t.Date({ readOnly: true })),
  google_place_id: t.Optional(t.String({ maxLength: 250 })),
  house_number: t.Optional(t.String({ maxLength: 100 })),
  location: t.Optional(t.Union([LocationSchema, t.Null()])),
  point_of_interest: t.Optional(t.String({ maxLength: 100 })),
  postal_code: t.Optional(t.String({ maxLength: 100 })),
  raw_address: t.Optional(t.String({ maxLength: 250 })),
  state: t.Optional(t.String({ maxLength: 100 })),
  street: t.Optional(t.String({ maxLength: 200 })),
})

export const AccountBillingMethodEnumSchema = t.UnionEnum(
  ['braintree', 'free', 'invoice', 'stripe', 'trial'],
  { default: undefined },
)

export const CountryCodeEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BlankEnumSchema = t.Literal('')

export const DateFormatEnumSchema = t.UnionEnum(
  ['DD.MM.YYYY', 'YYYY-MM-DD', 'DD/MM/YYYY', 'MM/DD/YYYY'],
  { default: undefined },
)

export const DistanceUnitsEnumSchema = t.UnionEnum(['kilometers', 'miles'], { default: undefined })

export const FeatureAddressAutosuggestProviderEnumSchema = t.UnionEnum(
  ['google', 'heremaps', 'regio', 'janaseta'],
  { default: undefined },
)

export const LanguageEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ObjectiveEnumSchema = t.UnionEnum(['vehicles', 'transport_time', 'completion_time'], {
  default: undefined,
})

export const AccountStateEnumSchema = t.UnionEnum(
  ['active', 'deactive', 'trial_expired', 'payment_overdue'],
  { default: undefined },
)

export const TaskExpiryStateEnumSchema = t.UnionEnum(['cancelled', 'completed'], {
  default: undefined,
})

export const TimeFormatEnumSchema = t.UnionEnum(['HH:mm', 'h:mm A'], { default: undefined })

export const TimezoneEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const Type21dEnumSchema = t.UnionEnum(['service', 'delivery'], { default: undefined })

export const AccountSchema = t.Object({
  address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  assignee_proximity_radius: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  auto_assign_max_distance: t.Optional(
    t.Union([
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Maximum distance from task',
        description: 'How far can a task be auto assigned to a worker in meters?',
      }),
      t.Null(),
    ]),
  ),
  auto_assign_max_tasks: t.Optional(
    t.Union([
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Maximum tasks per worker',
        description: 'How many tasks can be auto assigned to a worker?',
      }),
      t.Null(),
    ]),
  ),
  auto_assign_optimize: t.Optional(
    t.Boolean({
      title: 'Optimize auto assignments',
      description: 'Check the optimizer results before assignment?',
    }),
  ),
  auto_assign_orders: t.Optional(t.Boolean()),
  auto_assign_rotate: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          title: 'Rotate assignee',
          description:
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          default: '4 10:55:34.12',
        },
      ),
      t.Null(),
    ]),
  ),
  auto_assign_time_before: t.Optional(t.Union([t.String(), t.Null()])),
  billing_address: t.Optional(t.String({ maxLength: 200 })),
  billing_company: t.Optional(t.String({ maxLength: 100 })),
  billing_country: t.Optional(t.String({ maxLength: 100 })),
  billing_email: t.Optional(
    t.String({ format: 'email', maxLength: 254, title: 'Billing email address' }),
  ),
  billing_method: t.Readonly(AccountBillingMethodEnumSchema),
  billing_name: t.Optional(t.String({ maxLength: 100 })),
  billing_phone: t.Optional(t.String({ maxLength: 20 })),
  billing_vatin: t.Optional(t.String({ maxLength: 20 })),
  calendar_task_template: t.Readonly(t.String({ readOnly: true })),
  country_code: t.Optional(t.Union([CountryCodeEnumSchema, BlankEnumSchema])),
  custom_integration_url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  dashboard_task_template: t.Readonly(t.String({ readOnly: true })),
  dashboard_worker_limit: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  date_format: t.Optional(DateFormatEnumSchema),
  distance_units: t.Optional(DistanceUnitsEnumSchema),
  email: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  feature_address_autosuggest_provider: t.Optional(FeatureAddressAutosuggestProviderEnumSchema),
  feature_app_task_search: t.Optional(t.Boolean()),
  feature_change_task_account: t.Readonly(t.Boolean({ readOnly: true })),
  feature_document_signing: t.Optional(
    t.Boolean({ description: 'Allow choosing documents to sign.' }),
  ),
  feature_geocoding_country_code: t.Readonly(CountryCodeEnumSchema),
  feature_navigation_app_selection: t.Optional(t.Boolean()),
  feature_navigation_use_address: t.Optional(t.Boolean()),
  feature_show_tutorial: t.Optional(t.Boolean()),
  feature_show_unassigned_to_workers: t.Optional(t.Boolean()),
  feature_task_accept: t.Optional(t.Boolean()),
  feature_task_created_sound: t.Optional(t.Boolean()),
  feature_task_reject: t.Optional(t.Boolean()),
  feature_tracker_reviews_allowed: t.Optional(t.Boolean()),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  language: t.Optional(LanguageEnumSchema),
  managers: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  name: t.String({ maxLength: 100 }),
  notification_emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  optimization_objective: t.Optional(ObjectiveEnumSchema),
  optimize_after_create: t.Optional(t.Boolean()),
  owner: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  reference_autogenerate: t.Optional(t.Boolean()),
  reference_length: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  reference_offset: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  reference_prefix: t.Optional(t.String({ maxLength: 50 })),
  registry_code: t.Optional(t.String({ maxLength: 20 })),
  review_emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  route_end_address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  route_start_address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  slug: t.Readonly(t.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
  state: t.Readonly(AccountStateEnumSchema),
  stripe_customer_id: t.Readonly(t.String({ readOnly: true })),
  stripe_payment_method_id: t.Readonly(
    t.String({
      description: 'Reflects current default payment method. For reference only. ',
      readOnly: true,
    }),
  ),
  task_duration: t.Optional(
    t.Object({}, { title: 'Default task duration', default: '4 10:55:34.12' }),
  ),
  task_expiry_duration_from_complete_after: t.Optional(
    t.Union([t.Object({}, { description: 'HH:mm:ss', default: '4 10:55:34.12' }), t.Null()]),
  ),
  task_expiry_duration_from_complete_before: t.Optional(
    t.Union([t.Object({}, { description: 'HH:mm:ss', default: '4 10:55:34.12' }), t.Null()]),
  ),
  task_expiry_state: t.Optional(TaskExpiryStateEnumSchema),
  time_format: t.Optional(TimeFormatEnumSchema),
  timezone: t.Optional(TimezoneEnumSchema),
  type: t.Optional(t.Union([Type21dEnumSchema, BlankEnumSchema])),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  vatin: t.Optional(t.String({ maxLength: 20 })),
  website: t.Optional(t.String({ maxLength: 200 })),
  workers: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const AccountOwnerChangeSchema = t.Object({ owner: t.String({ format: 'uri' }) })

export const AccountRoleStateEnumSchema = t.UnionEnum(['inactive', 'active', 'deleted'], {
  default: undefined,
})

export const VehicleProfileEnumSchema = t.UnionEnum(
  ['bike', 'bus', 'car', 'foot', 'scooter', 'small_truck', 'truck'],
  { default: undefined },
)

export const AccountRoleSchema = t.Object({
  account: t.String({ format: 'uri' }),
  activated_at: t.Readonly(t.Date({ readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  deleted_at: t.Readonly(t.Date({ readOnly: true })),
  display_name: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  email: t.Readonly(t.String({ format: 'email', readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.Readonly(t.Boolean({ readOnly: true })),
  is_integration: t.Optional(t.Boolean({ title: 'Integration status' })),
  is_manager: t.Optional(t.Boolean({ title: 'Manager status' })),
  is_on_duty: t.Readonly(t.Boolean({ readOnly: true })),
  is_worker: t.Optional(t.Boolean({ title: 'Worker status' })),
  last_time_location: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  phone: t.Optional(t.String({ maxLength: 128 })),
  route_end_address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  route_start_address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  show_unassigned: t.Optional(t.Boolean({ title: 'Show unassigned tasks' })),
  signature_image: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  state: t.Readonly(AccountRoleStateEnumSchema),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  user: t.Optional(t.String({ format: 'uri' })),
  vehicle_capacity: t.Optional(
    t.Union([t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 })), t.Null()]),
  ),
  vehicle_profile: t.Optional(VehicleProfileEnumSchema),
  vehicle_registration_number: t.Optional(
    t.String({ maxLength: 32, title: 'Vehicle registration' }),
  ),
  vehicle_service_time_factor: t.Optional(t.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,1})?$' })),
  vehicle_speed_factor: t.Optional(t.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,1})?$' })),
})

export const AccountRoleActivationSchema = t.Object({
  token: t.String({ format: 'uuid', writeOnly: true }),
})

export const AccountRoleTokenSchema = t.Object({
  token: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
})

export const AccountStripePaymentMethodAttachSchema = t.Object({
  set_default: t.Optional(t.Boolean({ default: true })),
  stripe_customer_id: t.Optional(t.String({ maxLength: 255 })),
  stripe_payment_method_id: t.String({
    maxLength: 255,
    description: 'Reflects current default payment method. For reference only. ',
  }),
})

export const AccountStripePaymentMethodDetachSchema = t.Object({
  stripe_payment_method_id: t.String({
    maxLength: 255,
    description: 'Reflects current default payment method. For reference only. ',
  }),
})

export const AccountStripePaymentMethodGetSchema = t.Object({
  payment_method_id: t.String({ maxLength: 100 }),
})

export const AccountStripePaymentMethodSetDefaultSchema = t.Object({
  stripe_payment_method_id: t.String({
    maxLength: 255,
    description: 'Reflects current default payment method. For reference only. ',
  }),
})

export const AccountStripePaymentMethodsSchema = t.Object({
  default_payment_method_id: t.Readonly(t.String({ maxLength: 100, readOnly: true })),
})

export const AccountStripeSetupAttemptGetSchema = t.Object({
  setup_attempt_id: t.String({ maxLength: 100 }),
})

export const AccountStripeSetupIntentCreateSchema = t.Object({
  payment_method_id: t.String({ maxLength: 100 }),
})

export const AccountStripeSetupIntentGetSchema = t.Object({
  setup_intent_id: t.String({ maxLength: 100 }),
})

export const AccountStripeSetupIntentsGetSchema = t.Object({
  payment_method_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
})

export const AccountUserSchema = t.Object({
  display_name: t.Readonly(t.String({ readOnly: true })),
  email: t.String({ format: 'email' }),
  first_name: t.Readonly(t.String({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  is_on_duty: t.Readonly(t.Boolean({ readOnly: true })),
  last_name: t.Readonly(t.String({ readOnly: true })),
  phone: t.Readonly(t.String({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const ActionEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AddonSchema = t.Object({
  description: t.String(),
  icon: t.String(),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ maxLength: 100 }),
  price: t.String({ maxLength: 50 }),
  short_description: t.String(),
  unit: t.String({ maxLength: 50 }),
})

export const AppEnumSchema = t.UnionEnum(['android', 'ios', 'web'], { default: undefined })

export const AssigneeProximityEnumSchema = t.UnionEnum(['away', 'near'], { default: undefined })

export const AuthTokenSchema = t.Object({
  password: t.String({ writeOnly: true }),
  token: t.Readonly(t.String({ readOnly: true })),
  username: t.String({ writeOnly: true }),
})

export const AuthenticatedUserCreateSchema = t.Object({
  address: t.Optional(NestedAddressSchema),
  display_name: t.Readonly(t.String({ readOnly: true })),
  email: t.String({ format: 'email' }),
  first_name: t.Optional(t.String({ maxLength: 30 })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  last_name: t.Optional(t.String({ maxLength: 30 })),
  password: t.Optional(t.String({ writeOnly: true })),
  phone: t.Optional(t.String({ maxLength: 128 })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const AuthenticatedUserUpdateSchema = t.Object({
  address: t.Optional(NestedAddressSchema),
  display_name: t.Readonly(t.String({ readOnly: true })),
  email: t.String({ format: 'email' }),
  first_name: t.Optional(t.String({ maxLength: 30 })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  last_name: t.Optional(t.String({ maxLength: 30 })),
  phone: t.Optional(t.String({ maxLength: 128 })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const BraintreeCustomerSchema = t.Object({
  account: t.String({ format: 'uri' }),
  braintree_id: t.Optional(t.Union([t.String({ maxLength: 36 }), t.Null()])),
  company: t.Optional(t.String({ maxLength: 255 })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  email: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  first_name: t.Optional(t.String({ maxLength: 255 })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  last_name: t.Optional(t.String({ maxLength: 255 })),
  payment_method_nonce: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  phone: t.Optional(t.String({ maxLength: 14 })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  vat: t.Optional(t.String({ maxLength: 20 })),
  website: t.Optional(t.String({ maxLength: 100 })),
})

export const BraintreeTransactionSchema = t.Object({
  amount: t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  currency: t.Optional(t.String({ maxLength: 3 })),
  customer: t.String({ format: 'uri' }),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  invoice: t.String({ format: 'uri' }),
  response: t.Readonly(t.String({ readOnly: true })),
  status: t.Optional(t.String({ maxLength: 24 })),
  timestamp: t.Readonly(t.Date({ readOnly: true })),
  type: t.Optional(t.String({ maxLength: 6 })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const ClientSchema = t.Object({
  account: t.String({ format: 'uri' }),
  archived: t.Optional(t.Boolean()),
  contact_addresses: t.Readonly(t.Array(t.Record(t.String(), t.Unknown()), { readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ maxLength: 200 }),
  slug: t.Readonly(t.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const ClientRoleSchema = t.Object({
  account: t.String({ format: 'uri' }),
  client: t.String({ format: 'uri' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.Optional(
    t.Boolean({
      title: 'Active',
      description: 'Designates whether this Client Role should be treated as active.',
    }),
  ),
  is_manager: t.Optional(t.Boolean({ title: 'Manager status' })),
  phone: t.Optional(t.String({ maxLength: 128 })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  user: t.String({ format: 'uri' }),
})

export const ConfigurationDefaultsSchema = t.Object({
  distance_units: t.String(),
  task_duration: t.Object({}, { default: '4 10:55:34.12' }),
})

export const LevelEnumSchema = t.UnionEnum(['danger', 'warning', 'success'], { default: undefined })

export const ConfigurationNotificationSchema = t.Object({
  level: LevelEnumSchema,
  message: t.String(),
  open_in_new_window: t.Optional(t.Boolean({ default: false })),
  persist: t.Optional(t.Boolean({ default: false })),
  url: t.Union([t.String({ format: 'uri' }), t.Null()]),
})

export const ConfigurationSettingsSchema = t.Object({
  date_format: t.String(),
  task_command_queue_limit: t.Object({}, { default: '4 10:55:34.12' }),
  time_format: t.String(),
})

export const ReadableUserSchema = t.Object({
  display_name: t.Readonly(t.String({ readOnly: true })),
  email: t.String({ format: 'email' }),
  first_name: t.Optional(t.String({ maxLength: 30 })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  intercom_hash: t.Readonly(t.String({ readOnly: true })),
  last_name: t.Optional(t.String({ maxLength: 30 })),
  phone: t.Optional(t.String({ maxLength: 128 })),
  signature_image: t.Optional(t.String({ format: 'uri' })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const ConfigurationSerializerV2Schema = t.Object({
  account: t.Readonly(AccountSchema),
  app: t.Readonly(AppEnumSchema),
  auth: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  billing: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  defaults: t.Readonly(ConfigurationDefaultsSchema),
  features: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  id: t.Readonly(t.String({ readOnly: true })),
  is_client_role: t.Optional(t.Boolean({ default: false })),
  is_staff: t.Optional(t.Boolean({ default: false })),
  legacy_views: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  location: t.Readonly(LocationSchema),
  notifications: t.Readonly(t.Array(ConfigurationNotificationSchema, { readOnly: true })),
  permissions: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  settings: t.Readonly(ConfigurationSettingsSchema),
  templates: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  tracking: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  user: t.Readonly(ReadableUserSchema),
  version: t.Readonly(t.String({ readOnly: true })),
})

export const NestedContactSchema = t.Object({
  company: t.Optional(t.String({ maxLength: 200 })),
  emails: t.Optional(t.Array(t.String({ maxLength: 100 }))),
  name: t.Optional(t.String({ maxLength: 200 })),
  notes: t.Optional(t.String()),
  phones: t.Optional(t.Array(t.String({ maxLength: 100 }))),
})

export const ContactAddressSchema = t.Object({
  account: t.String({ format: 'uri' }),
  address: NestedAddressSchema,
  client: t.Optional(t.String({ format: 'uri' })),
  contact: NestedContactSchema,
  created_at: t.Readonly(t.Date({ readOnly: true })),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  is_orderer: t.Optional(t.Boolean()),
  is_receiver: t.Optional(t.Boolean()),
  source: t.Optional(t.String({ maxLength: 100 })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const TasksBackgroundImportStateEnumSchema = t.UnionEnum(
  ['pending', 'started', 'completed', 'failed'],
  { default: undefined },
)

export const ContactAddressBackgroundImportSchema = t.Object({
  account: t.String({ format: 'uri' }),
  celery_task_id: t.Readonly(t.String({ readOnly: true })),
  completed_at: t.Readonly(t.Date({ readOnly: true })),
  contact_addresses_created: t.Readonly(t.Array(t.String({ format: 'uri' }), { readOnly: true })),
  contact_addresses_data: t.Array(t.Record(t.String(), t.Unknown()), { writeOnly: true }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  errors: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  failed_at: t.Readonly(t.Date({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  started_at: t.Readonly(t.Date({ readOnly: true })),
  state: t.Readonly(TasksBackgroundImportStateEnumSchema),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const ContactAddressExportSchema = t.Object({
  account__name: t.Optional(t.String({ default: '' })),
  address__apartment_number: t.Optional(t.String({ default: '' })),
  address__city: t.Optional(t.String({ default: '' })),
  address__country: t.Optional(t.String({ default: '' })),
  address__country_code: t.Optional(t.String({ default: '' })),
  address__formatted_address: t.Optional(t.String({ default: '' })),
  address__google_place_id: t.Optional(t.String({ default: '' })),
  address__house_number: t.Optional(t.String({ default: '' })),
  address__location: LocationSchema,
  address__point_of_interest: t.Optional(t.String({ default: '' })),
  address__postal_code: t.Optional(t.String({ default: '' })),
  address__raw_address: t.Optional(t.String({ default: '' })),
  address__state: t.Optional(t.String({ default: '' })),
  address__street: t.Optional(t.String({ default: '' })),
  contact__company: t.Optional(t.String({ default: '' })),
  contact__emails: t.Optional(t.Array(t.String({ default: '' }))),
  contact__name: t.Optional(t.String({ default: '' })),
  contact__notes: t.Optional(t.String({ default: '' })),
  contact__phones: t.Optional(t.Array(t.String({ default: '' }))),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  is_orderer: t.Optional(t.Boolean()),
  is_receiver: t.Optional(t.Boolean()),
  source: t.Optional(t.String({ maxLength: 100 })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const OrderSchema = t.Object({
  account: t.String({ format: 'uri' }),
  auto_assign: t.Optional(t.Boolean()),
  client: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  reference: t.Optional(t.String({ maxLength: 100 })),
  tasks: t.Array(t.String({ format: 'uri' })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const TaskMetadataSchema = t.Object({
  accepted_distance: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()]),
  ),
  accepted_duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  active_distance: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()])),
  active_duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  assigned_distance: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()]),
  ),
  assigned_duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  cancelled_distance: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()]),
  ),
  cancelled_duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  completed_distance: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()]),
  ),
  completed_duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  documents_count: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()])),
  events_count: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()])),
  failed_distance: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()])),
  failed_duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  forms_completed_count: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()])),
  forms_count: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()])),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  last_accepted_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_active_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_assigned_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_cancelled_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_completed_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_failed_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_task_event_notes: t.Optional(t.String()),
  last_transit_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_unassigned_at: t.Optional(t.Union([t.Date(), t.Null()])),
  signatures_count: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()])),
  task: t.String({ format: 'uri' }),
  task_event_notes_count: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()]),
  ),
  transit_distance: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()])),
  transit_duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  unassigned_distance: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()]),
  ),
  unassigned_duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const TaskCategoryEnumSchema = t.UnionEnum(
  ['assignment', 'pick_up', 'drop_off', 'warehouse'],
  { default: undefined },
)

export const LegacyNestedContactSchema = t.Object(
  {
    company: t.Optional(t.String({ maxLength: 200 })),
    email: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
    emails: t.Optional(t.Array(t.String({ maxLength: 100 }))),
    name: t.Optional(t.String({ maxLength: 200 })),
    notes: t.Optional(t.String()),
    phone: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
    phones: t.Optional(t.Array(t.String({ maxLength: 100 }))),
  },
  {
    description:
      'Support depreciated fields phone and email\n\nwrite to new fields phones[0] and emails[0]',
  },
)

export const TaskStateEnumSchema = t.UnionEnum(
  ['unassigned', 'assigned', 'accepted', 'transit', 'active', 'completed', 'failed', 'cancelled'],
  { default: undefined },
)

export const LegacyTaskSchema = t.Object({
  account: t.String({ format: 'uri' }),
  actions: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  address: NestedAddressSchema,
  assignee: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  assignee_proximity: t.Readonly(AssigneeProximityEnumSchema),
  auto_assign: t.Optional(t.Boolean()),
  cancelled_at: t.Readonly(t.Date({ readOnly: true })),
  category: t.Optional(TaskCategoryEnumSchema),
  complete_after: t.Optional(t.Union([t.Date(), t.Null()])),
  complete_before: t.Optional(t.Union([t.Date(), t.Null()])),
  completed_at: t.Readonly(t.Date({ readOnly: true })),
  contact: t.Optional(LegacyNestedContactSchema),
  counts: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  description: t.Optional(t.String()),
  documents: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  events: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  forms: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  is_full_load: t.Optional(t.Boolean()),
  issues: t.Readonly(t.Array(t.String({ readOnly: true }), { readOnly: true })),
  metafields: t.Optional(t.Record(t.String(), t.Unknown())),
  order: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  order_reference: t.Readonly(t.String({ readOnly: true })),
  orderer: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  orderer_name: t.Readonly(t.String({ readOnly: true })),
  position: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 253402300799 }), t.Null()]),
  ),
  priority: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  receiver: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  reference: t.Optional(t.String({ maxLength: 100 })),
  route: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  scheduled_time: t.Optional(t.Union([t.Date(), t.Null()])),
  signatures: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  size: t.Optional(
    t.Union([t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 })), t.Null()]),
  ),
  state: t.Readonly(TaskStateEnumSchema),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const TimeLocationStateEnumSchema = t.UnionEnum(['unknown', 'stopped', 'moving'], {
  default: undefined,
})

export const WorkerFeatureSchema = t.Object(
  {
    accuracy: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
    ),
    altitude: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    battery_level: t.Optional(
      t.Union([t.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), t.Null()]),
    ),
    created_at: t.Readonly(t.Date({ readOnly: true })),
    heading: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    id: t.String({ format: 'uuid' }),
    location: LocationSchema,
    model: t.Readonly(t.String({ readOnly: true })),
    source: t.Readonly(t.String({ readOnly: true })),
    speed: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    state: t.Optional(TimeLocationStateEnumSchema),
    time: t.Date(),
    time_location: t.Readonly(t.String({ format: 'uri', readOnly: true })),
    updated_at: t.Readonly(t.Date({ readOnly: true })),
    url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
    user: t.Readonly(t.String({ format: 'uri', readOnly: true })),
    user_name: t.Readonly(t.String({ readOnly: true })),
  },
  {
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export const DashboardSceneSchema = t.Object({
  assigned_task_counts: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  orders: t.Array(OrderSchema),
  task_metadatas: t.Array(TaskMetadataSchema),
  tasks: t.Array(LegacyTaskSchema),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  worker_features: t.Array(WorkerFeatureSchema),
  workers: t.Array(AccountUserSchema),
})

export const DeviceSchema = t.Object({
  battery_level: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()])),
  brand: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  build_number: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  device_country: t.Optional(t.Union([t.String({ maxLength: 2 }), t.Null()])),
  device_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  device_locale: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  free_disk_storage: t.Optional(
    t.Union([
      t.Integer({ format: 'int64', minimum: -9223372036854776000, maximum: 9223372036854776000 }),
      t.Null(),
    ]),
  ),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  ios_app_tracking_permission: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  is_charging: t.Optional(t.Union([t.Boolean(), t.Null()])),
  location_permission: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  manufacturer: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  model: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  motion_permission: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  notification_permission: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  readable_version: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  system_name: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  system_version: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  timezone: t.Optional(t.Union([TimezoneEnumSchema, BlankEnumSchema])),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  user: t.String({ format: 'uri' }),
  version: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
})

export const SourceEnumSchema = t.UnionEnum(['web', 'mobile', 'integration'], {
  default: undefined,
})

export const NullEnumSchema = t.Null()

export const DocumentSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  description: t.Optional(t.String()),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  file: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  file_name: t.Readonly(t.String({ readOnly: true })),
  file_upload: t.Optional(t.Union([t.String({ format: 'uri', writeOnly: true }), t.Null()])),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  mimetype: t.Readonly(t.String({ readOnly: true })),
  order: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  source: t.Optional(
    t.Union([t.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  task: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  thumbnail: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  visible_to_client: t.Optional(t.Boolean()),
  visible_to_worker: t.Optional(t.Boolean()),
})

export const DocumentDeleteActionSchema = t.Object({
  account: t.String({ format: 'uri' }),
  documents: t.Array(t.String({ format: 'uri' })),
})

export const EmailStateEnumSchema = t.UnionEnum(
  ['queued', 'over_quota', 'sent', 'failed', 'received'],
  { default: undefined },
)

export const EmailSchema = t.Object({
  account: t.String({ format: 'uri' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  external_id: t.Optional(t.String({ maxLength: 34 })),
  failed_at: t.Readonly(t.Date({ readOnly: true })),
  from_email: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  message: t.String(),
  notification: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  received_at: t.Readonly(t.Date({ readOnly: true })),
  reply_to_email: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  sender: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  sent_at: t.Readonly(t.Date({ readOnly: true })),
  state: t.Readonly(EmailStateEnumSchema),
  subject: t.String({ maxLength: 250 }),
  to_emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const EventEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ExportModelEnumSchema = t.Literal('tasks')

export const FormatEnumSchema = t.UnionEnum(['json', 'xlsx'], { default: undefined })

export const ExportSchema = t.Object({
  account: t.String({ format: 'uri' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  export_model: ExportModelEnumSchema,
  field_names: t.Optional(t.Union([t.Array(t.String({ maxLength: 100 })), t.Null()])),
  format: FormatEnumSchema,
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  link: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const FieldEnumSchema = t.UnionEnum(['state', 'assignee_proximity'], { default: undefined })

export const FormRuleSchema = t.Object({
  account: t.String({ format: 'uri' }),
  edit_url: t.String({ format: 'uri', maxLength: 200 }),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.Optional(t.Boolean()),
  name: t.String({ maxLength: 50 }),
  pdf_url: t.Optional(t.Union([t.String({ format: 'uri', maxLength: 200 }), t.Null()])),
  rules: t.Record(t.String(), t.Unknown()),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  view_url: t.Optional(t.Union([t.String({ format: 'uri', maxLength: 200 }), t.Null()])),
})

export const ImportMappingLineSchema = t.Object({
  format: t.Optional(t.Union([t.String({ maxLength: 200 }), t.Null()])),
  from_field: t.String({ maxLength: 100 }),
  to_field: t.Optional(t.String({ maxLength: 100 })),
})

export const ImportMappingSchema = t.Object({
  account: t.String({ format: 'uri' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  field_names: t.Array(t.String(), { writeOnly: true }),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  lines: t.Array(ImportMappingLineSchema),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const IntegrationRequestSchema = t.Object({
  account: t.String({ format: 'uri' }),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ maxLength: 200 }),
  notes: t.Optional(t.String()),
  user: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const InvoiceAccountSchema = t.Object({
  billing_email: t.Optional(
    t.String({ format: 'email', maxLength: 254, title: 'Billing email address' }),
  ),
  billing_reference: t.Optional(t.String({ maxLength: 20 })),
  billing_vat: t.Optional(t.Boolean()),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ maxLength: 100 }),
  registry_code: t.Optional(t.String({ maxLength: 20 })),
  slug: t.Readonly(t.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
  vatin: t.Optional(t.String({ maxLength: 20 })),
})

export const InvoiceBillingMethodEnumSchema = t.UnionEnum(['braintree', 'invoice', 'stripe'], {
  default: undefined,
})

export const InvoiceItemSchema = t.Object({
  created_at: t.Readonly(t.Date({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  invoice: t.String({ format: 'uri' }),
  name: t.String({ maxLength: 200 }),
  quantity: t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,4})?$' }),
  total: t.Readonly(t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true })),
  unit: t.Optional(t.String({ maxLength: 50 })),
  unit_price: t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$' }),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const InvoiceStateEnumSchema = t.UnionEnum(
  ['draft', 'confirmed', 'overdue', 'paid', 'cancelled'],
  { default: undefined },
)

export const InvoiceSchema = t.Object({
  account: t.Readonly(InvoiceAccountSchema),
  billing_method: t.Readonly(InvoiceBillingMethodEnumSchema),
  confirmed_at: t.Readonly(t.Date({ readOnly: true })),
  confirmed_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  currency: t.Readonly(t.String({ readOnly: true })),
  due_date: t.Optional(t.Union([t.Date(), t.Null()])),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  items: t.Readonly(t.Array(InvoiceItemSchema, { readOnly: true })),
  paid_at: t.Readonly(t.Date({ readOnly: true })),
  period: t.Readonly(
    t.Array(t.Date(), {
      description: 'Indicates what period the price was calculated for',
      readOnly: true,
    }),
  ),
  pricing: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  state: t.Readonly(InvoiceStateEnumSchema),
  total_no_vat: t.Readonly(t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true })),
  total_vat: t.Readonly(t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true })),
  total_with_vat: t.Readonly(t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  vat: t.Readonly(t.Boolean({ readOnly: true })),
})

export const ValueTypeEnumSchema = t.UnionEnum(['string', 'integer', 'decimal', 'choice'], {
  default: undefined,
})

export const MetafieldSchema = t.Object({
  account: t.String({ format: 'uri' }),
  choices: t.Optional(t.Union([t.Array(t.String({ maxLength: 100 })), t.Null()])),
  choices_url: t.Optional(t.Union([t.String({ format: 'uri', maxLength: 200 }), t.Null()])),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  field_name: t.Readonly(t.String({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  is_editable: t.Optional(t.Boolean({ description: 'Editable by manager' })),
  is_editable_assignee: t.Optional(t.Boolean({ description: 'Editable by assignee' })),
  is_persistent: t.Optional(
    t.Boolean({ description: 'Metadata, that will be copied to on recurrence.' }),
  ),
  is_required: t.Optional(t.Boolean()),
  is_searchable: t.Optional(t.Boolean()),
  key: t.String({ pattern: '[a-z0-9]+$', maxLength: 20 }),
  label: t.Optional(t.String({ maxLength: 40 })),
  namespace: t.Optional(t.String({ pattern: '[a-z0-9]+$', maxLength: 20, default: 'gsmtasks' })),
  ordering: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  show_in_detail_view: t.Optional(t.Boolean()),
  show_in_list_view: t.Optional(t.Boolean()),
  show_in_mobile_app: t.Optional(t.Boolean()),
  show_in_pod: t.Optional(t.Boolean({ title: 'Show in proof of delivery' })),
  show_when_task_type_assignment: t.Optional(t.Boolean()),
  show_when_task_type_drop_off: t.Optional(t.Boolean()),
  show_when_task_type_pick_up: t.Optional(t.Boolean()),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  value_type: t.Optional(ValueTypeEnumSchema),
})

export const MethodEnumSchema = t.UnionEnum(['app', 'email', 'sms'], { default: undefined })

export const ModeEnumSchema = t.UnionEnum(['online', 'offline'], { default: undefined })

export const RecipientEnumSchema = t.UnionEnum(
  ['account', 'assignee', 'orderer', 'contact', 'client'],
  { default: undefined },
)

export const NotificationSchema = t.Object({
  add_tracking_link: t.Optional(t.Boolean()),
  assignee_proximity: t.Optional(
    t.Union([t.Union([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  emails: t.Optional(t.Union([t.Array(t.String({ format: 'email' })), t.Null()])),
  event: t.Optional(
    t.Union([t.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  message: t.Optional(t.String()),
  method: t.Readonly(MethodEnumSchema),
  phones: t.Optional(t.Array(t.String({ maxLength: 128 }))),
  recipient: t.Optional(
    t.Union([t.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  sent_at: t.Optional(t.Union([t.Date(), t.Null()])),
  sms_count: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  state: t.Optional(
    t.Union([t.Union([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  task: t.String({ format: 'uri' }),
  template: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  via_app: t.Readonly(t.Boolean({ readOnly: true })),
  via_email: t.Readonly(t.Boolean({ readOnly: true })),
  via_sms: t.Readonly(t.Boolean({ readOnly: true })),
})

export const NotificationTemplateSchema = t.Object({
  account: t.String({ format: 'uri' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  email_reply_to: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  event: t.Optional(t.Union([EventEnumSchema, BlankEnumSchema])),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.Optional(t.Boolean()),
  message: t.String(),
  name: t.String({ maxLength: 100 }),
  phones: t.Optional(t.Array(t.String({ maxLength: 128 }))),
  recipient: t.Optional(
    t.Union([t.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  scheduled_time_change: t.Optional(t.Boolean()),
  state: t.Optional(t.Union([TaskStateEnumSchema, BlankEnumSchema])),
  task_category: t.Optional(
    t.Union([t.Union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  via_app: t.Optional(t.Boolean()),
  via_email: t.Optional(t.Boolean()),
  via_sms: t.Optional(t.Boolean()),
})

export const OnDutySchema = t.Object({ account: t.String({ format: 'uri' }) })

export const PublicUserSchema = t.Object({
  display_name: t.Readonly(t.String({ readOnly: true })),
  email: t.String({ format: 'email' }),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const OrderListSceneSchema = t.Object({
  assignees: t.Array(PublicUserSchema),
  clients: t.Array(ClientSchema),
  orders: t.Array(OrderSchema),
  tasks: t.Array(LegacyTaskSchema),
})

export const TaskSerializerV2Schema = t.Object({
  account: t.String({ format: 'uri' }),
  actions: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  address: t.Optional(NestedAddressSchema),
  assignee: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  assignee_proximity: t.Readonly(AssigneeProximityEnumSchema),
  auto_assign: t.Optional(t.Boolean()),
  barcodes: t.Optional(t.Array(t.String({ maxLength: 128 }))),
  cancelled_at: t.Readonly(t.Date({ readOnly: true })),
  category: t.Optional(TaskCategoryEnumSchema),
  complete_after: t.Optional(t.Union([t.Date(), t.Null()])),
  complete_before: t.Optional(t.Union([t.Date(), t.Null()])),
  completed_at: t.Readonly(t.Date({ readOnly: true })),
  contact: t.Optional(NestedContactSchema),
  contact_address: t.Optional(t.Union([t.String({ format: 'uri', writeOnly: true }), t.Null()])),
  contact_address_external_id: t.Optional(t.Union([t.String({ writeOnly: true }), t.Null()])),
  counts: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  description: t.Optional(t.String()),
  documents: t.Optional(t.Array(t.String({ format: 'uri' }))),
  duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  forms: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  issues: t.Readonly(t.Array(t.String({ readOnly: true }), { readOnly: true })),
  metafields: t.Optional(t.Record(t.String(), t.Unknown())),
  order: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  orderer: t.Optional(t.Union([t.String({ format: 'uri', writeOnly: true }), t.Null()])),
  orderer_name: t.Readonly(t.String({ readOnly: true })),
  position: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 253402300799 }), t.Null()]),
  ),
  priority: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  reference: t.Optional(t.String({ maxLength: 100 })),
  route: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  scheduled_time: t.Optional(t.Union([t.Date(), t.Null()])),
  signatures: t.Optional(t.Array(t.String({ format: 'uri' }))),
  size: t.Optional(
    t.Union([t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 })), t.Null()]),
  ),
  state: t.Readonly(TaskStateEnumSchema),
  trackers: t.Readonly(t.Array(t.String({ format: 'uri' }), { readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const OrderSerializerV2Schema = t.Object({
  account: t.String({ format: 'uri' }),
  auto_assign: t.Optional(t.Boolean()),
  client: t.Optional(t.String({ format: 'uri' })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  description: t.Optional(t.String()),
  documents: t.Readonly(t.Array(t.String({ format: 'uri' }), { readOnly: true })),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  orderer: t.Optional(NestedContactSchema),
  reference: t.Optional(t.String({ maxLength: 100 })),
  tasks: t.Optional(t.Array(t.String({ format: 'uri' }))),
  tasks_data: t.Optional(t.Array(TaskSerializerV2Schema, { writeOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedAccountListSchema = t.Array(AccountSchema)

export const PaginatedAccountRoleListSchema = t.Array(AccountRoleSchema)

export const PaginatedAddonListSchema = t.Array(AddonSchema)

export const PaginatedBraintreeCustomerListSchema = t.Array(BraintreeCustomerSchema)

export const PaginatedBraintreeTransactionListSchema = t.Array(BraintreeTransactionSchema)

export const PaginatedClientListSchema = t.Array(ClientSchema)

export const PaginatedClientRoleListSchema = t.Array(ClientRoleSchema)

export const PaginatedConfigurationSerializerV2ListSchema = t.Array(ConfigurationSerializerV2Schema)

export const PaginatedContactAddressBackgroundImportListSchema = t.Array(
  ContactAddressBackgroundImportSchema,
)

export const PaginatedContactAddressExportListSchema = t.Array(ContactAddressExportSchema)

export const PaginatedContactAddressListSchema = t.Array(ContactAddressSchema)

export const PaginatedDashboardSceneListSchema = t.Array(DashboardSceneSchema)

export const PaginatedDeviceListSchema = t.Array(DeviceSchema)

export const PaginatedDocumentListSchema = t.Array(DocumentSchema)

export const PaginatedEmailListSchema = t.Array(EmailSchema)

export const PaginatedExportListSchema = t.Array(ExportSchema)

export const PaginatedFormRuleListSchema = t.Array(FormRuleSchema)

export const PaginatedImportMappingListSchema = t.Array(ImportMappingSchema)

export const PaginatedInvoiceListSchema = t.Array(InvoiceSchema)

export const PaginatedMetafieldListSchema = t.Array(MetafieldSchema)

export const PaginatedNotificationListSchema = t.Array(NotificationSchema)

export const PaginatedNotificationTemplateListSchema = t.Array(NotificationTemplateSchema)

export const PaginatedOrderListSceneListSchema = t.Array(OrderListSceneSchema)

export const PaginatedOrderSerializerV2ListSchema = t.Array(OrderSerializerV2Schema)

export const PushNotificationStateEnumSchema = t.UnionEnum(
  ['queued', 'pending', 'failed', 'sent'],
  { default: undefined },
)

export const PushNotificationSchema = t.Object({
  account: t.String({ format: 'uri' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  error: t.Optional(t.Union([t.String(), t.Null()])),
  event: t.Optional(
    t.Union([t.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  external_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  failed_at: t.Readonly(t.Date({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  message: t.String(),
  notification: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  pending_at: t.Readonly(t.Date({ readOnly: true })),
  recipient: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  sent_at: t.Readonly(t.Date({ readOnly: true })),
  state: t.Readonly(PushNotificationStateEnumSchema),
  subject: t.Optional(t.String()),
  task: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedPushNotificationListSchema = t.Array(PushNotificationSchema)

export const RecurrenceSchema = t.Object({
  account: t.String({ format: 'uri' }),
  assignee: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.Optional(t.Boolean({ default: true })),
  last_recurred_at: t.Readonly(t.Date({ readOnly: true })),
  last_scheduled_at: t.Readonly(t.Date({ readOnly: true })),
  next_scheduled_at: t.Readonly(t.Date({ readOnly: true })),
  order: t.String({ format: 'uri' }),
  rrule: t.String(),
  tasks_data: t.Optional(t.Record(t.String(), t.Unknown())),
  timezone: t.Optional(TimezoneEnumSchema),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedRecurrenceListSchema = t.Array(RecurrenceSchema)

export const TaskSchema = t.Object({
  account: t.String({ format: 'uri' }),
  actions: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  address: NestedAddressSchema,
  assignee: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  assignee_proximity: t.Readonly(AssigneeProximityEnumSchema),
  auto_assign: t.Optional(t.Boolean()),
  cancelled_at: t.Readonly(t.Date({ readOnly: true })),
  category: t.Optional(TaskCategoryEnumSchema),
  complete_after: t.Optional(t.Union([t.Date(), t.Null()])),
  complete_before: t.Optional(t.Union([t.Date(), t.Null()])),
  completed_at: t.Readonly(t.Date({ readOnly: true })),
  contact: t.Optional(NestedContactSchema),
  counts: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  description: t.Optional(t.String()),
  documents: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  events: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  forms: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  is_full_load: t.Optional(t.Boolean()),
  issues: t.Readonly(t.Array(t.String({ readOnly: true }), { readOnly: true })),
  metafields: t.Optional(t.Record(t.String(), t.Unknown())),
  order: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  order_reference: t.Readonly(t.String({ readOnly: true })),
  orderer: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  orderer_name: t.Readonly(t.String({ readOnly: true })),
  position: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 253402300799 }), t.Null()]),
  ),
  priority: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  receiver: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  reference: t.Optional(t.String({ maxLength: 100 })),
  route: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  scheduled_time: t.Optional(t.Union([t.Date(), t.Null()])),
  signatures: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  size: t.Optional(
    t.Union([t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 })), t.Null()]),
  ),
  state: t.Readonly(TaskStateEnumSchema),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const RecurrenceListSceneSchema = t.Object({
  assignees: t.Array(ReadableUserSchema),
  clients: t.Array(ClientSchema),
  orders: t.Array(OrderSchema),
  recurrences: t.Array(RecurrenceSchema),
  tasks: t.Array(TaskSchema),
})

export const PaginatedRecurrenceListSceneListSchema = t.Array(RecurrenceListSceneSchema)

export const ReviewSchema = t.Object({
  comment: t.Optional(t.String()),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  last_assignee: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  last_task: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  rating: t.Integer({ minimum: 1, maximum: 5 }),
  tracker: t.String({ format: 'uri' }),
})

export const PaginatedReviewListSchema = t.Array(ReviewSchema)

export const RouteSchema = t.Object({
  account: t.String({ format: 'uri' }),
  assignee: t.Optional(t.String({ format: 'uri' })),
  code: t.String({ maxLength: 100 }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  description: t.Optional(t.String()),
  end_location: t.Optional(t.Union([LocationSchema, t.Null()])),
  end_time: t.Optional(t.Union([t.Date(), t.Null()])),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  start_location: t.Optional(t.Union([LocationSchema, t.Null()])),
  start_time: t.Optional(t.Union([t.Date(), t.Null()])),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedRouteListSchema = t.Array(RouteSchema)

export const RouteOptimizationSerializerV2StateEnumSchema = t.UnionEnum(
  ['pending', 'started', 'ready', 'completed', 'over_quota', 'failed'],
  { default: undefined },
)

export const RouteOptimizationSerializerV2Schema = t.Object({
  account: t.String({ format: 'uri' }),
  assignees: t.Array(t.String({ format: 'uri' })),
  commit: t.Optional(t.Boolean()),
  commited_at: t.Readonly(t.Date({ readOnly: true })),
  completed_at: t.Readonly(t.Date({ readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Optional(t.String({ format: 'uri' })),
  end_location: t.Optional(t.Union([LocationSchema, t.Null()])),
  errors: t.Readonly(t.String({ format: 'json-pointer', readOnly: true })),
  failed_at: t.Readonly(t.Date({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  objective: t.Optional(t.Union([t.Union([ObjectiveEnumSchema, NullEnumSchema]), t.Null()])),
  ready_at: t.Readonly(t.Date({ readOnly: true })),
  scheduled_at: t.Readonly(t.Date({ readOnly: true })),
  start_location: t.Optional(t.Union([LocationSchema, t.Null()])),
  start_time: t.Optional(t.Union([t.Date(), t.Null()])),
  started_at: t.Readonly(t.Date({ readOnly: true })),
  state: t.Readonly(RouteOptimizationSerializerV2StateEnumSchema),
  tasks: t.Array(t.String({ format: 'uri' })),
  total_distance: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  total_duration: t.Readonly(t.Object({}, { default: '4 10:55:34.12', readOnly: true })),
  unassign_not_optimal: t.Optional(t.Boolean()),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedRouteOptimizationSerializerV2ListSchema = t.Array(
  RouteOptimizationSerializerV2Schema,
)

export const S3FileUploadSchema = t.Object(
  {
    created_at: t.Readonly(t.Date({ readOnly: true })),
    created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
    file: t.Readonly(t.String({ format: 'uri', readOnly: true })),
    file_name: t.String({ maxLength: 100, writeOnly: true }),
    file_type: t.String({ maxLength: 100, writeOnly: true }),
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    s3_signature: t.Readonly(
      t.Union([t.Record(t.String(), t.Unknown(), { readOnly: true }), t.Null()]),
    ),
    source: t.Optional(
      t.Union([t.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
    ),
    updated_at: t.Readonly(t.Date({ readOnly: true })),
    url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  },
  {
    description:
      'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
  },
)

export const PaginatedS3FileUploadListSchema = t.Array(S3FileUploadSchema)

export const SMSSchema = t.Object({
  account: t.String({ format: 'uri' }),
  alphanumeric_sender_id: t.Optional(t.String({ maxLength: 20 })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  error: t.Optional(t.Union([t.String(), t.Null()])),
  external_id: t.Optional(t.String({ maxLength: 34 })),
  failed_at: t.Readonly(t.Date({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  message: t.Optional(t.Union([t.String(), t.Null()])),
  notification: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  phone: t.String({ maxLength: 128 }),
  received_at: t.Readonly(t.Date({ readOnly: true })),
  segments_count: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  sender: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  sent_at: t.Readonly(t.Date({ readOnly: true })),
  state: t.Readonly(EmailStateEnumSchema),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedSMSListSchema = t.Array(SMSSchema)

export const SignatureSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  documents: t.Optional(t.Array(t.String({ format: 'uri' }))),
  file: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  file_name: t.Readonly(t.String({ readOnly: true })),
  file_upload: t.String({ format: 'uri', writeOnly: true }),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  location: t.Optional(t.Union([LocationSchema, t.Null()])),
  mimetype: t.Readonly(t.String({ readOnly: true })),
  signer: NestedContactSchema,
  source: t.Optional(
    t.Union([t.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  task: t.String({ format: 'uri' }),
  thumbnail: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedSignatureListSchema = t.Array(SignatureSchema)

export const StripePaymentStateEnumSchema = t.UnionEnum(
  ['draft', 'failed', 'saved', 'settled', 'rejected', 'retried', 'cancelled'],
  { default: undefined },
)

export const StripeStateEnumSchema = t.UnionEnum(
  [
    'requires_payment_method',
    'requires_confirmation',
    'requires_capture',
    'requires_action',
    'processing',
    'succeeded',
    'canceled',
  ],
  { default: undefined },
)

export const StripePaymentSchema = t.Object({
  amount: t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$' }),
  billable_account: t.String({ format: 'uri' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  currency: t.Optional(t.String({ maxLength: 3 })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  invoice: t.Union([t.String({ format: 'uri' }), t.Null()]),
  response: t.Optional(t.Union([t.String(), t.Null()])),
  state: t.Optional(StripePaymentStateEnumSchema),
  stripe_id: t.Optional(t.Union([t.String({ maxLength: 36 }), t.Null()])),
  stripe_state: t.Optional(t.Union([t.Union([StripeStateEnumSchema, NullEnumSchema]), t.Null()])),
  timestamp: t.Optional(t.Union([t.Date(), t.Null()])),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedStripePaymentListSchema = t.Array(StripePaymentSchema)

export const TaskAddressFeatureSchema = t.Object(
  {
    category: t.Optional(TaskCategoryEnumSchema),
    formatted_address: t.Readonly(t.String({ readOnly: true })),
    geometry: LocationSchema,
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    model: t.Readonly(t.String({ readOnly: true })),
    state: t.Optional(TaskStateEnumSchema),
    task: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  },
  {
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export const PaginatedTaskAddressFeatureListSchema = t.Array(TaskAddressFeatureSchema)

export const TaskCommandStateEnumSchema = t.UnionEnum(['pending', 'accepted', 'rejected'], {
  default: undefined,
})

export const TaskCommandTaskDataSchema = t.Object({
  address: t.Optional(NestedAddressSchema),
  metafields: t.Optional(t.Record(t.String(), t.Unknown())),
  position: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 253402300799 })),
  scheduled_time: t.Optional(t.Date()),
})

export const TaskCommandSchema = t.Object({
  accepted_at: t.Optional(t.Union([t.Date(), t.Null()])),
  account: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  action: ActionEnumSchema,
  assignee: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  error_message: t.Optional(t.String()),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  location: t.Optional(t.Union([LocationSchema, t.Null()])),
  notes: t.Optional(t.String({ description: 'Task command notes' })),
  rejected_at: t.Optional(t.Union([t.Date(), t.Null()])),
  state: t.Optional(TaskCommandStateEnumSchema),
  task: t.String({ format: 'uri' }),
  task_data: t.Optional(TaskCommandTaskDataSchema),
  time: t.Date(),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  user: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedTaskCommandListSchema = t.Array(TaskCommandSchema)

export const TaskEventTransitionStatesEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const TaskEventTaskSchema = t.Object({
  account: t.String({ format: 'uri' }),
  actions: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  address: t.Optional(NestedAddressSchema),
  assignee: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  assignee_proximity: t.Readonly(AssigneeProximityEnumSchema),
  auto_assign: t.Optional(t.Boolean()),
  barcodes: t.Optional(t.Array(t.String({ maxLength: 128 }))),
  cancelled_at: t.Readonly(t.Date({ readOnly: true })),
  category: t.Optional(TaskCategoryEnumSchema),
  complete_after: t.Optional(t.Union([t.Date(), t.Null()])),
  complete_before: t.Optional(t.Union([t.Date(), t.Null()])),
  completed_at: t.Readonly(t.Date({ readOnly: true })),
  contact: t.Optional(NestedContactSchema),
  contact_address: t.Optional(t.Union([t.String({ format: 'uri', writeOnly: true }), t.Null()])),
  contact_address_external_id: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
  counts: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  description: t.Optional(t.String()),
  documents: t.Optional(t.Array(t.String({ format: 'uri' }))),
  duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  forms: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  issues: t.Readonly(t.Array(t.String({ readOnly: true }), { readOnly: true })),
  metafields: t.Optional(t.Record(t.String(), t.Unknown())),
  order: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  orderer: t.Optional(t.Union([t.String({ format: 'uri', writeOnly: true }), t.Null()])),
  orderer_name: t.Readonly(t.String({ readOnly: true })),
  position: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 253402300799 }), t.Null()]),
  ),
  priority: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  reference: t.Optional(t.String({ maxLength: 100 })),
  route: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  scheduled_time: t.Optional(t.Union([t.Date(), t.Null()])),
  signatures: t.Optional(t.Array(t.String({ format: 'uri' }))),
  size: t.Optional(
    t.Union([t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 })), t.Null()]),
  ),
  state: t.Readonly(TaskStateEnumSchema),
  trackers: t.Readonly(t.Array(t.String({ format: 'uri' }), { readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const TaskEventSerializerV2Schema = t.Object({
  account: t.String({ format: 'uri' }),
  assignee: t.String({ format: 'uri' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  event: t.Readonly(EventEnumSchema),
  field: t.Readonly(t.Union([FieldEnumSchema, BlankEnumSchema], { readOnly: true })),
  from_state: t.Readonly(TaskEventTransitionStatesEnumSchema),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  location: t.Optional(t.Union([LocationSchema, t.Null()])),
  notes: t.Optional(t.String({ description: 'Event notes' })),
  task: TaskEventTaskSchema,
  task_command: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  to_state: t.Readonly(TaskEventTransitionStatesEnumSchema),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  user: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedTaskEventSerializerV2ListSchema = t.Array(TaskEventSerializerV2Schema)

export const TaskEventTrackSchema = t.Object(
  {
    assignee: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    created_at: t.Readonly(t.Date({ readOnly: true })),
    event: t.Readonly(EventEnumSchema),
    from_state: t.Readonly(TaskEventTransitionStatesEnumSchema),
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    model: t.Readonly(t.String({ readOnly: true })),
    notes: t.Optional(t.String({ description: 'Event notes' })),
    task: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    task_event: t.Readonly(t.String({ format: 'uri', readOnly: true })),
    to_state: t.Readonly(TaskEventTransitionStatesEnumSchema),
    track: t.Readonly(LocationSchema),
    updated_at: t.Readonly(t.Date({ readOnly: true })),
    url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
    user: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  },
  {
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export const PaginatedTaskEventTrackListSchema = t.Array(TaskEventTrackSchema)

export const TaskExportSchema = t.Object({
  account__name: t.String(),
  address__apartment_number: t.Optional(t.String({ default: '' })),
  address__city: t.Optional(t.String({ default: '' })),
  address__country: t.Optional(t.String({ default: '' })),
  address__country_code: t.Optional(t.String({ default: '' })),
  address__formatted_address: t.Optional(t.String({ default: '' })),
  address__geocode_failed_at: t.Optional(t.Date({ default: null })),
  address__geocoded_at: t.Optional(t.Date({ default: null })),
  address__google_place_id: t.Optional(t.String({ default: '' })),
  address__house_number: t.Optional(t.String({ default: '' })),
  address__location: LocationSchema,
  address__point_of_interest: t.Optional(t.String({ default: '' })),
  address__postal_code: t.Optional(t.String({ default: '' })),
  address__raw_address: t.Optional(t.String({ default: '' })),
  address__state: t.Optional(t.String({ default: '' })),
  address__street: t.Optional(t.String({ default: '' })),
  assignee__display_name: t.Readonly(t.String({ readOnly: true })),
  assignee__email: t.Optional(t.String({ format: 'email', default: '' })),
  assignee__phone: t.Optional(t.String({ default: '' })),
  assignee_proximity: t.Optional(AssigneeProximityEnumSchema),
  auto_assign: t.Optional(t.Boolean()),
  cancelled_at: t.Optional(t.Union([t.Date(), t.Null()])),
  category: t.Optional(TaskCategoryEnumSchema),
  complete_after: t.Optional(t.Union([t.Date(), t.Null()])),
  complete_before: t.Optional(t.Union([t.Date(), t.Null()])),
  completed_at: t.Optional(t.Union([t.Date(), t.Null()])),
  contact__company: t.Optional(t.String({ default: '' })),
  contact__emails: t.Optional(t.Array(t.String({ default: '' }))),
  contact__name: t.Optional(t.String({ default: '' })),
  contact__notes: t.Optional(t.String({ default: '' })),
  contact__phones: t.Optional(t.Array(t.String({ default: '' }))),
  contact_address_external_id: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by__display_name: t.Readonly(t.String({ readOnly: true })),
  created_by__email: t.Optional(t.String({ format: 'email', default: '' })),
  created_by__phone: t.Optional(t.String({ default: '' })),
  description: t.Optional(t.String()),
  duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  is_full_load: t.Optional(t.Boolean()),
  issues: t.Optional(t.Array(t.String({ default: '' }))),
  metadata__accepted_distance: t.Integer({ maximum: 9007199254740991 }),
  metadata__accepted_duration: t.Object({}, { default: '4 10:55:34.12' }),
  metadata__active_distance: t.Integer({ maximum: 9007199254740991 }),
  metadata__active_duration: t.Object({}, { default: '4 10:55:34.12' }),
  metadata__assigned_distance: t.Integer({ maximum: 9007199254740991 }),
  metadata__assigned_duration: t.Object({}, { default: '4 10:55:34.12' }),
  metadata__cancelled_distance: t.Integer({ maximum: 9007199254740991 }),
  metadata__cancelled_duration: t.Object({}, { default: '4 10:55:34.12' }),
  metadata__completed_distance: t.Integer({ maximum: 9007199254740991 }),
  metadata__completed_duration: t.Object({}, { default: '4 10:55:34.12' }),
  metadata__documents_count: t.Integer({ maximum: 9007199254740991 }),
  metadata__events_count: t.Integer({ maximum: 9007199254740991 }),
  metadata__failed_distance: t.Integer({ maximum: 9007199254740991 }),
  metadata__failed_duration: t.Object({}, { default: '4 10:55:34.12' }),
  metadata__forms_completed_count: t.Integer({ maximum: 9007199254740991 }),
  metadata__forms_count: t.Integer({ maximum: 9007199254740991 }),
  metadata__last_accepted_at: t.Optional(t.Date({ default: null })),
  metadata__last_active_at: t.Optional(t.Date({ default: null })),
  metadata__last_assigned_at: t.Optional(t.Date({ default: null })),
  metadata__last_cancelled_at: t.Optional(t.Date({ default: null })),
  metadata__last_completed_at: t.Optional(t.Date({ default: null })),
  metadata__last_failed_at: t.Optional(t.Date({ default: null })),
  metadata__last_task_event_notes: t.Optional(t.String({ default: '' })),
  metadata__last_transit_at: t.Optional(t.Date({ default: null })),
  metadata__last_unassigned_at: t.Optional(t.Date({ default: null })),
  metadata__signatures_count: t.Integer({ maximum: 9007199254740991 }),
  metadata__task_event_notes_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, default: 0 }),
  ),
  metadata__transit_distance: t.Integer({ maximum: 9007199254740991 }),
  metadata__transit_duration: t.Object({}, { default: '4 10:55:34.12' }),
  metadata__unassigned_distance: t.Integer({ maximum: 9007199254740991 }),
  metadata__unassigned_duration: t.Object({}, { default: '4 10:55:34.12' }),
  order__auto_assign: t.Optional(t.String({ default: '' })),
  order__created_at: t.Optional(t.Date({ default: null })),
  order__created_by: t.Optional(t.String({ default: '' })),
  order__external_id: t.Optional(t.String({ default: '' })),
  order__id: t.Optional(t.String({ default: '' })),
  order__orderer__company: t.Optional(t.String({ default: '' })),
  order__orderer__emails: t.Optional(t.Array(t.String({ default: '' }))),
  order__orderer__name: t.Optional(t.String({ default: '' })),
  order__orderer__notes: t.Optional(t.String({ default: '' })),
  order__orderer__phones: t.Optional(t.Array(t.String({ default: '' }))),
  order__reference: t.Optional(t.String({ default: '' })),
  orderer__name: t.Optional(t.String({ default: '' })),
  position: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 253402300799 }), t.Null()]),
  ),
  priority: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  reference: t.Optional(t.String({ maxLength: 100 })),
  route__code: t.Optional(t.String({ default: '' })),
  route__description: t.Optional(t.String({ default: '' })),
  scheduled_time: t.Optional(t.Union([t.Date(), t.Null()])),
  size: t.Optional(
    t.Union([t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 })), t.Null()]),
  ),
  state: t.String(),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const PaginatedTaskExportListSchema = t.Array(TaskExportSchema)

export const TaskFormSchema = t.Object({
  completed: t.Optional(t.Boolean()),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  edit_url: t.String({ format: 'uri', maxLength: 200 }),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  link: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  name: t.String({ maxLength: 50 }),
  pdf_url: t.Optional(t.String({ format: 'uri', maxLength: 200 })),
  task: t.String({ format: 'uri' }),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  view_url: t.Optional(t.String({ format: 'uri', maxLength: 200 })),
})

export const PaginatedTaskFormListSchema = t.Array(TaskFormSchema)

export const TaskEventSchema = t.Object({
  account: t.String({ format: 'uri' }),
  assignee: t.String({ format: 'uri' }),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  event: t.Readonly(EventEnumSchema),
  field: t.Readonly(t.Union([FieldEnumSchema, BlankEnumSchema], { readOnly: true })),
  from_state: t.Readonly(TaskEventTransitionStatesEnumSchema),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  location: t.Optional(t.Union([LocationSchema, t.Null()])),
  notes: t.Optional(t.String({ description: 'Event notes' })),
  task: t.String({ format: 'uri' }),
  task_command: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  to_state: t.Readonly(TaskEventTransitionStatesEnumSchema),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  user: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const TaskListSceneSchema = t.Object({
  clients: t.Array(ClientSchema),
  orders: t.Array(OrderSchema),
  task_events_with_notes: t.Array(TaskEventSchema),
  task_metadatas: t.Array(TaskMetadataSchema),
  tasks: t.Array(LegacyTaskSchema),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  users: t.Array(PublicUserSchema),
})

export const PaginatedTaskListSceneListSchema = t.Array(TaskListSceneSchema)

export const PaginatedTaskMetadataListSchema = t.Array(TaskMetadataSchema)

export const PaginatedTaskSerializerV2ListSchema = t.Array(TaskSerializerV2Schema)

export const TasksBackgroundImportSchema = t.Object({
  account: t.String({ format: 'uri' }),
  assignees: t.Readonly(t.Array(t.String({ format: 'uri' }), { readOnly: true })),
  celery_task_id: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()])),
  completed_at: t.Readonly(t.Date({ readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  errors: t.Optional(t.Record(t.String(), t.Unknown())),
  failed_at: t.Readonly(t.Date({ readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  mapping: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  started_at: t.Readonly(t.Date({ readOnly: true })),
  state: t.Readonly(TasksBackgroundImportStateEnumSchema),
  tasks_created: t.Readonly(t.Array(t.String({ format: 'uri' }), { readOnly: true })),
  tasks_data: t.Array(t.Record(t.String(), t.Unknown()), { writeOnly: true }),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedTasksBackgroundImportListSchema = t.Array(TasksBackgroundImportSchema)

export const TimeLocationFeatureSchema = t.Object(
  {
    accuracy: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
    ),
    altitude: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
    ),
    battery_level: t.Optional(
      t.Union([t.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), t.Null()]),
    ),
    created_at: t.Readonly(t.Date({ readOnly: true })),
    heading: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
    ),
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    location: LocationSchema,
    model: t.Readonly(t.String({ readOnly: true })),
    source: t.Readonly(t.String({ readOnly: true })),
    speed: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
    ),
    state: t.Optional(TimeLocationStateEnumSchema),
    time: t.Date(),
    updated_at: t.Readonly(t.Date({ readOnly: true })),
    user: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  },
  {
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export const PaginatedTimeLocationFeatureListSchema = t.Array(TimeLocationFeatureSchema)

export const TimeLocationSchema = t.Object({
  accuracy: t.Optional(
    t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  altitude: t.Optional(
    t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  battery_level: t.Optional(
    t.Union([t.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), t.Null()]),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  heading: t.Optional(
    t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  location: LocationSchema,
  source: t.Readonly(t.String({ readOnly: true })),
  speed: t.Optional(t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()])),
  state: t.Optional(TimeLocationStateEnumSchema),
  time: t.Date(),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  user: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedTimeLocationListSchema = t.Array(TimeLocationSchema)

export const TrackerSchema = t.Object({
  account: t.String({ format: 'uri' }),
  active_from: t.Optional(t.Union([t.Date(), t.Null()])),
  active_states: t.Optional(t.Array(TaskStateEnumSchema)),
  active_until: t.Optional(t.Union([t.Date(), t.Null()])),
  autozoom: t.Optional(t.Boolean()),
  created_by: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  max_zoom_level: t.Optional(
    t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  queued_states: t.Optional(t.Array(TaskStateEnumSchema)),
  reviewed_at: t.Readonly(t.Date({ readOnly: true })),
  reviews_allowed: t.Optional(t.Boolean()),
  show_call_action: t.Optional(t.Boolean()),
  show_destination: t.Optional(t.Boolean()),
  show_driver_info: t.Optional(t.Boolean()),
  show_eta: t.Optional(t.Boolean()),
  show_logo: t.Optional(t.Boolean()),
  show_path: t.Optional(t.Boolean()),
  show_predicted_delivery: t.Optional(t.Boolean()),
  show_sms_action: t.Optional(t.Boolean()),
  tasks: t.Array(t.String({ format: 'uri' })),
  tracking_page_url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const PaginatedTrackerListSchema = t.Array(TrackerSchema)

export const UserSchema = t.Union([
  OnDutySchema,
  AuthenticatedUserCreateSchema,
  AuthenticatedUserUpdateSchema,
  ReadableUserSchema,
])

export const PaginatedUserListSchema = t.Array(UserSchema)

export const WebhookStateEnumSchema = t.UnionEnum(['inactive', 'active', 'disabled'], {
  default: undefined,
})

export const VersionEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const WebhookSchema = t.Object({
  account: t.String({ format: 'uri' }),
  activated_at: t.Readonly(t.Date({ readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  disable_message: t.Readonly(t.String({ readOnly: true })),
  disabled_at: t.Readonly(t.Date({ readOnly: true })),
  document_events: t.Optional(t.Boolean()),
  failure_count: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  headers: t.Optional(t.Record(t.String(), t.Unknown())),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String({ maxLength: 100 }),
  notification_emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  review_events: t.Optional(t.Boolean()),
  shared_secret: t.Optional(t.String({ maxLength: 40 })),
  signature_events: t.Optional(t.Boolean()),
  state: t.Readonly(WebhookStateEnumSchema),
  target: t.String({ format: 'uri', maxLength: 200 }),
  task_events: t.Optional(t.Boolean()),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  version: t.Optional(VersionEnumSchema),
})

export const PaginatedWebhookListSchema = t.Array(WebhookSchema)

export const PaginatedWorkerFeatureListSchema = t.Array(WorkerFeatureSchema)

export const StatusEnumSchema = t.UnionEnum(['on_duty', 'off_duty'], { default: undefined })

export const WorkingStateSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  account_role: t.Optional(t.String({ format: 'uri' })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  mode: t.Optional(ModeEnumSchema),
  status: StatusEnumSchema,
  timestamp: t.Optional(t.Date()),
  user: t.Optional(t.String({ format: 'uri' })),
})

export const PaginatedWorkingStateListSchema = t.Array(WorkingStateSchema)

export const PasswordChangeSchema = t.Object({
  new_password1: t.String(),
  new_password2: t.String(),
  old_password: t.String(),
})

export const PasswordResetSchema = t.Object({ email: t.String({ format: 'email' }) })

export const PasswordResetConfirmSchema = t.Object({
  new_password1: t.String(),
  new_password2: t.String(),
  token: t.String(),
  uidb64: t.String(),
})

export const PatchedAccountSchema = t.Object({
  address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  assignee_proximity_radius: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  auto_assign_max_distance: t.Optional(
    t.Union([
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Maximum distance from task',
        description: 'How far can a task be auto assigned to a worker in meters?',
      }),
      t.Null(),
    ]),
  ),
  auto_assign_max_tasks: t.Optional(
    t.Union([
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Maximum tasks per worker',
        description: 'How many tasks can be auto assigned to a worker?',
      }),
      t.Null(),
    ]),
  ),
  auto_assign_optimize: t.Optional(
    t.Boolean({
      title: 'Optimize auto assignments',
      description: 'Check the optimizer results before assignment?',
    }),
  ),
  auto_assign_orders: t.Optional(t.Boolean()),
  auto_assign_rotate: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          title: 'Rotate assignee',
          description:
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          default: '4 10:55:34.12',
        },
      ),
      t.Null(),
    ]),
  ),
  auto_assign_time_before: t.Optional(t.Union([t.String(), t.Null()])),
  billing_address: t.Optional(t.String({ maxLength: 200 })),
  billing_company: t.Optional(t.String({ maxLength: 100 })),
  billing_country: t.Optional(t.String({ maxLength: 100 })),
  billing_email: t.Optional(
    t.String({ format: 'email', maxLength: 254, title: 'Billing email address' }),
  ),
  billing_method: t.ReadonlyOptional(AccountBillingMethodEnumSchema),
  billing_name: t.Optional(t.String({ maxLength: 100 })),
  billing_phone: t.Optional(t.String({ maxLength: 20 })),
  billing_vatin: t.Optional(t.String({ maxLength: 20 })),
  calendar_task_template: t.ReadonlyOptional(t.String({ readOnly: true })),
  country_code: t.Optional(t.Union([CountryCodeEnumSchema, BlankEnumSchema])),
  custom_integration_url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  dashboard_task_template: t.ReadonlyOptional(t.String({ readOnly: true })),
  dashboard_worker_limit: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, readOnly: true }),
  ),
  date_format: t.Optional(DateFormatEnumSchema),
  distance_units: t.Optional(DistanceUnitsEnumSchema),
  email: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  feature_address_autosuggest_provider: t.Optional(FeatureAddressAutosuggestProviderEnumSchema),
  feature_app_task_search: t.Optional(t.Boolean()),
  feature_change_task_account: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  feature_document_signing: t.Optional(
    t.Boolean({ description: 'Allow choosing documents to sign.' }),
  ),
  feature_geocoding_country_code: t.ReadonlyOptional(CountryCodeEnumSchema),
  feature_navigation_app_selection: t.Optional(t.Boolean()),
  feature_navigation_use_address: t.Optional(t.Boolean()),
  feature_show_tutorial: t.Optional(t.Boolean()),
  feature_show_unassigned_to_workers: t.Optional(t.Boolean()),
  feature_task_accept: t.Optional(t.Boolean()),
  feature_task_created_sound: t.Optional(t.Boolean()),
  feature_task_reject: t.Optional(t.Boolean()),
  feature_tracker_reviews_allowed: t.Optional(t.Boolean()),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  language: t.Optional(LanguageEnumSchema),
  managers: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  name: t.Optional(t.String({ maxLength: 100 })),
  notification_emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  optimization_objective: t.Optional(ObjectiveEnumSchema),
  optimize_after_create: t.Optional(t.Boolean()),
  owner: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  reference_autogenerate: t.Optional(t.Boolean()),
  reference_length: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  reference_offset: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  reference_prefix: t.Optional(t.String({ maxLength: 50 })),
  registry_code: t.Optional(t.String({ maxLength: 20 })),
  review_emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  route_end_address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  route_start_address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  slug: t.ReadonlyOptional(t.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
  state: t.ReadonlyOptional(AccountStateEnumSchema),
  stripe_customer_id: t.ReadonlyOptional(t.String({ readOnly: true })),
  stripe_payment_method_id: t.ReadonlyOptional(
    t.String({
      description: 'Reflects current default payment method. For reference only. ',
      readOnly: true,
    }),
  ),
  task_duration: t.Optional(
    t.Object({}, { title: 'Default task duration', default: '4 10:55:34.12' }),
  ),
  task_expiry_duration_from_complete_after: t.Optional(
    t.Union([t.Object({}, { description: 'HH:mm:ss', default: '4 10:55:34.12' }), t.Null()]),
  ),
  task_expiry_duration_from_complete_before: t.Optional(
    t.Union([t.Object({}, { description: 'HH:mm:ss', default: '4 10:55:34.12' }), t.Null()]),
  ),
  task_expiry_state: t.Optional(TaskExpiryStateEnumSchema),
  time_format: t.Optional(TimeFormatEnumSchema),
  timezone: t.Optional(TimezoneEnumSchema),
  type: t.Optional(t.Union([Type21dEnumSchema, BlankEnumSchema])),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  vatin: t.Optional(t.String({ maxLength: 20 })),
  website: t.Optional(t.String({ maxLength: 200 })),
  workers: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedAccountRoleSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  activated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  deleted_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  display_name: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  email: t.ReadonlyOptional(t.String({ format: 'email', readOnly: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  is_integration: t.Optional(t.Boolean({ title: 'Integration status' })),
  is_manager: t.Optional(t.Boolean({ title: 'Manager status' })),
  is_on_duty: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  is_worker: t.Optional(t.Boolean({ title: 'Worker status' })),
  last_time_location: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  phone: t.Optional(t.String({ maxLength: 128 })),
  route_end_address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  route_start_address: t.Optional(t.Union([NestedAddressSchema, t.Null()])),
  show_unassigned: t.Optional(t.Boolean({ title: 'Show unassigned tasks' })),
  signature_image: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  state: t.ReadonlyOptional(AccountRoleStateEnumSchema),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  user: t.Optional(t.String({ format: 'uri' })),
  vehicle_capacity: t.Optional(
    t.Union([t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 })), t.Null()]),
  ),
  vehicle_profile: t.Optional(VehicleProfileEnumSchema),
  vehicle_registration_number: t.Optional(
    t.String({ maxLength: 32, title: 'Vehicle registration' }),
  ),
  vehicle_service_time_factor: t.Optional(t.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,1})?$' })),
  vehicle_speed_factor: t.Optional(t.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,1})?$' })),
})

export const PatchedAuthenticatedUserUpdateSchema = t.Object({
  address: t.Optional(NestedAddressSchema),
  display_name: t.ReadonlyOptional(t.String({ readOnly: true })),
  email: t.Optional(t.String({ format: 'email' })),
  first_name: t.Optional(t.String({ maxLength: 30 })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  last_name: t.Optional(t.String({ maxLength: 30 })),
  phone: t.Optional(t.String({ maxLength: 128 })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedBraintreeCustomerSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  braintree_id: t.Optional(t.Union([t.String({ maxLength: 36 }), t.Null()])),
  company: t.Optional(t.String({ maxLength: 255 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  email: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  first_name: t.Optional(t.String({ maxLength: 255 })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  last_name: t.Optional(t.String({ maxLength: 255 })),
  payment_method_nonce: t.Optional(t.Union([t.String({ maxLength: 250 }), t.Null()])),
  phone: t.Optional(t.String({ maxLength: 14 })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  vat: t.Optional(t.String({ maxLength: 20 })),
  website: t.Optional(t.String({ maxLength: 100 })),
})

export const PatchedClientSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  archived: t.Optional(t.Boolean()),
  contact_addresses: t.ReadonlyOptional(
    t.Array(t.Record(t.String(), t.Unknown()), { readOnly: true }),
  ),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.Optional(t.String({ maxLength: 200 })),
  slug: t.ReadonlyOptional(t.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedClientRoleSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  client: t.Optional(t.String({ format: 'uri' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.Optional(
    t.Boolean({
      title: 'Active',
      description: 'Designates whether this Client Role should be treated as active.',
    }),
  ),
  is_manager: t.Optional(t.Boolean({ title: 'Manager status' })),
  phone: t.Optional(t.String({ maxLength: 128 })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  user: t.Optional(t.String({ format: 'uri' })),
})

export const PatchedContactAddressSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  address: t.Optional(NestedAddressSchema),
  client: t.Optional(t.String({ format: 'uri' })),
  contact: t.Optional(NestedContactSchema),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  is_orderer: t.Optional(t.Boolean()),
  is_receiver: t.Optional(t.Boolean()),
  source: t.Optional(t.String({ maxLength: 100 })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedEmailSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  external_id: t.Optional(t.String({ maxLength: 34 })),
  failed_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  from_email: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  message: t.Optional(t.String()),
  notification: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  received_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  reply_to_email: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  sender: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  sent_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  state: t.ReadonlyOptional(EmailStateEnumSchema),
  subject: t.Optional(t.String({ maxLength: 250 })),
  to_emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedExportSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  export_model: t.Optional(ExportModelEnumSchema),
  field_names: t.Optional(t.Union([t.Array(t.String({ maxLength: 100 })), t.Null()])),
  format: t.Optional(FormatEnumSchema),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  link: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedFormRuleSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  edit_url: t.Optional(t.String({ format: 'uri', maxLength: 200 })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ maxLength: 50 })),
  pdf_url: t.Optional(t.Union([t.String({ format: 'uri', maxLength: 200 }), t.Null()])),
  rules: t.Optional(t.Record(t.String(), t.Unknown())),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  view_url: t.Optional(t.Union([t.String({ format: 'uri', maxLength: 200 }), t.Null()])),
})

export const PatchedInvoiceSchema = t.Object({
  account: t.ReadonlyOptional(InvoiceAccountSchema),
  billing_method: t.ReadonlyOptional(InvoiceBillingMethodEnumSchema),
  confirmed_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  confirmed_by: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  currency: t.ReadonlyOptional(t.String({ readOnly: true })),
  due_date: t.Optional(t.Union([t.Date(), t.Null()])),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  items: t.ReadonlyOptional(t.Array(InvoiceItemSchema, { readOnly: true })),
  paid_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  period: t.ReadonlyOptional(
    t.Array(t.Date(), {
      description: 'Indicates what period the price was calculated for',
      readOnly: true,
    }),
  ),
  pricing: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  state: t.ReadonlyOptional(InvoiceStateEnumSchema),
  total_no_vat: t.ReadonlyOptional(
    t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
  ),
  total_vat: t.ReadonlyOptional(
    t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
  ),
  total_with_vat: t.ReadonlyOptional(
    t.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
  ),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  vat: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const PatchedMetafieldSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  choices: t.Optional(t.Union([t.Array(t.String({ maxLength: 100 })), t.Null()])),
  choices_url: t.Optional(t.Union([t.String({ format: 'uri', maxLength: 200 }), t.Null()])),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  field_name: t.ReadonlyOptional(t.String({ readOnly: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  is_editable: t.Optional(t.Boolean({ description: 'Editable by manager' })),
  is_editable_assignee: t.Optional(t.Boolean({ description: 'Editable by assignee' })),
  is_persistent: t.Optional(
    t.Boolean({ description: 'Metadata, that will be copied to on recurrence.' }),
  ),
  is_required: t.Optional(t.Boolean()),
  is_searchable: t.Optional(t.Boolean()),
  key: t.Optional(t.String({ pattern: '[a-z0-9]+$', maxLength: 20 })),
  label: t.Optional(t.String({ maxLength: 40 })),
  namespace: t.Optional(t.String({ pattern: '[a-z0-9]+$', maxLength: 20, default: 'gsmtasks' })),
  ordering: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  show_in_detail_view: t.Optional(t.Boolean()),
  show_in_list_view: t.Optional(t.Boolean()),
  show_in_mobile_app: t.Optional(t.Boolean()),
  show_in_pod: t.Optional(t.Boolean({ title: 'Show in proof of delivery' })),
  show_when_task_type_assignment: t.Optional(t.Boolean()),
  show_when_task_type_drop_off: t.Optional(t.Boolean()),
  show_when_task_type_pick_up: t.Optional(t.Boolean()),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  value_type: t.Optional(ValueTypeEnumSchema),
})

export const PatchedNotificationTemplateSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  email_reply_to: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  event: t.Optional(t.Union([EventEnumSchema, BlankEnumSchema])),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.Optional(t.Boolean()),
  message: t.Optional(t.String()),
  name: t.Optional(t.String({ maxLength: 100 })),
  phones: t.Optional(t.Array(t.String({ maxLength: 128 }))),
  recipient: t.Optional(
    t.Union([t.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  scheduled_time_change: t.Optional(t.Boolean()),
  state: t.Optional(t.Union([TaskStateEnumSchema, BlankEnumSchema])),
  task_category: t.Optional(
    t.Union([t.Union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  via_app: t.Optional(t.Boolean()),
  via_email: t.Optional(t.Boolean()),
  via_sms: t.Optional(t.Boolean()),
})

export const PatchedOrderSerializerV2Schema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  auto_assign: t.Optional(t.Boolean()),
  client: t.Optional(t.String({ format: 'uri' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  description: t.Optional(t.String()),
  documents: t.ReadonlyOptional(t.Array(t.String({ format: 'uri' }), { readOnly: true })),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  orderer: t.Optional(NestedContactSchema),
  reference: t.Optional(t.String({ maxLength: 100 })),
  tasks: t.Optional(t.Array(t.String({ format: 'uri' }))),
  tasks_data: t.Optional(t.Array(TaskSerializerV2Schema, { writeOnly: true })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedPushNotificationSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  error: t.Optional(t.Union([t.String(), t.Null()])),
  event: t.Optional(
    t.Union([t.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  external_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  failed_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  message: t.Optional(t.String()),
  notification: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  pending_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  recipient: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  sent_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  state: t.ReadonlyOptional(PushNotificationStateEnumSchema),
  subject: t.Optional(t.String()),
  task: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedRecurrenceSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  assignee: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_by: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  is_active: t.Optional(t.Boolean({ default: true })),
  last_recurred_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  last_scheduled_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  next_scheduled_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  order: t.Optional(t.String({ format: 'uri' })),
  rrule: t.Optional(t.String()),
  tasks_data: t.Optional(t.Record(t.String(), t.Unknown())),
  timezone: t.Optional(TimezoneEnumSchema),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedRouteSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  assignee: t.Optional(t.String({ format: 'uri' })),
  code: t.Optional(t.String({ maxLength: 100 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(t.String()),
  end_location: t.Optional(t.Union([LocationSchema, t.Null()])),
  end_time: t.Optional(t.Union([t.Date(), t.Null()])),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  start_location: t.Optional(t.Union([LocationSchema, t.Null()])),
  start_time: t.Optional(t.Union([t.Date(), t.Null()])),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedSMSSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  alphanumeric_sender_id: t.Optional(t.String({ maxLength: 20 })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  error: t.Optional(t.Union([t.String(), t.Null()])),
  external_id: t.Optional(t.String({ maxLength: 34 })),
  failed_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  message: t.Optional(t.Union([t.String(), t.Null()])),
  notification: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  phone: t.Optional(t.String({ maxLength: 128 })),
  received_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  segments_count: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  sender: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  sent_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  state: t.ReadonlyOptional(EmailStateEnumSchema),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedTaskFormSchema = t.Object({
  completed: t.Optional(t.Boolean()),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  edit_url: t.Optional(t.String({ format: 'uri', maxLength: 200 })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  link: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  name: t.Optional(t.String({ maxLength: 50 })),
  pdf_url: t.Optional(t.String({ format: 'uri', maxLength: 200 })),
  task: t.Optional(t.String({ format: 'uri' })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  view_url: t.Optional(t.String({ format: 'uri', maxLength: 200 })),
})

export const PatchedTaskSerializerV2Schema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  actions: t.ReadonlyOptional(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  address: t.Optional(NestedAddressSchema),
  assignee: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  assignee_proximity: t.ReadonlyOptional(AssigneeProximityEnumSchema),
  auto_assign: t.Optional(t.Boolean()),
  barcodes: t.Optional(t.Array(t.String({ maxLength: 128 }))),
  cancelled_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  category: t.Optional(TaskCategoryEnumSchema),
  complete_after: t.Optional(t.Union([t.Date(), t.Null()])),
  complete_before: t.Optional(t.Union([t.Date(), t.Null()])),
  completed_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  contact: t.Optional(NestedContactSchema),
  contact_address: t.Optional(t.Union([t.String({ format: 'uri', writeOnly: true }), t.Null()])),
  contact_address_external_id: t.Optional(t.Union([t.String({ writeOnly: true }), t.Null()])),
  counts: t.ReadonlyOptional(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(t.String()),
  documents: t.Optional(t.Array(t.String({ format: 'uri' }))),
  duration: t.Optional(t.Union([t.Object({}, { default: '4 10:55:34.12' }), t.Null()])),
  external_id: t.Optional(t.Union([t.String({ maxLength: 100 }), t.Null()])),
  forms: t.ReadonlyOptional(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  issues: t.ReadonlyOptional(t.Array(t.String({ readOnly: true }), { readOnly: true })),
  metafields: t.Optional(t.Record(t.String(), t.Unknown())),
  order: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  orderer: t.Optional(t.Union([t.String({ format: 'uri', writeOnly: true }), t.Null()])),
  orderer_name: t.ReadonlyOptional(t.String({ readOnly: true })),
  position: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 253402300799 }), t.Null()]),
  ),
  priority: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  reference: t.Optional(t.String({ maxLength: 100 })),
  route: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  scheduled_time: t.Optional(t.Union([t.Date(), t.Null()])),
  signatures: t.Optional(t.Array(t.String({ format: 'uri' }))),
  size: t.Optional(
    t.Union([t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 })), t.Null()]),
  ),
  state: t.ReadonlyOptional(TaskStateEnumSchema),
  trackers: t.ReadonlyOptional(t.Array(t.String({ format: 'uri' }), { readOnly: true })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedTimeLocationFeatureSchema = t.Object(
  {
    accuracy: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
    ),
    altitude: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
    ),
    battery_level: t.Optional(
      t.Union([t.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), t.Null()]),
    ),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    heading: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    location: t.Optional(LocationSchema),
    model: t.ReadonlyOptional(t.String({ readOnly: true })),
    source: t.ReadonlyOptional(t.String({ readOnly: true })),
    speed: t.Optional(
      t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
    ),
    state: t.Optional(TimeLocationStateEnumSchema),
    time: t.Optional(t.Date()),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    user: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  },
  {
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export const PatchedTrackerSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  active_from: t.Optional(t.Union([t.Date(), t.Null()])),
  active_states: t.Optional(t.Array(TaskStateEnumSchema)),
  active_until: t.Optional(t.Union([t.Date(), t.Null()])),
  autozoom: t.Optional(t.Boolean()),
  created_by: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  max_zoom_level: t.Optional(
    t.Union([t.Integer({ minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  queued_states: t.Optional(t.Array(TaskStateEnumSchema)),
  reviewed_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  reviews_allowed: t.Optional(t.Boolean()),
  show_call_action: t.Optional(t.Boolean()),
  show_destination: t.Optional(t.Boolean()),
  show_driver_info: t.Optional(t.Boolean()),
  show_eta: t.Optional(t.Boolean()),
  show_logo: t.Optional(t.Boolean()),
  show_path: t.Optional(t.Boolean()),
  show_predicted_delivery: t.Optional(t.Boolean()),
  show_sms_action: t.Optional(t.Boolean()),
  tasks: t.Optional(t.Array(t.String({ format: 'uri' }))),
  tracking_page_url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const PatchedWebhookSchema = t.Object({
  account: t.Optional(t.String({ format: 'uri' })),
  activated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  disable_message: t.ReadonlyOptional(t.String({ readOnly: true })),
  disabled_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  document_events: t.Optional(t.Boolean()),
  failure_count: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  headers: t.Optional(t.Record(t.String(), t.Unknown())),
  id: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  name: t.Optional(t.String({ maxLength: 100 })),
  notification_emails: t.Optional(t.Array(t.String({ format: 'email', maxLength: 254 }))),
  review_events: t.Optional(t.Boolean()),
  shared_secret: t.Optional(t.String({ maxLength: 40 })),
  signature_events: t.Optional(t.Boolean()),
  state: t.ReadonlyOptional(WebhookStateEnumSchema),
  target: t.Optional(t.String({ format: 'uri', maxLength: 200 })),
  task_events: t.Optional(t.Boolean()),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  version: t.Optional(VersionEnumSchema),
})

export const RegistrationAccountSchema = t.Object({
  country_code: t.Optional(t.Union([CountryCodeEnumSchema, BlankEnumSchema])),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  language: t.Optional(LanguageEnumSchema),
  name: t.String({ maxLength: 100 }),
  timezone: t.Optional(
    t.Union([t.Union([TimezoneEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  type: t.Optional(t.Union([Type21dEnumSchema, BlankEnumSchema])),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
  website: t.Optional(t.String({ maxLength: 200 })),
})

export const RegistrationUserSchema = t.Object({
  email: t.String({ format: 'email' }),
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String(),
  password: t.String({ minLength: 6, maxLength: 100, writeOnly: true }),
  phone: t.Optional(t.String({ maxLength: 128 })),
  url: t.Readonly(t.String({ format: 'uri', readOnly: true })),
})

export const RegistrationSchema = t.Object({
  account: RegistrationAccountSchema,
  token: t.Readonly(t.String({ readOnly: true })),
  user: RegistrationUserSchema,
})

export const RenderRequestSchema = t.Object({ task: t.String({ format: 'uri' }) })

export const SignatureDeleteActionSchema = t.Object({
  account: t.String({ format: 'uri' }),
  signatures: t.Array(t.String({ format: 'uri' })),
})

export const TaskAccountChangeSchema = t.Object({ account: t.String({ format: 'uri' }) })

export const TaskActionSchema = t.Object({
  location: t.Optional(t.Union([LocationSchema, t.Null()])),
  notes: t.Optional(t.String()),
})

export const TaskAssignSchema = t.Object({
  assignee: t.String({ format: 'uri' }),
  location: t.Optional(t.Union([LocationSchema, t.Null()])),
  notes: t.Optional(t.String()),
})

export const TaskListReorderRequestSchema = t.Object({
  account: t.String({ format: 'uri' }),
  assign_tasks: t.Array(t.String({ format: 'uri' })),
  assignee: t.Union([t.String({ format: 'uri' }), t.Null()]),
  reorder_tasks: t.Array(t.String({ format: 'uri' })),
})

export const TasksStatesCountSchema = t.Object({
  accepted: t.Readonly(t.Integer({ maximum: 9007199254740991, default: 0, readOnly: true })),
  active: t.Readonly(t.Integer({ maximum: 9007199254740991, default: 0, readOnly: true })),
  assigned: t.Readonly(t.Integer({ maximum: 9007199254740991, default: 0, readOnly: true })),
  cancelled: t.Readonly(t.Integer({ maximum: 9007199254740991, default: 0, readOnly: true })),
  completed: t.Readonly(t.Integer({ maximum: 9007199254740991, default: 0, readOnly: true })),
  failed: t.Readonly(t.Integer({ maximum: 9007199254740991, default: 0, readOnly: true })),
  transit: t.Readonly(t.Integer({ maximum: 9007199254740991, default: 0, readOnly: true })),
  unassigned: t.Readonly(t.Integer({ maximum: 9007199254740991, default: 0, readOnly: true })),
})

export const TasksStatesCountResponseSchema = t.Object({
  dates: t.Readonly(t.Record(t.String(), TasksStatesCountSchema, { readOnly: true })),
})

export const UserActivationSchema = t.Object({
  password: t.Optional(t.String({ writeOnly: true })),
  token: t.String({ format: 'uuid', writeOnly: true }),
})

export const WorkerTrackSchema = t.Object(
  {
    end_time: t.Date(),
    id: t.Readonly(t.String({ readOnly: true })),
    start_time: t.Date(),
    track: LocationSchema,
    user: t.String({ format: 'uuid' }),
  },
  {
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)
