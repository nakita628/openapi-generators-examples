import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LinkDescriptionSchema = type({
  href: type('string').describe(
    'The complete target URL. To make the related call, combine the method with this link, in [URI template format](https://tools.ietf.org/html/rfc6570). Include the `$`, `(`, and `)` characters for pre-processing. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  ),
  rel: type('string').describe(
    'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
}).describe('A request-related [HATEOAS link](/api/rest/responses/#hateoas-links).')

export type LinkDescription = typeof LinkDescriptionSchema.infer

export const LinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 2'))
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  )

export type LinkDescriptionList = typeof LinkDescriptionListSchema.infer

export const TrackerIdentifierSchema = type({
  transaction_id: type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The PayPal transaction ID.'),
  'tracking_number?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The tracking number for the shipment.'),
  'links?': LinkDescriptionListSchema,
}).describe('The tracking identifiers for a shipment.')

export type TrackerIdentifier = typeof TrackerIdentifierSchema.infer

export const TrackerIdentifierListSchema = type(type(TrackerIdentifierSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe('The batch header.')

export type TrackerIdentifierList = typeof TrackerIdentifierListSchema.infer

export const LinkDescription2Schema = type({
  href: type('string').describe(
    'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  ),
  rel: type('string').describe(
    'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type LinkDescription2 = typeof LinkDescription2Schema.infer

export const DefinitionsLinkDescriptionListSchema = type(type(LinkDescription2Schema).array())
  .and(type('1 <= unknown[] <= 4'))
  .describe(
    'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
  )

export type DefinitionsLinkDescriptionList = typeof DefinitionsLinkDescriptionListSchema.infer

export const ErrorDetails2Schema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': type('string').describe(
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  ),
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
  'links?': DefinitionsLinkDescriptionListSchema,
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails2 = typeof ErrorDetails2Schema.infer

export const ErrorDetailsListSchema = type(ErrorDetails2Schema)
  .array()
  .describe('An array of additional details about the error.')

export type ErrorDetailsList = typeof ErrorDetailsListSchema.infer

export const ErrorDefinitionsLinkDescriptionListSchema = type(LinkDescription2Schema)
  .array()
  .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).')

export type ErrorDefinitionsLinkDescriptionList =
  typeof ErrorDefinitionsLinkDescriptionListSchema.infer

export const ErrorSchema = type({
  name: type('string').describe('The human-readable, unique name of the error.'),
  message: type('string').describe('The message that describes the error.'),
  debug_id: type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'information_link?': type('string').describe(
    'The information link, or URI, that shows detailed information about this error for the developer.',
  ),
  'details?': ErrorDetailsListSchema,
  'links?': ErrorDefinitionsLinkDescriptionListSchema,
}).describe('The error details.')

export type Error = typeof ErrorSchema.infer

export const ErrorListSchema = type(type(ErrorSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe('An array of error responses.')

export type ErrorList = typeof ErrorListSchema.infer

export const BatchTrackerCollectionDefinitionsLinkDescriptionListSchema = type(
  type(LinkDescriptionSchema).array(),
)
  .and(type('unknown[] == 1'))
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  )

export type BatchTrackerCollectionDefinitionsLinkDescriptionList =
  typeof BatchTrackerCollectionDefinitionsLinkDescriptionListSchema.infer

export const BatchTrackerCollectionSchema = type({
  'tracker_identifiers?': TrackerIdentifierListSchema,
  'errors?': ErrorListSchema,
  'links?': BatchTrackerCollectionDefinitionsLinkDescriptionListSchema,
}).describe('The add tracking information for multiple PayPal transactions response details.')

export type BatchTrackerCollection = typeof BatchTrackerCollectionSchema.infer

export const CarrierSchema = type
  .enumerated(
    '2EBOX',
    '360LION',
    '3JMSLOGISTICS',
    '4_72',
    '6LS',
    'A1POST',
    'AAA_COOPER',
    'ABCUSTOM',
    'ABXEXPRESS_MY',
    'ACOMMMERCE',
    'ACSWORLDWIDE',
    'ACS_GR',
    'ADERONLINE',
    'ADICIONAL',
    'ADSONE',
    'ADUIEPYLE',
    'AERONET',
    'AEX',
    'AFLLOG_FTP',
    'AGILITY',
    'AIRMEE_WEBHOOK',
    'AIR_CANADA_GLOBAL',
    'ALFATREX',
    'ALLIEDEXPRESS',
    'ALLJOY',
    'ALPHAFAST',
    'ALWAYS_EXPRESS',
    'AMAZON',
    'AMAZON_FBA_SWISHIP',
    'AMAZON_SHIP_MCF',
    'AMSTAN',
    'AMS_GRP',
    'ANDREANI',
    'ANICAM_BOX',
    'ANJUN',
    'ANSERX',
    'AN_POST',
    'AO_COURIER',
    'AO_DEUTSCHLAND',
    'APC_OVERNIGHT',
    'APC_OVERNIGHT_CONNUM',
    'APG',
    'APRISAEXPRESS',
    'AQUILINE',
    'ARAMEX',
    'ARAMEX_AU',
    'ARCO_SPEDIZIONI',
    'ARE_EMIRATES_POST',
    'ARG_OCA',
    'ARK_LOGISTICS',
    'ASE',
    'ASENDIA_HK',
    'ASENDIA_UK',
    'ASENDIA_USA',
    'ASIGNA',
    'AUPOST_CN',
    'AUSTRIAN_POST_EXPRESS',
    'AUS_STARTRACK',
    'AUS_TOLL',
    'AU_AUSTRIAN_POST',
    'AU_AU_POST',
    'AU_TNT',
    'AVERITT',
    'BEL_DHL',
    'BEL_RS',
    'BESTWAYPARCEL',
    'BE_BPOST',
    'BE_KIALA',
    'BG_BULGARIAN_POST',
    'BH_POSTA',
    'BH_WORLDWIDE',
    'BIRDSYSTEM',
    'BJSHOMEDELIVERY',
    'BLINKLASTMILE',
    'BLR_BELPOST',
    'BLUECARE',
    'BLUESTAR',
    'BLUEX',
    'BNEED',
    'BOMBINOEXP',
    'BOND',
    'BONDSCOURIERS',
    'BORDEREXPRESS',
    'BOX_BERRY',
    'BPOST_INT',
    'BRA_CORREIOS',
    'BRING',
    'BROUWER_TRANSPORT',
    'BRT_IT',
    'BRT_IT_PARCELID',
    'BRT_IT_SENDER_REF',
    'BUDBEE_WEBHOOK',
    'BUYLOGIC',
    'B_TWO_C_EUROPE',
    'CAE_DELIVERS',
    'CAINIAO',
    'CARIBOU',
    'CARRIERS',
    'CARRY_FLAP',
    'CA_CANADA_POST',
    'CA_CANPAR',
    'CA_GREYHOUND',
    'CA_PUROLATOR',
    'CBL_LOGISTICA',
    'CDEK',
    'CDEK_TR',
    'CELERITAS',
    'CELLO_SQUARE',
    'CESKA_CZ',
    'CEVA',
    'CFL_LOGISTICS',
    'CGS_EXPRESS',
    'CHAMPION_LOGISTICS',
    'CHITCHATS',
    'CHOIR_EXP',
    'CHROBINSON',
    'CHRONOPOST_FR',
    'CHUKOU1',
    'CH_SWISS_POST_PRIORITY',
    'CITYLINK_MY',
    'CJPACKET',
    'CJ_CENTURY',
    'CJ_GLS',
    'CJ_HK_INTERNATIONAL',
    'CJ_INT_MY',
    'CJ_KR',
    'CJ_LOGISTICS',
    'CJ_TH',
    'CLEVY_LINKS',
    'CLE_LOGISTICS',
    'CLOUDWISH_ASIA',
    'CNDEXPRESS',
    'CNEXPS',
    'CNWANGTONG',
    'CN_17POST',
    'CN_BESTEXPRESS',
    'CN_BOXC',
    'CN_CHINA_POST_EMS',
    'CN_DPEX',
    'CN_EMS',
    'CN_EQUICK',
    'CN_JCEX',
    'CN_PAYPAL_PACKAGE',
    'CN_POST56',
    'CN_SF_EXPRESS',
    'CN_STO',
    'CN_WEDO',
    'CN_WISHPOST',
    'CN_YUNDA',
    'COLIS_PRIVE',
    'COLLECTCO',
    'COLLIVERY',
    'COMET_TECH',
    'CONTINENTAL',
    'CON_WAY',
    'COORDINADORA',
    'COPA_COURIER',
    'COPE',
    'CORPORATECOURIERS_WEBHOOK',
    'CORREOS_DE_MEXICO',
    'CORREOS_ES',
    'CORREOS_EXPRESS',
    'CORREO_UY',
    'COSTMETICSNOW',
    'COURANT_PLUS',
    'COUREX',
    'COURIERS_PLEASE',
    'CPACKET',
    'CPEX',
    'CROSHOT',
    'CSE',
    'CTC_EXPRESS',
    'CUBYN',
    'CUCKOOEXPRESS',
    'CYPRUS_POST_CYP',
    'DAIGLOBALTRACK',
    'DAJIN',
    'DANSKE_FRAGT',
    'DAWN_WING',
    'DAYTON_FREIGHT',
    'DBSCHENKER_B2B',
    'DBSCHENKER_SE',
    'DBSCHENKER_SV',
    'DDEXPRESS',
    'DEALERSEND',
    'DELIVERYONTIME',
    'DELNEXT',
    'DELTEC_UK',
    'DEMANDSHIP',
    'DESCARTES',
    'DESIGNERTRANSPORT_WEBHOOK',
    'DESTINY',
    'DEX_I',
    'DE_ASENDIA',
    'DE_DEUTSCHE',
    'DE_DEUTSCHE_POST_DHL_WITHIN_EUROPE_TRACKNET',
    'DE_DHL_EXPRESS',
    'DE_DPD_DELISTRACK',
    'DE_GLS',
    'DHL',
    'DHL_ACTIVE_TRACING',
    'DHL_AU',
    'DHL_BENELUX',
    'DHL_ECOMERCE_ASA',
    'DHL_ES',
    'DHL_FR',
    'DHL_FREIGHT',
    'DHL_GLOBAL_MAIL_ASIA',
    'DHL_HK',
    'DHL_JP',
    'DHL_PARCEL_ES',
    'DHL_PARCEL_NL',
    'DHL_PARCEL_RU',
    'DHL_PL',
    'DHL_REFR',
    'DHL_SG',
    'DHL_SUPPLY_CHAIN',
    'DHL_UK',
    'DIAMOND_EUROGISTICS',
    'DICOM',
    'DIDADI',
    'DIMERCO',
    'DIRECTCOURIERS',
    'DIRECTLOG',
    'DIRECTPARCELS',
    'DMM_NETWORK',
    'DMS_MATRIX',
    'DOBROPOST',
    'DOORA',
    'DOORDASH_WEBHOOK',
    'DPD',
    'DPD_DELISTRACK',
    'DPD_FR',
    'DPD_HGRY',
    'DPD_HK',
    'DPD_IR',
    'DPD_LOCAL',
    'DPD_LOCAL_REF',
    'DPD_POLAND',
    'DPD_RO',
    'DPD_RU',
    'DPEX',
    'DPE_EXPRESS',
    'DPE_SOUTH_AFRC',
    'DSV',
    'DTDC_AU',
    'DTDC_EXPRESS',
    'DTDC_IN',
    'DTD_EXPR',
    'DX_SFTP',
    'DYLT',
    'DYNALOGIC',
    'EASY_MAIL',
    'ECEXPRESS',
    'ECHO',
    'ECMS',
    'ECOSCOOTING',
    'EFEX',
    'EFS',
    'EKART',
    'ELIAN_POST',
    'EMPS_CN',
    'ENDEAVOUR_DELIVERY',
    'ENVIALIA_REFERENCE',
    'EPARCEL_KR',
    'EPST_GLBL',
    'EP_BOX',
    'ESHIPPING',
    'ESP_ASM',
    'ESP_ENVIALIA',
    'ESP_MRW',
    'ESP_NACEX',
    'ESP_PACKLINK',
    'ESP_REDUR',
    'ETOMARS',
    'ETOTAL',
    'ETS_EXPRESS',
    'EU_FLEET_SOLUTIONS',
    'EU_IMX',
    'EXPRESSSALE',
    'FARGOOD',
    'FAR_INTERNATIONAL',
    'FASTRACK',
    'FASTRK_SERV',
    'FASTWAY_IR',
    'FASTWAY_NZ',
    'FDSEXPRESS',
    'FEDEX',
    'FEDEX_CROSSBORDER',
    'FEDEX_FR',
    'FEDEX_INTL_MLSERV',
    'FEDEX_POLAND',
    'FEDEX_UK',
    'FETCHR_WEBHOOK',
    'FIEGE',
    'FIEGE_NL',
    'FIRSTMILE',
    'FLASHEXPRESS',
    'FMX',
    'FONSEN',
    'FORRUN',
    'FREIGHTQUOTE',
    'FRETERAPIDO',
    'FR_BERT',
    'FR_COLIS',
    'FR_EXAPAQ',
    'FR_GEODIS',
    'FR_GLS',
    'FULFILLA',
    'FULFILLME',
    'FURDECO',
    'GAC',
    'GANGBAO',
    'GBA',
    'GBS_BROKER',
    'GB_APC',
    'GB_ARROW',
    'GB_NORSK',
    'GB_PANTHER',
    'GB_TUFFNELLS',
    'GEIS',
    'GEL_EXPRESS',
    'GEMWORLDWIDE',
    'GENERAL_OVERNIGHT',
    'GENIKI_GR',
    'GEODIS_ESPACE',
    'GESWL',
    'GIAO_HANG',
    'GIO_EXPRESS',
    'GLOBALTRANZ',
    'GLOBAL_ABF',
    'GLOBAL_ESTES',
    'GLOBAL_EXPRESS',
    'GLOBAL_IPARCEL',
    'GLOBAL_TNT',
    'GLOBAVEND',
    'GLS_CROTIA',
    'GLS_CZ',
    'GLS_IT',
    'GLS_ITALY',
    'GLS_SLOV',
    'GLS_SLOVEN',
    'GOGLOBALPOST',
    'GOJEK',
    'GRAB_WEBHOOK',
    'GRUPO',
    'GR_ELTA',
    'GSI_EXPRESS',
    'GSO',
    'HAPPY2POINT',
    'HCT_LOGISTICS',
    'HDB',
    'HDB_BOX',
    'HELLMANN',
    'HELTHJEM',
    'HEPPNER',
    'HEPPNER_FR',
    'HERMES',
    'HERMES_2MANN_HANDLING',
    'HERMES_DE',
    'HH_EXP',
    'HIPSHIPPER',
    'HKD',
    'HK_FLYT_EXPRESS',
    'HK_FOUR_PX_EXPRESS',
    'HK_POST',
    'HK_TGX',
    'HOLISOL',
    'HOME_DELIVERY_SOLUTIONS',
    'HOUNDEXPRESS',
    'HRPARCEL',
    'HRV_HRVATSKA',
    'HUAHAN_EXPRESS',
    'HUNTER_EXPRESS',
    'HUODULL',
    'HX_EXPRESS',
    'IBEONE',
    'ICUMULUS',
    'IDEXPRESS',
    'IDN_JNE',
    'IDN_LION_PARCEL',
    'IDN_PANDU',
    'IML',
    'INDOPAKET',
    'IND_BLUEDART',
    'IND_DELHIVERY',
    'IND_DELIVREE',
    'IND_DOTZOT',
    'IND_ECOM',
    'IND_FIRSTFLIGHT',
    'IND_GATI',
    'IND_GOJAVAS',
    'IND_PROFESSIONAL_COURIERS',
    'IND_SAFEEXPRESS',
    'IND_XPRESSBEES',
    'INPOST_PACZKOMATY',
    'INTEGRA2_FTP',
    'INTELIPOST',
    'INTEL_VALLEY',
    'INTERPARCEL_AU',
    'INTERPARCEL_NZ',
    'INTERPARCEL_UK',
    'INTEXPRESS',
    'ISRAEL_POST',
    'ISR_POST_DOMESTIC',
    'IT_DHL_ECOMMERCE',
    'IT_FERCAM',
    'IT_NEXIVE',
    'IT_POSTE_ITALIA',
    'IT_TNT',
    'IVOY_WEBHOOK',
    'I_DIKA',
    'JANCO',
    'JANIO',
    'JERSEY_POST',
    'JET_SHIP',
    'JINDOUYUN',
    'JINSUNG',
    'JOCOM',
    'JOOM_LOGIS',
    'JOYING_BOX',
    'JPN_JAPAN_POST',
    'JPN_SAGAWA',
    'JP_KURO_NEKO_YAMATO_UNYUU',
    'JS_EXPRESS',
    'JTEXPRESS',
    'JTEXPRESS_VN',
    'JX',
    'J_NET',
    'K1_EXPRESS',
    'KANGAROO_MY',
    'KEC',
    'KERRYTJ',
    'KERRYTTC_VN',
    'KERRY_ECOMMERCE',
    'KGMHUB',
    'KHM_CAMBODIA_POST',
    'KOR_ECARGO',
    'KPOST',
    'KR_KOREA_POST',
    'KUEHNE',
    'KURASI',
    'KWE_GLOBAL',
    'KWT',
    'KYUNGDONG_PARCEL',
    'KY_EXPRESS',
    'LALAMOVE',
    'LANDMARK_GLOBAL',
    'LANDMARK_GLOBAL_REFERENCE',
    'LATVIJAS_PASTS',
    'LA_POSTE_SUIVI',
    'LBCEXPRESS_FTP',
    'LEADER',
    'LEGION_EXPRESS',
    'LEXSHIP',
    'LHT_EXPRESS',
    'LICCARDI_EXPRESS',
    'LIEFERY',
    'LINE',
    'LINKBRIDGE',
    'LOCUS_WEBHOOK',
    'LOGISTERS',
    'LOGISTICSWORLDWIDE_HK',
    'LOGISTIKA',
    'LOGISTYX_TRANSGROUP',
    'LONESTAR',
    'LOOMIS_EXPRESS',
    'LOTTE',
    'LTIANEXP',
    'LTL',
    'LTU_LIETUVOS',
    'MAGYAR_HU',
    'MAILAMERICAS',
    'MAILPLUS_JPN',
    'MAIL_PLUS',
    'MAINFREIGHT',
    'MAINWAY',
    'MATDESPATCH',
    'MATKAHUOLTO',
    'MBW',
    'MEX_AEROFLASH',
    'MEX_ESTAFETA',
    'MEX_REDPACK',
    'MEX_SENDA',
    'MGLOBAL',
    'MIKROPAKKET',
    'MIKROPAKKET_BE',
    'MILKMAN',
    'MORE_LINK',
    'MORNING_EXPRESS',
    'MRW_FTP',
    'MXE',
    'MX_CARGO',
    'MYHERMES',
    'MYS_AIRPAK',
    'MYS_EMS',
    'MYS_GDEX',
    'MYS_MYPOST_ONLINE',
    'MYS_MYS_POST',
    'MYS_SKYNET',
    'M_XPRESS',
    'NACEX',
    'NACEX_ES',
    'NANJINGWOYUAN',
    'NATIONAL_SAMEDAY',
    'NATIONEX',
    'NATIONWIDE_MY',
    'NEWAY',
    'NEWEGGEXPRESS',
    'NEWGISTICS',
    'NEWZEALAND_COURIERS',
    'NG_COURIERPLUS',
    'NHANS_SOLUTIONS',
    'NIM_EXPRESS',
    'NINJAVAN_MY',
    'NINJAVAN_SG',
    'NINJAVAN_THAI',
    'NINJAVAN_WB',
    'NIPOST_NG',
    'NLD_DHL',
    'NLD_GLS',
    'NLD_POSTNL',
    'NLD_TRANSMISSION',
    'NOVA_POSHTA',
    'NOVA_POSHTA_INT',
    'NOX_NACHTEXPRESS',
    'NOX_NIGHT_TIME_EXPRESS',
    'NTLOGISTICS_VN',
    'NZ_COURIER_POST',
    'NZ_NZ_POST',
    'OCS',
    'OCS_WORLDWIDE',
    'OKAYPARCEL',
    'OMNIPARCEL',
    'OMNIVA',
    'ONECLICK',
    'ONEWORLDEXPRESS',
    'ORANGE_DS',
    'OSM_WORLDWIDE',
    'OVERSE_EXP',
    'P2P_TRC',
    'PAACK_WEBHOOK',
    'PADTF',
    'PAGO',
    'PALEXPRESS',
    'PALLETWAYS',
    'PALLET_NETWORK',
    'PANTHER_REFERENCE',
    'PAN_ASIA',
    'PAPERFLY',
    'PAPER_EXPRESS',
    'PAQUETEXPRESS',
    'PARCEL2GO',
    'PARCELINKLOGISTICS',
    'PARCELLED_IN',
    'PARCELONE',
    'PARCELPAL_WEBHOOK',
    'PARCELPOINT',
    'PARCELPOST_SG',
    'PARCEL_2_POST',
    'PARKNPARCEL',
    'PCFCORP',
    'PFCEXPRESS',
    'PFLOGISTICS',
    'PHL_AIR21',
    'PHL_AIRSPEED',
    'PHL_JAMEXPRESS',
    'PICKRR',
    'PICKUP',
    'PICKUPP_MYS',
    'PICKUPP_SGP',
    'PILOT_FREIGHT',
    'PIL_LOGISTICS',
    'PITNEY_BOWES',
    'PITTOHIO',
    'PIXSELL',
    'PLANZER',
    'PLUS_LOG_UK',
    'PL_POCZTA_POLSKA',
    'POL_SIODEMKA',
    'PONY_EXPRESS',
    'POSTA_PLUS',
    'POSTA_RO',
    'POSTA_UKR',
    'POSTEN_NORGE',
    'POSTI',
    'POSTNL_INTL_3S',
    'POSTNL_INT_3_S',
    'POSTNORD_LOGISTICS',
    'POSTNORD_LOGISTICS_DK',
    'POSTUR_IS',
    'POST_SERBIA',
    'POST_SLOVENIA',
    'PRESIDENT_TRANS',
    'PRESSIODE',
    'PRIMAMULTICIPTA',
    'PROMEDDELIVERY',
    'PRT_CHRONOPOST',
    'PRT_CTT',
    'PRT_INT_SEUR',
    'PRT_SEUR',
    'PTS',
    'PTT_POST',
    'QUANTIUM',
    'QWINTRY',
    'RABEN_GROUP',
    'RAF_PH',
    'RAIDEREX',
    'RAM',
    'RCL',
    'RINCOS',
    'RL_US',
    'ROADBULL',
    'ROADRUNNER_FREIGHT',
    'ROCKET_PARCEL',
    'ROUTIFIC_WEBHOOK',
    'ROYAL_MAIL',
    'RPD2MAN',
    'RPX',
    'RPXLOGISTICS',
    'RPX_ID',
    'RUSSIAN_POST',
    'RUSTON',
    'RZYEXPRESS',
    'SAIA_FREIGHT',
    'SAILPOST',
    'SAP_EXPRESS',
    'SAU_SAUDI_POST',
    'SCUDEX_EXPRESS',
    'SDA_IT',
    'SDH_SCM',
    'SEFL',
    'SEINO',
    'SEKOLOGISTICS',
    'SEKO_SFTP',
    'SENDING',
    'SENDIT',
    'SENDLE',
    'SEUR_ES',
    'SEUR_SP_API',
    'SFB2C',
    'SFCSERVICE',
    'SFC_LOGISTICS',
    'SFPLUS_WEBHOOK',
    'SF_EX',
    'SG_DETRACK',
    'SG_QXPRESS',
    'SG_SG_POST',
    'SG_SPEEDPOST',
    'SG_TAQBIN',
    'SHENZHEN',
    'SHIPENTEGRA',
    'SHIPPIT',
    'SHIPTER',
    'SHIPTOR',
    'SHIP_GATE',
    'SHIP_IT_ASIA',
    'SHOPFANS',
    'SHREENANDANCOURIER',
    'SHREETIRUPATI',
    'SHREE_ANJANI_COURIER',
    'SHREE_MARUTI',
    'SIMPLYPOST',
    'SINOTRANS',
    'SIN_GLBL',
    'SKYBOX',
    'SKYNET_UAE',
    'SKYNET_UK',
    'SKYNET_WORLDWIDE',
    'SKYNET_ZA',
    'SKY_POSTAL',
    'SK_POSTA',
    'SMG_EXPRESS',
    'SMOOTH',
    'SMSA_EXPRESS',
    'SONICTL',
    'SOUTH_AFRICAN_POST_OFFICE',
    'SPEEDCOURIERS_GR',
    'SPEEDEE',
    'SPEEDEXCOURIER',
    'SPOTON',
    'SPRING_GDS',
    'SRE_KOREA',
    'STALLIONEXPRESS',
    'STARKEN',
    'STAR_TRACK_EXPRESS',
    'STAR_TRACK_NEXT_FLIGHT',
    'STEPFORWARDFS',
    'STONE3PL',
    'STRECK_TRANSPORT',
    'SUTTON',
    'SWE_POSTNORD',
    'SWISHIP_DE',
    'SWISS_POST_FTP',
    'SYPOST',
    'SZENDEX',
    'TAQBIN_HK',
    'TAQBIN_MY',
    'TARRIVE',
    'TAZMANIAN_FREIGHT',
    'TCK_EXPRESS',
    'TCS',
    'TFM',
    'TFORCE_FINALMILE',
    'THABIT_LOGISTICS',
    'THA_DYNAMIC_LOGISTICS',
    'THA_KERRY',
    'THA_THAILAND_POST',
    'THECOURIERGUY',
    'THEDELIVERYGROUP',
    'THENILE_WEBHOOK',
    'TIGFREIGHT',
    'TIKI_ID',
    'TIPSA',
    'TNT',
    'TNT_CLICK_IT',
    'TNT_FR',
    'TNT_NL',
    'TNT_REFR',
    'TNT_UK',
    'TNT_UK_REFR',
    'TOLL',
    'TOLL_NZ',
    'TOLOS',
    'TOPHATTEREXPRESS',
    'TOPYOU',
    'TOTAL_EXPRESS',
    'TOURLINE',
    'TRACKON',
    'TRANS_KARGO',
    'TRUMPCARD',
    'TRUNKRS_WEBHOOK',
    'TUFFNELLS_REFERENCE',
    'TWO_GO',
    'TW_TAIWAN_POST',
    'UBI_LOGISTICS',
    'UC_EXPRE',
    'UDS',
    'UK_COLLECTPLUS',
    'UK_DPD',
    'UK_NIGHTLINE',
    'UK_PARCELFORCE',
    'UK_UK_MAIL',
    'UK_XDP',
    'UK_YODEL',
    'UPS',
    'UPS_FREIGHT',
    'UPS_MAIL_INNOVATIONS',
    'UPS_REFERENCE',
    'USF_REDDAWAY',
    'USHIP',
    'USPS',
    'US_GLOBEGISTICS',
    'US_LASERSHIP',
    'US_OLD_DOMINION',
    'US_ONTRAC',
    'US_YRC',
    'VAMOX',
    'VENIPAK',
    'VIAEUROPE',
    'VIA_EXPRESS',
    'VIRTRANSPORT',
    'VIWO',
    'VNM_VIETNAM_POST',
    'VNM_VIETTELPOST',
    'WAHANA_ID',
    'WANBEXPRESS',
    'WEASHIP',
    'WEPOST',
    'WESTBANK_COURIER',
    'WESTGATE_GL',
    'WHISTL',
    'WINIT',
    'WISELOADS',
    'WISE_EXPRESS',
    'WIZMO',
    'WMG',
    'WNDIRECT',
    'WYNGS',
    'XDE_WEBHOOK',
    'XDP_UK_REFERENCE',
    'XL_EXPRESS',
    'XPERT_DELIVERY',
    'XPOST',
    'XPO_LOGISTICS',
    'XPRESSEN_DK',
    'XQ_EXPRESS',
    'YAKIT',
    'YANWEN',
    'YDH_EXPRESS',
    'YINGNUO_LOGISTICS',
    'YODEL_DIR',
    'YODEL_INTNL',
    'YTO',
    'YUNEXPRESS',
    'YURTICI_KARGO',
    'YUSEN',
    'ZAJIL_EXPRESS',
    'ZA_COURIERIT',
    'ZA_FASTWAY',
    'ZA_SPECIALISED_FREIGHT',
    'ZEEK_2_DOOR',
    'ZELERIS',
    'ZEPTO_EXPRESS',
    'ZES_EXPRESS',
    'ZIINGFINALMILE',
    'ZINC',
    'ZJS_EXPRESS',
    'ZTO_EXPRESS',
    'ZYLLEM',
  )
  .describe(
    'The carrier for the shipment. Carrier information is required when tracking_number is provided. Some carriers have a global version as well as local subsidiaries. The subsidiaries are repeated over many countries and might also have an entry in the global list. Choose the carrier for your country. If the carrier is not available for your country, choose the global version of the carrier. If your carrier name is not in the list, set `carrier` to `OTHER` and set carrier name in `carrier_name_other`. For allowed values, see <a href="/docs/tracking/reference/carriers/">Carriers</a>.',
  )

export type Carrier = typeof CarrierSchema.infer

export const DateNoTimeSchema = type('string')
  .and(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
  .describe(
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
  )

export type DateNoTime = typeof DateNoTimeSchema.infer

export const DateTimeSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  )

export type DateTime = typeof DateTimeSchema.infer

export const DefinitionsTrackerIdentifierListSchema = type(type(TrackerIdentifierSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe('An array of tracking IDs.')

export type DefinitionsTrackerIdentifierList = typeof DefinitionsTrackerIdentifierListSchema.infer

export const ErrorLocationSchema = type("'body' | 'path' | 'query'").describe(
  'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
)

export type ErrorLocation = typeof ErrorLocationSchema.infer

export const ErrorDetailsSchema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': ErrorLocationSchema,
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ErrorLinkDescriptionSchema = type({
  href: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'").describe(
    'The HTTP method required to make the related call.',
  ),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type ErrorLinkDescription = typeof ErrorLinkDescriptionSchema.infer

export const Error400Schema = type({
  'name?': "'INVALID_REQUEST'",
  'message?': "'Request is not well-formed, syntactically incorrect, or violates schema.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('Request is not well-formed, syntactically incorrect, or violates schema.')

export type Error400 = typeof Error400Schema.infer

export const Error401Schema = type({
  'name?': "'AUTHENTICATION_FAILURE'",
  'message?':
    "'Authentication failed due to missing authorization header, or invalid authentication credentials.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
)

export type Error401 = typeof Error401Schema.infer

export const Error403Schema = type({
  'name?': "'NOT_AUTHORIZED'",
  'message?': "'Authorization failed due to insufficient permissions.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The client is not authorized to access this resource, although it may have valid credentials. ',
)

export type Error403 = typeof Error403Schema.infer

export const Error404Schema = type({
  'name?': "'RESOURCE_NOT_FOUND'",
  'message?': "'The specified resource does not exist.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
)

export type Error404 = typeof Error404Schema.infer

export const Error409Schema = type({
  'name?': "'RESOURCE_CONFLICT'",
  'message?': "'The server has detected a conflict while processing this request.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('The server has detected a conflict while processing this request.')

export type Error409 = typeof Error409Schema.infer

export const Error415Schema = type({
  'name?': "'UNSUPPORTED_MEDIA_TYPE'",
  'message?': type.enumerated("The server does not support the request payload's media type."),
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe("The server does not support the request payload's media type.")

export type Error415 = typeof Error415Schema.infer

export const Error422Schema = type({
  'name?': "'UNPROCESSABLE_ENTITY'",
  'message?':
    "'The requested action could not be performed, semantically incorrect, or failed business validation.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
)

export type Error422 = typeof Error422Schema.infer

export const Error500Schema = type({
  'name?': "'INTERNAL_SERVER_ERROR'",
  'message?': "'An internal server error occurred.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
)

export type Error500 = typeof Error500Schema.infer

export const Error503Schema = type({
  'name?': "'SERVICE_UNAVAILABLE'",
  'message?': "'Service Unavailable.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
)

export type Error503 = typeof Error503Schema.infer

export const TrackingNumberTypeSchema = type(
  "'CARRIER_PROVIDED' | 'E2E_PARTNER_PROVIDED'",
).describe('The tracking number type.')

export type TrackingNumberType = typeof TrackingNumberTypeSchema.infer

export const TrackingStatusSchema = type
  .enumerated(
    'CANCELLED',
    'DELIVERED',
    'LOCAL_PICKUP',
    'ON_HOLD',
    'SHIPPED',
    'SHIPMENT_CREATED',
    'DROPPED_OFF',
    'IN_TRANSIT',
    'RETURNED',
    'LABEL_PRINTED',
    'ERROR',
    'UNCONFIRMED',
    'PICKUP_FAILED',
    'DELIVERY_DELAYED',
    'DELIVERY_SCHEDULED',
    'DELIVERY_FAILED',
    'INRETURN',
    'IN_PROCESS',
    'NEW',
    'VOID',
    'PROCESSED',
    'NOT_SHIPPED',
    'COMPLETED',
  )
  .describe(
    'The status of the item shipment. For allowed values, see <a href="/docs/tracking/reference/shipping-status/">Shipping Statuses</a>.',
  )

export type TrackingStatus = typeof TrackingStatusSchema.infer

export const TrackerSchema = type({
  transaction_id: type('string')
    .and(/^[a-zA-Z0-9]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The PayPal transaction ID.'),
  'tracking_number?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The tracking number for the shipment. Carrier information, `carrier` is required if tracking_number is provided.',
    ),
  'tracking_number_type?': TrackingNumberTypeSchema.describe('The type of tracking number.'),
  status: TrackingStatusSchema,
  'shipment_date?': DateNoTimeSchema.describe(
    'The date when the shipment occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'carrier?': CarrierSchema,
  'carrier_name_other?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER.',
    ),
  'postage_payment_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The postage payment ID.'),
  'notify_buyer?': type('boolean').describe(
    'If true , sends an email notification to the buyer of the PayPal transaction. The email contains the tracking information that was uploaded through the API.',
  ),
  'quantity?': type('number.integer >= 1 & number.integer <= 22').describe(
    'The quantity of items shipped.',
  ),
  'tracking_number_validated?': type('boolean').describe(
    'Indicates whether the carrier validated the tracking number.',
  ),
  'last_updated_time?': DateTimeSchema.describe(
    'The date and time when the tracking information was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'shipment_direction?': type("'FORWARD' | 'RETURN'").describe(
    'To denote whether the shipment is sent forward to the receiver or returned back.',
  ),
  'shipment_uploader?': type("'MERCHANT' | 'CONSUMER' | 'PARTNER'").describe(
    'To denote which party uploaded the shipment tracking info.',
  ),
  'account_id?': type('string')
    .and(/^[2-9A-HJ-NP-Z]{13}$/)
    .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
    .describe('Encrypted PayPal Account ID of the buyer or seller.'),
  'tracking_url?': type('string.url')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('Tracking Link of the shipment.'),
  'links?': LinkDescriptionListSchema,
}).describe('The tracking information for a shipment.')

export type Tracker = typeof TrackerSchema.infer

export const TrackerListSchema = type(type(TrackerSchema).array())
  .and(type('1 <= unknown[] <= 20'))
  .describe('An array of tracking information for shipments.')

export type TrackerList = typeof TrackerListSchema.infer

export const TrackerCollectionSchema = type({
  'trackers?': TrackerListSchema,
  'links?': LinkDescriptionListSchema,
}).describe('The add tracking information for one or more transactions response details.')

export type TrackerCollection = typeof TrackerCollectionSchema.infer

export const TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema = type(
  type(LinkDescriptionSchema).array(),
)
  .and(type('unknown[] == 1'))
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  )

export type TrackerIdentifierCollectionDefinitionsLinkDescriptionList =
  typeof TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema.infer

export const TrackerIdentifierCollectionSchema = type({
  'tracker_identifiers?': DefinitionsTrackerIdentifierListSchema,
  'links?': TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema,
}).describe('The add tracking information for a PayPal transaction response details.')

export type TrackerIdentifierCollection = typeof TrackerIdentifierCollectionSchema.infer

export const TransactionIdParamsSchema = type('string')
export const TrackingNumberParamsSchema = type('string')
export const AccountIdParamsSchema = type('string')
  .and(/^[2-9A-HJ-NP-Z]{13}$/)
  .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
export const IdParamsSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/shipping/trackers/readwrite':
          'Create or update tracking information',
        'https://uri.paypal.com/services/shipping/trackers/read': 'Retrieve tracking information',
      },
    },
  },
}

export const TrackerCollectionRequestBody = {
  content: { 'application/json': { schema: TrackerCollectionSchema } },
}

export const postV1ShippingTrackersBatchHandler = defineHandler({
  json: { '~standard': TrackerCollectionSchema['~standard'] },
  response: { '~standard': BatchTrackerCollectionSchema['~standard'] },
})

export const getV1ShippingTrackersHandler = defineHandler({
  query: {
    '~standard': type({
      transaction_id: 'string',
      'tracking_number?': 'string',
      'account_id?': type('string')
        .and(/^[2-9A-HJ-NP-Z]{13}$/)
        .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
    })['~standard'],
  },
  response: { '~standard': TrackerSchema['~standard'] },
})

export const postV1ShippingTrackersHandler = defineHandler({
  json: { '~standard': TrackerCollectionSchema['~standard'] },
  response: { '~standard': TrackerIdentifierCollectionSchema['~standard'] },
})

export const getV1ShippingTrackersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'account_id?': type('string')
        .and(/^[2-9A-HJ-NP-Z]{13}$/)
        .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
    })['~standard'],
  },
  response: { '~standard': TrackerSchema['~standard'] },
})

export const putV1ShippingTrackersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  json: { '~standard': TrackerSchema['~standard'] },
})
