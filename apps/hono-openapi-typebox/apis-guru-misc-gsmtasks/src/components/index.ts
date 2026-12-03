import { Type, type Static } from 'typebox'

export const LocationTypeEnumSchema = Type.Literal('Point', { ref: 'LocationTypeEnum' })

export type LocationTypeEnum = Static<typeof LocationTypeEnumSchema>

export const LocationSchema = Type.Object(
  {
    coordinates: Type.Array(Type.Number(), { minItems: 2, maxItems: 2 }),
    type: LocationTypeEnumSchema,
  },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const NestedAddressSchema = Type.Object(
  {
    apartment_number: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    city: Type.Optional(Type.String({ maxLength: 100 })),
    country: Type.Optional(Type.String({ maxLength: 100 })),
    country_code: Type.Optional(Type.String({ maxLength: 2 })),
    formatted_address: Type.Optional(Type.String({ maxLength: 250 })),
    geocode_failed_at: Type.String({ format: 'date-time', readOnly: true }),
    geocoded_at: Type.String({ format: 'date-time', readOnly: true }),
    google_place_id: Type.Optional(Type.String({ maxLength: 250 })),
    house_number: Type.Optional(Type.String({ maxLength: 100 })),
    location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    point_of_interest: Type.Optional(Type.String({ maxLength: 100 })),
    postal_code: Type.Optional(Type.String({ maxLength: 100 })),
    raw_address: Type.Optional(Type.String({ maxLength: 250 })),
    state: Type.Optional(Type.String({ maxLength: 100 })),
    street: Type.Optional(Type.String({ maxLength: 200 })),
  },
  { ref: 'NestedAddress' },
)

export type NestedAddress = Static<typeof NestedAddressSchema>

export const AccountBillingMethodEnumSchema = Type.Union(
  [
    Type.Literal('braintree'),
    Type.Literal('free'),
    Type.Literal('invoice'),
    Type.Literal('stripe'),
    Type.Literal('trial'),
  ],
  { ref: 'AccountBillingMethodEnum' },
)

export type AccountBillingMethodEnum = Static<typeof AccountBillingMethodEnumSchema>

export const CountryCodeEnumSchema = Type.Union(
  [
    Type.Literal('AW'),
    Type.Literal('AF'),
    Type.Literal('AO'),
    Type.Literal('AI'),
    Type.Literal('AX'),
    Type.Literal('AL'),
    Type.Literal('AD'),
    Type.Literal('AE'),
    Type.Literal('AR'),
    Type.Literal('AM'),
    Type.Literal('AS'),
    Type.Literal('AQ'),
    Type.Literal('TF'),
    Type.Literal('AG'),
    Type.Literal('AU'),
    Type.Literal('AT'),
    Type.Literal('AZ'),
    Type.Literal('BI'),
    Type.Literal('BE'),
    Type.Literal('BJ'),
    Type.Literal('BQ'),
    Type.Literal('BF'),
    Type.Literal('BD'),
    Type.Literal('BG'),
    Type.Literal('BH'),
    Type.Literal('BS'),
    Type.Literal('BA'),
    Type.Literal('BL'),
    Type.Literal('BY'),
    Type.Literal('BZ'),
    Type.Literal('BM'),
    Type.Literal('BO'),
    Type.Literal('BR'),
    Type.Literal('BB'),
    Type.Literal('BN'),
    Type.Literal('BT'),
    Type.Literal('BV'),
    Type.Literal('BW'),
    Type.Literal('CF'),
    Type.Literal('CA'),
    Type.Literal('CC'),
    Type.Literal('CH'),
    Type.Literal('CL'),
    Type.Literal('CN'),
    Type.Literal('CI'),
    Type.Literal('CM'),
    Type.Literal('CD'),
    Type.Literal('CG'),
    Type.Literal('CK'),
    Type.Literal('CO'),
    Type.Literal('KM'),
    Type.Literal('CV'),
    Type.Literal('CR'),
    Type.Literal('CU'),
    Type.Literal('CW'),
    Type.Literal('CX'),
    Type.Literal('KY'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DE'),
    Type.Literal('DJ'),
    Type.Literal('DM'),
    Type.Literal('DK'),
    Type.Literal('DO'),
    Type.Literal('DZ'),
    Type.Literal('EC'),
    Type.Literal('EG'),
    Type.Literal('ER'),
    Type.Literal('EH'),
    Type.Literal('ES'),
    Type.Literal('EE'),
    Type.Literal('ET'),
    Type.Literal('FI'),
    Type.Literal('FJ'),
    Type.Literal('FK'),
    Type.Literal('FR'),
    Type.Literal('FO'),
    Type.Literal('FM'),
    Type.Literal('GA'),
    Type.Literal('GB'),
    Type.Literal('GE'),
    Type.Literal('GG'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GN'),
    Type.Literal('GP'),
    Type.Literal('GM'),
    Type.Literal('GW'),
    Type.Literal('GQ'),
    Type.Literal('GR'),
    Type.Literal('GD'),
    Type.Literal('GL'),
    Type.Literal('GT'),
    Type.Literal('GF'),
    Type.Literal('GU'),
    Type.Literal('GY'),
    Type.Literal('HK'),
    Type.Literal('HM'),
    Type.Literal('HN'),
    Type.Literal('HR'),
    Type.Literal('HT'),
    Type.Literal('HU'),
    Type.Literal('ID'),
    Type.Literal('IM'),
    Type.Literal('IN'),
    Type.Literal('IO'),
    Type.Literal('IE'),
    Type.Literal('IR'),
    Type.Literal('IQ'),
    Type.Literal('IS'),
    Type.Literal('IL'),
    Type.Literal('IT'),
    Type.Literal('JM'),
    Type.Literal('JE'),
    Type.Literal('JO'),
    Type.Literal('JP'),
    Type.Literal('KZ'),
    Type.Literal('KE'),
    Type.Literal('KG'),
    Type.Literal('KH'),
    Type.Literal('KI'),
    Type.Literal('KN'),
    Type.Literal('KR'),
    Type.Literal('KW'),
    Type.Literal('LA'),
    Type.Literal('LB'),
    Type.Literal('LR'),
    Type.Literal('LY'),
    Type.Literal('LC'),
    Type.Literal('LI'),
    Type.Literal('LK'),
    Type.Literal('LS'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('LV'),
    Type.Literal('MO'),
    Type.Literal('MF'),
    Type.Literal('MA'),
    Type.Literal('MC'),
    Type.Literal('MD'),
    Type.Literal('MG'),
    Type.Literal('MV'),
    Type.Literal('MX'),
    Type.Literal('MH'),
    Type.Literal('MK'),
    Type.Literal('ML'),
    Type.Literal('MT'),
    Type.Literal('MM'),
    Type.Literal('ME'),
    Type.Literal('MN'),
    Type.Literal('MP'),
    Type.Literal('MZ'),
    Type.Literal('MR'),
    Type.Literal('MS'),
    Type.Literal('MQ'),
    Type.Literal('MU'),
    Type.Literal('MW'),
    Type.Literal('MY'),
    Type.Literal('YT'),
    Type.Literal('NA'),
    Type.Literal('NC'),
    Type.Literal('NE'),
    Type.Literal('NF'),
    Type.Literal('NG'),
    Type.Literal('NI'),
    Type.Literal('NU'),
    Type.Literal('NL'),
    Type.Literal('NO'),
    Type.Literal('NP'),
    Type.Literal('NR'),
    Type.Literal('NZ'),
    Type.Literal('OM'),
    Type.Literal('PK'),
    Type.Literal('PA'),
    Type.Literal('PN'),
    Type.Literal('PE'),
    Type.Literal('PH'),
    Type.Literal('PW'),
    Type.Literal('PG'),
    Type.Literal('PL'),
    Type.Literal('PR'),
    Type.Literal('KP'),
    Type.Literal('PT'),
    Type.Literal('PY'),
    Type.Literal('PS'),
    Type.Literal('PF'),
    Type.Literal('QA'),
    Type.Literal('RE'),
    Type.Literal('RO'),
    Type.Literal('RU'),
    Type.Literal('RW'),
    Type.Literal('SA'),
    Type.Literal('SD'),
    Type.Literal('SN'),
    Type.Literal('SG'),
    Type.Literal('GS'),
    Type.Literal('SH'),
    Type.Literal('SJ'),
    Type.Literal('SB'),
    Type.Literal('SL'),
    Type.Literal('SV'),
    Type.Literal('SM'),
    Type.Literal('SO'),
    Type.Literal('PM'),
    Type.Literal('RS'),
    Type.Literal('SS'),
    Type.Literal('ST'),
    Type.Literal('SR'),
    Type.Literal('SK'),
    Type.Literal('SI'),
    Type.Literal('SE'),
    Type.Literal('SZ'),
    Type.Literal('SX'),
    Type.Literal('SC'),
    Type.Literal('SY'),
    Type.Literal('TC'),
    Type.Literal('TD'),
    Type.Literal('TG'),
    Type.Literal('TH'),
    Type.Literal('TJ'),
    Type.Literal('TK'),
    Type.Literal('TM'),
    Type.Literal('TL'),
    Type.Literal('TO'),
    Type.Literal('TT'),
    Type.Literal('TN'),
    Type.Literal('TR'),
    Type.Literal('TV'),
    Type.Literal('TW'),
    Type.Literal('TZ'),
    Type.Literal('UG'),
    Type.Literal('UA'),
    Type.Literal('UM'),
    Type.Literal('UY'),
    Type.Literal('US'),
    Type.Literal('UZ'),
    Type.Literal('VA'),
    Type.Literal('VC'),
    Type.Literal('VE'),
    Type.Literal('VG'),
    Type.Literal('VI'),
    Type.Literal('VN'),
    Type.Literal('VU'),
    Type.Literal('WF'),
    Type.Literal('WS'),
    Type.Literal('YE'),
    Type.Literal('ZA'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
  ],
  { ref: 'CountryCodeEnum' },
)

export type CountryCodeEnum = Static<typeof CountryCodeEnumSchema>

export const BlankEnumSchema = Type.Literal('', { ref: 'BlankEnum' })

export type BlankEnum = Static<typeof BlankEnumSchema>

export const DateFormatEnumSchema = Type.Union(
  [
    Type.Literal('DD.MM.YYYY'),
    Type.Literal('YYYY-MM-DD'),
    Type.Literal('DD/MM/YYYY'),
    Type.Literal('MM/DD/YYYY'),
  ],
  { ref: 'DateFormatEnum' },
)

export type DateFormatEnum = Static<typeof DateFormatEnumSchema>

export const DistanceUnitsEnumSchema = Type.Union(
  [Type.Literal('kilometers'), Type.Literal('miles')],
  { ref: 'DistanceUnitsEnum' },
)

export type DistanceUnitsEnum = Static<typeof DistanceUnitsEnumSchema>

export const FeatureAddressAutosuggestProviderEnumSchema = Type.Union(
  [
    Type.Literal('google'),
    Type.Literal('heremaps'),
    Type.Literal('regio'),
    Type.Literal('janaseta'),
  ],
  { ref: 'FeatureAddressAutosuggestProviderEnum' },
)

export type FeatureAddressAutosuggestProviderEnum = Static<
  typeof FeatureAddressAutosuggestProviderEnumSchema
>

export const LanguageEnumSchema = Type.Union(
  [
    Type.Literal('af'),
    Type.Literal('ar'),
    Type.Literal('ar-dz'),
    Type.Literal('ast'),
    Type.Literal('az'),
    Type.Literal('bg'),
    Type.Literal('be'),
    Type.Literal('bn'),
    Type.Literal('br'),
    Type.Literal('bs'),
    Type.Literal('ca'),
    Type.Literal('cs'),
    Type.Literal('cy'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('dsb'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('en-au'),
    Type.Literal('en-gb'),
    Type.Literal('eo'),
    Type.Literal('es'),
    Type.Literal('es-ar'),
    Type.Literal('es-co'),
    Type.Literal('es-mx'),
    Type.Literal('es-ni'),
    Type.Literal('es-ve'),
    Type.Literal('et'),
    Type.Literal('eu'),
    Type.Literal('fa'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('fy'),
    Type.Literal('ga'),
    Type.Literal('gd'),
    Type.Literal('gl'),
    Type.Literal('he'),
    Type.Literal('hi'),
    Type.Literal('hr'),
    Type.Literal('hsb'),
    Type.Literal('hu'),
    Type.Literal('hy'),
    Type.Literal('ia'),
    Type.Literal('id'),
    Type.Literal('ig'),
    Type.Literal('io'),
    Type.Literal('is'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ka'),
    Type.Literal('kab'),
    Type.Literal('kk'),
    Type.Literal('km'),
    Type.Literal('kn'),
    Type.Literal('ko'),
    Type.Literal('ky'),
    Type.Literal('lb'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('mk'),
    Type.Literal('ml'),
    Type.Literal('mn'),
    Type.Literal('mr'),
    Type.Literal('my'),
    Type.Literal('nb'),
    Type.Literal('ne'),
    Type.Literal('nl'),
    Type.Literal('nn'),
    Type.Literal('os'),
    Type.Literal('pa'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('pt-br'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sq'),
    Type.Literal('sr'),
    Type.Literal('sr-latn'),
    Type.Literal('sv'),
    Type.Literal('sw'),
    Type.Literal('ta'),
    Type.Literal('te'),
    Type.Literal('tg'),
    Type.Literal('th'),
    Type.Literal('tk'),
    Type.Literal('tr'),
    Type.Literal('tt'),
    Type.Literal('udm'),
    Type.Literal('uk'),
    Type.Literal('ur'),
    Type.Literal('uz'),
    Type.Literal('vi'),
    Type.Literal('zh-hans'),
    Type.Literal('zh-hant'),
  ],
  { ref: 'LanguageEnum' },
)

export type LanguageEnum = Static<typeof LanguageEnumSchema>

export const ObjectiveEnumSchema = Type.Union(
  [Type.Literal('vehicles'), Type.Literal('transport_time'), Type.Literal('completion_time')],
  { ref: 'ObjectiveEnum' },
)

export type ObjectiveEnum = Static<typeof ObjectiveEnumSchema>

export const AccountStateEnumSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('deactive'),
    Type.Literal('trial_expired'),
    Type.Literal('payment_overdue'),
  ],
  { ref: 'AccountStateEnum' },
)

export type AccountStateEnum = Static<typeof AccountStateEnumSchema>

export const TaskExpiryStateEnumSchema = Type.Union(
  [Type.Literal('cancelled'), Type.Literal('completed')],
  { ref: 'TaskExpiryStateEnum' },
)

export type TaskExpiryStateEnum = Static<typeof TaskExpiryStateEnumSchema>

export const TimeFormatEnumSchema = Type.Union([Type.Literal('HH:mm'), Type.Literal('h:mm A')], {
  ref: 'TimeFormatEnum',
})

export type TimeFormatEnum = Static<typeof TimeFormatEnumSchema>

export const TimezoneEnumSchema = Type.Union(
  [
    Type.Literal('Africa/Abidjan'),
    Type.Literal('Africa/Accra'),
    Type.Literal('Africa/Addis_Ababa'),
    Type.Literal('Africa/Algiers'),
    Type.Literal('Africa/Asmara'),
    Type.Literal('Africa/Bamako'),
    Type.Literal('Africa/Bangui'),
    Type.Literal('Africa/Banjul'),
    Type.Literal('Africa/Bissau'),
    Type.Literal('Africa/Blantyre'),
    Type.Literal('Africa/Brazzaville'),
    Type.Literal('Africa/Bujumbura'),
    Type.Literal('Africa/Cairo'),
    Type.Literal('Africa/Casablanca'),
    Type.Literal('Africa/Ceuta'),
    Type.Literal('Africa/Conakry'),
    Type.Literal('Africa/Dakar'),
    Type.Literal('Africa/Dar_es_Salaam'),
    Type.Literal('Africa/Djibouti'),
    Type.Literal('Africa/Douala'),
    Type.Literal('Africa/El_Aaiun'),
    Type.Literal('Africa/Freetown'),
    Type.Literal('Africa/Gaborone'),
    Type.Literal('Africa/Harare'),
    Type.Literal('Africa/Johannesburg'),
    Type.Literal('Africa/Juba'),
    Type.Literal('Africa/Kampala'),
    Type.Literal('Africa/Khartoum'),
    Type.Literal('Africa/Kigali'),
    Type.Literal('Africa/Kinshasa'),
    Type.Literal('Africa/Lagos'),
    Type.Literal('Africa/Libreville'),
    Type.Literal('Africa/Lome'),
    Type.Literal('Africa/Luanda'),
    Type.Literal('Africa/Lubumbashi'),
    Type.Literal('Africa/Lusaka'),
    Type.Literal('Africa/Malabo'),
    Type.Literal('Africa/Maputo'),
    Type.Literal('Africa/Maseru'),
    Type.Literal('Africa/Mbabane'),
    Type.Literal('Africa/Mogadishu'),
    Type.Literal('Africa/Monrovia'),
    Type.Literal('Africa/Nairobi'),
    Type.Literal('Africa/Ndjamena'),
    Type.Literal('Africa/Niamey'),
    Type.Literal('Africa/Nouakchott'),
    Type.Literal('Africa/Ouagadougou'),
    Type.Literal('Africa/Porto-Novo'),
    Type.Literal('Africa/Sao_Tome'),
    Type.Literal('Africa/Tripoli'),
    Type.Literal('Africa/Tunis'),
    Type.Literal('Africa/Windhoek'),
    Type.Literal('America/Adak'),
    Type.Literal('America/Anchorage'),
    Type.Literal('America/Anguilla'),
    Type.Literal('America/Antigua'),
    Type.Literal('America/Araguaina'),
    Type.Literal('America/Argentina/Buenos_Aires'),
    Type.Literal('America/Argentina/Catamarca'),
    Type.Literal('America/Argentina/Cordoba'),
    Type.Literal('America/Argentina/Jujuy'),
    Type.Literal('America/Argentina/La_Rioja'),
    Type.Literal('America/Argentina/Mendoza'),
    Type.Literal('America/Argentina/Rio_Gallegos'),
    Type.Literal('America/Argentina/Salta'),
    Type.Literal('America/Argentina/San_Juan'),
    Type.Literal('America/Argentina/San_Luis'),
    Type.Literal('America/Argentina/Tucuman'),
    Type.Literal('America/Argentina/Ushuaia'),
    Type.Literal('America/Aruba'),
    Type.Literal('America/Asuncion'),
    Type.Literal('America/Atikokan'),
    Type.Literal('America/Bahia'),
    Type.Literal('America/Bahia_Banderas'),
    Type.Literal('America/Barbados'),
    Type.Literal('America/Belem'),
    Type.Literal('America/Belize'),
    Type.Literal('America/Blanc-Sablon'),
    Type.Literal('America/Boa_Vista'),
    Type.Literal('America/Bogota'),
    Type.Literal('America/Boise'),
    Type.Literal('America/Cambridge_Bay'),
    Type.Literal('America/Campo_Grande'),
    Type.Literal('America/Cancun'),
    Type.Literal('America/Caracas'),
    Type.Literal('America/Cayenne'),
    Type.Literal('America/Cayman'),
    Type.Literal('America/Chicago'),
    Type.Literal('America/Chihuahua'),
    Type.Literal('America/Costa_Rica'),
    Type.Literal('America/Creston'),
    Type.Literal('America/Cuiaba'),
    Type.Literal('America/Curacao'),
    Type.Literal('America/Danmarkshavn'),
    Type.Literal('America/Dawson'),
    Type.Literal('America/Dawson_Creek'),
    Type.Literal('America/Denver'),
    Type.Literal('America/Detroit'),
    Type.Literal('America/Dominica'),
    Type.Literal('America/Edmonton'),
    Type.Literal('America/Eirunepe'),
    Type.Literal('America/El_Salvador'),
    Type.Literal('America/Fort_Nelson'),
    Type.Literal('America/Fortaleza'),
    Type.Literal('America/Glace_Bay'),
    Type.Literal('America/Goose_Bay'),
    Type.Literal('America/Grand_Turk'),
    Type.Literal('America/Grenada'),
    Type.Literal('America/Guadeloupe'),
    Type.Literal('America/Guatemala'),
    Type.Literal('America/Guayaquil'),
    Type.Literal('America/Guyana'),
    Type.Literal('America/Halifax'),
    Type.Literal('America/Havana'),
    Type.Literal('America/Hermosillo'),
    Type.Literal('America/Indiana/Indianapolis'),
    Type.Literal('America/Indiana/Knox'),
    Type.Literal('America/Indiana/Marengo'),
    Type.Literal('America/Indiana/Petersburg'),
    Type.Literal('America/Indiana/Tell_City'),
    Type.Literal('America/Indiana/Vevay'),
    Type.Literal('America/Indiana/Vincennes'),
    Type.Literal('America/Indiana/Winamac'),
    Type.Literal('America/Inuvik'),
    Type.Literal('America/Iqaluit'),
    Type.Literal('America/Jamaica'),
    Type.Literal('America/Juneau'),
    Type.Literal('America/Kentucky/Louisville'),
    Type.Literal('America/Kentucky/Monticello'),
    Type.Literal('America/Kralendijk'),
    Type.Literal('America/La_Paz'),
    Type.Literal('America/Lima'),
    Type.Literal('America/Los_Angeles'),
    Type.Literal('America/Lower_Princes'),
    Type.Literal('America/Maceio'),
    Type.Literal('America/Managua'),
    Type.Literal('America/Manaus'),
    Type.Literal('America/Marigot'),
    Type.Literal('America/Martinique'),
    Type.Literal('America/Matamoros'),
    Type.Literal('America/Mazatlan'),
    Type.Literal('America/Menominee'),
    Type.Literal('America/Merida'),
    Type.Literal('America/Metlakatla'),
    Type.Literal('America/Mexico_City'),
    Type.Literal('America/Miquelon'),
    Type.Literal('America/Moncton'),
    Type.Literal('America/Monterrey'),
    Type.Literal('America/Montevideo'),
    Type.Literal('America/Montserrat'),
    Type.Literal('America/Nassau'),
    Type.Literal('America/New_York'),
    Type.Literal('America/Nipigon'),
    Type.Literal('America/Nome'),
    Type.Literal('America/Noronha'),
    Type.Literal('America/North_Dakota/Beulah'),
    Type.Literal('America/North_Dakota/Center'),
    Type.Literal('America/North_Dakota/New_Salem'),
    Type.Literal('America/Nuuk'),
    Type.Literal('America/Ojinaga'),
    Type.Literal('America/Panama'),
    Type.Literal('America/Pangnirtung'),
    Type.Literal('America/Paramaribo'),
    Type.Literal('America/Phoenix'),
    Type.Literal('America/Port-au-Prince'),
    Type.Literal('America/Port_of_Spain'),
    Type.Literal('America/Porto_Velho'),
    Type.Literal('America/Puerto_Rico'),
    Type.Literal('America/Punta_Arenas'),
    Type.Literal('America/Rainy_River'),
    Type.Literal('America/Rankin_Inlet'),
    Type.Literal('America/Recife'),
    Type.Literal('America/Regina'),
    Type.Literal('America/Resolute'),
    Type.Literal('America/Rio_Branco'),
    Type.Literal('America/Santarem'),
    Type.Literal('America/Santiago'),
    Type.Literal('America/Santo_Domingo'),
    Type.Literal('America/Sao_Paulo'),
    Type.Literal('America/Scoresbysund'),
    Type.Literal('America/Sitka'),
    Type.Literal('America/St_Barthelemy'),
    Type.Literal('America/St_Johns'),
    Type.Literal('America/St_Kitts'),
    Type.Literal('America/St_Lucia'),
    Type.Literal('America/St_Thomas'),
    Type.Literal('America/St_Vincent'),
    Type.Literal('America/Swift_Current'),
    Type.Literal('America/Tegucigalpa'),
    Type.Literal('America/Thule'),
    Type.Literal('America/Thunder_Bay'),
    Type.Literal('America/Tijuana'),
    Type.Literal('America/Toronto'),
    Type.Literal('America/Tortola'),
    Type.Literal('America/Vancouver'),
    Type.Literal('America/Whitehorse'),
    Type.Literal('America/Winnipeg'),
    Type.Literal('America/Yakutat'),
    Type.Literal('America/Yellowknife'),
    Type.Literal('Antarctica/Casey'),
    Type.Literal('Antarctica/Davis'),
    Type.Literal('Antarctica/DumontDUrville'),
    Type.Literal('Antarctica/Macquarie'),
    Type.Literal('Antarctica/Mawson'),
    Type.Literal('Antarctica/McMurdo'),
    Type.Literal('Antarctica/Palmer'),
    Type.Literal('Antarctica/Rothera'),
    Type.Literal('Antarctica/Syowa'),
    Type.Literal('Antarctica/Troll'),
    Type.Literal('Antarctica/Vostok'),
    Type.Literal('Arctic/Longyearbyen'),
    Type.Literal('Asia/Aden'),
    Type.Literal('Asia/Almaty'),
    Type.Literal('Asia/Amman'),
    Type.Literal('Asia/Anadyr'),
    Type.Literal('Asia/Aqtau'),
    Type.Literal('Asia/Aqtobe'),
    Type.Literal('Asia/Ashgabat'),
    Type.Literal('Asia/Atyrau'),
    Type.Literal('Asia/Baghdad'),
    Type.Literal('Asia/Bahrain'),
    Type.Literal('Asia/Baku'),
    Type.Literal('Asia/Bangkok'),
    Type.Literal('Asia/Barnaul'),
    Type.Literal('Asia/Beirut'),
    Type.Literal('Asia/Bishkek'),
    Type.Literal('Asia/Brunei'),
    Type.Literal('Asia/Chita'),
    Type.Literal('Asia/Choibalsan'),
    Type.Literal('Asia/Colombo'),
    Type.Literal('Asia/Damascus'),
    Type.Literal('Asia/Dhaka'),
    Type.Literal('Asia/Dili'),
    Type.Literal('Asia/Dubai'),
    Type.Literal('Asia/Dushanbe'),
    Type.Literal('Asia/Famagusta'),
    Type.Literal('Asia/Gaza'),
    Type.Literal('Asia/Hebron'),
    Type.Literal('Asia/Ho_Chi_Minh'),
    Type.Literal('Asia/Hong_Kong'),
    Type.Literal('Asia/Hovd'),
    Type.Literal('Asia/Irkutsk'),
    Type.Literal('Asia/Jakarta'),
    Type.Literal('Asia/Jayapura'),
    Type.Literal('Asia/Jerusalem'),
    Type.Literal('Asia/Kabul'),
    Type.Literal('Asia/Kamchatka'),
    Type.Literal('Asia/Karachi'),
    Type.Literal('Asia/Kathmandu'),
    Type.Literal('Asia/Khandyga'),
    Type.Literal('Asia/Kolkata'),
    Type.Literal('Asia/Krasnoyarsk'),
    Type.Literal('Asia/Kuala_Lumpur'),
    Type.Literal('Asia/Kuching'),
    Type.Literal('Asia/Kuwait'),
    Type.Literal('Asia/Macau'),
    Type.Literal('Asia/Magadan'),
    Type.Literal('Asia/Makassar'),
    Type.Literal('Asia/Manila'),
    Type.Literal('Asia/Muscat'),
    Type.Literal('Asia/Nicosia'),
    Type.Literal('Asia/Novokuznetsk'),
    Type.Literal('Asia/Novosibirsk'),
    Type.Literal('Asia/Omsk'),
    Type.Literal('Asia/Oral'),
    Type.Literal('Asia/Phnom_Penh'),
    Type.Literal('Asia/Pontianak'),
    Type.Literal('Asia/Pyongyang'),
    Type.Literal('Asia/Qatar'),
    Type.Literal('Asia/Qostanay'),
    Type.Literal('Asia/Qyzylorda'),
    Type.Literal('Asia/Riyadh'),
    Type.Literal('Asia/Sakhalin'),
    Type.Literal('Asia/Samarkand'),
    Type.Literal('Asia/Seoul'),
    Type.Literal('Asia/Shanghai'),
    Type.Literal('Asia/Singapore'),
    Type.Literal('Asia/Srednekolymsk'),
    Type.Literal('Asia/Taipei'),
    Type.Literal('Asia/Tashkent'),
    Type.Literal('Asia/Tbilisi'),
    Type.Literal('Asia/Tehran'),
    Type.Literal('Asia/Thimphu'),
    Type.Literal('Asia/Tokyo'),
    Type.Literal('Asia/Tomsk'),
    Type.Literal('Asia/Ulaanbaatar'),
    Type.Literal('Asia/Urumqi'),
    Type.Literal('Asia/Ust-Nera'),
    Type.Literal('Asia/Vientiane'),
    Type.Literal('Asia/Vladivostok'),
    Type.Literal('Asia/Yakutsk'),
    Type.Literal('Asia/Yangon'),
    Type.Literal('Asia/Yekaterinburg'),
    Type.Literal('Asia/Yerevan'),
    Type.Literal('Atlantic/Azores'),
    Type.Literal('Atlantic/Bermuda'),
    Type.Literal('Atlantic/Canary'),
    Type.Literal('Atlantic/Cape_Verde'),
    Type.Literal('Atlantic/Faroe'),
    Type.Literal('Atlantic/Madeira'),
    Type.Literal('Atlantic/Reykjavik'),
    Type.Literal('Atlantic/South_Georgia'),
    Type.Literal('Atlantic/St_Helena'),
    Type.Literal('Atlantic/Stanley'),
    Type.Literal('Australia/Adelaide'),
    Type.Literal('Australia/Brisbane'),
    Type.Literal('Australia/Broken_Hill'),
    Type.Literal('Australia/Darwin'),
    Type.Literal('Australia/Eucla'),
    Type.Literal('Australia/Hobart'),
    Type.Literal('Australia/Lindeman'),
    Type.Literal('Australia/Lord_Howe'),
    Type.Literal('Australia/Melbourne'),
    Type.Literal('Australia/Perth'),
    Type.Literal('Australia/Sydney'),
    Type.Literal('Canada/Atlantic'),
    Type.Literal('Canada/Central'),
    Type.Literal('Canada/Eastern'),
    Type.Literal('Canada/Mountain'),
    Type.Literal('Canada/Newfoundland'),
    Type.Literal('Canada/Pacific'),
    Type.Literal('Europe/Amsterdam'),
    Type.Literal('Europe/Andorra'),
    Type.Literal('Europe/Astrakhan'),
    Type.Literal('Europe/Athens'),
    Type.Literal('Europe/Belgrade'),
    Type.Literal('Europe/Berlin'),
    Type.Literal('Europe/Bratislava'),
    Type.Literal('Europe/Brussels'),
    Type.Literal('Europe/Bucharest'),
    Type.Literal('Europe/Budapest'),
    Type.Literal('Europe/Busingen'),
    Type.Literal('Europe/Chisinau'),
    Type.Literal('Europe/Copenhagen'),
    Type.Literal('Europe/Dublin'),
    Type.Literal('Europe/Gibraltar'),
    Type.Literal('Europe/Guernsey'),
    Type.Literal('Europe/Helsinki'),
    Type.Literal('Europe/Isle_of_Man'),
    Type.Literal('Europe/Istanbul'),
    Type.Literal('Europe/Jersey'),
    Type.Literal('Europe/Kaliningrad'),
    Type.Literal('Europe/Kiev'),
    Type.Literal('Europe/Kirov'),
    Type.Literal('Europe/Lisbon'),
    Type.Literal('Europe/Ljubljana'),
    Type.Literal('Europe/London'),
    Type.Literal('Europe/Luxembourg'),
    Type.Literal('Europe/Madrid'),
    Type.Literal('Europe/Malta'),
    Type.Literal('Europe/Mariehamn'),
    Type.Literal('Europe/Minsk'),
    Type.Literal('Europe/Monaco'),
    Type.Literal('Europe/Moscow'),
    Type.Literal('Europe/Oslo'),
    Type.Literal('Europe/Paris'),
    Type.Literal('Europe/Podgorica'),
    Type.Literal('Europe/Prague'),
    Type.Literal('Europe/Riga'),
    Type.Literal('Europe/Rome'),
    Type.Literal('Europe/Samara'),
    Type.Literal('Europe/San_Marino'),
    Type.Literal('Europe/Sarajevo'),
    Type.Literal('Europe/Saratov'),
    Type.Literal('Europe/Simferopol'),
    Type.Literal('Europe/Skopje'),
    Type.Literal('Europe/Sofia'),
    Type.Literal('Europe/Stockholm'),
    Type.Literal('Europe/Tallinn'),
    Type.Literal('Europe/Tirane'),
    Type.Literal('Europe/Ulyanovsk'),
    Type.Literal('Europe/Uzhgorod'),
    Type.Literal('Europe/Vaduz'),
    Type.Literal('Europe/Vatican'),
    Type.Literal('Europe/Vienna'),
    Type.Literal('Europe/Vilnius'),
    Type.Literal('Europe/Volgograd'),
    Type.Literal('Europe/Warsaw'),
    Type.Literal('Europe/Zagreb'),
    Type.Literal('Europe/Zaporozhye'),
    Type.Literal('Europe/Zurich'),
    Type.Literal('GMT'),
    Type.Literal('Indian/Antananarivo'),
    Type.Literal('Indian/Chagos'),
    Type.Literal('Indian/Christmas'),
    Type.Literal('Indian/Cocos'),
    Type.Literal('Indian/Comoro'),
    Type.Literal('Indian/Kerguelen'),
    Type.Literal('Indian/Mahe'),
    Type.Literal('Indian/Maldives'),
    Type.Literal('Indian/Mauritius'),
    Type.Literal('Indian/Mayotte'),
    Type.Literal('Indian/Reunion'),
    Type.Literal('Pacific/Apia'),
    Type.Literal('Pacific/Auckland'),
    Type.Literal('Pacific/Bougainville'),
    Type.Literal('Pacific/Chatham'),
    Type.Literal('Pacific/Chuuk'),
    Type.Literal('Pacific/Easter'),
    Type.Literal('Pacific/Efate'),
    Type.Literal('Pacific/Fakaofo'),
    Type.Literal('Pacific/Fiji'),
    Type.Literal('Pacific/Funafuti'),
    Type.Literal('Pacific/Galapagos'),
    Type.Literal('Pacific/Gambier'),
    Type.Literal('Pacific/Guadalcanal'),
    Type.Literal('Pacific/Guam'),
    Type.Literal('Pacific/Honolulu'),
    Type.Literal('Pacific/Kanton'),
    Type.Literal('Pacific/Kiritimati'),
    Type.Literal('Pacific/Kosrae'),
    Type.Literal('Pacific/Kwajalein'),
    Type.Literal('Pacific/Majuro'),
    Type.Literal('Pacific/Marquesas'),
    Type.Literal('Pacific/Midway'),
    Type.Literal('Pacific/Nauru'),
    Type.Literal('Pacific/Niue'),
    Type.Literal('Pacific/Norfolk'),
    Type.Literal('Pacific/Noumea'),
    Type.Literal('Pacific/Pago_Pago'),
    Type.Literal('Pacific/Palau'),
    Type.Literal('Pacific/Pitcairn'),
    Type.Literal('Pacific/Pohnpei'),
    Type.Literal('Pacific/Port_Moresby'),
    Type.Literal('Pacific/Rarotonga'),
    Type.Literal('Pacific/Saipan'),
    Type.Literal('Pacific/Tahiti'),
    Type.Literal('Pacific/Tarawa'),
    Type.Literal('Pacific/Tongatapu'),
    Type.Literal('Pacific/Wake'),
    Type.Literal('Pacific/Wallis'),
    Type.Literal('US/Alaska'),
    Type.Literal('US/Arizona'),
    Type.Literal('US/Central'),
    Type.Literal('US/Eastern'),
    Type.Literal('US/Hawaii'),
    Type.Literal('US/Mountain'),
    Type.Literal('US/Pacific'),
    Type.Literal('UTC'),
  ],
  { ref: 'TimezoneEnum' },
)

export type TimezoneEnum = Static<typeof TimezoneEnumSchema>

export const Type21dEnumSchema = Type.Union([Type.Literal('service'), Type.Literal('delivery')], {
  ref: 'Type21dEnum',
})

export type Type21dEnum = Static<typeof Type21dEnumSchema>

export const AccountSchema = Type.Object(
  {
    address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    assignee_proximity_radius: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    auto_assign_max_distance: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'How far can a task be auto assigned to a worker in meters?',
        }),
        Type.Null(),
      ]),
    ),
    auto_assign_max_tasks: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'How many tasks can be auto assigned to a worker?',
        }),
        Type.Null(),
      ]),
    ),
    auto_assign_optimize: Type.Optional(
      Type.Boolean({ description: 'Check the optimizer results before assignment?' }),
    ),
    auto_assign_orders: Type.Optional(Type.Boolean()),
    auto_assign_rotate: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          },
        ),
        Type.Null(),
      ]),
    ),
    auto_assign_time_before: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    billing_address: Type.Optional(Type.String({ maxLength: 200 })),
    billing_company: Type.Optional(Type.String({ maxLength: 100 })),
    billing_country: Type.Optional(Type.String({ maxLength: 100 })),
    billing_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    billing_method: AccountBillingMethodEnumSchema,
    billing_name: Type.Optional(Type.String({ maxLength: 100 })),
    billing_phone: Type.Optional(Type.String({ maxLength: 20 })),
    billing_vatin: Type.Optional(Type.String({ maxLength: 20 })),
    calendar_task_template: Type.String({ readOnly: true }),
    country_code: Type.Optional(Type.Union([CountryCodeEnumSchema, BlankEnumSchema])),
    custom_integration_url: Type.String({ format: 'uri', readOnly: true }),
    dashboard_task_template: Type.String({ readOnly: true }),
    dashboard_worker_limit: Type.Integer({ readOnly: true }),
    date_format: Type.Optional(DateFormatEnumSchema),
    distance_units: Type.Optional(DistanceUnitsEnumSchema),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    feature_address_autosuggest_provider: Type.Optional(
      FeatureAddressAutosuggestProviderEnumSchema,
    ),
    feature_app_task_search: Type.Optional(Type.Boolean()),
    feature_change_task_account: Type.Boolean({ readOnly: true }),
    feature_document_signing: Type.Optional(
      Type.Boolean({ description: 'Allow choosing documents to sign.' }),
    ),
    feature_geocoding_country_code: CountryCodeEnumSchema,
    feature_navigation_app_selection: Type.Optional(Type.Boolean()),
    feature_navigation_use_address: Type.Optional(Type.Boolean()),
    feature_show_tutorial: Type.Optional(Type.Boolean()),
    feature_show_unassigned_to_workers: Type.Optional(Type.Boolean()),
    feature_task_accept: Type.Optional(Type.Boolean()),
    feature_task_created_sound: Type.Optional(Type.Boolean()),
    feature_task_reject: Type.Optional(Type.Boolean()),
    feature_tracker_reviews_allowed: Type.Optional(Type.Boolean()),
    id: Type.String({ format: 'uuid', readOnly: true }),
    language: Type.Optional(LanguageEnumSchema),
    managers: Type.String({ format: 'uri', readOnly: true }),
    name: Type.String({ maxLength: 100 }),
    notification_emails: Type.Optional(
      Type.Array(Type.String({ format: 'email', maxLength: 254 })),
    ),
    optimization_objective: Type.Optional(ObjectiveEnumSchema),
    optimize_after_create: Type.Optional(Type.Boolean()),
    owner: Type.String({ format: 'uri', readOnly: true }),
    reference_autogenerate: Type.Optional(Type.Boolean()),
    reference_length: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    reference_offset: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    reference_prefix: Type.Optional(Type.String({ maxLength: 50 })),
    registry_code: Type.Optional(Type.String({ maxLength: 20 })),
    review_emails: Type.Optional(Type.Array(Type.String({ format: 'email', maxLength: 254 }))),
    route_end_address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    route_start_address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true }),
    state: AccountStateEnumSchema,
    stripe_customer_id: Type.String({ readOnly: true }),
    stripe_payment_method_id: Type.String({
      description: 'Reflects current default payment method. For reference only. ',
      readOnly: true,
    }),
    task_duration: Type.Optional(Type.Object({})),
    task_expiry_duration_from_complete_after: Type.Optional(
      Type.Union([Type.Object({}, { description: 'HH:mm:ss' }), Type.Null()]),
    ),
    task_expiry_duration_from_complete_before: Type.Optional(
      Type.Union([Type.Object({}, { description: 'HH:mm:ss' }), Type.Null()]),
    ),
    task_expiry_state: Type.Optional(TaskExpiryStateEnumSchema),
    time_format: Type.Optional(TimeFormatEnumSchema),
    timezone: Type.Optional(TimezoneEnumSchema),
    type: Type.Optional(Type.Union([Type21dEnumSchema, BlankEnumSchema])),
    url: Type.String({ format: 'uri', readOnly: true }),
    vatin: Type.Optional(Type.String({ maxLength: 20 })),
    website: Type.Optional(Type.String({ maxLength: 200 })),
    workers: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountOwnerChangeSchema = Type.Object(
  { owner: Type.String({ format: 'uri' }) },
  { ref: 'AccountOwnerChange' },
)

export type AccountOwnerChange = Static<typeof AccountOwnerChangeSchema>

export const AccountRoleStateEnumSchema = Type.Union(
  [Type.Literal('inactive'), Type.Literal('active'), Type.Literal('deleted')],
  { ref: 'AccountRoleStateEnum' },
)

export type AccountRoleStateEnum = Static<typeof AccountRoleStateEnumSchema>

export const VehicleProfileEnumSchema = Type.Union(
  [
    Type.Literal('bike'),
    Type.Literal('bus'),
    Type.Literal('car'),
    Type.Literal('foot'),
    Type.Literal('scooter'),
    Type.Literal('small_truck'),
    Type.Literal('truck'),
  ],
  { ref: 'VehicleProfileEnum' },
)

export type VehicleProfileEnum = Static<typeof VehicleProfileEnumSchema>

export const AccountRoleSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    activated_at: Type.String({ format: 'date-time', readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    deleted_at: Type.String({ format: 'date-time', readOnly: true }),
    display_name: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    email: Type.String({ format: 'email', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    is_active: Type.Boolean({ readOnly: true }),
    is_integration: Type.Optional(Type.Boolean()),
    is_manager: Type.Optional(Type.Boolean()),
    is_on_duty: Type.Boolean({ readOnly: true }),
    is_worker: Type.Optional(Type.Boolean()),
    last_time_location: Type.String({ format: 'uri', readOnly: true }),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    route_end_address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    route_start_address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    show_unassigned: Type.Optional(Type.Boolean()),
    signature_image: Type.String({ format: 'uri', readOnly: true }),
    state: AccountRoleStateEnumSchema,
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    user: Type.Optional(Type.String({ format: 'uri' })),
    vehicle_capacity: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    vehicle_profile: Type.Optional(VehicleProfileEnumSchema),
    vehicle_registration_number: Type.Optional(Type.String({ maxLength: 32 })),
    vehicle_service_time_factor: Type.Optional(
      Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,1})?$' }),
    ),
    vehicle_speed_factor: Type.Optional(Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,1})?$' })),
  },
  { ref: 'AccountRole' },
)

export type AccountRole = Static<typeof AccountRoleSchema>

export const AccountRoleActivationSchema = Type.Object(
  { token: Type.String({ format: 'uuid', writeOnly: true }) },
  { ref: 'AccountRoleActivation' },
)

export type AccountRoleActivation = Static<typeof AccountRoleActivationSchema>

export const AccountRoleTokenSchema = Type.Object(
  { token: Type.String({ format: 'uuid', readOnly: true }) },
  { ref: 'AccountRoleToken' },
)

export type AccountRoleToken = Static<typeof AccountRoleTokenSchema>

export const AccountStripePaymentMethodAttachSchema = Type.Object(
  {
    set_default: Type.Optional(Type.Boolean({ default: true })),
    stripe_customer_id: Type.Optional(Type.String({ maxLength: 255 })),
    stripe_payment_method_id: Type.String({
      maxLength: 255,
      description: 'Reflects current default payment method. For reference only. ',
    }),
  },
  { ref: 'AccountStripePaymentMethodAttach' },
)

export type AccountStripePaymentMethodAttach = Static<typeof AccountStripePaymentMethodAttachSchema>

export const AccountStripePaymentMethodDetachSchema = Type.Object(
  {
    stripe_payment_method_id: Type.String({
      maxLength: 255,
      description: 'Reflects current default payment method. For reference only. ',
    }),
  },
  { ref: 'AccountStripePaymentMethodDetach' },
)

export type AccountStripePaymentMethodDetach = Static<typeof AccountStripePaymentMethodDetachSchema>

export const AccountStripePaymentMethodGetSchema = Type.Object(
  { payment_method_id: Type.String({ maxLength: 100 }) },
  { ref: 'AccountStripePaymentMethodGet' },
)

export type AccountStripePaymentMethodGet = Static<typeof AccountStripePaymentMethodGetSchema>

export const AccountStripePaymentMethodSetDefaultSchema = Type.Object(
  {
    stripe_payment_method_id: Type.String({
      maxLength: 255,
      description: 'Reflects current default payment method. For reference only. ',
    }),
  },
  { ref: 'AccountStripePaymentMethodSetDefault' },
)

export type AccountStripePaymentMethodSetDefault = Static<
  typeof AccountStripePaymentMethodSetDefaultSchema
>

export const AccountStripePaymentMethodsSchema = Type.Object(
  { default_payment_method_id: Type.String({ maxLength: 100, readOnly: true }) },
  { ref: 'AccountStripePaymentMethods' },
)

export type AccountStripePaymentMethods = Static<typeof AccountStripePaymentMethodsSchema>

export const AccountStripeSetupAttemptGetSchema = Type.Object(
  { setup_attempt_id: Type.String({ maxLength: 100 }) },
  { ref: 'AccountStripeSetupAttemptGet' },
)

export type AccountStripeSetupAttemptGet = Static<typeof AccountStripeSetupAttemptGetSchema>

export const AccountStripeSetupIntentCreateSchema = Type.Object(
  { payment_method_id: Type.String({ maxLength: 100 }) },
  { ref: 'AccountStripeSetupIntentCreate' },
)

export type AccountStripeSetupIntentCreate = Static<typeof AccountStripeSetupIntentCreateSchema>

export const AccountStripeSetupIntentGetSchema = Type.Object(
  { setup_intent_id: Type.String({ maxLength: 100 }) },
  { ref: 'AccountStripeSetupIntentGet' },
)

export type AccountStripeSetupIntentGet = Static<typeof AccountStripeSetupIntentGetSchema>

export const AccountStripeSetupIntentsGetSchema = Type.Object(
  { payment_method_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])) },
  { ref: 'AccountStripeSetupIntentsGet' },
)

export type AccountStripeSetupIntentsGet = Static<typeof AccountStripeSetupIntentsGetSchema>

export const AccountUserSchema = Type.Object(
  {
    display_name: Type.String({ readOnly: true }),
    email: Type.String({ format: 'email' }),
    first_name: Type.String({ readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    is_on_duty: Type.Boolean({ readOnly: true }),
    last_name: Type.String({ readOnly: true }),
    phone: Type.String({ readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'AccountUser' },
)

export type AccountUser = Static<typeof AccountUserSchema>

export const ActionEnumSchema = Type.Union(
  [
    Type.Literal('update'),
    Type.Literal('reassign'),
    Type.Literal('assign'),
    Type.Literal('accept'),
    Type.Literal('unaccept'),
    Type.Literal('reject'),
    Type.Literal('unassign'),
    Type.Literal('transit'),
    Type.Literal('activate'),
    Type.Literal('complete'),
    Type.Literal('fail'),
    Type.Literal('cancel'),
    Type.Literal('assignee_near'),
    Type.Literal('assignee_away'),
  ],
  { ref: 'ActionEnum' },
)

export type ActionEnum = Static<typeof ActionEnumSchema>

export const AddonSchema = Type.Object(
  {
    description: Type.String(),
    icon: Type.String(),
    id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ maxLength: 100 }),
    price: Type.String({ maxLength: 50 }),
    short_description: Type.String(),
    unit: Type.String({ maxLength: 50 }),
  },
  { ref: 'Addon' },
)

export type Addon = Static<typeof AddonSchema>

export const AppEnumSchema = Type.Union(
  [Type.Literal('android'), Type.Literal('ios'), Type.Literal('web')],
  { ref: 'AppEnum' },
)

export type AppEnum = Static<typeof AppEnumSchema>

export const AssigneeProximityEnumSchema = Type.Union(
  [Type.Literal('away'), Type.Literal('near')],
  { ref: 'AssigneeProximityEnum' },
)

export type AssigneeProximityEnum = Static<typeof AssigneeProximityEnumSchema>

export const AuthTokenSchema = Type.Object(
  {
    password: Type.String({ writeOnly: true }),
    token: Type.String({ readOnly: true }),
    username: Type.String({ writeOnly: true }),
  },
  { ref: 'AuthToken' },
)

export type AuthToken = Static<typeof AuthTokenSchema>

export const AuthenticatedUserCreateSchema = Type.Object(
  {
    address: Type.Optional(NestedAddressSchema),
    display_name: Type.String({ readOnly: true }),
    email: Type.String({ format: 'email' }),
    first_name: Type.Optional(Type.String({ maxLength: 30 })),
    id: Type.String({ format: 'uuid', readOnly: true }),
    last_name: Type.Optional(Type.String({ maxLength: 30 })),
    password: Type.Optional(Type.String({ writeOnly: true })),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'AuthenticatedUserCreate' },
)

export type AuthenticatedUserCreate = Static<typeof AuthenticatedUserCreateSchema>

export const AuthenticatedUserUpdateSchema = Type.Object(
  {
    address: Type.Optional(NestedAddressSchema),
    display_name: Type.String({ readOnly: true }),
    email: Type.String({ format: 'email' }),
    first_name: Type.Optional(Type.String({ maxLength: 30 })),
    id: Type.String({ format: 'uuid', readOnly: true }),
    last_name: Type.Optional(Type.String({ maxLength: 30 })),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'AuthenticatedUserUpdate' },
)

export type AuthenticatedUserUpdate = Static<typeof AuthenticatedUserUpdateSchema>

export const BraintreeCustomerSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    braintree_id: Type.Optional(Type.Union([Type.String({ maxLength: 36 }), Type.Null()])),
    company: Type.Optional(Type.String({ maxLength: 255 })),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    first_name: Type.Optional(Type.String({ maxLength: 255 })),
    id: Type.String({ format: 'uuid', readOnly: true }),
    last_name: Type.Optional(Type.String({ maxLength: 255 })),
    payment_method_nonce: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    phone: Type.Optional(Type.String({ maxLength: 14 })),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    vat: Type.Optional(Type.String({ maxLength: 20 })),
    website: Type.Optional(Type.String({ maxLength: 100 })),
  },
  { ref: 'BraintreeCustomer' },
)

export type BraintreeCustomer = Static<typeof BraintreeCustomerSchema>

export const BraintreeTransactionSchema = Type.Object(
  {
    amount: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    currency: Type.Optional(Type.String({ maxLength: 3 })),
    customer: Type.String({ format: 'uri' }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    invoice: Type.String({ format: 'uri' }),
    response: Type.String({ readOnly: true }),
    status: Type.Optional(Type.String({ maxLength: 24 })),
    timestamp: Type.String({ format: 'date-time', readOnly: true }),
    type: Type.Optional(Type.String({ maxLength: 6 })),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'BraintreeTransaction' },
)

export type BraintreeTransaction = Static<typeof BraintreeTransactionSchema>

export const ClientSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    archived: Type.Optional(Type.Boolean()),
    contact_addresses: Type.Array(Type.Record(Type.String(), Type.Any()), { readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ maxLength: 200 }),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Client' },
)

export type Client = Static<typeof ClientSchema>

export const ClientRoleSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    client: Type.String({ format: 'uri' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    is_active: Type.Optional(
      Type.Boolean({
        description: 'Designates whether this Client Role should be treated as active.',
      }),
    ),
    is_manager: Type.Optional(Type.Boolean()),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    user: Type.String({ format: 'uri' }),
  },
  { ref: 'ClientRole' },
)

export type ClientRole = Static<typeof ClientRoleSchema>

export const ConfigurationDefaultsSchema = Type.Object(
  { distance_units: Type.String(), task_duration: Type.Object({}) },
  { ref: 'ConfigurationDefaults' },
)

export type ConfigurationDefaults = Static<typeof ConfigurationDefaultsSchema>

export const LevelEnumSchema = Type.Union(
  [Type.Literal('danger'), Type.Literal('warning'), Type.Literal('success')],
  { ref: 'LevelEnum' },
)

export type LevelEnum = Static<typeof LevelEnumSchema>

export const ConfigurationNotificationSchema = Type.Object(
  {
    level: LevelEnumSchema,
    message: Type.String(),
    open_in_new_window: Type.Optional(Type.Boolean({ default: false })),
    persist: Type.Optional(Type.Boolean({ default: false })),
    url: Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
  },
  { ref: 'ConfigurationNotification' },
)

export type ConfigurationNotification = Static<typeof ConfigurationNotificationSchema>

export const ConfigurationSettingsSchema = Type.Object(
  {
    date_format: Type.String(),
    task_command_queue_limit: Type.Object({}),
    time_format: Type.String(),
  },
  { ref: 'ConfigurationSettings' },
)

export type ConfigurationSettings = Static<typeof ConfigurationSettingsSchema>

export const ReadableUserSchema = Type.Object(
  {
    display_name: Type.String({ readOnly: true }),
    email: Type.String({ format: 'email' }),
    first_name: Type.Optional(Type.String({ maxLength: 30 })),
    id: Type.String({ format: 'uuid', readOnly: true }),
    intercom_hash: Type.String({ readOnly: true }),
    last_name: Type.Optional(Type.String({ maxLength: 30 })),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    signature_image: Type.Optional(Type.String({ format: 'uri' })),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'ReadableUser' },
)

export type ReadableUser = Static<typeof ReadableUserSchema>

export const ConfigurationSerializerV2Schema = Type.Object(
  {
    account: AccountSchema,
    app: AppEnumSchema,
    auth: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    billing: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    defaults: ConfigurationDefaultsSchema,
    features: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    id: Type.String({ readOnly: true }),
    is_client_role: Type.Optional(Type.Boolean({ default: false })),
    is_staff: Type.Optional(Type.Boolean({ default: false })),
    legacy_views: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    location: LocationSchema,
    notifications: Type.Array(ConfigurationNotificationSchema, { readOnly: true }),
    permissions: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    settings: ConfigurationSettingsSchema,
    templates: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    tracking: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    user: ReadableUserSchema,
    version: Type.String({ readOnly: true }),
  },
  { ref: 'ConfigurationSerializerV2' },
)

export type ConfigurationSerializerV2 = Static<typeof ConfigurationSerializerV2Schema>

export const NestedContactSchema = Type.Object(
  {
    company: Type.Optional(Type.String({ maxLength: 200 })),
    emails: Type.Optional(Type.Array(Type.String({ maxLength: 100 }))),
    name: Type.Optional(Type.String({ maxLength: 200 })),
    notes: Type.Optional(Type.String()),
    phones: Type.Optional(Type.Array(Type.String({ maxLength: 100 }))),
  },
  { ref: 'NestedContact' },
)

export type NestedContact = Static<typeof NestedContactSchema>

export const ContactAddressSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    address: NestedAddressSchema,
    client: Type.Optional(Type.String({ format: 'uri' })),
    contact: NestedContactSchema,
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.String({ format: 'uuid', readOnly: true }),
    is_orderer: Type.Optional(Type.Boolean()),
    is_receiver: Type.Optional(Type.Boolean()),
    source: Type.Optional(Type.String({ maxLength: 100 })),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'ContactAddress' },
)

export type ContactAddress = Static<typeof ContactAddressSchema>

export const TasksBackgroundImportStateEnumSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('started'),
    Type.Literal('completed'),
    Type.Literal('failed'),
  ],
  { ref: 'TasksBackgroundImportStateEnum' },
)

export type TasksBackgroundImportStateEnum = Static<typeof TasksBackgroundImportStateEnumSchema>

export const ContactAddressBackgroundImportSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    celery_task_id: Type.String({ readOnly: true }),
    completed_at: Type.String({ format: 'date-time', readOnly: true }),
    contact_addresses_created: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
    contact_addresses_data: Type.Array(Type.Record(Type.String(), Type.Any()), { writeOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    errors: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    failed_at: Type.String({ format: 'date-time', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    started_at: Type.String({ format: 'date-time', readOnly: true }),
    state: TasksBackgroundImportStateEnumSchema,
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'ContactAddressBackgroundImport' },
)

export type ContactAddressBackgroundImport = Static<typeof ContactAddressBackgroundImportSchema>

export const ContactAddressExportSchema = Type.Object(
  {
    account__name: Type.Optional(Type.String({ default: '' })),
    address__apartment_number: Type.Optional(Type.String({ default: '' })),
    address__city: Type.Optional(Type.String({ default: '' })),
    address__country: Type.Optional(Type.String({ default: '' })),
    address__country_code: Type.Optional(Type.String({ default: '' })),
    address__formatted_address: Type.Optional(Type.String({ default: '' })),
    address__google_place_id: Type.Optional(Type.String({ default: '' })),
    address__house_number: Type.Optional(Type.String({ default: '' })),
    address__location: LocationSchema,
    address__point_of_interest: Type.Optional(Type.String({ default: '' })),
    address__postal_code: Type.Optional(Type.String({ default: '' })),
    address__raw_address: Type.Optional(Type.String({ default: '' })),
    address__state: Type.Optional(Type.String({ default: '' })),
    address__street: Type.Optional(Type.String({ default: '' })),
    contact__company: Type.Optional(Type.String({ default: '' })),
    contact__emails: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
    contact__name: Type.Optional(Type.String({ default: '' })),
    contact__notes: Type.Optional(Type.String({ default: '' })),
    contact__phones: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.String({ format: 'uuid', readOnly: true }),
    is_orderer: Type.Optional(Type.Boolean()),
    is_receiver: Type.Optional(Type.Boolean()),
    source: Type.Optional(Type.String({ maxLength: 100 })),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'ContactAddressExport' },
)

export type ContactAddressExport = Static<typeof ContactAddressExportSchema>

export const OrderSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    auto_assign: Type.Optional(Type.Boolean()),
    client: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    reference: Type.Optional(Type.String({ maxLength: 100 })),
    tasks: Type.Array(Type.String({ format: 'uri' })),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Order' },
)

export type Order = Static<typeof OrderSchema>

export const TaskMetadataSchema = Type.Object(
  {
    accepted_distance: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    accepted_duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    active_distance: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    active_duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    assigned_distance: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    assigned_duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    cancelled_distance: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    cancelled_duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    completed_distance: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    completed_duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    documents_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    events_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    failed_distance: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    failed_duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    forms_completed_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    forms_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    id: Type.String({ format: 'uuid', readOnly: true }),
    last_accepted_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    last_active_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_assigned_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    last_cancelled_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    last_completed_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    last_failed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_task_event_notes: Type.Optional(Type.String()),
    last_transit_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_unassigned_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    signatures_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    task: Type.String({ format: 'uri' }),
    task_event_notes_count: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    transit_distance: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    transit_duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    unassigned_distance: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    unassigned_duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'TaskMetadata' },
)

export type TaskMetadata = Static<typeof TaskMetadataSchema>

export const TaskCategoryEnumSchema = Type.Union(
  [
    Type.Literal('assignment'),
    Type.Literal('pick_up'),
    Type.Literal('drop_off'),
    Type.Literal('warehouse'),
  ],
  { ref: 'TaskCategoryEnum' },
)

export type TaskCategoryEnum = Static<typeof TaskCategoryEnumSchema>

export const LegacyNestedContactSchema = Type.Object(
  {
    company: Type.Optional(Type.String({ maxLength: 200 })),
    email: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    emails: Type.Optional(Type.Array(Type.String({ maxLength: 100 }))),
    name: Type.Optional(Type.String({ maxLength: 200 })),
    notes: Type.Optional(Type.String()),
    phone: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    phones: Type.Optional(Type.Array(Type.String({ maxLength: 100 }))),
  },
  {
    ref: 'LegacyNestedContact',
    description:
      'Support depreciated fields phone and email\n\nwrite to new fields phones[0] and emails[0]',
  },
)

export type LegacyNestedContact = Static<typeof LegacyNestedContactSchema>

export const TaskStateEnumSchema = Type.Union(
  [
    Type.Literal('unassigned'),
    Type.Literal('assigned'),
    Type.Literal('accepted'),
    Type.Literal('transit'),
    Type.Literal('active'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('cancelled'),
  ],
  { ref: 'TaskStateEnum' },
)

export type TaskStateEnum = Static<typeof TaskStateEnumSchema>

export const LegacyTaskSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    actions: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    address: NestedAddressSchema,
    assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    assignee_proximity: AssigneeProximityEnumSchema,
    auto_assign: Type.Optional(Type.Boolean()),
    cancelled_at: Type.String({ format: 'date-time', readOnly: true }),
    category: Type.Optional(TaskCategoryEnumSchema),
    complete_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    complete_before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    completed_at: Type.String({ format: 'date-time', readOnly: true }),
    contact: Type.Optional(LegacyNestedContactSchema),
    counts: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    description: Type.Optional(Type.String()),
    documents: Type.String({ format: 'uri', readOnly: true }),
    duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    events: Type.String({ format: 'uri', readOnly: true }),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    forms: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    is_full_load: Type.Optional(Type.Boolean()),
    issues: Type.Array(Type.String({ readOnly: true }), { readOnly: true }),
    metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
    order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    order_reference: Type.String({ readOnly: true }),
    orderer: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    orderer_name: Type.String({ readOnly: true }),
    position: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 253402300799 }), Type.Null()]),
    ),
    priority: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    receiver: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    reference: Type.Optional(Type.String({ maxLength: 100 })),
    route: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    scheduled_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    signatures: Type.String({ format: 'uri', readOnly: true }),
    size: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    state: TaskStateEnumSchema,
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'LegacyTask' },
)

export type LegacyTask = Static<typeof LegacyTaskSchema>

export const TimeLocationStateEnumSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('stopped'), Type.Literal('moving')],
  { ref: 'TimeLocationStateEnum' },
)

export type TimeLocationStateEnum = Static<typeof TimeLocationStateEnumSchema>

export const WorkerFeatureSchema = Type.Object(
  {
    accuracy: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    altitude: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    battery_level: Type.Optional(
      Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    heading: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.String({ format: 'uuid' }),
    location: LocationSchema,
    model: Type.String({ readOnly: true }),
    source: Type.String({ readOnly: true }),
    speed: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    state: Type.Optional(TimeLocationStateEnumSchema),
    time: Type.String({ format: 'date-time' }),
    time_location: Type.String({ format: 'uri', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    user: Type.String({ format: 'uri', readOnly: true }),
    user_name: Type.String({ readOnly: true }),
  },
  {
    ref: 'WorkerFeature',
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export type WorkerFeature = Static<typeof WorkerFeatureSchema>

export const DashboardSceneSchema = Type.Object(
  {
    assigned_task_counts: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    orders: Type.Array(OrderSchema),
    task_metadatas: Type.Array(TaskMetadataSchema),
    tasks: Type.Array(LegacyTaskSchema),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    worker_features: Type.Array(WorkerFeatureSchema),
    workers: Type.Array(AccountUserSchema),
  },
  { ref: 'DashboardScene' },
)

export type DashboardScene = Static<typeof DashboardSceneSchema>

export const DeviceSchema = Type.Object(
  {
    battery_level: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    brand: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    build_number: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    device_country: Type.Optional(Type.Union([Type.String({ maxLength: 2 }), Type.Null()])),
    device_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    device_locale: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    free_disk_storage: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: -9223372036854776000, maximum: 9223372036854776000 }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ format: 'uuid', readOnly: true }),
    ios_app_tracking_permission: Type.Optional(
      Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
    ),
    is_charging: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    location_permission: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    manufacturer: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    model: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    motion_permission: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    notification_permission: Type.Optional(
      Type.Union([Type.String({ maxLength: 100 }), Type.Null()]),
    ),
    readable_version: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    system_name: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    system_version: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    timezone: Type.Optional(Type.Union([TimezoneEnumSchema, BlankEnumSchema])),
    url: Type.String({ format: 'uri', readOnly: true }),
    user: Type.String({ format: 'uri' }),
    version: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
  },
  { ref: 'Device' },
)

export type Device = Static<typeof DeviceSchema>

export const SourceEnumSchema = Type.Union(
  [Type.Literal('web'), Type.Literal('mobile'), Type.Literal('integration')],
  { ref: 'SourceEnum' },
)

export type SourceEnum = Static<typeof SourceEnumSchema>

export const NullEnumSchema = Type.Null({ ref: 'NullEnum' })

export type NullEnum = Static<typeof NullEnumSchema>

export const DocumentSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    description: Type.Optional(Type.String()),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    file: Type.String({ format: 'uri', readOnly: true }),
    file_name: Type.String({ readOnly: true }),
    file_upload: Type.Optional(
      Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
    ),
    id: Type.String({ format: 'uuid', readOnly: true }),
    mimetype: Type.String({ readOnly: true }),
    order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    source: Type.Optional(
      Type.Union([Type.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    task: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    thumbnail: Type.String({ format: 'uri', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    visible_to_client: Type.Optional(Type.Boolean()),
    visible_to_worker: Type.Optional(Type.Boolean()),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentDeleteActionSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    documents: Type.Array(Type.String({ format: 'uri' })),
  },
  { ref: 'DocumentDeleteAction' },
)

export type DocumentDeleteAction = Static<typeof DocumentDeleteActionSchema>

export const EmailStateEnumSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('over_quota'),
    Type.Literal('sent'),
    Type.Literal('failed'),
    Type.Literal('received'),
  ],
  { ref: 'EmailStateEnum' },
)

export type EmailStateEnum = Static<typeof EmailStateEnumSchema>

export const EmailSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    external_id: Type.Optional(Type.String({ maxLength: 34 })),
    failed_at: Type.String({ format: 'date-time', readOnly: true }),
    from_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    id: Type.String({ format: 'uuid', readOnly: true }),
    message: Type.String(),
    notification: Type.String({ format: 'uri', readOnly: true }),
    received_at: Type.String({ format: 'date-time', readOnly: true }),
    reply_to_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    sender: Type.String({ format: 'uri', readOnly: true }),
    sent_at: Type.String({ format: 'date-time', readOnly: true }),
    state: EmailStateEnumSchema,
    subject: Type.String({ maxLength: 250 }),
    to_emails: Type.Optional(Type.Array(Type.String({ format: 'email', maxLength: 254 }))),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Email' },
)

export type Email = Static<typeof EmailSchema>

export const EventEnumSchema = Type.Union(
  [
    Type.Literal('create'),
    Type.Literal('assign'),
    Type.Literal('unassign'),
    Type.Literal('reject'),
    Type.Literal('accept'),
    Type.Literal('unaccept'),
    Type.Literal('transit'),
    Type.Literal('activate'),
    Type.Literal('complete'),
    Type.Literal('fail'),
    Type.Literal('cancel'),
    Type.Literal('assignee_near'),
    Type.Literal('assignee_away'),
    Type.Literal('updated'),
  ],
  { ref: 'EventEnum' },
)

export type EventEnum = Static<typeof EventEnumSchema>

export const ExportModelEnumSchema = Type.Literal('tasks', { ref: 'ExportModelEnum' })

export type ExportModelEnum = Static<typeof ExportModelEnumSchema>

export const FormatEnumSchema = Type.Union([Type.Literal('json'), Type.Literal('xlsx')], {
  ref: 'FormatEnum',
})

export type FormatEnum = Static<typeof FormatEnumSchema>

export const ExportSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    export_model: ExportModelEnumSchema,
    field_names: Type.Optional(
      Type.Union([Type.Array(Type.String({ maxLength: 100 })), Type.Null()]),
    ),
    format: FormatEnumSchema,
    id: Type.String({ format: 'uuid', readOnly: true }),
    link: Type.String({ format: 'uri', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Export' },
)

export type Export = Static<typeof ExportSchema>

export const FieldEnumSchema = Type.Union(
  [Type.Literal('state'), Type.Literal('assignee_proximity')],
  { ref: 'FieldEnum' },
)

export type FieldEnum = Static<typeof FieldEnumSchema>

export const FormRuleSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    edit_url: Type.String({ format: 'uri', maxLength: 200 }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    is_active: Type.Optional(Type.Boolean()),
    name: Type.String({ maxLength: 50 }),
    pdf_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
    ),
    rules: Type.Record(Type.String(), Type.Any()),
    url: Type.String({ format: 'uri', readOnly: true }),
    view_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
    ),
  },
  { ref: 'FormRule' },
)

export type FormRule = Static<typeof FormRuleSchema>

export const ImportMappingLineSchema = Type.Object(
  {
    format: Type.Optional(Type.Union([Type.String({ maxLength: 200 }), Type.Null()])),
    from_field: Type.String({ maxLength: 100 }),
    to_field: Type.Optional(Type.String({ maxLength: 100 })),
  },
  { ref: 'ImportMappingLine' },
)

export type ImportMappingLine = Static<typeof ImportMappingLineSchema>

export const ImportMappingSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    field_names: Type.Array(Type.String(), { writeOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    lines: Type.Array(ImportMappingLineSchema),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'ImportMapping' },
)

export type ImportMapping = Static<typeof ImportMappingSchema>

export const IntegrationRequestSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ maxLength: 200 }),
    notes: Type.Optional(Type.String()),
    user: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'IntegrationRequest' },
)

export type IntegrationRequest = Static<typeof IntegrationRequestSchema>

export const InvoiceAccountSchema = Type.Object(
  {
    billing_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    billing_reference: Type.Optional(Type.String({ maxLength: 20 })),
    billing_vat: Type.Optional(Type.Boolean()),
    id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ maxLength: 100 }),
    registry_code: Type.Optional(Type.String({ maxLength: 20 })),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true }),
    vatin: Type.Optional(Type.String({ maxLength: 20 })),
  },
  { ref: 'InvoiceAccount' },
)

export type InvoiceAccount = Static<typeof InvoiceAccountSchema>

export const InvoiceBillingMethodEnumSchema = Type.Union(
  [Type.Literal('braintree'), Type.Literal('invoice'), Type.Literal('stripe')],
  { ref: 'InvoiceBillingMethodEnum' },
)

export type InvoiceBillingMethodEnum = Static<typeof InvoiceBillingMethodEnumSchema>

export const InvoiceItemSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    invoice: Type.String({ format: 'uri' }),
    name: Type.String({ maxLength: 200 }),
    quantity: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,4})?$' }),
    total: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
    unit: Type.Optional(Type.String({ maxLength: 50 })),
    unit_price: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$' }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'InvoiceItem' },
)

export type InvoiceItem = Static<typeof InvoiceItemSchema>

export const InvoiceStateEnumSchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('confirmed'),
    Type.Literal('overdue'),
    Type.Literal('paid'),
    Type.Literal('cancelled'),
  ],
  { ref: 'InvoiceStateEnum' },
)

export type InvoiceStateEnum = Static<typeof InvoiceStateEnumSchema>

export const InvoiceSchema = Type.Object(
  {
    account: InvoiceAccountSchema,
    billing_method: InvoiceBillingMethodEnumSchema,
    confirmed_at: Type.String({ format: 'date-time', readOnly: true }),
    confirmed_by: Type.String({ format: 'uri', readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    currency: Type.String({ readOnly: true }),
    due_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    id: Type.String({ format: 'uuid', readOnly: true }),
    items: Type.Array(InvoiceItemSchema, { readOnly: true }),
    paid_at: Type.String({ format: 'date-time', readOnly: true }),
    period: Type.Array(Type.String({ format: 'date' }), {
      description: 'Indicates what period the price was calculated for',
      readOnly: true,
    }),
    pricing: Type.String({ format: 'uuid', readOnly: true }),
    state: InvoiceStateEnumSchema,
    total_no_vat: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
    total_vat: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
    total_with_vat: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    vat: Type.Boolean({ readOnly: true }),
  },
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const ValueTypeEnumSchema = Type.Union(
  [
    Type.Literal('string'),
    Type.Literal('integer'),
    Type.Literal('decimal'),
    Type.Literal('choice'),
  ],
  { ref: 'ValueTypeEnum' },
)

export type ValueTypeEnum = Static<typeof ValueTypeEnumSchema>

export const MetafieldSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    choices: Type.Optional(Type.Union([Type.Array(Type.String({ maxLength: 100 })), Type.Null()])),
    choices_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    field_name: Type.String({ readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    is_editable: Type.Optional(Type.Boolean({ description: 'Editable by manager' })),
    is_editable_assignee: Type.Optional(Type.Boolean({ description: 'Editable by assignee' })),
    is_persistent: Type.Optional(
      Type.Boolean({ description: 'Metadata, that will be copied to on recurrence.' }),
    ),
    is_required: Type.Optional(Type.Boolean()),
    is_searchable: Type.Optional(Type.Boolean()),
    key: Type.String({ pattern: '[a-z0-9]+$', maxLength: 20 }),
    label: Type.Optional(Type.String({ maxLength: 40 })),
    namespace: Type.Optional(
      Type.String({ pattern: '[a-z0-9]+$', maxLength: 20, default: 'gsmtasks' }),
    ),
    ordering: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    show_in_detail_view: Type.Optional(Type.Boolean()),
    show_in_list_view: Type.Optional(Type.Boolean()),
    show_in_mobile_app: Type.Optional(Type.Boolean()),
    show_in_pod: Type.Optional(Type.Boolean()),
    show_when_task_type_assignment: Type.Optional(Type.Boolean()),
    show_when_task_type_drop_off: Type.Optional(Type.Boolean()),
    show_when_task_type_pick_up: Type.Optional(Type.Boolean()),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    value_type: Type.Optional(ValueTypeEnumSchema),
  },
  { ref: 'Metafield' },
)

export type Metafield = Static<typeof MetafieldSchema>

export const MethodEnumSchema = Type.Union(
  [Type.Literal('app'), Type.Literal('email'), Type.Literal('sms')],
  { ref: 'MethodEnum' },
)

export type MethodEnum = Static<typeof MethodEnumSchema>

export const ModeEnumSchema = Type.Union([Type.Literal('online'), Type.Literal('offline')], {
  ref: 'ModeEnum',
})

export type ModeEnum = Static<typeof ModeEnumSchema>

export const RecipientEnumSchema = Type.Union(
  [
    Type.Literal('account'),
    Type.Literal('assignee'),
    Type.Literal('orderer'),
    Type.Literal('contact'),
    Type.Literal('client'),
  ],
  { ref: 'RecipientEnum' },
)

export type RecipientEnum = Static<typeof RecipientEnumSchema>

export const NotificationSchema = Type.Object(
  {
    add_tracking_link: Type.Optional(Type.Boolean()),
    assignee_proximity: Type.Optional(
      Type.Union([
        Type.Union([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema]),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    emails: Type.Optional(Type.Union([Type.Array(Type.String({ format: 'email' })), Type.Null()])),
    event: Type.Optional(
      Type.Union([Type.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    id: Type.String({ format: 'uuid', readOnly: true }),
    message: Type.Optional(Type.String()),
    method: MethodEnumSchema,
    phones: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
    recipient: Type.Optional(
      Type.Union([Type.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    sent_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    sms_count: Type.Integer({ readOnly: true }),
    state: Type.Optional(
      Type.Union([Type.Union([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    task: Type.String({ format: 'uri' }),
    template: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    via_app: Type.Boolean({ readOnly: true }),
    via_email: Type.Boolean({ readOnly: true }),
    via_sms: Type.Boolean({ readOnly: true }),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationTemplateSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    email_reply_to: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    emails: Type.Optional(Type.Array(Type.String({ format: 'email', maxLength: 254 }))),
    event: Type.Optional(Type.Union([EventEnumSchema, BlankEnumSchema])),
    id: Type.String({ format: 'uuid', readOnly: true }),
    is_active: Type.Optional(Type.Boolean()),
    message: Type.String(),
    name: Type.String({ maxLength: 100 }),
    phones: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
    recipient: Type.Optional(
      Type.Union([Type.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    scheduled_time_change: Type.Optional(Type.Boolean()),
    state: Type.Optional(Type.Union([TaskStateEnumSchema, BlankEnumSchema])),
    task_category: Type.Optional(
      Type.Union([
        Type.Union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema]),
        Type.Null(),
      ]),
    ),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    via_app: Type.Optional(Type.Boolean()),
    via_email: Type.Optional(Type.Boolean()),
    via_sms: Type.Optional(Type.Boolean()),
  },
  { ref: 'NotificationTemplate' },
)

export type NotificationTemplate = Static<typeof NotificationTemplateSchema>

export const OnDutySchema = Type.Object(
  { account: Type.String({ format: 'uri' }) },
  { ref: 'OnDuty' },
)

export type OnDuty = Static<typeof OnDutySchema>

export const PublicUserSchema = Type.Object(
  {
    display_name: Type.String({ readOnly: true }),
    email: Type.String({ format: 'email' }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'PublicUser' },
)

export type PublicUser = Static<typeof PublicUserSchema>

export const OrderListSceneSchema = Type.Object(
  {
    assignees: Type.Array(PublicUserSchema),
    clients: Type.Array(ClientSchema),
    orders: Type.Array(OrderSchema),
    tasks: Type.Array(LegacyTaskSchema),
  },
  { ref: 'OrderListScene' },
)

export type OrderListScene = Static<typeof OrderListSceneSchema>

export const TaskSerializerV2Schema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    actions: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    address: Type.Optional(NestedAddressSchema),
    assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    assignee_proximity: AssigneeProximityEnumSchema,
    auto_assign: Type.Optional(Type.Boolean()),
    barcodes: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
    cancelled_at: Type.String({ format: 'date-time', readOnly: true }),
    category: Type.Optional(TaskCategoryEnumSchema),
    complete_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    complete_before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    completed_at: Type.String({ format: 'date-time', readOnly: true }),
    contact: Type.Optional(NestedContactSchema),
    contact_address: Type.Optional(
      Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
    ),
    contact_address_external_id: Type.Optional(
      Type.Union([Type.String({ writeOnly: true }), Type.Null()]),
    ),
    counts: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    description: Type.Optional(Type.String()),
    documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    forms: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    issues: Type.Array(Type.String({ readOnly: true }), { readOnly: true }),
    metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
    order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    orderer: Type.Optional(
      Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
    ),
    orderer_name: Type.String({ readOnly: true }),
    position: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 253402300799 }), Type.Null()]),
    ),
    priority: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    reference: Type.Optional(Type.String({ maxLength: 100 })),
    route: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    scheduled_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    signatures: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    size: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    state: TaskStateEnumSchema,
    trackers: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'TaskSerializerV2' },
)

export type TaskSerializerV2 = Static<typeof TaskSerializerV2Schema>

export const OrderSerializerV2Schema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    auto_assign: Type.Optional(Type.Boolean()),
    client: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    description: Type.Optional(Type.String()),
    documents: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    orderer: Type.Optional(NestedContactSchema),
    reference: Type.Optional(Type.String({ maxLength: 100 })),
    tasks: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    tasks_data: Type.Optional(Type.Array(TaskSerializerV2Schema, { writeOnly: true })),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'OrderSerializerV2' },
)

export type OrderSerializerV2 = Static<typeof OrderSerializerV2Schema>

export const PaginatedAccountListSchema = Type.Array(AccountSchema, { ref: 'PaginatedAccountList' })

export type PaginatedAccountList = Static<typeof PaginatedAccountListSchema>

export const PaginatedAccountRoleListSchema = Type.Array(AccountRoleSchema, {
  ref: 'PaginatedAccountRoleList',
})

export type PaginatedAccountRoleList = Static<typeof PaginatedAccountRoleListSchema>

export const PaginatedAddonListSchema = Type.Array(AddonSchema, { ref: 'PaginatedAddonList' })

export type PaginatedAddonList = Static<typeof PaginatedAddonListSchema>

export const PaginatedBraintreeCustomerListSchema = Type.Array(BraintreeCustomerSchema, {
  ref: 'PaginatedBraintreeCustomerList',
})

export type PaginatedBraintreeCustomerList = Static<typeof PaginatedBraintreeCustomerListSchema>

export const PaginatedBraintreeTransactionListSchema = Type.Array(BraintreeTransactionSchema, {
  ref: 'PaginatedBraintreeTransactionList',
})

export type PaginatedBraintreeTransactionList = Static<
  typeof PaginatedBraintreeTransactionListSchema
>

export const PaginatedClientListSchema = Type.Array(ClientSchema, { ref: 'PaginatedClientList' })

export type PaginatedClientList = Static<typeof PaginatedClientListSchema>

export const PaginatedClientRoleListSchema = Type.Array(ClientRoleSchema, {
  ref: 'PaginatedClientRoleList',
})

export type PaginatedClientRoleList = Static<typeof PaginatedClientRoleListSchema>

export const PaginatedConfigurationSerializerV2ListSchema = Type.Array(
  ConfigurationSerializerV2Schema,
  { ref: 'PaginatedConfigurationSerializerV2List' },
)

export type PaginatedConfigurationSerializerV2List = Static<
  typeof PaginatedConfigurationSerializerV2ListSchema
>

export const PaginatedContactAddressBackgroundImportListSchema = Type.Array(
  ContactAddressBackgroundImportSchema,
  { ref: 'PaginatedContactAddressBackgroundImportList' },
)

export type PaginatedContactAddressBackgroundImportList = Static<
  typeof PaginatedContactAddressBackgroundImportListSchema
>

export const PaginatedContactAddressExportListSchema = Type.Array(ContactAddressExportSchema, {
  ref: 'PaginatedContactAddressExportList',
})

export type PaginatedContactAddressExportList = Static<
  typeof PaginatedContactAddressExportListSchema
>

export const PaginatedContactAddressListSchema = Type.Array(ContactAddressSchema, {
  ref: 'PaginatedContactAddressList',
})

export type PaginatedContactAddressList = Static<typeof PaginatedContactAddressListSchema>

export const PaginatedDashboardSceneListSchema = Type.Array(DashboardSceneSchema, {
  ref: 'PaginatedDashboardSceneList',
})

export type PaginatedDashboardSceneList = Static<typeof PaginatedDashboardSceneListSchema>

export const PaginatedDeviceListSchema = Type.Array(DeviceSchema, { ref: 'PaginatedDeviceList' })

export type PaginatedDeviceList = Static<typeof PaginatedDeviceListSchema>

export const PaginatedDocumentListSchema = Type.Array(DocumentSchema, {
  ref: 'PaginatedDocumentList',
})

export type PaginatedDocumentList = Static<typeof PaginatedDocumentListSchema>

export const PaginatedEmailListSchema = Type.Array(EmailSchema, { ref: 'PaginatedEmailList' })

export type PaginatedEmailList = Static<typeof PaginatedEmailListSchema>

export const PaginatedExportListSchema = Type.Array(ExportSchema, { ref: 'PaginatedExportList' })

export type PaginatedExportList = Static<typeof PaginatedExportListSchema>

export const PaginatedFormRuleListSchema = Type.Array(FormRuleSchema, {
  ref: 'PaginatedFormRuleList',
})

export type PaginatedFormRuleList = Static<typeof PaginatedFormRuleListSchema>

export const PaginatedImportMappingListSchema = Type.Array(ImportMappingSchema, {
  ref: 'PaginatedImportMappingList',
})

export type PaginatedImportMappingList = Static<typeof PaginatedImportMappingListSchema>

export const PaginatedInvoiceListSchema = Type.Array(InvoiceSchema, { ref: 'PaginatedInvoiceList' })

export type PaginatedInvoiceList = Static<typeof PaginatedInvoiceListSchema>

export const PaginatedMetafieldListSchema = Type.Array(MetafieldSchema, {
  ref: 'PaginatedMetafieldList',
})

export type PaginatedMetafieldList = Static<typeof PaginatedMetafieldListSchema>

export const PaginatedNotificationListSchema = Type.Array(NotificationSchema, {
  ref: 'PaginatedNotificationList',
})

export type PaginatedNotificationList = Static<typeof PaginatedNotificationListSchema>

export const PaginatedNotificationTemplateListSchema = Type.Array(NotificationTemplateSchema, {
  ref: 'PaginatedNotificationTemplateList',
})

export type PaginatedNotificationTemplateList = Static<
  typeof PaginatedNotificationTemplateListSchema
>

export const PaginatedOrderListSceneListSchema = Type.Array(OrderListSceneSchema, {
  ref: 'PaginatedOrderListSceneList',
})

export type PaginatedOrderListSceneList = Static<typeof PaginatedOrderListSceneListSchema>

export const PaginatedOrderSerializerV2ListSchema = Type.Array(OrderSerializerV2Schema, {
  ref: 'PaginatedOrderSerializerV2List',
})

export type PaginatedOrderSerializerV2List = Static<typeof PaginatedOrderSerializerV2ListSchema>

export const PushNotificationStateEnumSchema = Type.Union(
  [Type.Literal('queued'), Type.Literal('pending'), Type.Literal('failed'), Type.Literal('sent')],
  { ref: 'PushNotificationStateEnum' },
)

export type PushNotificationStateEnum = Static<typeof PushNotificationStateEnumSchema>

export const PushNotificationSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event: Type.Optional(
      Type.Union([Type.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    external_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    failed_at: Type.String({ format: 'date-time', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    message: Type.String(),
    notification: Type.String({ format: 'uri', readOnly: true }),
    pending_at: Type.String({ format: 'date-time', readOnly: true }),
    recipient: Type.String({ format: 'uri', readOnly: true }),
    sent_at: Type.String({ format: 'date-time', readOnly: true }),
    state: PushNotificationStateEnumSchema,
    subject: Type.Optional(Type.String()),
    task: Type.String({ format: 'uri', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'PushNotification' },
)

export type PushNotification = Static<typeof PushNotificationSchema>

export const PaginatedPushNotificationListSchema = Type.Array(PushNotificationSchema, {
  ref: 'PaginatedPushNotificationList',
})

export type PaginatedPushNotificationList = Static<typeof PaginatedPushNotificationListSchema>

export const RecurrenceSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    is_active: Type.Optional(Type.Boolean({ default: true })),
    last_recurred_at: Type.String({ format: 'date-time', readOnly: true }),
    last_scheduled_at: Type.String({ format: 'date-time', readOnly: true }),
    next_scheduled_at: Type.String({ format: 'date-time', readOnly: true }),
    order: Type.String({ format: 'uri' }),
    rrule: Type.String(),
    tasks_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    timezone: Type.Optional(TimezoneEnumSchema),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Recurrence' },
)

export type Recurrence = Static<typeof RecurrenceSchema>

export const PaginatedRecurrenceListSchema = Type.Array(RecurrenceSchema, {
  ref: 'PaginatedRecurrenceList',
})

export type PaginatedRecurrenceList = Static<typeof PaginatedRecurrenceListSchema>

export const TaskSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    actions: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    address: NestedAddressSchema,
    assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    assignee_proximity: AssigneeProximityEnumSchema,
    auto_assign: Type.Optional(Type.Boolean()),
    cancelled_at: Type.String({ format: 'date-time', readOnly: true }),
    category: Type.Optional(TaskCategoryEnumSchema),
    complete_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    complete_before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    completed_at: Type.String({ format: 'date-time', readOnly: true }),
    contact: Type.Optional(NestedContactSchema),
    counts: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    description: Type.Optional(Type.String()),
    documents: Type.String({ format: 'uri', readOnly: true }),
    duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    events: Type.String({ format: 'uri', readOnly: true }),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    forms: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    is_full_load: Type.Optional(Type.Boolean()),
    issues: Type.Array(Type.String({ readOnly: true }), { readOnly: true }),
    metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
    order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    order_reference: Type.String({ readOnly: true }),
    orderer: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    orderer_name: Type.String({ readOnly: true }),
    position: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 253402300799 }), Type.Null()]),
    ),
    priority: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    receiver: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    reference: Type.Optional(Type.String({ maxLength: 100 })),
    route: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    scheduled_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    signatures: Type.String({ format: 'uri', readOnly: true }),
    size: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    state: TaskStateEnumSchema,
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Task' },
)

export type Task = Static<typeof TaskSchema>

export const RecurrenceListSceneSchema = Type.Object(
  {
    assignees: Type.Array(ReadableUserSchema),
    clients: Type.Array(ClientSchema),
    orders: Type.Array(OrderSchema),
    recurrences: Type.Array(RecurrenceSchema),
    tasks: Type.Array(TaskSchema),
  },
  { ref: 'RecurrenceListScene' },
)

export type RecurrenceListScene = Static<typeof RecurrenceListSceneSchema>

export const PaginatedRecurrenceListSceneListSchema = Type.Array(RecurrenceListSceneSchema, {
  ref: 'PaginatedRecurrenceListSceneList',
})

export type PaginatedRecurrenceListSceneList = Static<typeof PaginatedRecurrenceListSceneListSchema>

export const ReviewSchema = Type.Object(
  {
    comment: Type.Optional(Type.String()),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    last_assignee: Type.String({ format: 'uri', readOnly: true }),
    last_task: Type.String({ format: 'uri', readOnly: true }),
    rating: Type.Integer({ minimum: 1, maximum: 5 }),
    tracker: Type.String({ format: 'uri' }),
  },
  { ref: 'Review' },
)

export type Review = Static<typeof ReviewSchema>

export const PaginatedReviewListSchema = Type.Array(ReviewSchema, { ref: 'PaginatedReviewList' })

export type PaginatedReviewList = Static<typeof PaginatedReviewListSchema>

export const RouteSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    assignee: Type.Optional(Type.String({ format: 'uri' })),
    code: Type.String({ maxLength: 100 }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    description: Type.Optional(Type.String()),
    end_location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    end_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.String({ format: 'uuid', readOnly: true }),
    start_location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    start_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Route' },
)

export type Route = Static<typeof RouteSchema>

export const PaginatedRouteListSchema = Type.Array(RouteSchema, { ref: 'PaginatedRouteList' })

export type PaginatedRouteList = Static<typeof PaginatedRouteListSchema>

export const RouteOptimizationSerializerV2StateEnumSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('started'),
    Type.Literal('ready'),
    Type.Literal('completed'),
    Type.Literal('over_quota'),
    Type.Literal('failed'),
  ],
  { ref: 'RouteOptimizationSerializerV2StateEnum' },
)

export type RouteOptimizationSerializerV2StateEnum = Static<
  typeof RouteOptimizationSerializerV2StateEnumSchema
>

export const RouteOptimizationSerializerV2Schema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    assignees: Type.Array(Type.String({ format: 'uri' })),
    commit: Type.Optional(Type.Boolean()),
    commited_at: Type.String({ format: 'date-time', readOnly: true }),
    completed_at: Type.String({ format: 'date-time', readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.Optional(Type.String({ format: 'uri' })),
    end_location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    errors: Type.String({ readOnly: true }),
    failed_at: Type.String({ format: 'date-time', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    objective: Type.Optional(
      Type.Union([Type.Union([ObjectiveEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    ready_at: Type.String({ format: 'date-time', readOnly: true }),
    scheduled_at: Type.String({ format: 'date-time', readOnly: true }),
    start_location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    start_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    started_at: Type.String({ format: 'date-time', readOnly: true }),
    state: RouteOptimizationSerializerV2StateEnumSchema,
    tasks: Type.Array(Type.String({ format: 'uri' })),
    total_distance: Type.Integer({ readOnly: true }),
    total_duration: Type.Object({}, { readOnly: true }),
    unassign_not_optimal: Type.Optional(Type.Boolean()),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'RouteOptimizationSerializerV2' },
)

export type RouteOptimizationSerializerV2 = Static<typeof RouteOptimizationSerializerV2Schema>

export const PaginatedRouteOptimizationSerializerV2ListSchema = Type.Array(
  RouteOptimizationSerializerV2Schema,
  { ref: 'PaginatedRouteOptimizationSerializerV2List' },
)

export type PaginatedRouteOptimizationSerializerV2List = Static<
  typeof PaginatedRouteOptimizationSerializerV2ListSchema
>

export const S3FileUploadSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    file: Type.String({ format: 'uri', readOnly: true }),
    file_name: Type.String({ maxLength: 100, writeOnly: true }),
    file_type: Type.String({ maxLength: 100, writeOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    s3_signature: Type.Union([
      Type.Record(Type.String(), Type.Any(), { readOnly: true }),
      Type.Null(),
    ]),
    source: Type.Optional(
      Type.Union([Type.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  {
    ref: 'S3FileUpload',
    description:
      'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
  },
)

export type S3FileUpload = Static<typeof S3FileUploadSchema>

export const PaginatedS3FileUploadListSchema = Type.Array(S3FileUploadSchema, {
  ref: 'PaginatedS3FileUploadList',
})

export type PaginatedS3FileUploadList = Static<typeof PaginatedS3FileUploadListSchema>

export const SMSSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_id: Type.Optional(Type.String({ maxLength: 34 })),
    failed_at: Type.String({ format: 'date-time', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notification: Type.String({ format: 'uri', readOnly: true }),
    phone: Type.String({ maxLength: 128 }),
    received_at: Type.String({ format: 'date-time', readOnly: true }),
    segments_count: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sender: Type.String({ format: 'uri', readOnly: true }),
    sent_at: Type.String({ format: 'date-time', readOnly: true }),
    state: EmailStateEnumSchema,
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'SMS' },
)

export type SMS = Static<typeof SMSSchema>

export const PaginatedSMSListSchema = Type.Array(SMSSchema, { ref: 'PaginatedSMSList' })

export type PaginatedSMSList = Static<typeof PaginatedSMSListSchema>

export const SignatureSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    file: Type.String({ format: 'uri', readOnly: true }),
    file_name: Type.String({ readOnly: true }),
    file_upload: Type.String({ format: 'uri', writeOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    mimetype: Type.String({ readOnly: true }),
    signer: NestedContactSchema,
    source: Type.Optional(
      Type.Union([Type.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    task: Type.String({ format: 'uri' }),
    thumbnail: Type.String({ format: 'uri', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Signature' },
)

export type Signature = Static<typeof SignatureSchema>

export const PaginatedSignatureListSchema = Type.Array(SignatureSchema, {
  ref: 'PaginatedSignatureList',
})

export type PaginatedSignatureList = Static<typeof PaginatedSignatureListSchema>

export const StripePaymentStateEnumSchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('failed'),
    Type.Literal('saved'),
    Type.Literal('settled'),
    Type.Literal('rejected'),
    Type.Literal('retried'),
    Type.Literal('cancelled'),
  ],
  { ref: 'StripePaymentStateEnum' },
)

export type StripePaymentStateEnum = Static<typeof StripePaymentStateEnumSchema>

export const StripeStateEnumSchema = Type.Union(
  [
    Type.Literal('requires_payment_method'),
    Type.Literal('requires_confirmation'),
    Type.Literal('requires_capture'),
    Type.Literal('requires_action'),
    Type.Literal('processing'),
    Type.Literal('succeeded'),
    Type.Literal('canceled'),
  ],
  { ref: 'StripeStateEnum' },
)

export type StripeStateEnum = Static<typeof StripeStateEnumSchema>

export const StripePaymentSchema = Type.Object(
  {
    amount: Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$' }),
    billable_account: Type.String({ format: 'uri' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    currency: Type.Optional(Type.String({ maxLength: 3 })),
    id: Type.String({ format: 'uuid', readOnly: true }),
    invoice: Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
    response: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(StripePaymentStateEnumSchema),
    stripe_id: Type.Optional(Type.Union([Type.String({ maxLength: 36 }), Type.Null()])),
    stripe_state: Type.Optional(
      Type.Union([Type.Union([StripeStateEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'StripePayment' },
)

export type StripePayment = Static<typeof StripePaymentSchema>

export const PaginatedStripePaymentListSchema = Type.Array(StripePaymentSchema, {
  ref: 'PaginatedStripePaymentList',
})

export type PaginatedStripePaymentList = Static<typeof PaginatedStripePaymentListSchema>

export const TaskAddressFeatureSchema = Type.Object(
  {
    category: Type.Optional(TaskCategoryEnumSchema),
    formatted_address: Type.String({ readOnly: true }),
    geometry: LocationSchema,
    id: Type.String({ format: 'uuid', readOnly: true }),
    model: Type.String({ readOnly: true }),
    state: Type.Optional(TaskStateEnumSchema),
    task: Type.String({ format: 'uri', readOnly: true }),
  },
  {
    ref: 'TaskAddressFeature',
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export type TaskAddressFeature = Static<typeof TaskAddressFeatureSchema>

export const PaginatedTaskAddressFeatureListSchema = Type.Array(TaskAddressFeatureSchema, {
  ref: 'PaginatedTaskAddressFeatureList',
})

export type PaginatedTaskAddressFeatureList = Static<typeof PaginatedTaskAddressFeatureListSchema>

export const TaskCommandStateEnumSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('accepted'), Type.Literal('rejected')],
  { ref: 'TaskCommandStateEnum' },
)

export type TaskCommandStateEnum = Static<typeof TaskCommandStateEnumSchema>

export const TaskCommandTaskDataSchema = Type.Object(
  {
    address: Type.Optional(NestedAddressSchema),
    metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
    position: Type.Optional(Type.Number({ minimum: 0, maximum: 253402300799 })),
    scheduled_time: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'TaskCommandTaskData' },
)

export type TaskCommandTaskData = Static<typeof TaskCommandTaskDataSchema>

export const TaskCommandSchema = Type.Object(
  {
    accepted_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    account: Type.String({ format: 'uri', readOnly: true }),
    action: ActionEnumSchema,
    assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    error_message: Type.Optional(Type.String()),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.String({ format: 'uuid', readOnly: true }),
    location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    notes: Type.Optional(Type.String({ description: 'Task command notes' })),
    rejected_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    state: Type.Optional(TaskCommandStateEnumSchema),
    task: Type.String({ format: 'uri' }),
    task_data: Type.Optional(TaskCommandTaskDataSchema),
    time: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    user: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'TaskCommand' },
)

export type TaskCommand = Static<typeof TaskCommandSchema>

export const PaginatedTaskCommandListSchema = Type.Array(TaskCommandSchema, {
  ref: 'PaginatedTaskCommandList',
})

export type PaginatedTaskCommandList = Static<typeof PaginatedTaskCommandListSchema>

export const TaskEventTransitionStatesEnumSchema = Type.Union(
  [
    Type.Literal('unassigned'),
    Type.Literal('assigned'),
    Type.Literal('accepted'),
    Type.Literal('transit'),
    Type.Literal('active'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('cancelled'),
    Type.Literal('away'),
    Type.Literal('near'),
  ],
  { ref: 'TaskEventTransitionStatesEnum' },
)

export type TaskEventTransitionStatesEnum = Static<typeof TaskEventTransitionStatesEnumSchema>

export const TaskEventTaskSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    actions: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    address: Type.Optional(NestedAddressSchema),
    assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    assignee_proximity: AssigneeProximityEnumSchema,
    auto_assign: Type.Optional(Type.Boolean()),
    barcodes: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
    cancelled_at: Type.String({ format: 'date-time', readOnly: true }),
    category: Type.Optional(TaskCategoryEnumSchema),
    complete_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    complete_before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    completed_at: Type.String({ format: 'date-time', readOnly: true }),
    contact: Type.Optional(NestedContactSchema),
    contact_address: Type.Optional(
      Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
    ),
    contact_address_external_id: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    counts: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    description: Type.Optional(Type.String()),
    documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    forms: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    issues: Type.Array(Type.String({ readOnly: true }), { readOnly: true }),
    metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
    order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    orderer: Type.Optional(
      Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
    ),
    orderer_name: Type.String({ readOnly: true }),
    position: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 253402300799 }), Type.Null()]),
    ),
    priority: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    reference: Type.Optional(Type.String({ maxLength: 100 })),
    route: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    scheduled_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    signatures: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    size: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    state: TaskStateEnumSchema,
    trackers: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'TaskEventTask' },
)

export type TaskEventTask = Static<typeof TaskEventTaskSchema>

export const TaskEventSerializerV2Schema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    assignee: Type.String({ format: 'uri' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    event: EventEnumSchema,
    field: Type.Union([FieldEnumSchema, BlankEnumSchema], { readOnly: true }),
    from_state: TaskEventTransitionStatesEnumSchema,
    id: Type.String({ format: 'uuid', readOnly: true }),
    location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    notes: Type.Optional(Type.String({ description: 'Event notes' })),
    task: TaskEventTaskSchema,
    task_command: Type.String({ format: 'uri', readOnly: true }),
    to_state: TaskEventTransitionStatesEnumSchema,
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    user: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'TaskEventSerializerV2' },
)

export type TaskEventSerializerV2 = Static<typeof TaskEventSerializerV2Schema>

export const PaginatedTaskEventSerializerV2ListSchema = Type.Array(TaskEventSerializerV2Schema, {
  ref: 'PaginatedTaskEventSerializerV2List',
})

export type PaginatedTaskEventSerializerV2List = Static<
  typeof PaginatedTaskEventSerializerV2ListSchema
>

export const TaskEventTrackSchema = Type.Object(
  {
    assignee: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    event: EventEnumSchema,
    from_state: TaskEventTransitionStatesEnumSchema,
    id: Type.String({ format: 'uuid', readOnly: true }),
    model: Type.String({ readOnly: true }),
    notes: Type.Optional(Type.String({ description: 'Event notes' })),
    task: Type.String({ format: 'uuid', readOnly: true }),
    task_event: Type.String({ format: 'uri', readOnly: true }),
    to_state: TaskEventTransitionStatesEnumSchema,
    track: LocationSchema,
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    user: Type.String({ format: 'uuid', readOnly: true }),
  },
  {
    ref: 'TaskEventTrack',
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export type TaskEventTrack = Static<typeof TaskEventTrackSchema>

export const PaginatedTaskEventTrackListSchema = Type.Array(TaskEventTrackSchema, {
  ref: 'PaginatedTaskEventTrackList',
})

export type PaginatedTaskEventTrackList = Static<typeof PaginatedTaskEventTrackListSchema>

export const TaskExportSchema = Type.Object(
  {
    account__name: Type.String(),
    address__apartment_number: Type.Optional(Type.String({ default: '' })),
    address__city: Type.Optional(Type.String({ default: '' })),
    address__country: Type.Optional(Type.String({ default: '' })),
    address__country_code: Type.Optional(Type.String({ default: '' })),
    address__formatted_address: Type.Optional(Type.String({ default: '' })),
    address__geocode_failed_at: Type.Optional(Type.String({ format: 'date-time' })),
    address__geocoded_at: Type.Optional(Type.String({ format: 'date-time' })),
    address__google_place_id: Type.Optional(Type.String({ default: '' })),
    address__house_number: Type.Optional(Type.String({ default: '' })),
    address__location: LocationSchema,
    address__point_of_interest: Type.Optional(Type.String({ default: '' })),
    address__postal_code: Type.Optional(Type.String({ default: '' })),
    address__raw_address: Type.Optional(Type.String({ default: '' })),
    address__state: Type.Optional(Type.String({ default: '' })),
    address__street: Type.Optional(Type.String({ default: '' })),
    assignee__display_name: Type.String({ readOnly: true }),
    assignee__email: Type.Optional(Type.String({ format: 'email', default: '' })),
    assignee__phone: Type.Optional(Type.String({ default: '' })),
    assignee_proximity: Type.Optional(AssigneeProximityEnumSchema),
    auto_assign: Type.Optional(Type.Boolean()),
    cancelled_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    category: Type.Optional(TaskCategoryEnumSchema),
    complete_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    complete_before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    completed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    contact__company: Type.Optional(Type.String({ default: '' })),
    contact__emails: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
    contact__name: Type.Optional(Type.String({ default: '' })),
    contact__notes: Type.Optional(Type.String({ default: '' })),
    contact__phones: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
    contact_address_external_id: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by__display_name: Type.String({ readOnly: true }),
    created_by__email: Type.Optional(Type.String({ format: 'email', default: '' })),
    created_by__phone: Type.Optional(Type.String({ default: '' })),
    description: Type.Optional(Type.String()),
    duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    is_full_load: Type.Optional(Type.Boolean()),
    issues: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
    metadata__accepted_distance: Type.Integer(),
    metadata__accepted_duration: Type.Object({}),
    metadata__active_distance: Type.Integer(),
    metadata__active_duration: Type.Object({}),
    metadata__assigned_distance: Type.Integer(),
    metadata__assigned_duration: Type.Object({}),
    metadata__cancelled_distance: Type.Integer(),
    metadata__cancelled_duration: Type.Object({}),
    metadata__completed_distance: Type.Integer(),
    metadata__completed_duration: Type.Object({}),
    metadata__documents_count: Type.Integer(),
    metadata__events_count: Type.Integer(),
    metadata__failed_distance: Type.Integer(),
    metadata__failed_duration: Type.Object({}),
    metadata__forms_completed_count: Type.Integer(),
    metadata__forms_count: Type.Integer(),
    metadata__last_accepted_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata__last_active_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata__last_assigned_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata__last_cancelled_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata__last_completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata__last_failed_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata__last_task_event_notes: Type.Optional(Type.String({ default: '' })),
    metadata__last_transit_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata__last_unassigned_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata__signatures_count: Type.Integer(),
    metadata__task_event_notes_count: Type.Optional(Type.Integer({ default: 0 })),
    metadata__transit_distance: Type.Integer(),
    metadata__transit_duration: Type.Object({}),
    metadata__unassigned_distance: Type.Integer(),
    metadata__unassigned_duration: Type.Object({}),
    order__auto_assign: Type.Optional(Type.String({ default: '' })),
    order__created_at: Type.Optional(Type.String({ format: 'date-time' })),
    order__created_by: Type.Optional(Type.String({ default: '' })),
    order__external_id: Type.Optional(Type.String({ default: '' })),
    order__id: Type.Optional(Type.String({ default: '' })),
    order__orderer__company: Type.Optional(Type.String({ default: '' })),
    order__orderer__emails: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
    order__orderer__name: Type.Optional(Type.String({ default: '' })),
    order__orderer__notes: Type.Optional(Type.String({ default: '' })),
    order__orderer__phones: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
    order__reference: Type.Optional(Type.String({ default: '' })),
    orderer__name: Type.Optional(Type.String({ default: '' })),
    position: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 253402300799 }), Type.Null()]),
    ),
    priority: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    reference: Type.Optional(Type.String({ maxLength: 100 })),
    route__code: Type.Optional(Type.String({ default: '' })),
    route__description: Type.Optional(Type.String({ default: '' })),
    scheduled_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    size: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    state: Type.String(),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'TaskExport' },
)

export type TaskExport = Static<typeof TaskExportSchema>

export const PaginatedTaskExportListSchema = Type.Array(TaskExportSchema, {
  ref: 'PaginatedTaskExportList',
})

export type PaginatedTaskExportList = Static<typeof PaginatedTaskExportListSchema>

export const TaskFormSchema = Type.Object(
  {
    completed: Type.Optional(Type.Boolean()),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    edit_url: Type.String({ format: 'uri', maxLength: 200 }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    link: Type.String({ format: 'uri', readOnly: true }),
    name: Type.String({ maxLength: 50 }),
    pdf_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
    task: Type.String({ format: 'uri' }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    view_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
  },
  { ref: 'TaskForm' },
)

export type TaskForm = Static<typeof TaskFormSchema>

export const PaginatedTaskFormListSchema = Type.Array(TaskFormSchema, {
  ref: 'PaginatedTaskFormList',
})

export type PaginatedTaskFormList = Static<typeof PaginatedTaskFormListSchema>

export const TaskEventSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    assignee: Type.String({ format: 'uri' }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    event: EventEnumSchema,
    field: Type.Union([FieldEnumSchema, BlankEnumSchema], { readOnly: true }),
    from_state: TaskEventTransitionStatesEnumSchema,
    id: Type.String({ format: 'uuid', readOnly: true }),
    location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    notes: Type.Optional(Type.String({ description: 'Event notes' })),
    task: Type.String({ format: 'uri' }),
    task_command: Type.String({ format: 'uri', readOnly: true }),
    to_state: TaskEventTransitionStatesEnumSchema,
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    user: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'TaskEvent' },
)

export type TaskEvent = Static<typeof TaskEventSchema>

export const TaskListSceneSchema = Type.Object(
  {
    clients: Type.Array(ClientSchema),
    orders: Type.Array(OrderSchema),
    task_events_with_notes: Type.Array(TaskEventSchema),
    task_metadatas: Type.Array(TaskMetadataSchema),
    tasks: Type.Array(LegacyTaskSchema),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    users: Type.Array(PublicUserSchema),
  },
  { ref: 'TaskListScene' },
)

export type TaskListScene = Static<typeof TaskListSceneSchema>

export const PaginatedTaskListSceneListSchema = Type.Array(TaskListSceneSchema, {
  ref: 'PaginatedTaskListSceneList',
})

export type PaginatedTaskListSceneList = Static<typeof PaginatedTaskListSceneListSchema>

export const PaginatedTaskMetadataListSchema = Type.Array(TaskMetadataSchema, {
  ref: 'PaginatedTaskMetadataList',
})

export type PaginatedTaskMetadataList = Static<typeof PaginatedTaskMetadataListSchema>

export const PaginatedTaskSerializerV2ListSchema = Type.Array(TaskSerializerV2Schema, {
  ref: 'PaginatedTaskSerializerV2List',
})

export type PaginatedTaskSerializerV2List = Static<typeof PaginatedTaskSerializerV2ListSchema>

export const TasksBackgroundImportSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    assignees: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
    celery_task_id: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    completed_at: Type.String({ format: 'date-time', readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    errors: Type.Optional(Type.Record(Type.String(), Type.Any())),
    failed_at: Type.String({ format: 'date-time', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    mapping: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    started_at: Type.String({ format: 'date-time', readOnly: true }),
    state: TasksBackgroundImportStateEnumSchema,
    tasks_created: Type.Array(Type.String({ format: 'uri' }), { readOnly: true }),
    tasks_data: Type.Array(Type.Record(Type.String(), Type.Any()), { writeOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'TasksBackgroundImport' },
)

export type TasksBackgroundImport = Static<typeof TasksBackgroundImportSchema>

export const PaginatedTasksBackgroundImportListSchema = Type.Array(TasksBackgroundImportSchema, {
  ref: 'PaginatedTasksBackgroundImportList',
})

export type PaginatedTasksBackgroundImportList = Static<
  typeof PaginatedTasksBackgroundImportListSchema
>

export const TimeLocationFeatureSchema = Type.Object(
  {
    accuracy: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    altitude: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    battery_level: Type.Optional(
      Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    heading: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    id: Type.String({ format: 'uuid', readOnly: true }),
    location: LocationSchema,
    model: Type.String({ readOnly: true }),
    source: Type.String({ readOnly: true }),
    speed: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    state: Type.Optional(TimeLocationStateEnumSchema),
    time: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    user: Type.String({ format: 'uri', readOnly: true }),
  },
  {
    ref: 'TimeLocationFeature',
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export type TimeLocationFeature = Static<typeof TimeLocationFeatureSchema>

export const PaginatedTimeLocationFeatureListSchema = Type.Array(TimeLocationFeatureSchema, {
  ref: 'PaginatedTimeLocationFeatureList',
})

export type PaginatedTimeLocationFeatureList = Static<typeof PaginatedTimeLocationFeatureListSchema>

export const TimeLocationSchema = Type.Object(
  {
    accuracy: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    altitude: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    battery_level: Type.Optional(
      Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    heading: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    id: Type.String({ format: 'uuid', readOnly: true }),
    location: LocationSchema,
    source: Type.String({ readOnly: true }),
    speed: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    state: Type.Optional(TimeLocationStateEnumSchema),
    time: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    user: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'TimeLocation' },
)

export type TimeLocation = Static<typeof TimeLocationSchema>

export const PaginatedTimeLocationListSchema = Type.Array(TimeLocationSchema, {
  ref: 'PaginatedTimeLocationList',
})

export type PaginatedTimeLocationList = Static<typeof PaginatedTimeLocationListSchema>

export const TrackerSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    active_from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    active_states: Type.Optional(Type.Array(TaskStateEnumSchema)),
    active_until: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    autozoom: Type.Optional(Type.Boolean()),
    created_by: Type.String({ format: 'uri', readOnly: true }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    max_zoom_level: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    queued_states: Type.Optional(Type.Array(TaskStateEnumSchema)),
    reviewed_at: Type.String({ format: 'date-time', readOnly: true }),
    reviews_allowed: Type.Optional(Type.Boolean()),
    show_call_action: Type.Optional(Type.Boolean()),
    show_destination: Type.Optional(Type.Boolean()),
    show_driver_info: Type.Optional(Type.Boolean()),
    show_eta: Type.Optional(Type.Boolean()),
    show_logo: Type.Optional(Type.Boolean()),
    show_path: Type.Optional(Type.Boolean()),
    show_predicted_delivery: Type.Optional(Type.Boolean()),
    show_sms_action: Type.Optional(Type.Boolean()),
    tasks: Type.Array(Type.String({ format: 'uri' })),
    tracking_page_url: Type.String({ format: 'uri', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'Tracker' },
)

export type Tracker = Static<typeof TrackerSchema>

export const PaginatedTrackerListSchema = Type.Array(TrackerSchema, { ref: 'PaginatedTrackerList' })

export type PaginatedTrackerList = Static<typeof PaginatedTrackerListSchema>

export const UserSchema = Type.Union(
  [OnDutySchema, AuthenticatedUserCreateSchema, AuthenticatedUserUpdateSchema, ReadableUserSchema],
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const PaginatedUserListSchema = Type.Array(UserSchema, { ref: 'PaginatedUserList' })

export type PaginatedUserList = Static<typeof PaginatedUserListSchema>

export const WebhookStateEnumSchema = Type.Union(
  [Type.Literal('inactive'), Type.Literal('active'), Type.Literal('disabled')],
  { ref: 'WebhookStateEnum' },
)

export type WebhookStateEnum = Static<typeof WebhookStateEnumSchema>

export const VersionEnumSchema = Type.Union(
  [
    Type.Literal('2.4.13'),
    Type.Literal('2.4.12'),
    Type.Literal('2.4.11'),
    Type.Literal('2.4.10'),
    Type.Literal('2.4.9'),
    Type.Literal('2.4.8'),
    Type.Literal('2.4.7'),
    Type.Literal('2.4.6'),
    Type.Literal('2.4.5'),
    Type.Literal('2.4.4'),
    Type.Literal('2.4.3'),
    Type.Literal('2.4.2'),
    Type.Literal('2.4.1'),
    Type.Literal('2.3.5'),
    Type.Literal('2.3.4'),
    Type.Literal('2.3.3'),
    Type.Literal('2.3.2'),
    Type.Literal('2.3.1'),
    Type.Literal('2.3.0'),
    Type.Literal('2.2.6'),
    Type.Literal('2.2.5'),
    Type.Literal('2.2.4'),
    Type.Literal('2.2.3'),
    Type.Literal('2.2.2'),
    Type.Literal('2.2.1'),
    Type.Literal('2.2.0'),
    Type.Literal('2.1.1'),
    Type.Literal('2.1.0'),
    Type.Literal('2.0.0'),
    Type.Literal('1.1.0'),
    Type.Literal('1.0.0'),
  ],
  { ref: 'VersionEnum' },
)

export type VersionEnum = Static<typeof VersionEnumSchema>

export const WebhookSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    activated_at: Type.String({ format: 'date-time', readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    disable_message: Type.String({ readOnly: true }),
    disabled_at: Type.String({ format: 'date-time', readOnly: true }),
    document_events: Type.Optional(Type.Boolean()),
    failure_count: Type.Integer({ readOnly: true }),
    headers: Type.Optional(Type.Record(Type.String(), Type.Any())),
    id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ maxLength: 100 }),
    notification_emails: Type.Optional(
      Type.Array(Type.String({ format: 'email', maxLength: 254 })),
    ),
    review_events: Type.Optional(Type.Boolean()),
    shared_secret: Type.Optional(Type.String({ maxLength: 40 })),
    signature_events: Type.Optional(Type.Boolean()),
    state: WebhookStateEnumSchema,
    target: Type.String({ format: 'uri', maxLength: 200 }),
    task_events: Type.Optional(Type.Boolean()),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    url: Type.String({ format: 'uri', readOnly: true }),
    version: Type.Optional(VersionEnumSchema),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const PaginatedWebhookListSchema = Type.Array(WebhookSchema, { ref: 'PaginatedWebhookList' })

export type PaginatedWebhookList = Static<typeof PaginatedWebhookListSchema>

export const PaginatedWorkerFeatureListSchema = Type.Array(WorkerFeatureSchema, {
  ref: 'PaginatedWorkerFeatureList',
})

export type PaginatedWorkerFeatureList = Static<typeof PaginatedWorkerFeatureListSchema>

export const StatusEnumSchema = Type.Union([Type.Literal('on_duty'), Type.Literal('off_duty')], {
  ref: 'StatusEnum',
})

export type StatusEnum = Static<typeof StatusEnumSchema>

export const WorkingStateSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    account_role: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    mode: Type.Optional(ModeEnumSchema),
    status: StatusEnumSchema,
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'WorkingState' },
)

export type WorkingState = Static<typeof WorkingStateSchema>

export const PaginatedWorkingStateListSchema = Type.Array(WorkingStateSchema, {
  ref: 'PaginatedWorkingStateList',
})

export type PaginatedWorkingStateList = Static<typeof PaginatedWorkingStateListSchema>

export const PasswordChangeSchema = Type.Object(
  { new_password1: Type.String(), new_password2: Type.String(), old_password: Type.String() },
  { ref: 'PasswordChange' },
)

export type PasswordChange = Static<typeof PasswordChangeSchema>

export const PasswordResetSchema = Type.Object(
  { email: Type.String({ format: 'email' }) },
  { ref: 'PasswordReset' },
)

export type PasswordReset = Static<typeof PasswordResetSchema>

export const PasswordResetConfirmSchema = Type.Object(
  {
    new_password1: Type.String(),
    new_password2: Type.String(),
    token: Type.String(),
    uidb64: Type.String(),
  },
  { ref: 'PasswordResetConfirm' },
)

export type PasswordResetConfirm = Static<typeof PasswordResetConfirmSchema>

export const PatchedAccountSchema = Type.Object(
  {
    address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    assignee_proximity_radius: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    auto_assign_max_distance: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'How far can a task be auto assigned to a worker in meters?',
        }),
        Type.Null(),
      ]),
    ),
    auto_assign_max_tasks: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'How many tasks can be auto assigned to a worker?',
        }),
        Type.Null(),
      ]),
    ),
    auto_assign_optimize: Type.Optional(
      Type.Boolean({ description: 'Check the optimizer results before assignment?' }),
    ),
    auto_assign_orders: Type.Optional(Type.Boolean()),
    auto_assign_rotate: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          },
        ),
        Type.Null(),
      ]),
    ),
    auto_assign_time_before: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    billing_address: Type.Optional(Type.String({ maxLength: 200 })),
    billing_company: Type.Optional(Type.String({ maxLength: 100 })),
    billing_country: Type.Optional(Type.String({ maxLength: 100 })),
    billing_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    billing_method: Type.Optional(AccountBillingMethodEnumSchema),
    billing_name: Type.Optional(Type.String({ maxLength: 100 })),
    billing_phone: Type.Optional(Type.String({ maxLength: 20 })),
    billing_vatin: Type.Optional(Type.String({ maxLength: 20 })),
    calendar_task_template: Type.Optional(Type.String({ readOnly: true })),
    country_code: Type.Optional(Type.Union([CountryCodeEnumSchema, BlankEnumSchema])),
    custom_integration_url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    dashboard_task_template: Type.Optional(Type.String({ readOnly: true })),
    dashboard_worker_limit: Type.Optional(Type.Integer({ readOnly: true })),
    date_format: Type.Optional(DateFormatEnumSchema),
    distance_units: Type.Optional(DistanceUnitsEnumSchema),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    feature_address_autosuggest_provider: Type.Optional(
      FeatureAddressAutosuggestProviderEnumSchema,
    ),
    feature_app_task_search: Type.Optional(Type.Boolean()),
    feature_change_task_account: Type.Optional(Type.Boolean({ readOnly: true })),
    feature_document_signing: Type.Optional(
      Type.Boolean({ description: 'Allow choosing documents to sign.' }),
    ),
    feature_geocoding_country_code: Type.Optional(CountryCodeEnumSchema),
    feature_navigation_app_selection: Type.Optional(Type.Boolean()),
    feature_navigation_use_address: Type.Optional(Type.Boolean()),
    feature_show_tutorial: Type.Optional(Type.Boolean()),
    feature_show_unassigned_to_workers: Type.Optional(Type.Boolean()),
    feature_task_accept: Type.Optional(Type.Boolean()),
    feature_task_created_sound: Type.Optional(Type.Boolean()),
    feature_task_reject: Type.Optional(Type.Boolean()),
    feature_tracker_reviews_allowed: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    language: Type.Optional(LanguageEnumSchema),
    managers: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    name: Type.Optional(Type.String({ maxLength: 100 })),
    notification_emails: Type.Optional(
      Type.Array(Type.String({ format: 'email', maxLength: 254 })),
    ),
    optimization_objective: Type.Optional(ObjectiveEnumSchema),
    optimize_after_create: Type.Optional(Type.Boolean()),
    owner: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    reference_autogenerate: Type.Optional(Type.Boolean()),
    reference_length: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    reference_offset: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    reference_prefix: Type.Optional(Type.String({ maxLength: 50 })),
    registry_code: Type.Optional(Type.String({ maxLength: 20 })),
    review_emails: Type.Optional(Type.Array(Type.String({ format: 'email', maxLength: 254 }))),
    route_end_address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    route_start_address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
    state: Type.Optional(AccountStateEnumSchema),
    stripe_customer_id: Type.Optional(Type.String({ readOnly: true })),
    stripe_payment_method_id: Type.Optional(
      Type.String({
        description: 'Reflects current default payment method. For reference only. ',
        readOnly: true,
      }),
    ),
    task_duration: Type.Optional(Type.Object({})),
    task_expiry_duration_from_complete_after: Type.Optional(
      Type.Union([Type.Object({}, { description: 'HH:mm:ss' }), Type.Null()]),
    ),
    task_expiry_duration_from_complete_before: Type.Optional(
      Type.Union([Type.Object({}, { description: 'HH:mm:ss' }), Type.Null()]),
    ),
    task_expiry_state: Type.Optional(TaskExpiryStateEnumSchema),
    time_format: Type.Optional(TimeFormatEnumSchema),
    timezone: Type.Optional(TimezoneEnumSchema),
    type: Type.Optional(Type.Union([Type21dEnumSchema, BlankEnumSchema])),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vatin: Type.Optional(Type.String({ maxLength: 20 })),
    website: Type.Optional(Type.String({ maxLength: 200 })),
    workers: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedAccount' },
)

export type PatchedAccount = Static<typeof PatchedAccountSchema>

export const PatchedAccountRoleSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    activated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    deleted_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    display_name: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    email: Type.Optional(Type.String({ format: 'email', readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    is_active: Type.Optional(Type.Boolean({ readOnly: true })),
    is_integration: Type.Optional(Type.Boolean()),
    is_manager: Type.Optional(Type.Boolean()),
    is_on_duty: Type.Optional(Type.Boolean({ readOnly: true })),
    is_worker: Type.Optional(Type.Boolean()),
    last_time_location: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    route_end_address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    route_start_address: Type.Optional(Type.Union([NestedAddressSchema, Type.Null()])),
    show_unassigned: Type.Optional(Type.Boolean()),
    signature_image: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    state: Type.Optional(AccountRoleStateEnumSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user: Type.Optional(Type.String({ format: 'uri' })),
    vehicle_capacity: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    vehicle_profile: Type.Optional(VehicleProfileEnumSchema),
    vehicle_registration_number: Type.Optional(Type.String({ maxLength: 32 })),
    vehicle_service_time_factor: Type.Optional(
      Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,1})?$' }),
    ),
    vehicle_speed_factor: Type.Optional(Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,1})?$' })),
  },
  { ref: 'PatchedAccountRole' },
)

export type PatchedAccountRole = Static<typeof PatchedAccountRoleSchema>

export const PatchedAuthenticatedUserUpdateSchema = Type.Object(
  {
    address: Type.Optional(NestedAddressSchema),
    display_name: Type.Optional(Type.String({ readOnly: true })),
    email: Type.Optional(Type.String({ format: 'email' })),
    first_name: Type.Optional(Type.String({ maxLength: 30 })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    last_name: Type.Optional(Type.String({ maxLength: 30 })),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedAuthenticatedUserUpdate' },
)

export type PatchedAuthenticatedUserUpdate = Static<typeof PatchedAuthenticatedUserUpdateSchema>

export const PatchedBraintreeCustomerSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    braintree_id: Type.Optional(Type.Union([Type.String({ maxLength: 36 }), Type.Null()])),
    company: Type.Optional(Type.String({ maxLength: 255 })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    first_name: Type.Optional(Type.String({ maxLength: 255 })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    last_name: Type.Optional(Type.String({ maxLength: 255 })),
    payment_method_nonce: Type.Optional(Type.Union([Type.String({ maxLength: 250 }), Type.Null()])),
    phone: Type.Optional(Type.String({ maxLength: 14 })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vat: Type.Optional(Type.String({ maxLength: 20 })),
    website: Type.Optional(Type.String({ maxLength: 100 })),
  },
  { ref: 'PatchedBraintreeCustomer' },
)

export type PatchedBraintreeCustomer = Static<typeof PatchedBraintreeCustomerSchema>

export const PatchedClientSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    archived: Type.Optional(Type.Boolean()),
    contact_addresses: Type.Optional(
      Type.Array(Type.Record(Type.String(), Type.Any()), { readOnly: true }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.Optional(Type.String({ maxLength: 200 })),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedClient' },
)

export type PatchedClient = Static<typeof PatchedClientSchema>

export const PatchedClientRoleSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    client: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    is_active: Type.Optional(
      Type.Boolean({
        description: 'Designates whether this Client Role should be treated as active.',
      }),
    ),
    is_manager: Type.Optional(Type.Boolean()),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    user: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'PatchedClientRole' },
)

export type PatchedClientRole = Static<typeof PatchedClientRoleSchema>

export const PatchedContactAddressSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    address: Type.Optional(NestedAddressSchema),
    client: Type.Optional(Type.String({ format: 'uri' })),
    contact: Type.Optional(NestedContactSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    is_orderer: Type.Optional(Type.Boolean()),
    is_receiver: Type.Optional(Type.Boolean()),
    source: Type.Optional(Type.String({ maxLength: 100 })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedContactAddress' },
)

export type PatchedContactAddress = Static<typeof PatchedContactAddressSchema>

export const PatchedEmailSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    external_id: Type.Optional(Type.String({ maxLength: 34 })),
    failed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    from_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    message: Type.Optional(Type.String()),
    notification: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    received_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    reply_to_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    sender: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    sent_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    state: Type.Optional(EmailStateEnumSchema),
    subject: Type.Optional(Type.String({ maxLength: 250 })),
    to_emails: Type.Optional(Type.Array(Type.String({ format: 'email', maxLength: 254 }))),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedEmail' },
)

export type PatchedEmail = Static<typeof PatchedEmailSchema>

export const PatchedExportSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    export_model: Type.Optional(ExportModelEnumSchema),
    field_names: Type.Optional(
      Type.Union([Type.Array(Type.String({ maxLength: 100 })), Type.Null()]),
    ),
    format: Type.Optional(FormatEnumSchema),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    link: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedExport' },
)

export type PatchedExport = Static<typeof PatchedExportSchema>

export const PatchedFormRuleSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    edit_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    is_active: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String({ maxLength: 50 })),
    pdf_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
    ),
    rules: Type.Optional(Type.Record(Type.String(), Type.Any())),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    view_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
    ),
  },
  { ref: 'PatchedFormRule' },
)

export type PatchedFormRule = Static<typeof PatchedFormRuleSchema>

export const PatchedInvoiceSchema = Type.Object(
  {
    account: Type.Optional(InvoiceAccountSchema),
    billing_method: Type.Optional(InvoiceBillingMethodEnumSchema),
    confirmed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    confirmed_by: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    currency: Type.Optional(Type.String({ readOnly: true })),
    due_date: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    items: Type.Optional(Type.Array(InvoiceItemSchema, { readOnly: true })),
    paid_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    period: Type.Optional(
      Type.Array(Type.String({ format: 'date' }), {
        description: 'Indicates what period the price was calculated for',
        readOnly: true,
      }),
    ),
    pricing: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    state: Type.Optional(InvoiceStateEnumSchema),
    total_no_vat: Type.Optional(
      Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
    ),
    total_vat: Type.Optional(
      Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
    ),
    total_with_vat: Type.Optional(
      Type.String({ pattern: '^-?\\d{0,7}(?:\\.\\d{0,2})?$', readOnly: true }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    vat: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'PatchedInvoice' },
)

export type PatchedInvoice = Static<typeof PatchedInvoiceSchema>

export const PatchedMetafieldSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    choices: Type.Optional(Type.Union([Type.Array(Type.String({ maxLength: 100 })), Type.Null()])),
    choices_url: Type.Optional(
      Type.Union([Type.String({ format: 'uri', maxLength: 200 }), Type.Null()]),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    field_name: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    is_editable: Type.Optional(Type.Boolean({ description: 'Editable by manager' })),
    is_editable_assignee: Type.Optional(Type.Boolean({ description: 'Editable by assignee' })),
    is_persistent: Type.Optional(
      Type.Boolean({ description: 'Metadata, that will be copied to on recurrence.' }),
    ),
    is_required: Type.Optional(Type.Boolean()),
    is_searchable: Type.Optional(Type.Boolean()),
    key: Type.Optional(Type.String({ pattern: '[a-z0-9]+$', maxLength: 20 })),
    label: Type.Optional(Type.String({ maxLength: 40 })),
    namespace: Type.Optional(
      Type.String({ pattern: '[a-z0-9]+$', maxLength: 20, default: 'gsmtasks' }),
    ),
    ordering: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    show_in_detail_view: Type.Optional(Type.Boolean()),
    show_in_list_view: Type.Optional(Type.Boolean()),
    show_in_mobile_app: Type.Optional(Type.Boolean()),
    show_in_pod: Type.Optional(Type.Boolean()),
    show_when_task_type_assignment: Type.Optional(Type.Boolean()),
    show_when_task_type_drop_off: Type.Optional(Type.Boolean()),
    show_when_task_type_pick_up: Type.Optional(Type.Boolean()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    value_type: Type.Optional(ValueTypeEnumSchema),
  },
  { ref: 'PatchedMetafield' },
)

export type PatchedMetafield = Static<typeof PatchedMetafieldSchema>

export const PatchedNotificationTemplateSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    email_reply_to: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    emails: Type.Optional(Type.Array(Type.String({ format: 'email', maxLength: 254 }))),
    event: Type.Optional(Type.Union([EventEnumSchema, BlankEnumSchema])),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    is_active: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ maxLength: 100 })),
    phones: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
    recipient: Type.Optional(
      Type.Union([Type.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    scheduled_time_change: Type.Optional(Type.Boolean()),
    state: Type.Optional(Type.Union([TaskStateEnumSchema, BlankEnumSchema])),
    task_category: Type.Optional(
      Type.Union([
        Type.Union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema]),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    via_app: Type.Optional(Type.Boolean()),
    via_email: Type.Optional(Type.Boolean()),
    via_sms: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedNotificationTemplate' },
)

export type PatchedNotificationTemplate = Static<typeof PatchedNotificationTemplateSchema>

export const PatchedOrderSerializerV2Schema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    auto_assign: Type.Optional(Type.Boolean()),
    client: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    description: Type.Optional(Type.String()),
    documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }), { readOnly: true })),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    orderer: Type.Optional(NestedContactSchema),
    reference: Type.Optional(Type.String({ maxLength: 100 })),
    tasks: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    tasks_data: Type.Optional(Type.Array(TaskSerializerV2Schema, { writeOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedOrderSerializerV2' },
)

export type PatchedOrderSerializerV2 = Static<typeof PatchedOrderSerializerV2Schema>

export const PatchedPushNotificationSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event: Type.Optional(
      Type.Union([Type.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    external_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    failed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    message: Type.Optional(Type.String()),
    notification: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    pending_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    recipient: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    sent_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    state: Type.Optional(PushNotificationStateEnumSchema),
    subject: Type.Optional(Type.String()),
    task: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedPushNotification' },
)

export type PatchedPushNotification = Static<typeof PatchedPushNotificationSchema>

export const PatchedRecurrenceSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_by: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    is_active: Type.Optional(Type.Boolean({ default: true })),
    last_recurred_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    last_scheduled_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    next_scheduled_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    order: Type.Optional(Type.String({ format: 'uri' })),
    rrule: Type.Optional(Type.String()),
    tasks_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    timezone: Type.Optional(TimezoneEnumSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedRecurrence' },
)

export type PatchedRecurrence = Static<typeof PatchedRecurrenceSchema>

export const PatchedRouteSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    assignee: Type.Optional(Type.String({ format: 'uri' })),
    code: Type.Optional(Type.String({ maxLength: 100 })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String()),
    end_location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    end_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    start_location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    start_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedRoute' },
)

export type PatchedRoute = Static<typeof PatchedRouteSchema>

export const PatchedSMSSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    alphanumeric_sender_id: Type.Optional(Type.String({ maxLength: 20 })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_id: Type.Optional(Type.String({ maxLength: 34 })),
    failed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notification: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    received_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    segments_count: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sender: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    sent_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    state: Type.Optional(EmailStateEnumSchema),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedSMS' },
)

export type PatchedSMS = Static<typeof PatchedSMSSchema>

export const PatchedTaskFormSchema = Type.Object(
  {
    completed: Type.Optional(Type.Boolean()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    edit_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    link: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    name: Type.Optional(Type.String({ maxLength: 50 })),
    pdf_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
    task: Type.Optional(Type.String({ format: 'uri' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    view_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
  },
  { ref: 'PatchedTaskForm' },
)

export type PatchedTaskForm = Static<typeof PatchedTaskFormSchema>

export const PatchedTaskSerializerV2Schema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    actions: Type.Optional(Type.Record(Type.String(), Type.Any(), { readOnly: true })),
    address: Type.Optional(NestedAddressSchema),
    assignee: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    assignee_proximity: Type.Optional(AssigneeProximityEnumSchema),
    auto_assign: Type.Optional(Type.Boolean()),
    barcodes: Type.Optional(Type.Array(Type.String({ maxLength: 128 }))),
    cancelled_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    category: Type.Optional(TaskCategoryEnumSchema),
    complete_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    complete_before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    completed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    contact: Type.Optional(NestedContactSchema),
    contact_address: Type.Optional(
      Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
    ),
    contact_address_external_id: Type.Optional(
      Type.Union([Type.String({ writeOnly: true }), Type.Null()]),
    ),
    counts: Type.Optional(Type.Record(Type.String(), Type.Any(), { readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String()),
    documents: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    duration: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    external_id: Type.Optional(Type.Union([Type.String({ maxLength: 100 }), Type.Null()])),
    forms: Type.Optional(Type.Record(Type.String(), Type.Any(), { readOnly: true })),
    id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    issues: Type.Optional(Type.Array(Type.String({ readOnly: true }), { readOnly: true })),
    metafields: Type.Optional(Type.Record(Type.String(), Type.Any())),
    order: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    orderer: Type.Optional(
      Type.Union([Type.String({ format: 'uri', writeOnly: true }), Type.Null()]),
    ),
    orderer_name: Type.Optional(Type.String({ readOnly: true })),
    position: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 253402300799 }), Type.Null()]),
    ),
    priority: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    reference: Type.Optional(Type.String({ maxLength: 100 })),
    route: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    scheduled_time: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    signatures: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    size: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(TaskStateEnumSchema),
    trackers: Type.Optional(Type.Array(Type.String({ format: 'uri' }), { readOnly: true })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedTaskSerializerV2' },
)

export type PatchedTaskSerializerV2 = Static<typeof PatchedTaskSerializerV2Schema>

export const PatchedTimeLocationFeatureSchema = Type.Object(
  {
    accuracy: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    altitude: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    battery_level: Type.Optional(
      Type.Union([Type.String({ pattern: '^-?\\d{0,1}(?:\\.\\d{0,3})?$' }), Type.Null()]),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    heading: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    location: Type.Optional(LocationSchema),
    model: Type.Optional(Type.String({ readOnly: true })),
    source: Type.Optional(Type.String({ readOnly: true })),
    speed: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    state: Type.Optional(TimeLocationStateEnumSchema),
    time: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    user: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  {
    ref: 'PatchedTimeLocationFeature',
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export type PatchedTimeLocationFeature = Static<typeof PatchedTimeLocationFeatureSchema>

export const PatchedTrackerSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    active_from: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    active_states: Type.Optional(Type.Array(TaskStateEnumSchema)),
    active_until: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    autozoom: Type.Optional(Type.Boolean()),
    created_by: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    max_zoom_level: Type.Optional(
      Type.Union([Type.Integer({ minimum: -2147483648, maximum: 2147483647 }), Type.Null()]),
    ),
    queued_states: Type.Optional(Type.Array(TaskStateEnumSchema)),
    reviewed_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    reviews_allowed: Type.Optional(Type.Boolean()),
    show_call_action: Type.Optional(Type.Boolean()),
    show_destination: Type.Optional(Type.Boolean()),
    show_driver_info: Type.Optional(Type.Boolean()),
    show_eta: Type.Optional(Type.Boolean()),
    show_logo: Type.Optional(Type.Boolean()),
    show_path: Type.Optional(Type.Boolean()),
    show_predicted_delivery: Type.Optional(Type.Boolean()),
    show_sms_action: Type.Optional(Type.Boolean()),
    tasks: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
    tracking_page_url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'PatchedTracker' },
)

export type PatchedTracker = Static<typeof PatchedTrackerSchema>

export const PatchedWebhookSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ format: 'uri' })),
    activated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    disable_message: Type.Optional(Type.String({ readOnly: true })),
    disabled_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    document_events: Type.Optional(Type.Boolean()),
    failure_count: Type.Optional(Type.Integer({ readOnly: true })),
    headers: Type.Optional(Type.Record(Type.String(), Type.Any())),
    id: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    name: Type.Optional(Type.String({ maxLength: 100 })),
    notification_emails: Type.Optional(
      Type.Array(Type.String({ format: 'email', maxLength: 254 })),
    ),
    review_events: Type.Optional(Type.Boolean()),
    shared_secret: Type.Optional(Type.String({ maxLength: 40 })),
    signature_events: Type.Optional(Type.Boolean()),
    state: Type.Optional(WebhookStateEnumSchema),
    target: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
    task_events: Type.Optional(Type.Boolean()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    version: Type.Optional(VersionEnumSchema),
  },
  { ref: 'PatchedWebhook' },
)

export type PatchedWebhook = Static<typeof PatchedWebhookSchema>

export const RegistrationAccountSchema = Type.Object(
  {
    country_code: Type.Optional(Type.Union([CountryCodeEnumSchema, BlankEnumSchema])),
    id: Type.String({ format: 'uuid', readOnly: true }),
    language: Type.Optional(LanguageEnumSchema),
    name: Type.String({ maxLength: 100 }),
    timezone: Type.Optional(
      Type.Union([Type.Union([TimezoneEnumSchema, BlankEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    type: Type.Optional(Type.Union([Type21dEnumSchema, BlankEnumSchema])),
    url: Type.String({ format: 'uri', readOnly: true }),
    website: Type.Optional(Type.String({ maxLength: 200 })),
  },
  { ref: 'RegistrationAccount' },
)

export type RegistrationAccount = Static<typeof RegistrationAccountSchema>

export const RegistrationUserSchema = Type.Object(
  {
    email: Type.String({ format: 'email' }),
    id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    password: Type.String({ minLength: 6, maxLength: 100, writeOnly: true }),
    phone: Type.Optional(Type.String({ maxLength: 128 })),
    url: Type.String({ format: 'uri', readOnly: true }),
  },
  { ref: 'RegistrationUser' },
)

export type RegistrationUser = Static<typeof RegistrationUserSchema>

export const RegistrationSchema = Type.Object(
  {
    account: RegistrationAccountSchema,
    token: Type.String({ readOnly: true }),
    user: RegistrationUserSchema,
  },
  { ref: 'Registration' },
)

export type Registration = Static<typeof RegistrationSchema>

export const RenderRequestSchema = Type.Object(
  { task: Type.String({ format: 'uri' }) },
  { ref: 'RenderRequest' },
)

export type RenderRequest = Static<typeof RenderRequestSchema>

export const SignatureDeleteActionSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    signatures: Type.Array(Type.String({ format: 'uri' })),
  },
  { ref: 'SignatureDeleteAction' },
)

export type SignatureDeleteAction = Static<typeof SignatureDeleteActionSchema>

export const TaskAccountChangeSchema = Type.Object(
  { account: Type.String({ format: 'uri' }) },
  { ref: 'TaskAccountChange' },
)

export type TaskAccountChange = Static<typeof TaskAccountChangeSchema>

export const TaskActionSchema = Type.Object(
  {
    location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    notes: Type.Optional(Type.String()),
  },
  { ref: 'TaskAction' },
)

export type TaskAction = Static<typeof TaskActionSchema>

export const TaskAssignSchema = Type.Object(
  {
    assignee: Type.String({ format: 'uri' }),
    location: Type.Optional(Type.Union([LocationSchema, Type.Null()])),
    notes: Type.Optional(Type.String()),
  },
  { ref: 'TaskAssign' },
)

export type TaskAssign = Static<typeof TaskAssignSchema>

export const TaskListReorderRequestSchema = Type.Object(
  {
    account: Type.String({ format: 'uri' }),
    assign_tasks: Type.Array(Type.String({ format: 'uri' })),
    assignee: Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
    reorder_tasks: Type.Array(Type.String({ format: 'uri' })),
  },
  { ref: 'TaskListReorderRequest' },
)

export type TaskListReorderRequest = Static<typeof TaskListReorderRequestSchema>

export const TasksStatesCountSchema = Type.Object(
  {
    accepted: Type.Optional(Type.Integer({ readOnly: true, default: 0 })),
    active: Type.Optional(Type.Integer({ readOnly: true, default: 0 })),
    assigned: Type.Optional(Type.Integer({ readOnly: true, default: 0 })),
    cancelled: Type.Optional(Type.Integer({ readOnly: true, default: 0 })),
    completed: Type.Optional(Type.Integer({ readOnly: true, default: 0 })),
    failed: Type.Optional(Type.Integer({ readOnly: true, default: 0 })),
    transit: Type.Optional(Type.Integer({ readOnly: true, default: 0 })),
    unassigned: Type.Optional(Type.Integer({ readOnly: true, default: 0 })),
  },
  { ref: 'TasksStatesCount' },
)

export type TasksStatesCount = Static<typeof TasksStatesCountSchema>

export const TasksStatesCountResponseSchema = Type.Object(
  { dates: Type.Record(Type.String(), TasksStatesCountSchema, { readOnly: true }) },
  { ref: 'TasksStatesCountResponse' },
)

export type TasksStatesCountResponse = Static<typeof TasksStatesCountResponseSchema>

export const UserActivationSchema = Type.Object(
  {
    password: Type.Optional(Type.String({ writeOnly: true })),
    token: Type.String({ format: 'uuid', writeOnly: true }),
  },
  { ref: 'UserActivation' },
)

export type UserActivation = Static<typeof UserActivationSchema>

export const WorkerTrackSchema = Type.Object(
  {
    end_time: Type.String({ format: 'date-time' }),
    id: Type.String({ readOnly: true }),
    start_time: Type.String({ format: 'date-time' }),
    track: LocationSchema,
    user: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'WorkerTrack',
    description:
      'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
  },
)

export type WorkerTrack = Static<typeof WorkerTrackSchema>

export const TokenAuthSecurityScheme = {
  description: 'Token-based authentication with required prefix "Token"',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
