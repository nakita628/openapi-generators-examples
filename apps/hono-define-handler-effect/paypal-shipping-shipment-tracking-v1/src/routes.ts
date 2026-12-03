import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const LinkDescriptionSchema = Schema.Struct({
  href: Schema.String.annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this link, in [URI template format](https://tools.ietf.org/html/rfc6570). Include the `$`, `(`, and `)` characters for pre-processing. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals([
      'GET',
      'POST',
      'PUT',
      'DELETE',
      'HEAD',
      'CONNECT',
      'OPTIONS',
      'PATCH',
    ]).annotate({ description: 'The HTTP method required to make the related call.' }),
  ),
}).annotate({
  description: 'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links).',
})

export type LinkDescription = Schema.Schema.Type<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(2))
  .annotate({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })

export type LinkDescriptionList = Schema.Schema.Type<typeof LinkDescriptionListSchema>

export const TrackerIdentifierSchema = Schema.Struct({
  transaction_id: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9]*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'The PayPal transaction ID.' }),
  tracking_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'The tracking number for the shipment.' }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'The tracking identifiers for a shipment.' })

export type TrackerIdentifier = Schema.Schema.Type<typeof TrackerIdentifierSchema>

export const TrackerIdentifierListSchema = Schema.Array(TrackerIdentifierSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(100))
  .annotate({ description: 'The batch header.' })

export type TrackerIdentifierList = Schema.Schema.Type<typeof TrackerIdentifierListSchema>

export const LinkDescription2Schema = Schema.Struct({
  href: Schema.String.annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals([
      'GET',
      'POST',
      'PUT',
      'DELETE',
      'HEAD',
      'CONNECT',
      'OPTIONS',
      'PATCH',
    ]).annotate({ description: 'The HTTP method required to make the related call.' }),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type LinkDescription2 = Schema.Schema.Type<typeof LinkDescription2Schema>

export const DefinitionsLinkDescriptionListSchema = Schema.Array(LinkDescription2Schema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(4))
  .annotate({
    description:
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
    readOnly: true,
  })

export type DefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof DefinitionsLinkDescriptionListSchema
>

export const ErrorDetails2Schema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the field that caused the error.' }),
  ),
  location: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('body'))).annotate({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  }),
  issue: Schema.String.annotate({
    description: 'The unique, fine-grained application-level error code.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    }),
  ),
  links: Schema.optionalKey(DefinitionsLinkDescriptionListSchema),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails2 = Schema.Schema.Type<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = Schema.Array(ErrorDetails2Schema).annotate({
  description: 'An array of additional details about the error.',
})

export type ErrorDetailsList = Schema.Schema.Type<typeof ErrorDetailsListSchema>

export const ErrorDefinitionsLinkDescriptionListSchema = Schema.Array(
  LinkDescription2Schema,
).annotate({
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export type ErrorDefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof ErrorDefinitionsLinkDescriptionListSchema
>

export const ErrorSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The human-readable, unique name of the error.' }),
  message: Schema.String.annotate({ description: 'The message that describes the error.' }),
  debug_id: Schema.String.annotate({
    description: 'The PayPal internal ID. Used for correlation purposes.',
  }),
  information_link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The information link, or URI, that shows detailed information about this error for the developer.',
      readOnly: true,
    }),
  ),
  details: Schema.optionalKey(ErrorDetailsListSchema),
  links: Schema.optionalKey(ErrorDefinitionsLinkDescriptionListSchema),
}).annotate({ description: 'The error details.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorListSchema = Schema.Array(ErrorSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(100))
  .annotate({ description: 'An array of error responses.' })

export type ErrorList = Schema.Schema.Type<typeof ErrorListSchema>

export const BatchTrackerCollectionDefinitionsLinkDescriptionListSchema = Schema.Array(
  LinkDescriptionSchema,
)
  .check(Schema.isBetweenLength(1, 1))
  .annotate({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })

export type BatchTrackerCollectionDefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof BatchTrackerCollectionDefinitionsLinkDescriptionListSchema
>

export const BatchTrackerCollectionSchema = Schema.Struct({
  tracker_identifiers: Schema.optionalKey(TrackerIdentifierListSchema),
  errors: Schema.optionalKey(ErrorListSchema),
  links: Schema.optionalKey(BatchTrackerCollectionDefinitionsLinkDescriptionListSchema),
}).annotate({
  description: 'The add tracking information for multiple PayPal transactions response details.',
})

export type BatchTrackerCollection = Schema.Schema.Type<typeof BatchTrackerCollectionSchema>

export const CarrierSchema = Schema.Literals([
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
]).annotate({
  description:
    'The carrier for the shipment. Carrier information is required when tracking_number is provided. Some carriers have a global version as well as local subsidiaries. The subsidiaries are repeated over many countries and might also have an entry in the global list. Choose the carrier for your country. If the carrier is not available for your country, choose the global version of the carrier. If your carrier name is not in the list, set `carrier` to `OTHER` and set carrier name in `carrier_name_other`. For allowed values, see <a href="/docs/tracking/reference/carriers/">Carriers</a>.',
})

export type Carrier = Schema.Schema.Type<typeof CarrierSchema>

export const DateNoTimeSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/),
  Schema.makeFilter((input) => [...input].length === 10, { expected: 'a string of 10 characters' }),
).annotate({
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export type DateNoTime = Schema.Schema.Type<typeof DateNoTimeSchema>

export const DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 20, {
    expected: 'a string of at least 20 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const DefinitionsTrackerIdentifierListSchema = Schema.Array(TrackerIdentifierSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(100))
  .annotate({ description: 'An array of tracking IDs.' })

export type DefinitionsTrackerIdentifierList = Schema.Schema.Type<
  typeof DefinitionsTrackerIdentifierListSchema
>

export const ErrorLocationSchema = Schema.Literals(['body', 'path', 'query'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('body')))
  .annotate({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })

export type ErrorLocation = Schema.Schema.Type<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the field that caused the error.' }),
  ),
  location: Schema.optionalKey(ErrorLocationSchema),
  issue: Schema.String.annotate({
    description: 'The unique, fine-grained application-level error code.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    }),
  ),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = Schema.Schema.Type<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = Schema.Struct({
  href: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 20000, {
      expected: 'a string of at most 20000 characters',
    }),
  ).annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).annotate({
      description: 'The HTTP method required to make the related call.',
    }),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type ErrorLinkDescription = Schema.Schema.Type<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('INVALID_REQUEST')),
  message: Schema.optionalKey(
    Schema.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
})

export type Error400 = Schema.Schema.Type<typeof Error400Schema>

export const Error401Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('AUTHENTICATION_FAILURE')),
  message: Schema.optionalKey(
    Schema.Literal(
      'Authentication failed due to missing authorization header, or invalid authentication credentials.',
    ),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
})

export type Error401 = Schema.Schema.Type<typeof Error401Schema>

export const Error403Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('NOT_AUTHORIZED')),
  message: Schema.optionalKey(
    Schema.Literal('Authorization failed due to insufficient permissions.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The client is not authorized to access this resource, although it may have valid credentials. ',
})

export type Error403 = Schema.Schema.Type<typeof Error403Schema>

export const Error404Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('RESOURCE_NOT_FOUND')),
  message: Schema.optionalKey(Schema.Literal('The specified resource does not exist.')),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
})

export type Error404 = Schema.Schema.Type<typeof Error404Schema>

export const Error409Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('RESOURCE_CONFLICT')),
  message: Schema.optionalKey(
    Schema.Literal('The server has detected a conflict while processing this request.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({ description: 'The server has detected a conflict while processing this request.' })

export type Error409 = Schema.Schema.Type<typeof Error409Schema>

export const Error415Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('UNSUPPORTED_MEDIA_TYPE')),
  message: Schema.optionalKey(
    Schema.Literal("The server does not support the request payload's media type."),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({ description: "The server does not support the request payload's media type." })

export type Error415 = Schema.Schema.Type<typeof Error415Schema>

export const Error422Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('UNPROCESSABLE_ENTITY')),
  message: Schema.optionalKey(
    Schema.Literal(
      'The requested action could not be performed, semantically incorrect, or failed business validation.',
    ),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
})

export type Error422 = Schema.Schema.Type<typeof Error422Schema>

export const Error500Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('INTERNAL_SERVER_ERROR')),
  message: Schema.optionalKey(Schema.Literal('An internal server error occurred.')),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  jsonSchemaExamples: [
    {
      name: 'INTERNAL_SERVER_ERROR',
      message: 'An internal server error occurred.',
      debug_id: '90957fca61718',
      links: [
        {
          href: 'https://developer.paypal.com/api/orders/v2/#error-INTERNAL_SERVER_ERROR',
          rel: 'information_link',
        },
      ],
    },
  ],
})

export type Error500 = Schema.Schema.Type<typeof Error500Schema>

export const Error503Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('SERVICE_UNAVAILABLE')),
  message: Schema.optionalKey(Schema.Literal('Service Unavailable.')),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  jsonSchemaExamples: [
    {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
  ],
})

export type Error503 = Schema.Schema.Type<typeof Error503Schema>

export const TrackingNumberTypeSchema = Schema.Literals([
  'CARRIER_PROVIDED',
  'E2E_PARTNER_PROVIDED',
]).annotate({ description: 'The tracking number type.' })

export type TrackingNumberType = Schema.Schema.Type<typeof TrackingNumberTypeSchema>

export const TrackingStatusSchema = Schema.Literals([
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
]).annotate({
  description:
    'The status of the item shipment. For allowed values, see <a href="/docs/tracking/reference/shipping-status/">Shipping Statuses</a>.',
})

export type TrackingStatus = Schema.Schema.Type<typeof TrackingStatusSchema>

export const TrackerSchema = Schema.Struct({
  transaction_id: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9]*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'The PayPal transaction ID.' }),
  tracking_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The tracking number for the shipment. Carrier information, `carrier` is required if tracking_number is provided.',
    }),
  ),
  tracking_number_type: Schema.optionalKey(
    TrackingNumberTypeSchema.annotate({ description: 'The type of tracking number.' }),
  ),
  status: TrackingStatusSchema,
  shipment_date: Schema.optionalKey(
    DateNoTimeSchema.annotate({
      description:
        'The date when the shipment occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  carrier: Schema.optionalKey(CarrierSchema),
  carrier_name_other: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER.',
    }),
  ),
  postage_payment_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'The postage payment ID.', readOnly: true }),
  ),
  notify_buyer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If true , sends an email notification to the buyer of the PayPal transaction. The email contains the tracking information that was uploaded through the API.',
  }),
  quantity: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(22),
    ).annotate({ description: 'The quantity of items shipped.', readOnly: true }),
  ),
  tracking_number_validated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the carrier validated the tracking number.',
      readOnly: true,
    }),
  ),
  last_updated_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the tracking information was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  shipment_direction: Schema.optionalKey(
    Schema.Literals(['FORWARD', 'RETURN']).annotate({
      description:
        'To denote whether the shipment is sent forward to the receiver or returned back.',
    }),
  ),
  shipment_uploader: Schema.optionalKey(
    Schema.Literals(['MERCHANT', 'CONSUMER', 'PARTNER']).annotate({
      description: 'To denote which party uploaded the shipment tracking info.',
      readOnly: true,
    }),
  ),
  account_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    ).annotate({
      description: 'Encrypted PayPal Account ID of the buyer or seller.',
      readOnly: true,
    }),
  ),
  tracking_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({ description: 'Tracking Link of the shipment.' }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'The tracking information for a shipment.' })

export type Tracker = Schema.Schema.Type<typeof TrackerSchema>

export const TrackerListSchema = Schema.Array(TrackerSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(20))
  .annotate({ description: 'An array of tracking information for shipments.' })

export type TrackerList = Schema.Schema.Type<typeof TrackerListSchema>

export const TrackerCollectionSchema = Schema.Struct({
  trackers: Schema.optionalKey(TrackerListSchema),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({
  description: 'The add tracking information for one or more transactions response details.',
})

export type TrackerCollection = Schema.Schema.Type<typeof TrackerCollectionSchema>

export const TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema = Schema.Array(
  LinkDescriptionSchema,
)
  .check(Schema.isBetweenLength(1, 1))
  .annotate({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })

export type TrackerIdentifierCollectionDefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema
>

export const TrackerIdentifierCollectionSchema = Schema.Struct({
  tracker_identifiers: Schema.optionalKey(DefinitionsTrackerIdentifierListSchema),
  links: Schema.optionalKey(TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema),
}).annotate({
  description: 'The add tracking information for a PayPal transaction response details.',
})

export type TrackerIdentifierCollection = Schema.Schema.Type<
  typeof TrackerIdentifierCollectionSchema
>

export const TransactionIdParamsSchema = Schema.String
export const TrackingNumberParamsSchema = Schema.String
export const AccountIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
  Schema.makeFilter((input) => [...input].length === 13, { expected: 'a string of 13 characters' }),
)
export const IdParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)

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
  json: Schema.toStandardSchemaV1(TrackerCollectionSchema),
  response: Schema.toStandardSchemaV1(BatchTrackerCollectionSchema),
})

export const getV1ShippingTrackersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      transaction_id: Schema.String,
      tracking_number: Schema.optionalKey(Schema.String),
      account_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
          Schema.makeFilter((input) => [...input].length === 13, {
            expected: 'a string of 13 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrackerSchema),
})

export const postV1ShippingTrackersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TrackerCollectionSchema),
  response: Schema.toStandardSchemaV1(TrackerIdentifierCollectionSchema),
})

export const getV1ShippingTrackersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
          Schema.makeFilter((input) => [...input].length === 13, {
            expected: 'a string of 13 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrackerSchema),
})

export const putV1ShippingTrackersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TrackerSchema),
})
