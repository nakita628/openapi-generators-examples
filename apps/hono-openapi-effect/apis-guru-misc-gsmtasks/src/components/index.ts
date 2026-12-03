import { Effect, Schema, SchemaTransformation } from 'effect'

export const LocationTypeEnumSchema = Schema.Literal('Point').annotate({
  identifier: 'LocationTypeEnum',
})

export type LocationTypeEnum = Schema.Schema.Type<typeof LocationTypeEnumSchema>

export const LocationSchema = Schema.Struct({
  coordinates: Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2)),
  type: LocationTypeEnumSchema,
}).annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const NestedAddressSchema = Schema.Struct({
  apartment_number: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  country_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ),
  ),
  formatted_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  geocode_failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  geocoded_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  google_place_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  house_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  point_of_interest: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  raw_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  state: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  street: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'NestedAddress' })

export type NestedAddress = Schema.Schema.Type<typeof NestedAddressSchema>

export const AccountBillingMethodEnumSchema = Schema.Literals([
  'braintree',
  'free',
  'invoice',
  'stripe',
  'trial',
]).annotate({ identifier: 'AccountBillingMethodEnum' })

export type AccountBillingMethodEnum = Schema.Schema.Type<typeof AccountBillingMethodEnumSchema>

export const CountryCodeEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'CountryCodeEnum' })

export type CountryCodeEnum = Schema.Schema.Type<typeof CountryCodeEnumSchema>

export const BlankEnumSchema = Schema.Literal('').annotate({ identifier: 'BlankEnum' })

export type BlankEnum = Schema.Schema.Type<typeof BlankEnumSchema>

export const DateFormatEnumSchema = Schema.Literals([
  'DD.MM.YYYY',
  'YYYY-MM-DD',
  'DD/MM/YYYY',
  'MM/DD/YYYY',
]).annotate({ identifier: 'DateFormatEnum' })

export type DateFormatEnum = Schema.Schema.Type<typeof DateFormatEnumSchema>

export const DistanceUnitsEnumSchema = Schema.Literals(['kilometers', 'miles']).annotate({
  identifier: 'DistanceUnitsEnum',
})

export type DistanceUnitsEnum = Schema.Schema.Type<typeof DistanceUnitsEnumSchema>

export const FeatureAddressAutosuggestProviderEnumSchema = Schema.Literals([
  'google',
  'heremaps',
  'regio',
  'janaseta',
]).annotate({ identifier: 'FeatureAddressAutosuggestProviderEnum' })

export type FeatureAddressAutosuggestProviderEnum = Schema.Schema.Type<
  typeof FeatureAddressAutosuggestProviderEnumSchema
>

export const LanguageEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'LanguageEnum' })

export type LanguageEnum = Schema.Schema.Type<typeof LanguageEnumSchema>

export const ObjectiveEnumSchema = Schema.Literals([
  'vehicles',
  'transport_time',
  'completion_time',
]).annotate({ identifier: 'ObjectiveEnum' })

export type ObjectiveEnum = Schema.Schema.Type<typeof ObjectiveEnumSchema>

export const AccountStateEnumSchema = Schema.Literals([
  'active',
  'deactive',
  'trial_expired',
  'payment_overdue',
]).annotate({ identifier: 'AccountStateEnum' })

export type AccountStateEnum = Schema.Schema.Type<typeof AccountStateEnumSchema>

export const TaskExpiryStateEnumSchema = Schema.Literals(['cancelled', 'completed']).annotate({
  identifier: 'TaskExpiryStateEnum',
})

export type TaskExpiryStateEnum = Schema.Schema.Type<typeof TaskExpiryStateEnumSchema>

export const TimeFormatEnumSchema = Schema.Literals(['HH:mm', 'h:mm A']).annotate({
  identifier: 'TimeFormatEnum',
})

export type TimeFormatEnum = Schema.Schema.Type<typeof TimeFormatEnumSchema>

export const TimezoneEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'TimezoneEnum' })

export type TimezoneEnum = Schema.Schema.Type<typeof TimezoneEnumSchema>

export const Type21dEnumSchema = Schema.Literals(['service', 'delivery']).annotate({
  identifier: 'Type21dEnum',
})

export type Type21dEnum = Schema.Schema.Type<typeof Type21dEnumSchema>

export const AccountSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  assignee_proximity_radius: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  auto_assign_max_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'How far can a task be auto assigned to a worker in meters?' }),
  ),
  auto_assign_max_tasks: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'How many tasks can be auto assigned to a worker?' }),
  ),
  auto_assign_optimize: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Check the optimizer results before assignment?' }),
  ),
  auto_assign_orders: Schema.optionalKey(Schema.Boolean),
  auto_assign_rotate: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
    }),
  ),
  auto_assign_time_before: Schema.optionalKey(Schema.NullOr(Schema.String)),
  billing_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  billing_company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  billing_method: AccountBillingMethodEnumSchema.annotate({ readOnly: true }),
  billing_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  billing_vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  calendar_task_template: Schema.String.annotate({ readOnly: true }),
  country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
  custom_integration_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({ readOnly: true }),
  dashboard_task_template: Schema.String.annotate({ readOnly: true }),
  dashboard_worker_limit: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  date_format: Schema.optionalKey(DateFormatEnumSchema),
  distance_units: Schema.optionalKey(DistanceUnitsEnumSchema),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  feature_address_autosuggest_provider: Schema.optionalKey(
    FeatureAddressAutosuggestProviderEnumSchema,
  ),
  feature_app_task_search: Schema.optionalKey(Schema.Boolean),
  feature_change_task_account: Schema.Boolean.annotate({ readOnly: true }),
  feature_document_signing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow choosing documents to sign.' }),
  ),
  feature_geocoding_country_code: CountryCodeEnumSchema.annotate({
    description: 'Limit geocoding to the selected country.',
    readOnly: true,
  }),
  feature_navigation_app_selection: Schema.optionalKey(Schema.Boolean),
  feature_navigation_use_address: Schema.optionalKey(Schema.Boolean),
  feature_show_tutorial: Schema.optionalKey(Schema.Boolean),
  feature_show_unassigned_to_workers: Schema.optionalKey(Schema.Boolean),
  feature_task_accept: Schema.optionalKey(Schema.Boolean),
  feature_task_created_sound: Schema.optionalKey(Schema.Boolean),
  feature_task_reject: Schema.optionalKey(Schema.Boolean),
  feature_tracker_reviews_allowed: Schema.optionalKey(Schema.Boolean),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  language: Schema.optionalKey(LanguageEnumSchema),
  managers: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  notification_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  optimization_objective: Schema.optionalKey(
    ObjectiveEnumSchema.annotate({
      description: 'Specify the default objective for your optimizationions',
    }),
  ),
  optimize_after_create: Schema.optionalKey(Schema.Boolean),
  owner: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  reference_autogenerate: Schema.optionalKey(Schema.Boolean),
  reference_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference_offset: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference_prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  registry_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  review_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  state: AccountStateEnumSchema.annotate({ readOnly: true }),
  stripe_customer_id: Schema.String.annotate({ readOnly: true }),
  stripe_payment_method_id: Schema.String.annotate({
    description: 'Reflects current default payment method. For reference only. ',
    readOnly: true,
  }),
  task_duration: Schema.optionalKey(Schema.Struct({})),
  task_expiry_duration_from_complete_after: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
  ),
  task_expiry_duration_from_complete_before: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
  ),
  task_expiry_state: Schema.optionalKey(TaskExpiryStateEnumSchema),
  time_format: Schema.optionalKey(TimeFormatEnumSchema),
  timezone: Schema.optionalKey(TimezoneEnumSchema),
  type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  workers: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountOwnerChangeSchema = Schema.Struct({
  owner: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
}).annotate({ identifier: 'AccountOwnerChange' })

export type AccountOwnerChange = Schema.Schema.Type<typeof AccountOwnerChangeSchema>

export const AccountRoleStateEnumSchema = Schema.Literals([
  'inactive',
  'active',
  'deleted',
]).annotate({ identifier: 'AccountRoleStateEnum' })

export type AccountRoleStateEnum = Schema.Schema.Type<typeof AccountRoleStateEnumSchema>

export const VehicleProfileEnumSchema = Schema.Literals([
  'bike',
  'bus',
  'car',
  'foot',
  'scooter',
  'small_truck',
  'truck',
]).annotate({ identifier: 'VehicleProfileEnum' })

export type VehicleProfileEnum = Schema.Schema.Type<typeof VehicleProfileEnumSchema>

export const AccountRoleSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  activated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  display_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.Boolean.annotate({ readOnly: true }),
  is_integration: Schema.optionalKey(Schema.Boolean),
  is_manager: Schema.optionalKey(Schema.Boolean),
  is_on_duty: Schema.Boolean.annotate({ readOnly: true }),
  is_worker: Schema.optionalKey(Schema.Boolean),
  last_time_location: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({ readOnly: true }),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  show_unassigned: Schema.optionalKey(Schema.Boolean),
  signature_image: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  state: AccountRoleStateEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  vehicle_capacity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  vehicle_profile: Schema.optionalKey(VehicleProfileEnumSchema),
  vehicle_registration_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  vehicle_service_time_factor: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
  ),
  vehicle_speed_factor: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
  ),
}).annotate({ identifier: 'AccountRole' })

export type AccountRole = Schema.Schema.Type<typeof AccountRoleSchema>

export const AccountRoleActivationSchema = Schema.Struct({
  token: Schema.String.check(Schema.isUUID()).annotate({ writeOnly: true }),
}).annotate({ identifier: 'AccountRoleActivation' })

export type AccountRoleActivation = Schema.Schema.Type<typeof AccountRoleActivationSchema>

export const AccountRoleTokenSchema = Schema.Struct({
  token: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
}).annotate({ identifier: 'AccountRoleToken' })

export type AccountRoleToken = Schema.Schema.Type<typeof AccountRoleTokenSchema>

export const AccountStripePaymentMethodAttachSchema = Schema.Struct({
  set_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  stripe_customer_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  stripe_payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Reflects current default payment method. For reference only. ' }),
}).annotate({ identifier: 'AccountStripePaymentMethodAttach' })

export type AccountStripePaymentMethodAttach = Schema.Schema.Type<
  typeof AccountStripePaymentMethodAttachSchema
>

export const AccountStripePaymentMethodDetachSchema = Schema.Struct({
  stripe_payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Reflects current default payment method. For reference only. ' }),
}).annotate({ identifier: 'AccountStripePaymentMethodDetach' })

export type AccountStripePaymentMethodDetach = Schema.Schema.Type<
  typeof AccountStripePaymentMethodDetachSchema
>

export const AccountStripePaymentMethodGetSchema = Schema.Struct({
  payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'AccountStripePaymentMethodGet' })

export type AccountStripePaymentMethodGet = Schema.Schema.Type<
  typeof AccountStripePaymentMethodGetSchema
>

export const AccountStripePaymentMethodSetDefaultSchema = Schema.Struct({
  stripe_payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Reflects current default payment method. For reference only. ' }),
}).annotate({ identifier: 'AccountStripePaymentMethodSetDefault' })

export type AccountStripePaymentMethodSetDefault = Schema.Schema.Type<
  typeof AccountStripePaymentMethodSetDefaultSchema
>

export const AccountStripePaymentMethodsSchema = Schema.Struct({
  default_payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ readOnly: true }),
}).annotate({ identifier: 'AccountStripePaymentMethods' })

export type AccountStripePaymentMethods = Schema.Schema.Type<
  typeof AccountStripePaymentMethodsSchema
>

export const AccountStripeSetupAttemptGetSchema = Schema.Struct({
  setup_attempt_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'AccountStripeSetupAttemptGet' })

export type AccountStripeSetupAttemptGet = Schema.Schema.Type<
  typeof AccountStripeSetupAttemptGetSchema
>

export const AccountStripeSetupIntentCreateSchema = Schema.Struct({
  payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'AccountStripeSetupIntentCreate' })

export type AccountStripeSetupIntentCreate = Schema.Schema.Type<
  typeof AccountStripeSetupIntentCreateSchema
>

export const AccountStripeSetupIntentGetSchema = Schema.Struct({
  setup_intent_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
}).annotate({ identifier: 'AccountStripeSetupIntentGet' })

export type AccountStripeSetupIntentGet = Schema.Schema.Type<
  typeof AccountStripeSetupIntentGetSchema
>

export const AccountStripeSetupIntentsGetSchema = Schema.Struct({
  payment_method_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'AccountStripeSetupIntentsGet' })

export type AccountStripeSetupIntentsGet = Schema.Schema.Type<
  typeof AccountStripeSetupIntentsGetSchema
>

export const AccountUserSchema = Schema.Struct({
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  first_name: Schema.String.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_on_duty: Schema.Boolean.annotate({ readOnly: true }),
  last_name: Schema.String.annotate({ readOnly: true }),
  phone: Schema.String.annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'AccountUser' })

export type AccountUser = Schema.Schema.Type<typeof AccountUserSchema>

export const ActionEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'ActionEnum' })

export type ActionEnum = Schema.Schema.Type<typeof ActionEnumSchema>

export const AddonSchema = Schema.Struct({
  description: Schema.String,
  icon: Schema.String,
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  price: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  short_description: Schema.String,
  unit: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
}).annotate({ identifier: 'Addon' })

export type Addon = Schema.Schema.Type<typeof AddonSchema>

export const AppEnumSchema = Schema.Literals(['android', 'ios', 'web']).annotate({
  identifier: 'AppEnum',
})

export type AppEnum = Schema.Schema.Type<typeof AppEnumSchema>

export const AssigneeProximityEnumSchema = Schema.Literals(['away', 'near']).annotate({
  identifier: 'AssigneeProximityEnum',
})

export type AssigneeProximityEnum = Schema.Schema.Type<typeof AssigneeProximityEnumSchema>

export const AuthTokenSchema = Schema.Struct({
  password: Schema.String.annotate({ writeOnly: true }),
  token: Schema.String.annotate({ readOnly: true }),
  username: Schema.String.annotate({ writeOnly: true }),
}).annotate({ identifier: 'AuthToken' })

export type AuthToken = Schema.Schema.Type<typeof AuthTokenSchema>

export const AuthenticatedUserCreateSchema = Schema.Struct({
  address: Schema.optionalKey(NestedAddressSchema),
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'AuthenticatedUserCreate' })

export type AuthenticatedUserCreate = Schema.Schema.Type<typeof AuthenticatedUserCreateSchema>

export const AuthenticatedUserUpdateSchema = Schema.Struct({
  address: Schema.optionalKey(NestedAddressSchema),
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'AuthenticatedUserUpdate' })

export type AuthenticatedUserUpdate = Schema.Schema.Type<typeof AuthenticatedUserUpdateSchema>

export const BraintreeCustomerSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  braintree_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    ),
  ),
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  payment_method_nonce: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 14, {
        expected: 'a string of at most 14 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  vat: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'BraintreeCustomer' })

export type BraintreeCustomer = Schema.Schema.Type<typeof BraintreeCustomerSchema>

export const BraintreeTransactionSchema = Schema.Struct({
  amount: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ),
  ),
  customer: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  invoice: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  response: Schema.String.annotate({ readOnly: true }),
  status: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'BraintreeTransaction' })

export type BraintreeTransaction = Schema.Schema.Type<typeof BraintreeTransactionSchema>

export const ClientSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  archived: Schema.optionalKey(Schema.Boolean),
  contact_addresses: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).annotate({
    readOnly: true,
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Client' })

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ClientRoleSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  client: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Designates whether this Client Role should be treated as active.',
    }),
  ),
  is_manager: Schema.optionalKey(Schema.Boolean),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
}).annotate({ identifier: 'ClientRole' })

export type ClientRole = Schema.Schema.Type<typeof ClientRoleSchema>

export const ConfigurationDefaultsSchema = Schema.Struct({
  distance_units: Schema.String,
  task_duration: Schema.Struct({}),
}).annotate({ identifier: 'ConfigurationDefaults' })

export type ConfigurationDefaults = Schema.Schema.Type<typeof ConfigurationDefaultsSchema>

export const LevelEnumSchema = Schema.Literals(['danger', 'warning', 'success']).annotate({
  identifier: 'LevelEnum',
})

export type LevelEnum = Schema.Schema.Type<typeof LevelEnumSchema>

export const ConfigurationNotificationSchema = Schema.Struct({
  level: LevelEnumSchema,
  message: Schema.String,
  open_in_new_window: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  persist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  url: Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'ConfigurationNotification' })

export type ConfigurationNotification = Schema.Schema.Type<typeof ConfigurationNotificationSchema>

export const ConfigurationSettingsSchema = Schema.Struct({
  date_format: Schema.String,
  task_command_queue_limit: Schema.Struct({}),
  time_format: Schema.String,
}).annotate({ identifier: 'ConfigurationSettings' })

export type ConfigurationSettings = Schema.Schema.Type<typeof ConfigurationSettingsSchema>

export const ReadableUserSchema = Schema.Struct({
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  intercom_hash: Schema.String.annotate({ readOnly: true }),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  signature_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'ReadableUser' })

export type ReadableUser = Schema.Schema.Type<typeof ReadableUserSchema>

export const ConfigurationSerializerV2Schema = Schema.Struct({
  account: AccountSchema.annotate({ readOnly: true }),
  app: AppEnumSchema.annotate({ readOnly: true }),
  auth: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  billing: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  defaults: ConfigurationDefaultsSchema.annotate({ readOnly: true }),
  features: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.String.annotate({ readOnly: true }),
  is_client_role: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  is_staff: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  legacy_views: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  location: LocationSchema.annotate({ readOnly: true }),
  notifications: Schema.Array(ConfigurationNotificationSchema).annotate({ readOnly: true }),
  permissions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  settings: ConfigurationSettingsSchema.annotate({ readOnly: true }),
  templates: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  tracking: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  user: ReadableUserSchema.annotate({ readOnly: true }),
  version: Schema.String.annotate({ readOnly: true }),
}).annotate({ identifier: 'ConfigurationSerializerV2' })

export type ConfigurationSerializerV2 = Schema.Schema.Type<typeof ConfigurationSerializerV2Schema>

export const NestedContactSchema = Schema.Struct({
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  notes: Schema.optionalKey(Schema.String),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'NestedContact' })

export type NestedContact = Schema.Schema.Type<typeof NestedContactSchema>

export const ContactAddressSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  address: NestedAddressSchema,
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  contact: NestedContactSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_orderer: Schema.optionalKey(Schema.Boolean),
  is_receiver: Schema.optionalKey(Schema.Boolean),
  source: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'ContactAddress' })

export type ContactAddress = Schema.Schema.Type<typeof ContactAddressSchema>

export const TasksBackgroundImportStateEnumSchema = Schema.Literals([
  'pending',
  'started',
  'completed',
  'failed',
]).annotate({ identifier: 'TasksBackgroundImportStateEnum' })

export type TasksBackgroundImportStateEnum = Schema.Schema.Type<
  typeof TasksBackgroundImportStateEnumSchema
>

export const ContactAddressBackgroundImportSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  celery_task_id: Schema.String.annotate({ readOnly: true }),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact_addresses_created: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  contact_addresses_data: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).annotate({
    writeOnly: true,
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  errors: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: TasksBackgroundImportStateEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'ContactAddressBackgroundImport' })

export type ContactAddressBackgroundImport = Schema.Schema.Type<
  typeof ContactAddressBackgroundImportSchema
>

export const ContactAddressExportSchema = Schema.Struct({
  account__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__apartment_number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__city: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__country: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__country_code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__formatted_address: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__google_place_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__house_number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__location: LocationSchema,
  address__point_of_interest: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__postal_code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__raw_address: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__street: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__company: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__emails: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  contact__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__phones: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_orderer: Schema.optionalKey(Schema.Boolean),
  is_receiver: Schema.optionalKey(Schema.Boolean),
  source: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
}).annotate({ identifier: 'ContactAddressExport' })

export type ContactAddressExport = Schema.Schema.Type<typeof ContactAddressExportSchema>

export const OrderSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  client: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  tasks: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Order' })

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const TaskMetadataSchema = Schema.Struct({
  accepted_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  accepted_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  active_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  active_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  assigned_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  assigned_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  cancelled_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  cancelled_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  completed_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  completed_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  documents_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  events_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  failed_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  failed_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  forms_completed_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  forms_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_accepted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_active_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_assigned_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_cancelled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_task_event_notes: Schema.optionalKey(Schema.String),
  last_transit_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_unassigned_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  task_event_notes_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  transit_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  transit_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  unassigned_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  unassigned_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'TaskMetadata' })

export type TaskMetadata = Schema.Schema.Type<typeof TaskMetadataSchema>

export const TaskCategoryEnumSchema = Schema.Literals([
  'assignment',
  'pick_up',
  'drop_off',
  'warehouse',
]).annotate({ identifier: 'TaskCategoryEnum' })

export type TaskCategoryEnum = Schema.Schema.Type<typeof TaskCategoryEnumSchema>

export const LegacyNestedContactSchema = Schema.Struct({
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  notes: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
})
  .annotate({
    description:
      'Support depreciated fields phone and email\n\nwrite to new fields phones[0] and emails[0]',
  })
  .annotate({ identifier: 'LegacyNestedContact' })

export type LegacyNestedContact = Schema.Schema.Type<typeof LegacyNestedContactSchema>

export const TaskStateEnumSchema = Schema.Literals([
  'unassigned',
  'assigned',
  'accepted',
  'transit',
  'active',
  'completed',
  'failed',
  'cancelled',
]).annotate({ identifier: 'TaskStateEnum' })

export type TaskStateEnum = Schema.Schema.Type<typeof TaskStateEnumSchema>

export const LegacyTaskSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  address: NestedAddressSchema,
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  cancelled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact: Schema.optionalKey(LegacyNestedContactSchema),
  counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  events: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  is_full_load: Schema.optionalKey(Schema.Boolean),
  issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  order_reference: Schema.String.annotate({ readOnly: true }),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer_name: Schema.String.annotate({ readOnly: true }),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  receiver: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: TaskStateEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'LegacyTask' })

export type LegacyTask = Schema.Schema.Type<typeof LegacyTaskSchema>

export const TimeLocationStateEnumSchema = Schema.Literals([
  'unknown',
  'stopped',
  'moving',
]).annotate({ identifier: 'TimeLocationStateEnum' })

export type TimeLocationStateEnum = Schema.Schema.Type<typeof TimeLocationStateEnumSchema>

export const WorkerFeatureSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  altitude: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  battery_level: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  heading: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.String.check(Schema.isUUID()),
  location: LocationSchema,
  model: Schema.String.annotate({ readOnly: true }),
  source: Schema.String.annotate({ readOnly: true }),
  speed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  state: Schema.optionalKey(TimeLocationStateEnumSchema),
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  time_location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user_name: Schema.String.annotate({ readOnly: true }),
})
  .annotate({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })
  .annotate({ identifier: 'WorkerFeature' })

export type WorkerFeature = Schema.Schema.Type<typeof WorkerFeatureSchema>

export const DashboardSceneSchema = Schema.Struct({
  assigned_task_counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  orders: Schema.Array(OrderSchema),
  task_metadatas: Schema.Array(TaskMetadataSchema),
  tasks: Schema.Array(LegacyTaskSchema),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  worker_features: Schema.Array(WorkerFeatureSchema),
  workers: Schema.Array(AccountUserSchema),
}).annotate({ identifier: 'DashboardScene' })

export type DashboardScene = Schema.Schema.Type<typeof DashboardSceneSchema>

export const DeviceSchema = Schema.Struct({
  battery_level: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  brand: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  build_number: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  device_country: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ),
  ),
  device_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  device_locale: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  free_disk_storage: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-9223372036854775808n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ios_app_tracking_permission: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  is_charging: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  location_permission: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  manufacturer: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  model: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  motion_permission: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  notification_permission: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  readable_version: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  system_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  system_version: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  timezone: Schema.optionalKey(Schema.Union([TimezoneEnumSchema, BlankEnumSchema])),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  version: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'Device' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const SourceEnumSchema = Schema.Literals(['web', 'mobile', 'integration']).annotate({
  identifier: 'SourceEnum',
})

export type SourceEnum = Schema.Schema.Type<typeof SourceEnumSchema>

export const NullEnumSchema = Schema.Null.annotate({ identifier: 'NullEnum' })

export type NullEnum = Schema.Schema.Type<typeof NullEnumSchema>

export const DocumentSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  description: Schema.optionalKey(Schema.String),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  file: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  file_name: Schema.String.annotate({ readOnly: true }),
  file_upload: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  mimetype: Schema.String.annotate({ readOnly: true }),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  source: Schema.optionalKey(
    Schema.NullOr(Schema.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  task: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  thumbnail: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  visible_to_client: Schema.optionalKey(Schema.Boolean),
  visible_to_worker: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentDeleteActionSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  documents: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'DocumentDeleteAction' })

export type DocumentDeleteAction = Schema.Schema.Type<typeof DocumentDeleteActionSchema>

export const EmailStateEnumSchema = Schema.Literals([
  'queued',
  'over_quota',
  'sent',
  'failed',
  'received',
]).annotate({ identifier: 'EmailStateEnum' })

export type EmailStateEnum = Schema.Schema.Type<typeof EmailStateEnumSchema>

export const EmailSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ),
  ),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  from_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  message: Schema.String,
  notification: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  received_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  reply_to_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  sender: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  sent_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: EmailStateEnumSchema.annotate({ readOnly: true }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  to_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Email' })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const EventEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'EventEnum' })

export type EventEnum = Schema.Schema.Type<typeof EventEnumSchema>

export const ExportModelEnumSchema = Schema.Literal('tasks').annotate({
  identifier: 'ExportModelEnum',
})

export type ExportModelEnum = Schema.Schema.Type<typeof ExportModelEnumSchema>

export const FormatEnumSchema = Schema.Literals(['json', 'xlsx']).annotate({
  identifier: 'FormatEnum',
})

export type FormatEnum = Schema.Schema.Type<typeof FormatEnumSchema>

export const ExportSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  export_model: ExportModelEnumSchema,
  field_names: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ),
  ),
  format: FormatEnumSchema,
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Export' })

export type Export = Schema.Schema.Type<typeof ExportSchema>

export const FieldEnumSchema = Schema.Literals(['state', 'assignee_proximity']).annotate({
  identifier: 'FieldEnum',
})

export type FieldEnum = Schema.Schema.Type<typeof FieldEnumSchema>

export const FormRuleSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  edit_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.optionalKey(Schema.Boolean),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  pdf_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  rules: Schema.Record(Schema.String, Schema.Unknown),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  view_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'FormRule' })

export type FormRule = Schema.Schema.Type<typeof FormRuleSchema>

export const ImportMappingLineSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  from_field: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  to_field: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'ImportMappingLine' })

export type ImportMappingLine = Schema.Schema.Type<typeof ImportMappingLineSchema>

export const ImportMappingSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  field_names: Schema.Array(Schema.String).annotate({ writeOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  lines: Schema.Array(ImportMappingLineSchema),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'ImportMapping' })

export type ImportMapping = Schema.Schema.Type<typeof ImportMappingSchema>

export const IntegrationRequestSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  notes: Schema.optionalKey(Schema.String),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'IntegrationRequest' })

export type IntegrationRequest = Schema.Schema.Type<typeof IntegrationRequestSchema>

export const InvoiceAccountSchema = Schema.Struct({
  billing_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  billing_reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  billing_vat: Schema.optionalKey(Schema.Boolean),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  registry_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'InvoiceAccount' })

export type InvoiceAccount = Schema.Schema.Type<typeof InvoiceAccountSchema>

export const InvoiceBillingMethodEnumSchema = Schema.Literals([
  'braintree',
  'invoice',
  'stripe',
]).annotate({ identifier: 'InvoiceBillingMethodEnum' })

export type InvoiceBillingMethodEnum = Schema.Schema.Type<typeof InvoiceBillingMethodEnumSchema>

export const InvoiceItemSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  invoice: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  quantity: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,4})?$/)),
  total: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({
    readOnly: true,
  }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  unit_price: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
}).annotate({ identifier: 'InvoiceItem' })

export type InvoiceItem = Schema.Schema.Type<typeof InvoiceItemSchema>

export const InvoiceStateEnumSchema = Schema.Literals([
  'draft',
  'confirmed',
  'overdue',
  'paid',
  'cancelled',
]).annotate({ identifier: 'InvoiceStateEnum' })

export type InvoiceStateEnum = Schema.Schema.Type<typeof InvoiceStateEnumSchema>

export const InvoiceSchema = Schema.Struct({
  account: InvoiceAccountSchema.annotate({ readOnly: true }),
  billing_method: InvoiceBillingMethodEnumSchema.annotate({ readOnly: true }),
  confirmed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  confirmed_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  currency: Schema.String.annotate({ readOnly: true }),
  due_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  items: Schema.Array(InvoiceItemSchema).annotate({ readOnly: true }),
  paid_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  period: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).annotate({ description: 'Indicates what period the price was calculated for', readOnly: true }),
  pricing: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  state: InvoiceStateEnumSchema.annotate({ readOnly: true }),
  total_no_vat: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({
    readOnly: true,
  }),
  total_vat: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({
    readOnly: true,
  }),
  total_with_vat: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  vat: Schema.Boolean.annotate({ readOnly: true }),
}).annotate({ identifier: 'Invoice' })

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const ValueTypeEnumSchema = Schema.Literals([
  'string',
  'integer',
  'decimal',
  'choice',
]).annotate({ identifier: 'ValueTypeEnum' })

export type ValueTypeEnum = Schema.Schema.Type<typeof ValueTypeEnumSchema>

export const MetafieldSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  choices: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ),
  ),
  choices_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  field_name: Schema.String.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_editable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Editable by manager' })),
  is_editable_assignee: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Editable by assignee' }),
  ),
  is_persistent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Metadata, that will be copied to on recurrence.' }),
  ),
  is_required: Schema.optionalKey(Schema.Boolean),
  is_searchable: Schema.optionalKey(Schema.Boolean),
  key: Schema.String.check(
    Schema.isPattern(/[a-z0-9]+$/),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  namespace: Schema.String.check(
    Schema.isPattern(/[a-z0-9]+$/),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('gsmtasks'))),
  ordering: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  show_in_detail_view: Schema.optionalKey(Schema.Boolean),
  show_in_list_view: Schema.optionalKey(Schema.Boolean),
  show_in_mobile_app: Schema.optionalKey(Schema.Boolean),
  show_in_pod: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_assignment: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_drop_off: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_pick_up: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  value_type: Schema.optionalKey(ValueTypeEnumSchema),
}).annotate({ identifier: 'Metafield' })

export type Metafield = Schema.Schema.Type<typeof MetafieldSchema>

export const MethodEnumSchema = Schema.Literals(['app', 'email', 'sms']).annotate({
  identifier: 'MethodEnum',
})

export type MethodEnum = Schema.Schema.Type<typeof MethodEnumSchema>

export const ModeEnumSchema = Schema.Literals(['online', 'offline']).annotate({
  identifier: 'ModeEnum',
})

export type ModeEnum = Schema.Schema.Type<typeof ModeEnumSchema>

export const RecipientEnumSchema = Schema.Literals([
  'account',
  'assignee',
  'orderer',
  'contact',
  'client',
]).annotate({ identifier: 'RecipientEnum' })

export type RecipientEnum = Schema.Schema.Type<typeof RecipientEnumSchema>

export const NotificationSchema = Schema.Struct({
  add_tracking_link: Schema.optionalKey(Schema.Boolean),
  assignee_proximity: Schema.optionalKey(
    Schema.NullOr(Schema.Union([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  emails: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
    ),
  ),
  event: Schema.optionalKey(
    Schema.NullOr(Schema.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  message: Schema.optionalKey(Schema.String),
  method: MethodEnumSchema.annotate({ readOnly: true }),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  recipient: Schema.optionalKey(
    Schema.NullOr(Schema.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  sent_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  sms_count: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.Union([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  template: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  via_app: Schema.Boolean.annotate({ readOnly: true }),
  via_email: Schema.Boolean.annotate({ readOnly: true }),
  via_sms: Schema.Boolean.annotate({ readOnly: true }),
}).annotate({ identifier: 'Notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationTemplateSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  email_reply_to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  event: Schema.optionalKey(Schema.Union([EventEnumSchema, BlankEnumSchema])),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.optionalKey(Schema.Boolean),
  message: Schema.String,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  recipient: Schema.optionalKey(
    Schema.NullOr(Schema.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  scheduled_time_change: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(Schema.Union([TaskStateEnumSchema, BlankEnumSchema])),
  task_category: Schema.optionalKey(
    Schema.NullOr(Schema.Union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  via_app: Schema.optionalKey(Schema.Boolean),
  via_email: Schema.optionalKey(Schema.Boolean),
  via_sms: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'NotificationTemplate' })

export type NotificationTemplate = Schema.Schema.Type<typeof NotificationTemplateSchema>

export const OnDutySchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
}).annotate({ identifier: 'OnDuty' })

export type OnDuty = Schema.Schema.Type<typeof OnDutySchema>

export const PublicUserSchema = Schema.Struct({
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'PublicUser' })

export type PublicUser = Schema.Schema.Type<typeof PublicUserSchema>

export const OrderListSceneSchema = Schema.Struct({
  assignees: Schema.Array(PublicUserSchema),
  clients: Schema.Array(ClientSchema),
  orders: Schema.Array(OrderSchema),
  tasks: Schema.Array(LegacyTaskSchema),
}).annotate({ identifier: 'OrderListScene' })

export type OrderListScene = Schema.Schema.Type<typeof OrderListSceneSchema>

export const TaskSerializerV2Schema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  address: Schema.optionalKey(NestedAddressSchema),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  barcodes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  cancelled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact: Schema.optionalKey(NestedContactSchema),
  contact_address: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  contact_address_external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
  ),
  counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  orderer_name: Schema.String.annotate({ readOnly: true }),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: TaskStateEnumSchema.annotate({ readOnly: true }),
  trackers: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'TaskSerializerV2' })

export type TaskSerializerV2 = Schema.Schema.Type<typeof TaskSerializerV2Schema>

export const OrderSerializerV2Schema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  orderer: Schema.optionalKey(NestedContactSchema),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  tasks_data: Schema.optionalKey(
    Schema.Array(TaskSerializerV2Schema).annotate({ writeOnly: true }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'OrderSerializerV2' })

export type OrderSerializerV2 = Schema.Schema.Type<typeof OrderSerializerV2Schema>

export const PaginatedAccountListSchema = Schema.Array(AccountSchema).annotate({
  identifier: 'PaginatedAccountList',
})

export type PaginatedAccountList = Schema.Schema.Type<typeof PaginatedAccountListSchema>

export const PaginatedAccountRoleListSchema = Schema.Array(AccountRoleSchema).annotate({
  identifier: 'PaginatedAccountRoleList',
})

export type PaginatedAccountRoleList = Schema.Schema.Type<typeof PaginatedAccountRoleListSchema>

export const PaginatedAddonListSchema = Schema.Array(AddonSchema).annotate({
  identifier: 'PaginatedAddonList',
})

export type PaginatedAddonList = Schema.Schema.Type<typeof PaginatedAddonListSchema>

export const PaginatedBraintreeCustomerListSchema = Schema.Array(BraintreeCustomerSchema).annotate({
  identifier: 'PaginatedBraintreeCustomerList',
})

export type PaginatedBraintreeCustomerList = Schema.Schema.Type<
  typeof PaginatedBraintreeCustomerListSchema
>

export const PaginatedBraintreeTransactionListSchema = Schema.Array(
  BraintreeTransactionSchema,
).annotate({ identifier: 'PaginatedBraintreeTransactionList' })

export type PaginatedBraintreeTransactionList = Schema.Schema.Type<
  typeof PaginatedBraintreeTransactionListSchema
>

export const PaginatedClientListSchema = Schema.Array(ClientSchema).annotate({
  identifier: 'PaginatedClientList',
})

export type PaginatedClientList = Schema.Schema.Type<typeof PaginatedClientListSchema>

export const PaginatedClientRoleListSchema = Schema.Array(ClientRoleSchema).annotate({
  identifier: 'PaginatedClientRoleList',
})

export type PaginatedClientRoleList = Schema.Schema.Type<typeof PaginatedClientRoleListSchema>

export const PaginatedConfigurationSerializerV2ListSchema = Schema.Array(
  ConfigurationSerializerV2Schema,
).annotate({ identifier: 'PaginatedConfigurationSerializerV2List' })

export type PaginatedConfigurationSerializerV2List = Schema.Schema.Type<
  typeof PaginatedConfigurationSerializerV2ListSchema
>

export const PaginatedContactAddressBackgroundImportListSchema = Schema.Array(
  ContactAddressBackgroundImportSchema,
).annotate({ identifier: 'PaginatedContactAddressBackgroundImportList' })

export type PaginatedContactAddressBackgroundImportList = Schema.Schema.Type<
  typeof PaginatedContactAddressBackgroundImportListSchema
>

export const PaginatedContactAddressExportListSchema = Schema.Array(
  ContactAddressExportSchema,
).annotate({ identifier: 'PaginatedContactAddressExportList' })

export type PaginatedContactAddressExportList = Schema.Schema.Type<
  typeof PaginatedContactAddressExportListSchema
>

export const PaginatedContactAddressListSchema = Schema.Array(ContactAddressSchema).annotate({
  identifier: 'PaginatedContactAddressList',
})

export type PaginatedContactAddressList = Schema.Schema.Type<
  typeof PaginatedContactAddressListSchema
>

export const PaginatedDashboardSceneListSchema = Schema.Array(DashboardSceneSchema).annotate({
  identifier: 'PaginatedDashboardSceneList',
})

export type PaginatedDashboardSceneList = Schema.Schema.Type<
  typeof PaginatedDashboardSceneListSchema
>

export const PaginatedDeviceListSchema = Schema.Array(DeviceSchema).annotate({
  identifier: 'PaginatedDeviceList',
})

export type PaginatedDeviceList = Schema.Schema.Type<typeof PaginatedDeviceListSchema>

export const PaginatedDocumentListSchema = Schema.Array(DocumentSchema).annotate({
  identifier: 'PaginatedDocumentList',
})

export type PaginatedDocumentList = Schema.Schema.Type<typeof PaginatedDocumentListSchema>

export const PaginatedEmailListSchema = Schema.Array(EmailSchema).annotate({
  identifier: 'PaginatedEmailList',
})

export type PaginatedEmailList = Schema.Schema.Type<typeof PaginatedEmailListSchema>

export const PaginatedExportListSchema = Schema.Array(ExportSchema).annotate({
  identifier: 'PaginatedExportList',
})

export type PaginatedExportList = Schema.Schema.Type<typeof PaginatedExportListSchema>

export const PaginatedFormRuleListSchema = Schema.Array(FormRuleSchema).annotate({
  identifier: 'PaginatedFormRuleList',
})

export type PaginatedFormRuleList = Schema.Schema.Type<typeof PaginatedFormRuleListSchema>

export const PaginatedImportMappingListSchema = Schema.Array(ImportMappingSchema).annotate({
  identifier: 'PaginatedImportMappingList',
})

export type PaginatedImportMappingList = Schema.Schema.Type<typeof PaginatedImportMappingListSchema>

export const PaginatedInvoiceListSchema = Schema.Array(InvoiceSchema).annotate({
  identifier: 'PaginatedInvoiceList',
})

export type PaginatedInvoiceList = Schema.Schema.Type<typeof PaginatedInvoiceListSchema>

export const PaginatedMetafieldListSchema = Schema.Array(MetafieldSchema).annotate({
  identifier: 'PaginatedMetafieldList',
})

export type PaginatedMetafieldList = Schema.Schema.Type<typeof PaginatedMetafieldListSchema>

export const PaginatedNotificationListSchema = Schema.Array(NotificationSchema).annotate({
  identifier: 'PaginatedNotificationList',
})

export type PaginatedNotificationList = Schema.Schema.Type<typeof PaginatedNotificationListSchema>

export const PaginatedNotificationTemplateListSchema = Schema.Array(
  NotificationTemplateSchema,
).annotate({ identifier: 'PaginatedNotificationTemplateList' })

export type PaginatedNotificationTemplateList = Schema.Schema.Type<
  typeof PaginatedNotificationTemplateListSchema
>

export const PaginatedOrderListSceneListSchema = Schema.Array(OrderListSceneSchema).annotate({
  identifier: 'PaginatedOrderListSceneList',
})

export type PaginatedOrderListSceneList = Schema.Schema.Type<
  typeof PaginatedOrderListSceneListSchema
>

export const PaginatedOrderSerializerV2ListSchema = Schema.Array(OrderSerializerV2Schema).annotate({
  identifier: 'PaginatedOrderSerializerV2List',
})

export type PaginatedOrderSerializerV2List = Schema.Schema.Type<
  typeof PaginatedOrderSerializerV2ListSchema
>

export const PushNotificationStateEnumSchema = Schema.Literals([
  'queued',
  'pending',
  'failed',
  'sent',
]).annotate({ identifier: 'PushNotificationStateEnum' })

export type PushNotificationStateEnum = Schema.Schema.Type<typeof PushNotificationStateEnumSchema>

export const PushNotificationSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  event: Schema.optionalKey(
    Schema.NullOr(Schema.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  external_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  message: Schema.String,
  notification: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  pending_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  recipient: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  sent_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: PushNotificationStateEnumSchema.annotate({ readOnly: true }),
  subject: Schema.optionalKey(Schema.String),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'PushNotification' })

export type PushNotification = Schema.Schema.Type<typeof PushNotificationSchema>

export const PaginatedPushNotificationListSchema = Schema.Array(PushNotificationSchema).annotate({
  identifier: 'PaginatedPushNotificationList',
})

export type PaginatedPushNotificationList = Schema.Schema.Type<
  typeof PaginatedPushNotificationListSchema
>

export const RecurrenceSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  last_recurred_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  last_scheduled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  next_scheduled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  order: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  rrule: Schema.String,
  tasks_data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  timezone: Schema.optionalKey(TimezoneEnumSchema),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Recurrence' })

export type Recurrence = Schema.Schema.Type<typeof RecurrenceSchema>

export const PaginatedRecurrenceListSchema = Schema.Array(RecurrenceSchema).annotate({
  identifier: 'PaginatedRecurrenceList',
})

export type PaginatedRecurrenceList = Schema.Schema.Type<typeof PaginatedRecurrenceListSchema>

export const TaskSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  address: NestedAddressSchema,
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  cancelled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact: Schema.optionalKey(NestedContactSchema),
  counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  events: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  is_full_load: Schema.optionalKey(Schema.Boolean),
  issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  order_reference: Schema.String.annotate({ readOnly: true }),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer_name: Schema.String.annotate({ readOnly: true }),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  receiver: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: TaskStateEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Task' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const RecurrenceListSceneSchema = Schema.Struct({
  assignees: Schema.Array(ReadableUserSchema),
  clients: Schema.Array(ClientSchema),
  orders: Schema.Array(OrderSchema),
  recurrences: Schema.Array(RecurrenceSchema),
  tasks: Schema.Array(TaskSchema),
}).annotate({ identifier: 'RecurrenceListScene' })

export type RecurrenceListScene = Schema.Schema.Type<typeof RecurrenceListSceneSchema>

export const PaginatedRecurrenceListSceneListSchema = Schema.Array(
  RecurrenceListSceneSchema,
).annotate({ identifier: 'PaginatedRecurrenceListSceneList' })

export type PaginatedRecurrenceListSceneList = Schema.Schema.Type<
  typeof PaginatedRecurrenceListSceneListSchema
>

export const ReviewSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_assignee: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  last_task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  rating: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ),
  tracker: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
}).annotate({ identifier: 'Review' })

export type Review = Schema.Schema.Type<typeof ReviewSchema>

export const PaginatedReviewListSchema = Schema.Array(ReviewSchema).annotate({
  identifier: 'PaginatedReviewList',
})

export type PaginatedReviewList = Schema.Schema.Type<typeof PaginatedReviewListSchema>

export const RouteSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignee: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  description: Schema.optionalKey(Schema.String),
  end_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  end_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  start_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  start_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Route' })

export type Route = Schema.Schema.Type<typeof RouteSchema>

export const PaginatedRouteListSchema = Schema.Array(RouteSchema).annotate({
  identifier: 'PaginatedRouteList',
})

export type PaginatedRouteList = Schema.Schema.Type<typeof PaginatedRouteListSchema>

export const RouteOptimizationSerializerV2StateEnumSchema = Schema.Literals([
  'pending',
  'started',
  'ready',
  'completed',
  'over_quota',
  'failed',
]).annotate({ identifier: 'RouteOptimizationSerializerV2StateEnum' })

export type RouteOptimizationSerializerV2StateEnum = Schema.Schema.Type<
  typeof RouteOptimizationSerializerV2StateEnumSchema
>

export const RouteOptimizationSerializerV2Schema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignees: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  commit: Schema.optionalKey(Schema.Boolean),
  commited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  end_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  errors: Schema.String.annotate({ readOnly: true }),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  objective: Schema.optionalKey(Schema.NullOr(Schema.Union([ObjectiveEnumSchema, NullEnumSchema]))),
  ready_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  scheduled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  start_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  start_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: RouteOptimizationSerializerV2StateEnumSchema.annotate({ readOnly: true }),
  tasks: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  total_distance: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  total_duration: Schema.Struct({}).annotate({ readOnly: true }),
  unassign_not_optimal: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'RouteOptimizationSerializerV2' })

export type RouteOptimizationSerializerV2 = Schema.Schema.Type<
  typeof RouteOptimizationSerializerV2Schema
>

export const PaginatedRouteOptimizationSerializerV2ListSchema = Schema.Array(
  RouteOptimizationSerializerV2Schema,
).annotate({ identifier: 'PaginatedRouteOptimizationSerializerV2List' })

export type PaginatedRouteOptimizationSerializerV2List = Schema.Schema.Type<
  typeof PaginatedRouteOptimizationSerializerV2ListSchema
>

export const S3FileUploadSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  file: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  file_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ writeOnly: true }),
  file_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ writeOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  s3_signature: Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
    readOnly: true,
  }),
  source: Schema.optionalKey(
    Schema.NullOr(Schema.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})
  .annotate({
    description:
      'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
  })
  .annotate({ identifier: 'S3FileUpload' })

export type S3FileUpload = Schema.Schema.Type<typeof S3FileUploadSchema>

export const PaginatedS3FileUploadListSchema = Schema.Array(S3FileUploadSchema).annotate({
  identifier: 'PaginatedS3FileUploadList',
})

export type PaginatedS3FileUploadList = Schema.Schema.Type<typeof PaginatedS3FileUploadListSchema>

export const SMSSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  alphanumeric_sender_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ),
  ),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  notification: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  phone: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  received_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  segments_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  sender: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  sent_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: EmailStateEnumSchema.annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'SMS' })

export type SMS = Schema.Schema.Type<typeof SMSSchema>

export const PaginatedSMSListSchema = Schema.Array(SMSSchema).annotate({
  identifier: 'PaginatedSMSList',
})

export type PaginatedSMSList = Schema.Schema.Type<typeof PaginatedSMSListSchema>

export const SignatureSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  file: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  file_name: Schema.String.annotate({ readOnly: true }),
  file_upload: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    writeOnly: true,
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  mimetype: Schema.String.annotate({ readOnly: true }),
  signer: NestedContactSchema,
  source: Schema.optionalKey(
    Schema.NullOr(Schema.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  thumbnail: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Signature' })

export type Signature = Schema.Schema.Type<typeof SignatureSchema>

export const PaginatedSignatureListSchema = Schema.Array(SignatureSchema).annotate({
  identifier: 'PaginatedSignatureList',
})

export type PaginatedSignatureList = Schema.Schema.Type<typeof PaginatedSignatureListSchema>

export const StripePaymentStateEnumSchema = Schema.Literals([
  'draft',
  'failed',
  'saved',
  'settled',
  'rejected',
  'retried',
  'cancelled',
]).annotate({ identifier: 'StripePaymentStateEnum' })

export type StripePaymentStateEnum = Schema.Schema.Type<typeof StripePaymentStateEnumSchema>

export const StripeStateEnumSchema = Schema.Literals([
  'requires_payment_method',
  'requires_confirmation',
  'requires_capture',
  'requires_action',
  'processing',
  'succeeded',
  'canceled',
]).annotate({ identifier: 'StripeStateEnum' })

export type StripeStateEnum = Schema.Schema.Type<typeof StripeStateEnumSchema>

export const StripePaymentSchema = Schema.Struct({
  amount: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
  billable_account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  invoice: Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  response: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state: Schema.optionalKey(StripePaymentStateEnumSchema),
  stripe_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    ),
  ),
  stripe_state: Schema.optionalKey(
    Schema.NullOr(Schema.Union([StripeStateEnumSchema, NullEnumSchema])),
  ),
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'StripePayment' })

export type StripePayment = Schema.Schema.Type<typeof StripePaymentSchema>

export const PaginatedStripePaymentListSchema = Schema.Array(StripePaymentSchema).annotate({
  identifier: 'PaginatedStripePaymentList',
})

export type PaginatedStripePaymentList = Schema.Schema.Type<typeof PaginatedStripePaymentListSchema>

export const TaskAddressFeatureSchema = Schema.Struct({
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  formatted_address: Schema.String.annotate({ readOnly: true }),
  geometry: LocationSchema,
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  model: Schema.String.annotate({ readOnly: true }),
  state: Schema.optionalKey(TaskStateEnumSchema),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})
  .annotate({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })
  .annotate({ identifier: 'TaskAddressFeature' })

export type TaskAddressFeature = Schema.Schema.Type<typeof TaskAddressFeatureSchema>

export const PaginatedTaskAddressFeatureListSchema = Schema.Array(
  TaskAddressFeatureSchema,
).annotate({ identifier: 'PaginatedTaskAddressFeatureList' })

export type PaginatedTaskAddressFeatureList = Schema.Schema.Type<
  typeof PaginatedTaskAddressFeatureListSchema
>

export const TaskCommandStateEnumSchema = Schema.Literals([
  'pending',
  'accepted',
  'rejected',
]).annotate({ identifier: 'TaskCommandStateEnum' })

export type TaskCommandStateEnum = Schema.Schema.Type<typeof TaskCommandStateEnumSchema>

export const TaskCommandTaskDataSchema = Schema.Struct({
  address: Schema.optionalKey(NestedAddressSchema),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(253402300799)),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'TaskCommandTaskData' })

export type TaskCommandTaskData = Schema.Schema.Type<typeof TaskCommandTaskDataSchema>

export const TaskCommandSchema = Schema.Struct({
  accepted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  action: ActionEnumSchema,
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  error_message: Schema.optionalKey(Schema.String),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Task command notes' })),
  rejected_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: Schema.optionalKey(TaskCommandStateEnumSchema),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  task_data: Schema.optionalKey(TaskCommandTaskDataSchema),
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'TaskCommand' })

export type TaskCommand = Schema.Schema.Type<typeof TaskCommandSchema>

export const PaginatedTaskCommandListSchema = Schema.Array(TaskCommandSchema).annotate({
  identifier: 'PaginatedTaskCommandList',
})

export type PaginatedTaskCommandList = Schema.Schema.Type<typeof PaginatedTaskCommandListSchema>

export const TaskEventTransitionStatesEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'TaskEventTransitionStatesEnum' })

export type TaskEventTransitionStatesEnum = Schema.Schema.Type<
  typeof TaskEventTransitionStatesEnumSchema
>

export const TaskEventTaskSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  address: Schema.optionalKey(NestedAddressSchema),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  barcodes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  cancelled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact: Schema.optionalKey(NestedContactSchema),
  contact_address: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  contact_address_external_id: Schema.NullOr(Schema.String).annotate({ readOnly: true }),
  counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  orderer_name: Schema.String.annotate({ readOnly: true }),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: TaskStateEnumSchema.annotate({ readOnly: true }),
  trackers: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'TaskEventTask' })

export type TaskEventTask = Schema.Schema.Type<typeof TaskEventTaskSchema>

export const TaskEventSerializerV2Schema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignee: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  event: EventEnumSchema.annotate({ readOnly: true }),
  field: Schema.Union([FieldEnumSchema, BlankEnumSchema]).annotate({ readOnly: true }),
  from_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Event notes' })),
  task: TaskEventTaskSchema,
  task_command: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  to_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'TaskEventSerializerV2' })

export type TaskEventSerializerV2 = Schema.Schema.Type<typeof TaskEventSerializerV2Schema>

export const PaginatedTaskEventSerializerV2ListSchema = Schema.Array(
  TaskEventSerializerV2Schema,
).annotate({ identifier: 'PaginatedTaskEventSerializerV2List' })

export type PaginatedTaskEventSerializerV2List = Schema.Schema.Type<
  typeof PaginatedTaskEventSerializerV2ListSchema
>

export const TaskEventTrackSchema = Schema.Struct({
  assignee: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  event: EventEnumSchema.annotate({ readOnly: true }),
  from_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  model: Schema.String.annotate({ readOnly: true }),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Event notes' })),
  task: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  task_event: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  to_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  track: LocationSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
})
  .annotate({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })
  .annotate({ identifier: 'TaskEventTrack' })

export type TaskEventTrack = Schema.Schema.Type<typeof TaskEventTrackSchema>

export const PaginatedTaskEventTrackListSchema = Schema.Array(TaskEventTrackSchema).annotate({
  identifier: 'PaginatedTaskEventTrackList',
})

export type PaginatedTaskEventTrackList = Schema.Schema.Type<
  typeof PaginatedTaskEventTrackListSchema
>

export const TaskExportSchema = Schema.Struct({
  account__name: Schema.String,
  address__apartment_number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__city: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__country: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__country_code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__formatted_address: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__geocode_failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  address__geocoded_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  address__google_place_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__house_number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__location: LocationSchema,
  address__point_of_interest: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__postal_code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__raw_address: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__street: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  assignee__display_name: Schema.String.annotate({ readOnly: true }),
  assignee__email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  assignee__phone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  assignee_proximity: Schema.optionalKey(AssigneeProximityEnumSchema),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  cancelled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  contact__company: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__emails: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  contact__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__phones: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  contact_address_external_id: Schema.NullOr(Schema.String).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by__display_name: Schema.String.annotate({ readOnly: true }),
  created_by__email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  created_by__phone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  description: Schema.optionalKey(Schema.String),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  is_full_load: Schema.optionalKey(Schema.Boolean),
  issues: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  metadata__accepted_distance: Schema.Number.check(Schema.isInt()),
  metadata__accepted_duration: Schema.Struct({}),
  metadata__active_distance: Schema.Number.check(Schema.isInt()),
  metadata__active_duration: Schema.Struct({}),
  metadata__assigned_distance: Schema.Number.check(Schema.isInt()),
  metadata__assigned_duration: Schema.Struct({}),
  metadata__cancelled_distance: Schema.Number.check(Schema.isInt()),
  metadata__cancelled_duration: Schema.Struct({}),
  metadata__completed_distance: Schema.Number.check(Schema.isInt()),
  metadata__completed_duration: Schema.Struct({}),
  metadata__documents_count: Schema.Number.check(Schema.isInt()),
  metadata__events_count: Schema.Number.check(Schema.isInt()),
  metadata__failed_distance: Schema.Number.check(Schema.isInt()),
  metadata__failed_duration: Schema.Struct({}),
  metadata__forms_completed_count: Schema.Number.check(Schema.isInt()),
  metadata__forms_count: Schema.Number.check(Schema.isInt()),
  metadata__last_accepted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_active_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_assigned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_cancelled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_task_event_notes: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ),
  metadata__last_transit_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_unassigned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__signatures_count: Schema.Number.check(Schema.isInt()),
  metadata__task_event_notes_count: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  metadata__transit_distance: Schema.Number.check(Schema.isInt()),
  metadata__transit_duration: Schema.Struct({}),
  metadata__unassigned_distance: Schema.Number.check(Schema.isInt()),
  metadata__unassigned_duration: Schema.Struct({}),
  order__auto_assign: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  order__created_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__external_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__orderer__company: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__orderer__emails: Schema.Array(
    Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
  order__orderer__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__orderer__notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__orderer__phones: Schema.Array(
    Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
  order__reference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  orderer__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route__code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  route__description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
}).annotate({ identifier: 'TaskExport' })

export type TaskExport = Schema.Schema.Type<typeof TaskExportSchema>

export const PaginatedTaskExportListSchema = Schema.Array(TaskExportSchema).annotate({
  identifier: 'PaginatedTaskExportList',
})

export type PaginatedTaskExportList = Schema.Schema.Type<typeof PaginatedTaskExportListSchema>

export const TaskFormSchema = Schema.Struct({
  completed: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  edit_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  pdf_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  view_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'TaskForm' })

export type TaskForm = Schema.Schema.Type<typeof TaskFormSchema>

export const PaginatedTaskFormListSchema = Schema.Array(TaskFormSchema).annotate({
  identifier: 'PaginatedTaskFormList',
})

export type PaginatedTaskFormList = Schema.Schema.Type<typeof PaginatedTaskFormListSchema>

export const TaskEventSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignee: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  event: EventEnumSchema.annotate({ readOnly: true }),
  field: Schema.Union([FieldEnumSchema, BlankEnumSchema]).annotate({ readOnly: true }),
  from_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Event notes' })),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  task_command: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  to_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'TaskEvent' })

export type TaskEvent = Schema.Schema.Type<typeof TaskEventSchema>

export const TaskListSceneSchema = Schema.Struct({
  clients: Schema.Array(ClientSchema),
  orders: Schema.Array(OrderSchema),
  task_events_with_notes: Schema.Array(TaskEventSchema),
  task_metadatas: Schema.Array(TaskMetadataSchema),
  tasks: Schema.Array(LegacyTaskSchema),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  users: Schema.Array(PublicUserSchema),
}).annotate({ identifier: 'TaskListScene' })

export type TaskListScene = Schema.Schema.Type<typeof TaskListSceneSchema>

export const PaginatedTaskListSceneListSchema = Schema.Array(TaskListSceneSchema).annotate({
  identifier: 'PaginatedTaskListSceneList',
})

export type PaginatedTaskListSceneList = Schema.Schema.Type<typeof PaginatedTaskListSceneListSchema>

export const PaginatedTaskMetadataListSchema = Schema.Array(TaskMetadataSchema).annotate({
  identifier: 'PaginatedTaskMetadataList',
})

export type PaginatedTaskMetadataList = Schema.Schema.Type<typeof PaginatedTaskMetadataListSchema>

export const PaginatedTaskSerializerV2ListSchema = Schema.Array(TaskSerializerV2Schema).annotate({
  identifier: 'PaginatedTaskSerializerV2List',
})

export type PaginatedTaskSerializerV2List = Schema.Schema.Type<
  typeof PaginatedTaskSerializerV2ListSchema
>

export const TasksBackgroundImportSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignees: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  celery_task_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  errors: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  mapping: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: TasksBackgroundImportStateEnumSchema.annotate({ readOnly: true }),
  tasks_created: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  tasks_data: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).annotate({
    writeOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'TasksBackgroundImport' })

export type TasksBackgroundImport = Schema.Schema.Type<typeof TasksBackgroundImportSchema>

export const PaginatedTasksBackgroundImportListSchema = Schema.Array(
  TasksBackgroundImportSchema,
).annotate({ identifier: 'PaginatedTasksBackgroundImportList' })

export type PaginatedTasksBackgroundImportList = Schema.Schema.Type<
  typeof PaginatedTasksBackgroundImportListSchema
>

export const TimeLocationFeatureSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  altitude: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  battery_level: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  heading: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: LocationSchema,
  model: Schema.String.annotate({ readOnly: true }),
  source: Schema.String.annotate({ readOnly: true }),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  state: Schema.optionalKey(TimeLocationStateEnumSchema),
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})
  .annotate({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })
  .annotate({ identifier: 'TimeLocationFeature' })

export type TimeLocationFeature = Schema.Schema.Type<typeof TimeLocationFeatureSchema>

export const PaginatedTimeLocationFeatureListSchema = Schema.Array(
  TimeLocationFeatureSchema,
).annotate({ identifier: 'PaginatedTimeLocationFeatureList' })

export type PaginatedTimeLocationFeatureList = Schema.Schema.Type<
  typeof PaginatedTimeLocationFeatureListSchema
>

export const TimeLocationSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  altitude: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  battery_level: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  heading: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: LocationSchema,
  source: Schema.String.annotate({ readOnly: true }),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  state: Schema.optionalKey(TimeLocationStateEnumSchema),
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'TimeLocation' })

export type TimeLocation = Schema.Schema.Type<typeof TimeLocationSchema>

export const PaginatedTimeLocationListSchema = Schema.Array(TimeLocationSchema).annotate({
  identifier: 'PaginatedTimeLocationList',
})

export type PaginatedTimeLocationList = Schema.Schema.Type<typeof PaginatedTimeLocationListSchema>

export const TrackerSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  active_from: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  active_states: Schema.optionalKey(Schema.Array(TaskStateEnumSchema)),
  active_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  autozoom: Schema.optionalKey(Schema.Boolean),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  max_zoom_level: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  queued_states: Schema.optionalKey(Schema.Array(TaskStateEnumSchema)),
  reviewed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  reviews_allowed: Schema.optionalKey(Schema.Boolean),
  show_call_action: Schema.optionalKey(Schema.Boolean),
  show_destination: Schema.optionalKey(Schema.Boolean),
  show_driver_info: Schema.optionalKey(Schema.Boolean),
  show_eta: Schema.optionalKey(Schema.Boolean),
  show_logo: Schema.optionalKey(Schema.Boolean),
  show_path: Schema.optionalKey(Schema.Boolean),
  show_predicted_delivery: Schema.optionalKey(Schema.Boolean),
  show_sms_action: Schema.optionalKey(Schema.Boolean),
  tasks: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  tracking_page_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'Tracker' })

export type Tracker = Schema.Schema.Type<typeof TrackerSchema>

export const PaginatedTrackerListSchema = Schema.Array(TrackerSchema).annotate({
  identifier: 'PaginatedTrackerList',
})

export type PaginatedTrackerList = Schema.Schema.Type<typeof PaginatedTrackerListSchema>

export const UserSchema = Schema.Union([
  OnDutySchema,
  AuthenticatedUserCreateSchema,
  AuthenticatedUserUpdateSchema,
  ReadableUserSchema,
]).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const PaginatedUserListSchema = Schema.Array(UserSchema).annotate({
  identifier: 'PaginatedUserList',
})

export type PaginatedUserList = Schema.Schema.Type<typeof PaginatedUserListSchema>

export const WebhookStateEnumSchema = Schema.Literals(['inactive', 'active', 'disabled']).annotate({
  identifier: 'WebhookStateEnum',
})

export type WebhookStateEnum = Schema.Schema.Type<typeof WebhookStateEnumSchema>

export const VersionEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'VersionEnum' })

export type VersionEnum = Schema.Schema.Type<typeof VersionEnumSchema>

export const WebhookSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  activated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  disable_message: Schema.String.annotate({ readOnly: true }),
  disabled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  document_events: Schema.optionalKey(Schema.Boolean),
  failure_count: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  notification_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  review_events: Schema.optionalKey(Schema.Boolean),
  shared_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  signature_events: Schema.optionalKey(Schema.Boolean),
  state: WebhookStateEnumSchema.annotate({ readOnly: true }),
  target: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  task_events: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  version: Schema.optionalKey(VersionEnumSchema),
}).annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const PaginatedWebhookListSchema = Schema.Array(WebhookSchema).annotate({
  identifier: 'PaginatedWebhookList',
})

export type PaginatedWebhookList = Schema.Schema.Type<typeof PaginatedWebhookListSchema>

export const PaginatedWorkerFeatureListSchema = Schema.Array(WorkerFeatureSchema).annotate({
  identifier: 'PaginatedWorkerFeatureList',
})

export type PaginatedWorkerFeatureList = Schema.Schema.Type<typeof PaginatedWorkerFeatureListSchema>

export const StatusEnumSchema = Schema.Literals(['on_duty', 'off_duty']).annotate({
  identifier: 'StatusEnum',
})

export type StatusEnum = Schema.Schema.Type<typeof StatusEnumSchema>

export const WorkingStateSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  account_role: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  mode: Schema.optionalKey(ModeEnumSchema),
  status: StatusEnumSchema,
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'WorkingState' })

export type WorkingState = Schema.Schema.Type<typeof WorkingStateSchema>

export const PaginatedWorkingStateListSchema = Schema.Array(WorkingStateSchema).annotate({
  identifier: 'PaginatedWorkingStateList',
})

export type PaginatedWorkingStateList = Schema.Schema.Type<typeof PaginatedWorkingStateListSchema>

export const PasswordChangeSchema = Schema.Struct({
  new_password1: Schema.String,
  new_password2: Schema.String,
  old_password: Schema.String,
}).annotate({ identifier: 'PasswordChange' })

export type PasswordChange = Schema.Schema.Type<typeof PasswordChangeSchema>

export const PasswordResetSchema = Schema.Struct({
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
}).annotate({ identifier: 'PasswordReset' })

export type PasswordReset = Schema.Schema.Type<typeof PasswordResetSchema>

export const PasswordResetConfirmSchema = Schema.Struct({
  new_password1: Schema.String,
  new_password2: Schema.String,
  token: Schema.String,
  uidb64: Schema.String,
}).annotate({ identifier: 'PasswordResetConfirm' })

export type PasswordResetConfirm = Schema.Schema.Type<typeof PasswordResetConfirmSchema>

export const PatchedAccountSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  assignee_proximity_radius: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  auto_assign_max_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'How far can a task be auto assigned to a worker in meters?' }),
  ),
  auto_assign_max_tasks: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'How many tasks can be auto assigned to a worker?' }),
  ),
  auto_assign_optimize: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Check the optimizer results before assignment?' }),
  ),
  auto_assign_orders: Schema.optionalKey(Schema.Boolean),
  auto_assign_rotate: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
    }),
  ),
  auto_assign_time_before: Schema.optionalKey(Schema.NullOr(Schema.String)),
  billing_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  billing_company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  billing_method: Schema.optionalKey(AccountBillingMethodEnumSchema.annotate({ readOnly: true })),
  billing_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  billing_vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  calendar_task_template: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
  custom_integration_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  dashboard_task_template: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  dashboard_worker_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  date_format: Schema.optionalKey(DateFormatEnumSchema),
  distance_units: Schema.optionalKey(DistanceUnitsEnumSchema),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  feature_address_autosuggest_provider: Schema.optionalKey(
    FeatureAddressAutosuggestProviderEnumSchema,
  ),
  feature_app_task_search: Schema.optionalKey(Schema.Boolean),
  feature_change_task_account: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  feature_document_signing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow choosing documents to sign.' }),
  ),
  feature_geocoding_country_code: Schema.optionalKey(
    CountryCodeEnumSchema.annotate({
      description: 'Limit geocoding to the selected country.',
      readOnly: true,
    }),
  ),
  feature_navigation_app_selection: Schema.optionalKey(Schema.Boolean),
  feature_navigation_use_address: Schema.optionalKey(Schema.Boolean),
  feature_show_tutorial: Schema.optionalKey(Schema.Boolean),
  feature_show_unassigned_to_workers: Schema.optionalKey(Schema.Boolean),
  feature_task_accept: Schema.optionalKey(Schema.Boolean),
  feature_task_created_sound: Schema.optionalKey(Schema.Boolean),
  feature_task_reject: Schema.optionalKey(Schema.Boolean),
  feature_tracker_reviews_allowed: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  language: Schema.optionalKey(LanguageEnumSchema),
  managers: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  notification_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  optimization_objective: Schema.optionalKey(
    ObjectiveEnumSchema.annotate({
      description: 'Specify the default objective for your optimizationions',
    }),
  ),
  optimize_after_create: Schema.optionalKey(Schema.Boolean),
  owner: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  reference_autogenerate: Schema.optionalKey(Schema.Boolean),
  reference_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference_offset: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference_prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  registry_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  review_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  slug: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  ),
  state: Schema.optionalKey(AccountStateEnumSchema.annotate({ readOnly: true })),
  stripe_customer_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  stripe_payment_method_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reflects current default payment method. For reference only. ',
      readOnly: true,
    }),
  ),
  task_duration: Schema.optionalKey(Schema.Struct({})),
  task_expiry_duration_from_complete_after: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
  ),
  task_expiry_duration_from_complete_before: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
  ),
  task_expiry_state: Schema.optionalKey(TaskExpiryStateEnumSchema),
  time_format: Schema.optionalKey(TimeFormatEnumSchema),
  timezone: Schema.optionalKey(TimezoneEnumSchema),
  type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  workers: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedAccount' })

export type PatchedAccount = Schema.Schema.Type<typeof PatchedAccountSchema>

export const PatchedAccountRoleSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  activated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  display_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  is_integration: Schema.optionalKey(Schema.Boolean),
  is_manager: Schema.optionalKey(Schema.Boolean),
  is_on_duty: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  is_worker: Schema.optionalKey(Schema.Boolean),
  last_time_location: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  show_unassigned: Schema.optionalKey(Schema.Boolean),
  signature_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(AccountRoleStateEnumSchema.annotate({ readOnly: true })),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  vehicle_capacity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  vehicle_profile: Schema.optionalKey(VehicleProfileEnumSchema),
  vehicle_registration_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  vehicle_service_time_factor: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
  ),
  vehicle_speed_factor: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
  ),
}).annotate({ identifier: 'PatchedAccountRole' })

export type PatchedAccountRole = Schema.Schema.Type<typeof PatchedAccountRoleSchema>

export const PatchedAuthenticatedUserUpdateSchema = Schema.Struct({
  address: Schema.optionalKey(NestedAddressSchema),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedAuthenticatedUserUpdate' })

export type PatchedAuthenticatedUserUpdate = Schema.Schema.Type<
  typeof PatchedAuthenticatedUserUpdateSchema
>

export const PatchedBraintreeCustomerSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  braintree_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    ),
  ),
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  payment_method_nonce: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 14, {
        expected: 'a string of at most 14 characters',
      }),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vat: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'PatchedBraintreeCustomer' })

export type PatchedBraintreeCustomer = Schema.Schema.Type<typeof PatchedBraintreeCustomerSchema>

export const PatchedClientSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  archived: Schema.optionalKey(Schema.Boolean),
  contact_addresses: Schema.optionalKey(
    Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedClient' })

export type PatchedClient = Schema.Schema.Type<typeof PatchedClientSchema>

export const PatchedClientRoleSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Designates whether this Client Role should be treated as active.',
    }),
  ),
  is_manager: Schema.optionalKey(Schema.Boolean),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'PatchedClientRole' })

export type PatchedClientRole = Schema.Schema.Type<typeof PatchedClientRoleSchema>

export const PatchedContactAddressSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  address: Schema.optionalKey(NestedAddressSchema),
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  contact: Schema.optionalKey(NestedContactSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_orderer: Schema.optionalKey(Schema.Boolean),
  is_receiver: Schema.optionalKey(Schema.Boolean),
  source: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedContactAddress' })

export type PatchedContactAddress = Schema.Schema.Type<typeof PatchedContactAddressSchema>

export const PatchedEmailSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ),
  ),
  failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  from_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  message: Schema.optionalKey(Schema.String),
  notification: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  received_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  reply_to_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  sender: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  state: Schema.optionalKey(EmailStateEnumSchema.annotate({ readOnly: true })),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  to_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedEmail' })

export type PatchedEmail = Schema.Schema.Type<typeof PatchedEmailSchema>

export const PatchedExportSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  export_model: Schema.optionalKey(ExportModelEnumSchema),
  field_names: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ),
  ),
  format: Schema.optionalKey(FormatEnumSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  link: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedExport' })

export type PatchedExport = Schema.Schema.Type<typeof PatchedExportSchema>

export const PatchedFormRuleSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  edit_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  pdf_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  rules: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  view_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
}).annotate({ identifier: 'PatchedFormRule' })

export type PatchedFormRule = Schema.Schema.Type<typeof PatchedFormRuleSchema>

export const PatchedInvoiceSchema = Schema.Struct({
  account: Schema.optionalKey(InvoiceAccountSchema.annotate({ readOnly: true })),
  billing_method: Schema.optionalKey(InvoiceBillingMethodEnumSchema.annotate({ readOnly: true })),
  confirmed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  confirmed_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  currency: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  due_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  items: Schema.optionalKey(Schema.Array(InvoiceItemSchema).annotate({ readOnly: true })),
  paid_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  period: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description: 'Indicates what period the price was calculated for',
      readOnly: true,
    }),
  ),
  pricing: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  state: Schema.optionalKey(InvoiceStateEnumSchema.annotate({ readOnly: true })),
  total_no_vat: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({ readOnly: true }),
  ),
  total_vat: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({ readOnly: true }),
  ),
  total_with_vat: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({ readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vat: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
}).annotate({ identifier: 'PatchedInvoice' })

export type PatchedInvoice = Schema.Schema.Type<typeof PatchedInvoiceSchema>

export const PatchedMetafieldSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  choices: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ),
  ),
  choices_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  field_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_editable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Editable by manager' })),
  is_editable_assignee: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Editable by assignee' }),
  ),
  is_persistent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Metadata, that will be copied to on recurrence.' }),
  ),
  is_required: Schema.optionalKey(Schema.Boolean),
  is_searchable: Schema.optionalKey(Schema.Boolean),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[a-z0-9]+$/),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  namespace: Schema.String.check(
    Schema.isPattern(/[a-z0-9]+$/),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('gsmtasks'))),
  ordering: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  show_in_detail_view: Schema.optionalKey(Schema.Boolean),
  show_in_list_view: Schema.optionalKey(Schema.Boolean),
  show_in_mobile_app: Schema.optionalKey(Schema.Boolean),
  show_in_pod: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_assignment: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_drop_off: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_pick_up: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  value_type: Schema.optionalKey(ValueTypeEnumSchema),
}).annotate({ identifier: 'PatchedMetafield' })

export type PatchedMetafield = Schema.Schema.Type<typeof PatchedMetafieldSchema>

export const PatchedNotificationTemplateSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  email_reply_to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  event: Schema.optionalKey(Schema.Union([EventEnumSchema, BlankEnumSchema])),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean),
  message: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  recipient: Schema.optionalKey(
    Schema.NullOr(Schema.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  scheduled_time_change: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(Schema.Union([TaskStateEnumSchema, BlankEnumSchema])),
  task_category: Schema.optionalKey(
    Schema.NullOr(Schema.Union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  via_app: Schema.optionalKey(Schema.Boolean),
  via_email: Schema.optionalKey(Schema.Boolean),
  via_sms: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'PatchedNotificationTemplate' })

export type PatchedNotificationTemplate = Schema.Schema.Type<
  typeof PatchedNotificationTemplateSchema
>

export const PatchedOrderSerializerV2Schema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      readOnly: true,
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  orderer: Schema.optionalKey(NestedContactSchema),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  tasks_data: Schema.optionalKey(
    Schema.Array(TaskSerializerV2Schema).annotate({ writeOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedOrderSerializerV2' })

export type PatchedOrderSerializerV2 = Schema.Schema.Type<typeof PatchedOrderSerializerV2Schema>

export const PatchedPushNotificationSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  event: Schema.optionalKey(
    Schema.NullOr(Schema.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  external_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  message: Schema.optionalKey(Schema.String),
  notification: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  pending_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  recipient: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  state: Schema.optionalKey(PushNotificationStateEnumSchema.annotate({ readOnly: true })),
  subject: Schema.optionalKey(Schema.String),
  task: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedPushNotification' })

export type PatchedPushNotification = Schema.Schema.Type<typeof PatchedPushNotificationSchema>

export const PatchedRecurrenceSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  last_recurred_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_scheduled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  next_scheduled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  order: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  rrule: Schema.optionalKey(Schema.String),
  tasks_data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  timezone: Schema.optionalKey(TimezoneEnumSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedRecurrence' })

export type PatchedRecurrence = Schema.Schema.Type<typeof PatchedRecurrenceSchema>

export const PatchedRouteSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  assignee: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String),
  end_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  end_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  start_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  start_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedRoute' })

export type PatchedRoute = Schema.Schema.Type<typeof PatchedRouteSchema>

export const PatchedSMSSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  alphanumeric_sender_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ),
  ),
  failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  notification: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  received_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  segments_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  sender: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  state: Schema.optionalKey(EmailStateEnumSchema.annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedSMS' })

export type PatchedSMS = Schema.Schema.Type<typeof PatchedSMSSchema>

export const PatchedTaskFormSchema = Schema.Struct({
  completed: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  edit_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  link: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  pdf_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  task: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  view_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'PatchedTaskForm' })

export type PatchedTaskForm = Schema.Schema.Type<typeof PatchedTaskFormSchema>

export const PatchedTaskSerializerV2Schema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  actions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  ),
  address: Schema.optionalKey(NestedAddressSchema),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: Schema.optionalKey(AssigneeProximityEnumSchema.annotate({ readOnly: true })),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  barcodes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  cancelled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  contact: Schema.optionalKey(NestedContactSchema),
  contact_address: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  contact_address_external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
  ),
  counts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  issues: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  ),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  orderer_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: Schema.optionalKey(TaskStateEnumSchema.annotate({ readOnly: true })),
  trackers: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedTaskSerializerV2' })

export type PatchedTaskSerializerV2 = Schema.Schema.Type<typeof PatchedTaskSerializerV2Schema>

export const PatchedTimeLocationFeatureSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  altitude: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  battery_level: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  heading: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  location: Schema.optionalKey(LocationSchema),
  model: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  source: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  state: Schema.optionalKey(TimeLocationStateEnumSchema),
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  user: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })
  .annotate({ identifier: 'PatchedTimeLocationFeature' })

export type PatchedTimeLocationFeature = Schema.Schema.Type<typeof PatchedTimeLocationFeatureSchema>

export const PatchedTrackerSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  active_from: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  active_states: Schema.optionalKey(Schema.Array(TaskStateEnumSchema)),
  active_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  autozoom: Schema.optionalKey(Schema.Boolean),
  created_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  max_zoom_level: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  queued_states: Schema.optionalKey(Schema.Array(TaskStateEnumSchema)),
  reviewed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  reviews_allowed: Schema.optionalKey(Schema.Boolean),
  show_call_action: Schema.optionalKey(Schema.Boolean),
  show_destination: Schema.optionalKey(Schema.Boolean),
  show_driver_info: Schema.optionalKey(Schema.Boolean),
  show_eta: Schema.optionalKey(Schema.Boolean),
  show_logo: Schema.optionalKey(Schema.Boolean),
  show_path: Schema.optionalKey(Schema.Boolean),
  show_predicted_delivery: Schema.optionalKey(Schema.Boolean),
  show_sms_action: Schema.optionalKey(Schema.Boolean),
  tasks: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  tracking_page_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PatchedTracker' })

export type PatchedTracker = Schema.Schema.Type<typeof PatchedTrackerSchema>

export const PatchedWebhookSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  activated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  disable_message: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  disabled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  document_events: Schema.optionalKey(Schema.Boolean),
  failure_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  notification_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  review_events: Schema.optionalKey(Schema.Boolean),
  shared_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  signature_events: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(WebhookStateEnumSchema.annotate({ readOnly: true })),
  target: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  task_events: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(VersionEnumSchema),
}).annotate({ identifier: 'PatchedWebhook' })

export type PatchedWebhook = Schema.Schema.Type<typeof PatchedWebhookSchema>

export const RegistrationAccountSchema = Schema.Struct({
  country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  language: Schema.optionalKey(LanguageEnumSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.NullOr(Schema.Union([TimezoneEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
}).annotate({ identifier: 'RegistrationAccount' })

export type RegistrationAccount = Schema.Schema.Type<typeof RegistrationAccountSchema>

export const RegistrationUserSchema = Schema.Struct({
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String,
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ writeOnly: true }),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({ identifier: 'RegistrationUser' })

export type RegistrationUser = Schema.Schema.Type<typeof RegistrationUserSchema>

export const RegistrationSchema = Schema.Struct({
  account: RegistrationAccountSchema,
  token: Schema.String.annotate({ readOnly: true }),
  user: RegistrationUserSchema,
}).annotate({ identifier: 'Registration' })

export type Registration = Schema.Schema.Type<typeof RegistrationSchema>

export const RenderRequestSchema = Schema.Struct({
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
}).annotate({ identifier: 'RenderRequest' })

export type RenderRequest = Schema.Schema.Type<typeof RenderRequestSchema>

export const SignatureDeleteActionSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  signatures: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ identifier: 'SignatureDeleteAction' })

export type SignatureDeleteAction = Schema.Schema.Type<typeof SignatureDeleteActionSchema>

export const TaskAccountChangeSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
}).annotate({ identifier: 'TaskAccountChange' })

export type TaskAccountChange = Schema.Schema.Type<typeof TaskAccountChangeSchema>

export const TaskActionSchema = Schema.Struct({
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TaskAction' })

export type TaskAction = Schema.Schema.Type<typeof TaskActionSchema>

export const TaskAssignSchema = Schema.Struct({
  assignee: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TaskAssign' })

export type TaskAssign = Schema.Schema.Type<typeof TaskAssignSchema>

export const TaskListReorderRequestSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assign_tasks: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  assignee: Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  reorder_tasks: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
}).annotate({ identifier: 'TaskListReorderRequest' })

export type TaskListReorderRequest = Schema.Schema.Type<typeof TaskListReorderRequestSchema>

export const TasksStatesCountSchema = Schema.Struct({
  accepted: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  active: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  assigned: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  cancelled: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  completed: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  failed: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  transit: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  unassigned: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
}).annotate({ identifier: 'TasksStatesCount' })

export type TasksStatesCount = Schema.Schema.Type<typeof TasksStatesCountSchema>

export const TasksStatesCountResponseSchema = Schema.Struct({
  dates: Schema.Record(Schema.String, TasksStatesCountSchema).annotate({ readOnly: true }),
}).annotate({ identifier: 'TasksStatesCountResponse' })

export type TasksStatesCountResponse = Schema.Schema.Type<typeof TasksStatesCountResponseSchema>

export const UserActivationSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  token: Schema.String.check(Schema.isUUID()).annotate({ writeOnly: true }),
}).annotate({ identifier: 'UserActivation' })

export type UserActivation = Schema.Schema.Type<typeof UserActivationSchema>

export const WorkerTrackSchema = Schema.Struct({
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String.annotate({ readOnly: true }),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  track: LocationSchema,
  user: Schema.String.check(Schema.isUUID()),
})
  .annotate({
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  })
  .annotate({ identifier: 'WorkerTrack' })

export type WorkerTrack = Schema.Schema.Type<typeof WorkerTrackSchema>

export const TokenAuthSecurityScheme = {
  description: 'Token-based authentication with required prefix "Token"',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
