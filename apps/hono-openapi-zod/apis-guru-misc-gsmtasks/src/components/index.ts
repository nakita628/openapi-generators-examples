import * as z from 'zod'

export const LocationTypeEnumSchema = z.literal('Point').meta({ ref: 'LocationTypeEnum' })

export type LocationTypeEnum = z.infer<typeof LocationTypeEnumSchema>

export const LocationSchema = z
  .object({ coordinates: z.array(z.number()).length(2), type: LocationTypeEnumSchema })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const NestedAddressSchema = z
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
    location: LocationSchema.nullable().exactOptional(),
    point_of_interest: z.string().max(100).exactOptional(),
    postal_code: z.string().max(100).exactOptional(),
    raw_address: z.string().max(250).exactOptional(),
    state: z.string().max(100).exactOptional(),
    street: z.string().max(200).exactOptional(),
  })
  .meta({ ref: 'NestedAddress' })

export type NestedAddress = z.infer<typeof NestedAddressSchema>

export const AccountBillingMethodEnumSchema = z
  .enum(['braintree', 'free', 'invoice', 'stripe', 'trial'])
  .meta({ ref: 'AccountBillingMethodEnum' })

export type AccountBillingMethodEnum = z.infer<typeof AccountBillingMethodEnumSchema>

export const CountryCodeEnumSchema = z
  .enum([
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
  .meta({ ref: 'CountryCodeEnum' })

export type CountryCodeEnum = z.infer<typeof CountryCodeEnumSchema>

export const BlankEnumSchema = z.literal('').meta({ ref: 'BlankEnum' })

export type BlankEnum = z.infer<typeof BlankEnumSchema>

export const DateFormatEnumSchema = z
  .enum(['DD.MM.YYYY', 'YYYY-MM-DD', 'DD/MM/YYYY', 'MM/DD/YYYY'])
  .meta({ ref: 'DateFormatEnum' })

export type DateFormatEnum = z.infer<typeof DateFormatEnumSchema>

export const DistanceUnitsEnumSchema = z
  .enum(['kilometers', 'miles'])
  .meta({ ref: 'DistanceUnitsEnum' })

export type DistanceUnitsEnum = z.infer<typeof DistanceUnitsEnumSchema>

export const FeatureAddressAutosuggestProviderEnumSchema = z
  .enum(['google', 'heremaps', 'regio', 'janaseta'])
  .meta({ ref: 'FeatureAddressAutosuggestProviderEnum' })

export type FeatureAddressAutosuggestProviderEnum = z.infer<
  typeof FeatureAddressAutosuggestProviderEnumSchema
>

export const LanguageEnumSchema = z
  .enum([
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
  .meta({ ref: 'LanguageEnum' })

export type LanguageEnum = z.infer<typeof LanguageEnumSchema>

export const ObjectiveEnumSchema = z
  .enum(['vehicles', 'transport_time', 'completion_time'])
  .meta({ ref: 'ObjectiveEnum' })

export type ObjectiveEnum = z.infer<typeof ObjectiveEnumSchema>

export const AccountStateEnumSchema = z
  .enum(['active', 'deactive', 'trial_expired', 'payment_overdue'])
  .meta({ ref: 'AccountStateEnum' })

export type AccountStateEnum = z.infer<typeof AccountStateEnumSchema>

export const TaskExpiryStateEnumSchema = z
  .enum(['cancelled', 'completed'])
  .meta({ ref: 'TaskExpiryStateEnum' })

export type TaskExpiryStateEnum = z.infer<typeof TaskExpiryStateEnumSchema>

export const TimeFormatEnumSchema = z.enum(['HH:mm', 'h:mm A']).meta({ ref: 'TimeFormatEnum' })

export type TimeFormatEnum = z.infer<typeof TimeFormatEnumSchema>

export const TimezoneEnumSchema = z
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
  .meta({ ref: 'TimezoneEnum' })

export type TimezoneEnum = z.infer<typeof TimezoneEnumSchema>

export const Type21dEnumSchema = z.enum(['service', 'delivery']).meta({ ref: 'Type21dEnum' })

export type Type21dEnum = z.infer<typeof Type21dEnumSchema>

export const AccountSchema = z
  .object({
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
    feature_address_autosuggest_provider:
      FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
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
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AccountOwnerChangeSchema = z
  .object({ owner: z.url() })
  .meta({ ref: 'AccountOwnerChange' })

export type AccountOwnerChange = z.infer<typeof AccountOwnerChangeSchema>

export const AccountRoleStateEnumSchema = z
  .enum(['inactive', 'active', 'deleted'])
  .meta({ ref: 'AccountRoleStateEnum' })

export type AccountRoleStateEnum = z.infer<typeof AccountRoleStateEnumSchema>

export const VehicleProfileEnumSchema = z
  .enum(['bike', 'bus', 'car', 'foot', 'scooter', 'small_truck', 'truck'])
  .meta({ ref: 'VehicleProfileEnum' })

export type VehicleProfileEnum = z.infer<typeof VehicleProfileEnumSchema>

export const AccountRoleSchema = z
  .object({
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
  .meta({ ref: 'AccountRole' })

export type AccountRole = z.infer<typeof AccountRoleSchema>

export const AccountRoleActivationSchema = z
  .object({ token: z.uuid().meta({ writeOnly: true }) })
  .meta({ ref: 'AccountRoleActivation' })

export type AccountRoleActivation = z.infer<typeof AccountRoleActivationSchema>

export const AccountRoleTokenSchema = z
  .object({ token: z.uuid().meta({ readOnly: true }) })
  .meta({ ref: 'AccountRoleToken' })

export type AccountRoleToken = z.infer<typeof AccountRoleTokenSchema>

export const AccountStripePaymentMethodAttachSchema = z
  .object({
    set_default: z.boolean().default(true).exactOptional(),
    stripe_customer_id: z.string().max(255).exactOptional(),
    stripe_payment_method_id: z
      .string()
      .max(255)
      .meta({ description: 'Reflects current default payment method. For reference only. ' }),
  })
  .meta({ ref: 'AccountStripePaymentMethodAttach' })

export type AccountStripePaymentMethodAttach = z.infer<
  typeof AccountStripePaymentMethodAttachSchema
>

export const AccountStripePaymentMethodDetachSchema = z
  .object({
    stripe_payment_method_id: z
      .string()
      .max(255)
      .meta({ description: 'Reflects current default payment method. For reference only. ' }),
  })
  .meta({ ref: 'AccountStripePaymentMethodDetach' })

export type AccountStripePaymentMethodDetach = z.infer<
  typeof AccountStripePaymentMethodDetachSchema
>

export const AccountStripePaymentMethodGetSchema = z
  .object({ payment_method_id: z.string().max(100) })
  .meta({ ref: 'AccountStripePaymentMethodGet' })

export type AccountStripePaymentMethodGet = z.infer<typeof AccountStripePaymentMethodGetSchema>

export const AccountStripePaymentMethodSetDefaultSchema = z
  .object({
    stripe_payment_method_id: z
      .string()
      .max(255)
      .meta({ description: 'Reflects current default payment method. For reference only. ' }),
  })
  .meta({ ref: 'AccountStripePaymentMethodSetDefault' })

export type AccountStripePaymentMethodSetDefault = z.infer<
  typeof AccountStripePaymentMethodSetDefaultSchema
>

export const AccountStripePaymentMethodsSchema = z
  .object({ default_payment_method_id: z.string().max(100).meta({ readOnly: true }) })
  .meta({ ref: 'AccountStripePaymentMethods' })

export type AccountStripePaymentMethods = z.infer<typeof AccountStripePaymentMethodsSchema>

export const AccountStripeSetupAttemptGetSchema = z
  .object({ setup_attempt_id: z.string().max(100) })
  .meta({ ref: 'AccountStripeSetupAttemptGet' })

export type AccountStripeSetupAttemptGet = z.infer<typeof AccountStripeSetupAttemptGetSchema>

export const AccountStripeSetupIntentCreateSchema = z
  .object({ payment_method_id: z.string().max(100) })
  .meta({ ref: 'AccountStripeSetupIntentCreate' })

export type AccountStripeSetupIntentCreate = z.infer<typeof AccountStripeSetupIntentCreateSchema>

export const AccountStripeSetupIntentGetSchema = z
  .object({ setup_intent_id: z.string().max(100) })
  .meta({ ref: 'AccountStripeSetupIntentGet' })

export type AccountStripeSetupIntentGet = z.infer<typeof AccountStripeSetupIntentGetSchema>

export const AccountStripeSetupIntentsGetSchema = z
  .object({ payment_method_id: z.string().max(100).nullable().exactOptional() })
  .meta({ ref: 'AccountStripeSetupIntentsGet' })

export type AccountStripeSetupIntentsGet = z.infer<typeof AccountStripeSetupIntentsGetSchema>

export const AccountUserSchema = z
  .object({
    display_name: z.string().meta({ readOnly: true }),
    email: z.email(),
    first_name: z.string().meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    is_on_duty: z.boolean().meta({ readOnly: true }),
    last_name: z.string().meta({ readOnly: true }),
    phone: z.string().meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  })
  .meta({ ref: 'AccountUser' })

export type AccountUser = z.infer<typeof AccountUserSchema>

export const ActionEnumSchema = z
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
  .meta({ ref: 'ActionEnum' })

export type ActionEnum = z.infer<typeof ActionEnumSchema>

export const AddonSchema = z
  .object({
    description: z.string(),
    icon: z.string(),
    id: z.uuid().meta({ readOnly: true }),
    name: z.string().max(100),
    price: z.string().max(50),
    short_description: z.string(),
    unit: z.string().max(50),
  })
  .meta({ ref: 'Addon' })

export type Addon = z.infer<typeof AddonSchema>

export const AppEnumSchema = z.enum(['android', 'ios', 'web']).meta({ ref: 'AppEnum' })

export type AppEnum = z.infer<typeof AppEnumSchema>

export const AssigneeProximityEnumSchema = z
  .enum(['away', 'near'])
  .meta({ ref: 'AssigneeProximityEnum' })

export type AssigneeProximityEnum = z.infer<typeof AssigneeProximityEnumSchema>

export const AuthTokenSchema = z
  .object({
    password: z.string().meta({ writeOnly: true }),
    token: z.string().meta({ readOnly: true }),
    username: z.string().meta({ writeOnly: true }),
  })
  .meta({ ref: 'AuthToken' })

export type AuthToken = z.infer<typeof AuthTokenSchema>

export const AuthenticatedUserCreateSchema = z
  .object({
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
  .meta({ ref: 'AuthenticatedUserCreate' })

export type AuthenticatedUserCreate = z.infer<typeof AuthenticatedUserCreateSchema>

export const AuthenticatedUserUpdateSchema = z
  .object({
    address: NestedAddressSchema.exactOptional(),
    display_name: z.string().meta({ readOnly: true }),
    email: z.email(),
    first_name: z.string().max(30).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    last_name: z.string().max(30).exactOptional(),
    phone: z.string().max(128).exactOptional(),
    url: z.url().meta({ readOnly: true }),
  })
  .meta({ ref: 'AuthenticatedUserUpdate' })

export type AuthenticatedUserUpdate = z.infer<typeof AuthenticatedUserUpdateSchema>

export const BraintreeCustomerSchema = z
  .object({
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
  .meta({ ref: 'BraintreeCustomer' })

export type BraintreeCustomer = z.infer<typeof BraintreeCustomerSchema>

export const BraintreeTransactionSchema = z
  .object({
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
  .meta({ ref: 'BraintreeTransaction' })

export type BraintreeTransaction = z.infer<typeof BraintreeTransactionSchema>

export const ClientSchema = z
  .object({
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
  .meta({ ref: 'Client' })

export type Client = z.infer<typeof ClientSchema>

export const ClientRoleSchema = z
  .object({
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
  .meta({ ref: 'ClientRole' })

export type ClientRole = z.infer<typeof ClientRoleSchema>

export const ConfigurationDefaultsSchema = z
  .object({ distance_units: z.string(), task_duration: z.object({}) })
  .meta({ ref: 'ConfigurationDefaults' })

export type ConfigurationDefaults = z.infer<typeof ConfigurationDefaultsSchema>

export const LevelEnumSchema = z.enum(['danger', 'warning', 'success']).meta({ ref: 'LevelEnum' })

export type LevelEnum = z.infer<typeof LevelEnumSchema>

export const ConfigurationNotificationSchema = z
  .object({
    level: LevelEnumSchema,
    message: z.string(),
    open_in_new_window: z.boolean().default(false).exactOptional(),
    persist: z.boolean().default(false).exactOptional(),
    url: z.url().nullable(),
  })
  .meta({ ref: 'ConfigurationNotification' })

export type ConfigurationNotification = z.infer<typeof ConfigurationNotificationSchema>

export const ConfigurationSettingsSchema = z
  .object({
    date_format: z.string(),
    task_command_queue_limit: z.object({}),
    time_format: z.string(),
  })
  .meta({ ref: 'ConfigurationSettings' })

export type ConfigurationSettings = z.infer<typeof ConfigurationSettingsSchema>

export const ReadableUserSchema = z
  .object({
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
  .meta({ ref: 'ReadableUser' })

export type ReadableUser = z.infer<typeof ReadableUserSchema>

export const ConfigurationSerializerV2Schema = z
  .object({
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
  .meta({ ref: 'ConfigurationSerializerV2' })

export type ConfigurationSerializerV2 = z.infer<typeof ConfigurationSerializerV2Schema>

export const NestedContactSchema = z
  .object({
    company: z.string().max(200).exactOptional(),
    emails: z.array(z.string().max(100)).exactOptional(),
    name: z.string().max(200).exactOptional(),
    notes: z.string().exactOptional(),
    phones: z.array(z.string().max(100)).exactOptional(),
  })
  .meta({ ref: 'NestedContact' })

export type NestedContact = z.infer<typeof NestedContactSchema>

export const ContactAddressSchema = z
  .object({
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
  .meta({ ref: 'ContactAddress' })

export type ContactAddress = z.infer<typeof ContactAddressSchema>

export const TasksBackgroundImportStateEnumSchema = z
  .enum(['pending', 'started', 'completed', 'failed'])
  .meta({ ref: 'TasksBackgroundImportStateEnum' })

export type TasksBackgroundImportStateEnum = z.infer<typeof TasksBackgroundImportStateEnumSchema>

export const ContactAddressBackgroundImportSchema = z
  .object({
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
  .meta({ ref: 'ContactAddressBackgroundImport' })

export type ContactAddressBackgroundImport = z.infer<typeof ContactAddressBackgroundImportSchema>

export const ContactAddressExportSchema = z
  .object({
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
  .meta({ ref: 'ContactAddressExport' })

export type ContactAddressExport = z.infer<typeof ContactAddressExportSchema>

export const OrderSchema = z
  .object({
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
  .meta({ ref: 'Order' })

export type Order = z.infer<typeof OrderSchema>

export const TaskMetadataSchema = z
  .object({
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
  .meta({ ref: 'TaskMetadata' })

export type TaskMetadata = z.infer<typeof TaskMetadataSchema>

export const TaskCategoryEnumSchema = z
  .enum(['assignment', 'pick_up', 'drop_off', 'warehouse'])
  .meta({ ref: 'TaskCategoryEnum' })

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
  .meta({ ref: 'LegacyNestedContact' })

export type LegacyNestedContact = z.infer<typeof LegacyNestedContactSchema>

export const TaskStateEnumSchema = z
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
  .meta({ ref: 'TaskStateEnum' })

export type TaskStateEnum = z.infer<typeof TaskStateEnumSchema>

export const LegacyTaskSchema = z
  .object({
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
  .meta({ ref: 'LegacyTask' })

export type LegacyTask = z.infer<typeof LegacyTaskSchema>

export const TimeLocationStateEnumSchema = z
  .enum(['unknown', 'stopped', 'moving'])
  .meta({ ref: 'TimeLocationStateEnum' })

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
  .meta({ ref: 'WorkerFeature' })

export type WorkerFeature = z.infer<typeof WorkerFeatureSchema>

export const DashboardSceneSchema = z
  .object({
    assigned_task_counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
    orders: z.array(OrderSchema),
    task_metadatas: z.array(TaskMetadataSchema),
    tasks: z.array(LegacyTaskSchema),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    worker_features: z.array(WorkerFeatureSchema),
    workers: z.array(AccountUserSchema),
  })
  .meta({ ref: 'DashboardScene' })

export type DashboardScene = z.infer<typeof DashboardSceneSchema>

export const DeviceSchema = z
  .object({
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
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const SourceEnumSchema = z.enum(['web', 'mobile', 'integration']).meta({ ref: 'SourceEnum' })

export type SourceEnum = z.infer<typeof SourceEnumSchema>

export const NullEnumSchema = z.literal(null).meta({ ref: 'NullEnum' })

export type NullEnum = z.infer<typeof NullEnumSchema>

export const DocumentSchema = z
  .object({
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
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentDeleteActionSchema = z
  .object({ account: z.url(), documents: z.array(z.url()) })
  .meta({ ref: 'DocumentDeleteAction' })

export type DocumentDeleteAction = z.infer<typeof DocumentDeleteActionSchema>

export const EmailStateEnumSchema = z
  .enum(['queued', 'over_quota', 'sent', 'failed', 'received'])
  .meta({ ref: 'EmailStateEnum' })

export type EmailStateEnum = z.infer<typeof EmailStateEnumSchema>

export const EmailSchema = z
  .object({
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
  .meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const EventEnumSchema = z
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
  .meta({ ref: 'EventEnum' })

export type EventEnum = z.infer<typeof EventEnumSchema>

export const ExportModelEnumSchema = z.literal('tasks').meta({ ref: 'ExportModelEnum' })

export type ExportModelEnum = z.infer<typeof ExportModelEnumSchema>

export const FormatEnumSchema = z.enum(['json', 'xlsx']).meta({ ref: 'FormatEnum' })

export type FormatEnum = z.infer<typeof FormatEnumSchema>

export const ExportSchema = z
  .object({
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
  .meta({ ref: 'Export' })

export type Export = z.infer<typeof ExportSchema>

export const FieldEnumSchema = z.enum(['state', 'assignee_proximity']).meta({ ref: 'FieldEnum' })

export type FieldEnum = z.infer<typeof FieldEnumSchema>

export const FormRuleSchema = z
  .object({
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
  .meta({ ref: 'FormRule' })

export type FormRule = z.infer<typeof FormRuleSchema>

export const ImportMappingLineSchema = z
  .object({
    format: z.string().max(200).nullable().exactOptional(),
    from_field: z.string().max(100),
    to_field: z.string().max(100).exactOptional(),
  })
  .meta({ ref: 'ImportMappingLine' })

export type ImportMappingLine = z.infer<typeof ImportMappingLineSchema>

export const ImportMappingSchema = z
  .object({
    account: z.url(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    field_names: z.array(z.string()).meta({ writeOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    lines: z.array(ImportMappingLineSchema),
    url: z.url().meta({ readOnly: true }),
  })
  .meta({ ref: 'ImportMapping' })

export type ImportMapping = z.infer<typeof ImportMappingSchema>

export const IntegrationRequestSchema = z
  .object({
    account: z.url(),
    id: z.uuid().meta({ readOnly: true }),
    name: z.string().max(200),
    notes: z.string().exactOptional(),
    user: z.url().meta({ readOnly: true }),
  })
  .meta({ ref: 'IntegrationRequest' })

export type IntegrationRequest = z.infer<typeof IntegrationRequestSchema>

export const InvoiceAccountSchema = z
  .object({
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
  .meta({ ref: 'InvoiceAccount' })

export type InvoiceAccount = z.infer<typeof InvoiceAccountSchema>

export const InvoiceBillingMethodEnumSchema = z
  .enum(['braintree', 'invoice', 'stripe'])
  .meta({ ref: 'InvoiceBillingMethodEnum' })

export type InvoiceBillingMethodEnum = z.infer<typeof InvoiceBillingMethodEnumSchema>

export const InvoiceItemSchema = z
  .object({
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
  .meta({ ref: 'InvoiceItem' })

export type InvoiceItem = z.infer<typeof InvoiceItemSchema>

export const InvoiceStateEnumSchema = z
  .enum(['draft', 'confirmed', 'overdue', 'paid', 'cancelled'])
  .meta({ ref: 'InvoiceStateEnum' })

export type InvoiceStateEnum = z.infer<typeof InvoiceStateEnumSchema>

export const InvoiceSchema = z
  .object({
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
  .meta({ ref: 'Invoice' })

export type Invoice = z.infer<typeof InvoiceSchema>

export const ValueTypeEnumSchema = z
  .enum(['string', 'integer', 'decimal', 'choice'])
  .meta({ ref: 'ValueTypeEnum' })

export type ValueTypeEnum = z.infer<typeof ValueTypeEnumSchema>

export const MetafieldSchema = z
  .object({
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
  .meta({ ref: 'Metafield' })

export type Metafield = z.infer<typeof MetafieldSchema>

export const MethodEnumSchema = z.enum(['app', 'email', 'sms']).meta({ ref: 'MethodEnum' })

export type MethodEnum = z.infer<typeof MethodEnumSchema>

export const ModeEnumSchema = z.enum(['online', 'offline']).meta({ ref: 'ModeEnum' })

export type ModeEnum = z.infer<typeof ModeEnumSchema>

export const RecipientEnumSchema = z
  .enum(['account', 'assignee', 'orderer', 'contact', 'client'])
  .meta({ ref: 'RecipientEnum' })

export type RecipientEnum = z.infer<typeof RecipientEnumSchema>

export const NotificationSchema = z
  .object({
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
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationTemplateSchema = z
  .object({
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
  .meta({ ref: 'NotificationTemplate' })

export type NotificationTemplate = z.infer<typeof NotificationTemplateSchema>

export const OnDutySchema = z.object({ account: z.url() }).meta({ ref: 'OnDuty' })

export type OnDuty = z.infer<typeof OnDutySchema>

export const PublicUserSchema = z
  .object({
    display_name: z.string().meta({ readOnly: true }),
    email: z.email(),
    id: z.uuid().meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
  })
  .meta({ ref: 'PublicUser' })

export type PublicUser = z.infer<typeof PublicUserSchema>

export const OrderListSceneSchema = z
  .object({
    assignees: z.array(PublicUserSchema),
    clients: z.array(ClientSchema),
    orders: z.array(OrderSchema),
    tasks: z.array(LegacyTaskSchema),
  })
  .meta({ ref: 'OrderListScene' })

export type OrderListScene = z.infer<typeof OrderListSceneSchema>

export const TaskSerializerV2Schema = z
  .object({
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
  .meta({ ref: 'TaskSerializerV2' })

export type TaskSerializerV2 = z.infer<typeof TaskSerializerV2Schema>

export const OrderSerializerV2Schema = z
  .object({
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
  .meta({ ref: 'OrderSerializerV2' })

export type OrderSerializerV2 = z.infer<typeof OrderSerializerV2Schema>

export const PaginatedAccountListSchema = z
  .array(AccountSchema)
  .meta({ ref: 'PaginatedAccountList' })

export type PaginatedAccountList = z.infer<typeof PaginatedAccountListSchema>

export const PaginatedAccountRoleListSchema = z
  .array(AccountRoleSchema)
  .meta({ ref: 'PaginatedAccountRoleList' })

export type PaginatedAccountRoleList = z.infer<typeof PaginatedAccountRoleListSchema>

export const PaginatedAddonListSchema = z.array(AddonSchema).meta({ ref: 'PaginatedAddonList' })

export type PaginatedAddonList = z.infer<typeof PaginatedAddonListSchema>

export const PaginatedBraintreeCustomerListSchema = z
  .array(BraintreeCustomerSchema)
  .meta({ ref: 'PaginatedBraintreeCustomerList' })

export type PaginatedBraintreeCustomerList = z.infer<typeof PaginatedBraintreeCustomerListSchema>

export const PaginatedBraintreeTransactionListSchema = z
  .array(BraintreeTransactionSchema)
  .meta({ ref: 'PaginatedBraintreeTransactionList' })

export type PaginatedBraintreeTransactionList = z.infer<
  typeof PaginatedBraintreeTransactionListSchema
>

export const PaginatedClientListSchema = z.array(ClientSchema).meta({ ref: 'PaginatedClientList' })

export type PaginatedClientList = z.infer<typeof PaginatedClientListSchema>

export const PaginatedClientRoleListSchema = z
  .array(ClientRoleSchema)
  .meta({ ref: 'PaginatedClientRoleList' })

export type PaginatedClientRoleList = z.infer<typeof PaginatedClientRoleListSchema>

export const PaginatedConfigurationSerializerV2ListSchema = z
  .array(ConfigurationSerializerV2Schema)
  .meta({ ref: 'PaginatedConfigurationSerializerV2List' })

export type PaginatedConfigurationSerializerV2List = z.infer<
  typeof PaginatedConfigurationSerializerV2ListSchema
>

export const PaginatedContactAddressBackgroundImportListSchema = z
  .array(ContactAddressBackgroundImportSchema)
  .meta({ ref: 'PaginatedContactAddressBackgroundImportList' })

export type PaginatedContactAddressBackgroundImportList = z.infer<
  typeof PaginatedContactAddressBackgroundImportListSchema
>

export const PaginatedContactAddressExportListSchema = z
  .array(ContactAddressExportSchema)
  .meta({ ref: 'PaginatedContactAddressExportList' })

export type PaginatedContactAddressExportList = z.infer<
  typeof PaginatedContactAddressExportListSchema
>

export const PaginatedContactAddressListSchema = z
  .array(ContactAddressSchema)
  .meta({ ref: 'PaginatedContactAddressList' })

export type PaginatedContactAddressList = z.infer<typeof PaginatedContactAddressListSchema>

export const PaginatedDashboardSceneListSchema = z
  .array(DashboardSceneSchema)
  .meta({ ref: 'PaginatedDashboardSceneList' })

export type PaginatedDashboardSceneList = z.infer<typeof PaginatedDashboardSceneListSchema>

export const PaginatedDeviceListSchema = z.array(DeviceSchema).meta({ ref: 'PaginatedDeviceList' })

export type PaginatedDeviceList = z.infer<typeof PaginatedDeviceListSchema>

export const PaginatedDocumentListSchema = z
  .array(DocumentSchema)
  .meta({ ref: 'PaginatedDocumentList' })

export type PaginatedDocumentList = z.infer<typeof PaginatedDocumentListSchema>

export const PaginatedEmailListSchema = z.array(EmailSchema).meta({ ref: 'PaginatedEmailList' })

export type PaginatedEmailList = z.infer<typeof PaginatedEmailListSchema>

export const PaginatedExportListSchema = z.array(ExportSchema).meta({ ref: 'PaginatedExportList' })

export type PaginatedExportList = z.infer<typeof PaginatedExportListSchema>

export const PaginatedFormRuleListSchema = z
  .array(FormRuleSchema)
  .meta({ ref: 'PaginatedFormRuleList' })

export type PaginatedFormRuleList = z.infer<typeof PaginatedFormRuleListSchema>

export const PaginatedImportMappingListSchema = z
  .array(ImportMappingSchema)
  .meta({ ref: 'PaginatedImportMappingList' })

export type PaginatedImportMappingList = z.infer<typeof PaginatedImportMappingListSchema>

export const PaginatedInvoiceListSchema = z
  .array(InvoiceSchema)
  .meta({ ref: 'PaginatedInvoiceList' })

export type PaginatedInvoiceList = z.infer<typeof PaginatedInvoiceListSchema>

export const PaginatedMetafieldListSchema = z
  .array(MetafieldSchema)
  .meta({ ref: 'PaginatedMetafieldList' })

export type PaginatedMetafieldList = z.infer<typeof PaginatedMetafieldListSchema>

export const PaginatedNotificationListSchema = z
  .array(NotificationSchema)
  .meta({ ref: 'PaginatedNotificationList' })

export type PaginatedNotificationList = z.infer<typeof PaginatedNotificationListSchema>

export const PaginatedNotificationTemplateListSchema = z
  .array(NotificationTemplateSchema)
  .meta({ ref: 'PaginatedNotificationTemplateList' })

export type PaginatedNotificationTemplateList = z.infer<
  typeof PaginatedNotificationTemplateListSchema
>

export const PaginatedOrderListSceneListSchema = z
  .array(OrderListSceneSchema)
  .meta({ ref: 'PaginatedOrderListSceneList' })

export type PaginatedOrderListSceneList = z.infer<typeof PaginatedOrderListSceneListSchema>

export const PaginatedOrderSerializerV2ListSchema = z
  .array(OrderSerializerV2Schema)
  .meta({ ref: 'PaginatedOrderSerializerV2List' })

export type PaginatedOrderSerializerV2List = z.infer<typeof PaginatedOrderSerializerV2ListSchema>

export const PushNotificationStateEnumSchema = z
  .enum(['queued', 'pending', 'failed', 'sent'])
  .meta({ ref: 'PushNotificationStateEnum' })

export type PushNotificationStateEnum = z.infer<typeof PushNotificationStateEnumSchema>

export const PushNotificationSchema = z
  .object({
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
  .meta({ ref: 'PushNotification' })

export type PushNotification = z.infer<typeof PushNotificationSchema>

export const PaginatedPushNotificationListSchema = z
  .array(PushNotificationSchema)
  .meta({ ref: 'PaginatedPushNotificationList' })

export type PaginatedPushNotificationList = z.infer<typeof PaginatedPushNotificationListSchema>

export const RecurrenceSchema = z
  .object({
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
  .meta({ ref: 'Recurrence' })

export type Recurrence = z.infer<typeof RecurrenceSchema>

export const PaginatedRecurrenceListSchema = z
  .array(RecurrenceSchema)
  .meta({ ref: 'PaginatedRecurrenceList' })

export type PaginatedRecurrenceList = z.infer<typeof PaginatedRecurrenceListSchema>

export const TaskSchema = z
  .object({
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
  .meta({ ref: 'Task' })

export type Task = z.infer<typeof TaskSchema>

export const RecurrenceListSceneSchema = z
  .object({
    assignees: z.array(ReadableUserSchema),
    clients: z.array(ClientSchema),
    orders: z.array(OrderSchema),
    recurrences: z.array(RecurrenceSchema),
    tasks: z.array(TaskSchema),
  })
  .meta({ ref: 'RecurrenceListScene' })

export type RecurrenceListScene = z.infer<typeof RecurrenceListSceneSchema>

export const PaginatedRecurrenceListSceneListSchema = z
  .array(RecurrenceListSceneSchema)
  .meta({ ref: 'PaginatedRecurrenceListSceneList' })

export type PaginatedRecurrenceListSceneList = z.infer<
  typeof PaginatedRecurrenceListSceneListSchema
>

export const ReviewSchema = z
  .object({
    comment: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    id: z.uuid().meta({ readOnly: true }),
    last_assignee: z.url().meta({ readOnly: true }),
    last_task: z.url().meta({ readOnly: true }),
    rating: z.int().min(1).max(5),
    tracker: z.url(),
  })
  .meta({ ref: 'Review' })

export type Review = z.infer<typeof ReviewSchema>

export const PaginatedReviewListSchema = z.array(ReviewSchema).meta({ ref: 'PaginatedReviewList' })

export type PaginatedReviewList = z.infer<typeof PaginatedReviewListSchema>

export const RouteSchema = z
  .object({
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
  .meta({ ref: 'Route' })

export type Route = z.infer<typeof RouteSchema>

export const PaginatedRouteListSchema = z.array(RouteSchema).meta({ ref: 'PaginatedRouteList' })

export type PaginatedRouteList = z.infer<typeof PaginatedRouteListSchema>

export const RouteOptimizationSerializerV2StateEnumSchema = z
  .enum(['pending', 'started', 'ready', 'completed', 'over_quota', 'failed'])
  .meta({ ref: 'RouteOptimizationSerializerV2StateEnum' })

export type RouteOptimizationSerializerV2StateEnum = z.infer<
  typeof RouteOptimizationSerializerV2StateEnumSchema
>

export const RouteOptimizationSerializerV2Schema = z
  .object({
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
  .meta({ ref: 'RouteOptimizationSerializerV2' })

export type RouteOptimizationSerializerV2 = z.infer<typeof RouteOptimizationSerializerV2Schema>

export const PaginatedRouteOptimizationSerializerV2ListSchema = z
  .array(RouteOptimizationSerializerV2Schema)
  .meta({ ref: 'PaginatedRouteOptimizationSerializerV2List' })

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
  .meta({ ref: 'S3FileUpload' })

export type S3FileUpload = z.infer<typeof S3FileUploadSchema>

export const PaginatedS3FileUploadListSchema = z
  .array(S3FileUploadSchema)
  .meta({ ref: 'PaginatedS3FileUploadList' })

export type PaginatedS3FileUploadList = z.infer<typeof PaginatedS3FileUploadListSchema>

export const SMSSchema = z
  .object({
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
  .meta({ ref: 'SMS' })

export type SMS = z.infer<typeof SMSSchema>

export const PaginatedSMSListSchema = z.array(SMSSchema).meta({ ref: 'PaginatedSMSList' })

export type PaginatedSMSList = z.infer<typeof PaginatedSMSListSchema>

export const SignatureSchema = z
  .object({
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
  .meta({ ref: 'Signature' })

export type Signature = z.infer<typeof SignatureSchema>

export const PaginatedSignatureListSchema = z
  .array(SignatureSchema)
  .meta({ ref: 'PaginatedSignatureList' })

export type PaginatedSignatureList = z.infer<typeof PaginatedSignatureListSchema>

export const StripePaymentStateEnumSchema = z
  .enum(['draft', 'failed', 'saved', 'settled', 'rejected', 'retried', 'cancelled'])
  .meta({ ref: 'StripePaymentStateEnum' })

export type StripePaymentStateEnum = z.infer<typeof StripePaymentStateEnumSchema>

export const StripeStateEnumSchema = z
  .enum([
    'requires_payment_method',
    'requires_confirmation',
    'requires_capture',
    'requires_action',
    'processing',
    'succeeded',
    'canceled',
  ])
  .meta({ ref: 'StripeStateEnum' })

export type StripeStateEnum = z.infer<typeof StripeStateEnumSchema>

export const StripePaymentSchema = z
  .object({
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
  .meta({ ref: 'StripePayment' })

export type StripePayment = z.infer<typeof StripePaymentSchema>

export const PaginatedStripePaymentListSchema = z
  .array(StripePaymentSchema)
  .meta({ ref: 'PaginatedStripePaymentList' })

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
  .meta({ ref: 'TaskAddressFeature' })

export type TaskAddressFeature = z.infer<typeof TaskAddressFeatureSchema>

export const PaginatedTaskAddressFeatureListSchema = z
  .array(TaskAddressFeatureSchema)
  .meta({ ref: 'PaginatedTaskAddressFeatureList' })

export type PaginatedTaskAddressFeatureList = z.infer<typeof PaginatedTaskAddressFeatureListSchema>

export const TaskCommandStateEnumSchema = z
  .enum(['pending', 'accepted', 'rejected'])
  .meta({ ref: 'TaskCommandStateEnum' })

export type TaskCommandStateEnum = z.infer<typeof TaskCommandStateEnumSchema>

export const TaskCommandTaskDataSchema = z
  .object({
    address: NestedAddressSchema.exactOptional(),
    metafields: z.record(z.string(), z.any()).exactOptional(),
    position: z.number().min(0).max(253402300799).exactOptional(),
    scheduled_time: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'TaskCommandTaskData' })

export type TaskCommandTaskData = z.infer<typeof TaskCommandTaskDataSchema>

export const TaskCommandSchema = z
  .object({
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
  .meta({ ref: 'TaskCommand' })

export type TaskCommand = z.infer<typeof TaskCommandSchema>

export const PaginatedTaskCommandListSchema = z
  .array(TaskCommandSchema)
  .meta({ ref: 'PaginatedTaskCommandList' })

export type PaginatedTaskCommandList = z.infer<typeof PaginatedTaskCommandListSchema>

export const TaskEventTransitionStatesEnumSchema = z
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
  .meta({ ref: 'TaskEventTransitionStatesEnum' })

export type TaskEventTransitionStatesEnum = z.infer<typeof TaskEventTransitionStatesEnumSchema>

export const TaskEventTaskSchema = z
  .object({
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
  .meta({ ref: 'TaskEventTask' })

export type TaskEventTask = z.infer<typeof TaskEventTaskSchema>

export const TaskEventSerializerV2Schema = z
  .object({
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
  .meta({ ref: 'TaskEventSerializerV2' })

export type TaskEventSerializerV2 = z.infer<typeof TaskEventSerializerV2Schema>

export const PaginatedTaskEventSerializerV2ListSchema = z
  .array(TaskEventSerializerV2Schema)
  .meta({ ref: 'PaginatedTaskEventSerializerV2List' })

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
  .meta({ ref: 'TaskEventTrack' })

export type TaskEventTrack = z.infer<typeof TaskEventTrackSchema>

export const PaginatedTaskEventTrackListSchema = z
  .array(TaskEventTrackSchema)
  .meta({ ref: 'PaginatedTaskEventTrackList' })

export type PaginatedTaskEventTrackList = z.infer<typeof PaginatedTaskEventTrackListSchema>

export const TaskExportSchema = z
  .object({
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
  .meta({ ref: 'TaskExport' })

export type TaskExport = z.infer<typeof TaskExportSchema>

export const PaginatedTaskExportListSchema = z
  .array(TaskExportSchema)
  .meta({ ref: 'PaginatedTaskExportList' })

export type PaginatedTaskExportList = z.infer<typeof PaginatedTaskExportListSchema>

export const TaskFormSchema = z
  .object({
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
  .meta({ ref: 'TaskForm' })

export type TaskForm = z.infer<typeof TaskFormSchema>

export const PaginatedTaskFormListSchema = z
  .array(TaskFormSchema)
  .meta({ ref: 'PaginatedTaskFormList' })

export type PaginatedTaskFormList = z.infer<typeof PaginatedTaskFormListSchema>

export const TaskEventSchema = z
  .object({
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
  .meta({ ref: 'TaskEvent' })

export type TaskEvent = z.infer<typeof TaskEventSchema>

export const TaskListSceneSchema = z
  .object({
    clients: z.array(ClientSchema),
    orders: z.array(OrderSchema),
    task_events_with_notes: z.array(TaskEventSchema),
    task_metadatas: z.array(TaskMetadataSchema),
    tasks: z.array(LegacyTaskSchema),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    users: z.array(PublicUserSchema),
  })
  .meta({ ref: 'TaskListScene' })

export type TaskListScene = z.infer<typeof TaskListSceneSchema>

export const PaginatedTaskListSceneListSchema = z
  .array(TaskListSceneSchema)
  .meta({ ref: 'PaginatedTaskListSceneList' })

export type PaginatedTaskListSceneList = z.infer<typeof PaginatedTaskListSceneListSchema>

export const PaginatedTaskMetadataListSchema = z
  .array(TaskMetadataSchema)
  .meta({ ref: 'PaginatedTaskMetadataList' })

export type PaginatedTaskMetadataList = z.infer<typeof PaginatedTaskMetadataListSchema>

export const PaginatedTaskSerializerV2ListSchema = z
  .array(TaskSerializerV2Schema)
  .meta({ ref: 'PaginatedTaskSerializerV2List' })

export type PaginatedTaskSerializerV2List = z.infer<typeof PaginatedTaskSerializerV2ListSchema>

export const TasksBackgroundImportSchema = z
  .object({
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
  .meta({ ref: 'TasksBackgroundImport' })

export type TasksBackgroundImport = z.infer<typeof TasksBackgroundImportSchema>

export const PaginatedTasksBackgroundImportListSchema = z
  .array(TasksBackgroundImportSchema)
  .meta({ ref: 'PaginatedTasksBackgroundImportList' })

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
  .meta({ ref: 'TimeLocationFeature' })

export type TimeLocationFeature = z.infer<typeof TimeLocationFeatureSchema>

export const PaginatedTimeLocationFeatureListSchema = z
  .array(TimeLocationFeatureSchema)
  .meta({ ref: 'PaginatedTimeLocationFeatureList' })

export type PaginatedTimeLocationFeatureList = z.infer<
  typeof PaginatedTimeLocationFeatureListSchema
>

export const TimeLocationSchema = z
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
    source: z.string().meta({ readOnly: true }),
    speed: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
    state: TimeLocationStateEnumSchema.exactOptional(),
    time: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    url: z.url().meta({ readOnly: true }),
    user: z.url().meta({ readOnly: true }),
  })
  .meta({ ref: 'TimeLocation' })

export type TimeLocation = z.infer<typeof TimeLocationSchema>

export const PaginatedTimeLocationListSchema = z
  .array(TimeLocationSchema)
  .meta({ ref: 'PaginatedTimeLocationList' })

export type PaginatedTimeLocationList = z.infer<typeof PaginatedTimeLocationListSchema>

export const TrackerSchema = z
  .object({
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
  .meta({ ref: 'Tracker' })

export type Tracker = z.infer<typeof TrackerSchema>

export const PaginatedTrackerListSchema = z
  .array(TrackerSchema)
  .meta({ ref: 'PaginatedTrackerList' })

export type PaginatedTrackerList = z.infer<typeof PaginatedTrackerListSchema>

export const UserSchema = z
  .xor([
    OnDutySchema,
    AuthenticatedUserCreateSchema,
    AuthenticatedUserUpdateSchema,
    ReadableUserSchema,
  ])
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const PaginatedUserListSchema = z.array(UserSchema).meta({ ref: 'PaginatedUserList' })

export type PaginatedUserList = z.infer<typeof PaginatedUserListSchema>

export const WebhookStateEnumSchema = z
  .enum(['inactive', 'active', 'disabled'])
  .meta({ ref: 'WebhookStateEnum' })

export type WebhookStateEnum = z.infer<typeof WebhookStateEnumSchema>

export const VersionEnumSchema = z
  .enum([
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
  .meta({ ref: 'VersionEnum' })

export type VersionEnum = z.infer<typeof VersionEnumSchema>

export const WebhookSchema = z
  .object({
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
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const PaginatedWebhookListSchema = z
  .array(WebhookSchema)
  .meta({ ref: 'PaginatedWebhookList' })

export type PaginatedWebhookList = z.infer<typeof PaginatedWebhookListSchema>

export const PaginatedWorkerFeatureListSchema = z
  .array(WorkerFeatureSchema)
  .meta({ ref: 'PaginatedWorkerFeatureList' })

export type PaginatedWorkerFeatureList = z.infer<typeof PaginatedWorkerFeatureListSchema>

export const StatusEnumSchema = z.enum(['on_duty', 'off_duty']).meta({ ref: 'StatusEnum' })

export type StatusEnum = z.infer<typeof StatusEnumSchema>

export const WorkingStateSchema = z
  .object({
    account: z.url().exactOptional(),
    account_role: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    mode: ModeEnumSchema.exactOptional(),
    status: StatusEnumSchema,
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    user: z.url().exactOptional(),
  })
  .meta({ ref: 'WorkingState' })

export type WorkingState = z.infer<typeof WorkingStateSchema>

export const PaginatedWorkingStateListSchema = z
  .array(WorkingStateSchema)
  .meta({ ref: 'PaginatedWorkingStateList' })

export type PaginatedWorkingStateList = z.infer<typeof PaginatedWorkingStateListSchema>

export const PasswordChangeSchema = z
  .object({ new_password1: z.string(), new_password2: z.string(), old_password: z.string() })
  .meta({ ref: 'PasswordChange' })

export type PasswordChange = z.infer<typeof PasswordChangeSchema>

export const PasswordResetSchema = z.object({ email: z.email() }).meta({ ref: 'PasswordReset' })

export type PasswordReset = z.infer<typeof PasswordResetSchema>

export const PasswordResetConfirmSchema = z
  .object({
    new_password1: z.string(),
    new_password2: z.string(),
    token: z.string(),
    uidb64: z.string(),
  })
  .meta({ ref: 'PasswordResetConfirm' })

export type PasswordResetConfirm = z.infer<typeof PasswordResetConfirmSchema>

export const PatchedAccountSchema = z
  .object({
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
    feature_address_autosuggest_provider:
      FeatureAddressAutosuggestProviderEnumSchema.exactOptional(),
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
  .meta({ ref: 'PatchedAccount' })

export type PatchedAccount = z.infer<typeof PatchedAccountSchema>

export const PatchedAccountRoleSchema = z
  .object({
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
  .meta({ ref: 'PatchedAccountRole' })

export type PatchedAccountRole = z.infer<typeof PatchedAccountRoleSchema>

export const PatchedAuthenticatedUserUpdateSchema = z
  .object({
    address: NestedAddressSchema.exactOptional(),
    display_name: z.string().meta({ readOnly: true }).exactOptional(),
    email: z.email().exactOptional(),
    first_name: z.string().max(30).exactOptional(),
    id: z.uuid().meta({ readOnly: true }).exactOptional(),
    last_name: z.string().max(30).exactOptional(),
    phone: z.string().max(128).exactOptional(),
    url: z.url().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'PatchedAuthenticatedUserUpdate' })

export type PatchedAuthenticatedUserUpdate = z.infer<typeof PatchedAuthenticatedUserUpdateSchema>

export const PatchedBraintreeCustomerSchema = z
  .object({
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
  .meta({ ref: 'PatchedBraintreeCustomer' })

export type PatchedBraintreeCustomer = z.infer<typeof PatchedBraintreeCustomerSchema>

export const PatchedClientSchema = z
  .object({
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
  .meta({ ref: 'PatchedClient' })

export type PatchedClient = z.infer<typeof PatchedClientSchema>

export const PatchedClientRoleSchema = z
  .object({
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
  .meta({ ref: 'PatchedClientRole' })

export type PatchedClientRole = z.infer<typeof PatchedClientRoleSchema>

export const PatchedContactAddressSchema = z
  .object({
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
  .meta({ ref: 'PatchedContactAddress' })

export type PatchedContactAddress = z.infer<typeof PatchedContactAddressSchema>

export const PatchedEmailSchema = z
  .object({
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
  .meta({ ref: 'PatchedEmail' })

export type PatchedEmail = z.infer<typeof PatchedEmailSchema>

export const PatchedExportSchema = z
  .object({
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
  .meta({ ref: 'PatchedExport' })

export type PatchedExport = z.infer<typeof PatchedExportSchema>

export const PatchedFormRuleSchema = z
  .object({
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
  .meta({ ref: 'PatchedFormRule' })

export type PatchedFormRule = z.infer<typeof PatchedFormRuleSchema>

export const PatchedInvoiceSchema = z
  .object({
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
  .meta({ ref: 'PatchedInvoice' })

export type PatchedInvoice = z.infer<typeof PatchedInvoiceSchema>

export const PatchedMetafieldSchema = z
  .object({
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
  .meta({ ref: 'PatchedMetafield' })

export type PatchedMetafield = z.infer<typeof PatchedMetafieldSchema>

export const PatchedNotificationTemplateSchema = z
  .object({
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
  .meta({ ref: 'PatchedNotificationTemplate' })

export type PatchedNotificationTemplate = z.infer<typeof PatchedNotificationTemplateSchema>

export const PatchedOrderSerializerV2Schema = z
  .object({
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
  .meta({ ref: 'PatchedOrderSerializerV2' })

export type PatchedOrderSerializerV2 = z.infer<typeof PatchedOrderSerializerV2Schema>

export const PatchedPushNotificationSchema = z
  .object({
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
  .meta({ ref: 'PatchedPushNotification' })

export type PatchedPushNotification = z.infer<typeof PatchedPushNotificationSchema>

export const PatchedRecurrenceSchema = z
  .object({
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
  .meta({ ref: 'PatchedRecurrence' })

export type PatchedRecurrence = z.infer<typeof PatchedRecurrenceSchema>

export const PatchedRouteSchema = z
  .object({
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
  .meta({ ref: 'PatchedRoute' })

export type PatchedRoute = z.infer<typeof PatchedRouteSchema>

export const PatchedSMSSchema = z
  .object({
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
  .meta({ ref: 'PatchedSMS' })

export type PatchedSMS = z.infer<typeof PatchedSMSSchema>

export const PatchedTaskFormSchema = z
  .object({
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
  .meta({ ref: 'PatchedTaskForm' })

export type PatchedTaskForm = z.infer<typeof PatchedTaskFormSchema>

export const PatchedTaskSerializerV2Schema = z
  .object({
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
  .meta({ ref: 'PatchedTaskSerializerV2' })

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
  .meta({ ref: 'PatchedTimeLocationFeature' })

export type PatchedTimeLocationFeature = z.infer<typeof PatchedTimeLocationFeatureSchema>

export const PatchedTrackerSchema = z
  .object({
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
  .meta({ ref: 'PatchedTracker' })

export type PatchedTracker = z.infer<typeof PatchedTrackerSchema>

export const PatchedWebhookSchema = z
  .object({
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
  .meta({ ref: 'PatchedWebhook' })

export type PatchedWebhook = z.infer<typeof PatchedWebhookSchema>

export const RegistrationAccountSchema = z
  .object({
    country_code: z.xor([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
    id: z.uuid().meta({ readOnly: true }),
    language: LanguageEnumSchema.exactOptional(),
    name: z.string().max(100),
    timezone: z
      .xor([TimezoneEnumSchema, BlankEnumSchema, NullEnumSchema])
      .nullable()
      .exactOptional(),
    type: z.xor([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
    url: z.url().meta({ readOnly: true }),
    website: z.string().max(200).exactOptional(),
  })
  .meta({ ref: 'RegistrationAccount' })

export type RegistrationAccount = z.infer<typeof RegistrationAccountSchema>

export const RegistrationUserSchema = z
  .object({
    email: z.email(),
    id: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    password: z.string().min(6).max(100).meta({ writeOnly: true }),
    phone: z.string().max(128).exactOptional(),
    url: z.url().meta({ readOnly: true }),
  })
  .meta({ ref: 'RegistrationUser' })

export type RegistrationUser = z.infer<typeof RegistrationUserSchema>

export const RegistrationSchema = z
  .object({
    account: RegistrationAccountSchema,
    token: z.string().meta({ readOnly: true }),
    user: RegistrationUserSchema,
  })
  .meta({ ref: 'Registration' })

export type Registration = z.infer<typeof RegistrationSchema>

export const RenderRequestSchema = z.object({ task: z.url() }).meta({ ref: 'RenderRequest' })

export type RenderRequest = z.infer<typeof RenderRequestSchema>

export const SignatureDeleteActionSchema = z
  .object({ account: z.url(), signatures: z.array(z.url()) })
  .meta({ ref: 'SignatureDeleteAction' })

export type SignatureDeleteAction = z.infer<typeof SignatureDeleteActionSchema>

export const TaskAccountChangeSchema = z
  .object({ account: z.url() })
  .meta({ ref: 'TaskAccountChange' })

export type TaskAccountChange = z.infer<typeof TaskAccountChangeSchema>

export const TaskActionSchema = z
  .object({
    location: LocationSchema.nullable().exactOptional(),
    notes: z.string().exactOptional(),
  })
  .meta({ ref: 'TaskAction' })

export type TaskAction = z.infer<typeof TaskActionSchema>

export const TaskAssignSchema = z
  .object({
    assignee: z.url(),
    location: LocationSchema.nullable().exactOptional(),
    notes: z.string().exactOptional(),
  })
  .meta({ ref: 'TaskAssign' })

export type TaskAssign = z.infer<typeof TaskAssignSchema>

export const TaskListReorderRequestSchema = z
  .object({
    account: z.url(),
    assign_tasks: z.array(z.url()),
    assignee: z.url().nullable(),
    reorder_tasks: z.array(z.url()),
  })
  .meta({ ref: 'TaskListReorderRequest' })

export type TaskListReorderRequest = z.infer<typeof TaskListReorderRequestSchema>

export const TasksStatesCountSchema = z
  .object({
    accepted: z.int().default(0).meta({ readOnly: true }),
    active: z.int().default(0).meta({ readOnly: true }),
    assigned: z.int().default(0).meta({ readOnly: true }),
    cancelled: z.int().default(0).meta({ readOnly: true }),
    completed: z.int().default(0).meta({ readOnly: true }),
    failed: z.int().default(0).meta({ readOnly: true }),
    transit: z.int().default(0).meta({ readOnly: true }),
    unassigned: z.int().default(0).meta({ readOnly: true }),
  })
  .meta({ ref: 'TasksStatesCount' })

export type TasksStatesCount = z.infer<typeof TasksStatesCountSchema>

export const TasksStatesCountResponseSchema = z
  .object({ dates: z.record(z.string(), TasksStatesCountSchema).meta({ readOnly: true }) })
  .meta({ ref: 'TasksStatesCountResponse' })

export type TasksStatesCountResponse = z.infer<typeof TasksStatesCountResponseSchema>

export const UserActivationSchema = z
  .object({
    password: z.string().meta({ writeOnly: true }).exactOptional(),
    token: z.uuid().meta({ writeOnly: true }),
  })
  .meta({ ref: 'UserActivation' })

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
  .meta({ ref: 'WorkerTrack' })

export type WorkerTrack = z.infer<typeof WorkerTrackSchema>

export const TokenAuthSecurityScheme = {
  description: 'Token-based authentication with required prefix "Token"',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
