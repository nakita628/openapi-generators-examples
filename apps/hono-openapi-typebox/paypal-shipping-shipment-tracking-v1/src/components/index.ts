import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const LinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      description:
        'The complete target URL. To make the related call, combine the method with this link, in [URI template format](https://tools.ietf.org/html/rfc6570). Include the `$`, `(`, and `)` characters for pre-processing. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('HEAD'),
          Type.Literal('CONNECT'),
          Type.Literal('OPTIONS'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'link_description',
    description: 'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links).',
  },
)

export type LinkDescription = Static<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'link_description_list',
  minItems: 1,
  maxItems: 2,
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

export const TrackerIdentifierSchema = Type.Object(
  {
    transaction_id: Type.String({
      pattern: '^[a-zA-Z0-9]*$',
      minLength: 1,
      maxLength: 50,
      description: 'The PayPal transaction ID.',
    }),
    tracking_number: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 64,
        description: 'The tracking number for the shipment.',
      }),
    ),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'tracker_identifier', description: 'The tracking identifiers for a shipment.' },
)

export type TrackerIdentifier = Static<typeof TrackerIdentifierSchema>

export const TrackerIdentifierListSchema = Type.Array(TrackerIdentifierSchema, {
  ref: 'tracker_identifier_list',
  minItems: 1,
  maxItems: 100,
  description: 'The batch header.',
})

export type TrackerIdentifierList = Static<typeof TrackerIdentifierListSchema>

export const LinkDescription2Schema = Type.Object(
  {
    href: Type.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('HEAD'),
          Type.Literal('CONNECT'),
          Type.Literal('OPTIONS'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'link_description-2',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type LinkDescription2 = Static<typeof LinkDescription2Schema>

export const DefinitionsLinkDescriptionListSchema = Type.Array(LinkDescription2Schema, {
  ref: 'definitions-link_description_list',
  minItems: 1,
  maxItems: 4,
  description:
    'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
  readOnly: true,
})

export type DefinitionsLinkDescriptionList = Static<typeof DefinitionsLinkDescriptionListSchema>

export const ErrorDetails2Schema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the field that caused the error.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        default: 'body',
      }),
    ),
    issue: Type.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
    links: Type.Optional(DefinitionsLinkDescriptionListSchema),
  },
  {
    ref: 'error_details-2',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type ErrorDetails2 = Static<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = Type.Array(ErrorDetails2Schema, {
  ref: 'error_details_list',
  description: 'An array of additional details about the error.',
})

export type ErrorDetailsList = Static<typeof ErrorDetailsListSchema>

export const ErrorDefinitionsLinkDescriptionListSchema = Type.Array(LinkDescription2Schema, {
  ref: 'error_definitions-link_description_list',
  description: 'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
  readOnly: true,
})

export type ErrorDefinitionsLinkDescriptionList = Static<
  typeof ErrorDefinitionsLinkDescriptionListSchema
>

export const ErrorSchema = Type.Object(
  {
    name: Type.String({ description: 'The human-readable, unique name of the error.' }),
    message: Type.String({ description: 'The message that describes the error.' }),
    debug_id: Type.String({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
    information_link: Type.Optional(
      Type.String({
        description:
          'The information link, or URI, that shows detailed information about this error for the developer.',
        readOnly: true,
      }),
    ),
    details: Type.Optional(ErrorDetailsListSchema),
    links: Type.Optional(ErrorDefinitionsLinkDescriptionListSchema),
  },
  { ref: 'error', description: 'The error details.' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorListSchema = Type.Array(ErrorSchema, {
  ref: 'error_list',
  minItems: 1,
  maxItems: 100,
  description: 'An array of error responses.',
})

export type ErrorList = Static<typeof ErrorListSchema>

export const BatchTrackerCollectionDefinitionsLinkDescriptionListSchema = Type.Array(
  LinkDescriptionSchema,
  {
    ref: 'batch_tracker_collection_definitions-link_description_list',
    minItems: 1,
    maxItems: 1,
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  },
)

export type BatchTrackerCollectionDefinitionsLinkDescriptionList = Static<
  typeof BatchTrackerCollectionDefinitionsLinkDescriptionListSchema
>

export const BatchTrackerCollectionSchema = Type.Object(
  {
    tracker_identifiers: Type.Optional(TrackerIdentifierListSchema),
    errors: Type.Optional(ErrorListSchema),
    links: Type.Optional(BatchTrackerCollectionDefinitionsLinkDescriptionListSchema),
  },
  {
    ref: 'batch_tracker_collection',
    description: 'The add tracking information for multiple PayPal transactions response details.',
  },
)

export type BatchTrackerCollection = Static<typeof BatchTrackerCollectionSchema>

export const CarrierSchema = Type.Union(
  [
    Type.Literal('2EBOX'),
    Type.Literal('360LION'),
    Type.Literal('3JMSLOGISTICS'),
    Type.Literal('4_72'),
    Type.Literal('6LS'),
    Type.Literal('A1POST'),
    Type.Literal('AAA_COOPER'),
    Type.Literal('ABCUSTOM'),
    Type.Literal('ABXEXPRESS_MY'),
    Type.Literal('ACOMMMERCE'),
    Type.Literal('ACSWORLDWIDE'),
    Type.Literal('ACS_GR'),
    Type.Literal('ADERONLINE'),
    Type.Literal('ADICIONAL'),
    Type.Literal('ADSONE'),
    Type.Literal('ADUIEPYLE'),
    Type.Literal('AERONET'),
    Type.Literal('AEX'),
    Type.Literal('AFLLOG_FTP'),
    Type.Literal('AGILITY'),
    Type.Literal('AIRMEE_WEBHOOK'),
    Type.Literal('AIR_CANADA_GLOBAL'),
    Type.Literal('ALFATREX'),
    Type.Literal('ALLIEDEXPRESS'),
    Type.Literal('ALLJOY'),
    Type.Literal('ALPHAFAST'),
    Type.Literal('ALWAYS_EXPRESS'),
    Type.Literal('AMAZON'),
    Type.Literal('AMAZON_FBA_SWISHIP'),
    Type.Literal('AMAZON_SHIP_MCF'),
    Type.Literal('AMSTAN'),
    Type.Literal('AMS_GRP'),
    Type.Literal('ANDREANI'),
    Type.Literal('ANICAM_BOX'),
    Type.Literal('ANJUN'),
    Type.Literal('ANSERX'),
    Type.Literal('AN_POST'),
    Type.Literal('AO_COURIER'),
    Type.Literal('AO_DEUTSCHLAND'),
    Type.Literal('APC_OVERNIGHT'),
    Type.Literal('APC_OVERNIGHT_CONNUM'),
    Type.Literal('APG'),
    Type.Literal('APRISAEXPRESS'),
    Type.Literal('AQUILINE'),
    Type.Literal('ARAMEX'),
    Type.Literal('ARAMEX_AU'),
    Type.Literal('ARCO_SPEDIZIONI'),
    Type.Literal('ARE_EMIRATES_POST'),
    Type.Literal('ARG_OCA'),
    Type.Literal('ARK_LOGISTICS'),
    Type.Literal('ASE'),
    Type.Literal('ASENDIA_HK'),
    Type.Literal('ASENDIA_UK'),
    Type.Literal('ASENDIA_USA'),
    Type.Literal('ASIGNA'),
    Type.Literal('AUPOST_CN'),
    Type.Literal('AUSTRIAN_POST_EXPRESS'),
    Type.Literal('AUS_STARTRACK'),
    Type.Literal('AUS_TOLL'),
    Type.Literal('AU_AUSTRIAN_POST'),
    Type.Literal('AU_AU_POST'),
    Type.Literal('AU_TNT'),
    Type.Literal('AVERITT'),
    Type.Literal('BEL_DHL'),
    Type.Literal('BEL_RS'),
    Type.Literal('BESTWAYPARCEL'),
    Type.Literal('BE_BPOST'),
    Type.Literal('BE_KIALA'),
    Type.Literal('BG_BULGARIAN_POST'),
    Type.Literal('BH_POSTA'),
    Type.Literal('BH_WORLDWIDE'),
    Type.Literal('BIRDSYSTEM'),
    Type.Literal('BJSHOMEDELIVERY'),
    Type.Literal('BLINKLASTMILE'),
    Type.Literal('BLR_BELPOST'),
    Type.Literal('BLUECARE'),
    Type.Literal('BLUESTAR'),
    Type.Literal('BLUEX'),
    Type.Literal('BNEED'),
    Type.Literal('BOMBINOEXP'),
    Type.Literal('BOND'),
    Type.Literal('BONDSCOURIERS'),
    Type.Literal('BORDEREXPRESS'),
    Type.Literal('BOX_BERRY'),
    Type.Literal('BPOST_INT'),
    Type.Literal('BRA_CORREIOS'),
    Type.Literal('BRING'),
    Type.Literal('BROUWER_TRANSPORT'),
    Type.Literal('BRT_IT'),
    Type.Literal('BRT_IT_PARCELID'),
    Type.Literal('BRT_IT_SENDER_REF'),
    Type.Literal('BUDBEE_WEBHOOK'),
    Type.Literal('BUYLOGIC'),
    Type.Literal('B_TWO_C_EUROPE'),
    Type.Literal('CAE_DELIVERS'),
    Type.Literal('CAINIAO'),
    Type.Literal('CARIBOU'),
    Type.Literal('CARRIERS'),
    Type.Literal('CARRY_FLAP'),
    Type.Literal('CA_CANADA_POST'),
    Type.Literal('CA_CANPAR'),
    Type.Literal('CA_GREYHOUND'),
    Type.Literal('CA_PUROLATOR'),
    Type.Literal('CBL_LOGISTICA'),
    Type.Literal('CDEK'),
    Type.Literal('CDEK_TR'),
    Type.Literal('CELERITAS'),
    Type.Literal('CELLO_SQUARE'),
    Type.Literal('CESKA_CZ'),
    Type.Literal('CEVA'),
    Type.Literal('CFL_LOGISTICS'),
    Type.Literal('CGS_EXPRESS'),
    Type.Literal('CHAMPION_LOGISTICS'),
    Type.Literal('CHITCHATS'),
    Type.Literal('CHOIR_EXP'),
    Type.Literal('CHROBINSON'),
    Type.Literal('CHRONOPOST_FR'),
    Type.Literal('CHUKOU1'),
    Type.Literal('CH_SWISS_POST_PRIORITY'),
    Type.Literal('CITYLINK_MY'),
    Type.Literal('CJPACKET'),
    Type.Literal('CJ_CENTURY'),
    Type.Literal('CJ_GLS'),
    Type.Literal('CJ_HK_INTERNATIONAL'),
    Type.Literal('CJ_INT_MY'),
    Type.Literal('CJ_KR'),
    Type.Literal('CJ_LOGISTICS'),
    Type.Literal('CJ_TH'),
    Type.Literal('CLEVY_LINKS'),
    Type.Literal('CLE_LOGISTICS'),
    Type.Literal('CLOUDWISH_ASIA'),
    Type.Literal('CNDEXPRESS'),
    Type.Literal('CNEXPS'),
    Type.Literal('CNWANGTONG'),
    Type.Literal('CN_17POST'),
    Type.Literal('CN_BESTEXPRESS'),
    Type.Literal('CN_BOXC'),
    Type.Literal('CN_CHINA_POST_EMS'),
    Type.Literal('CN_DPEX'),
    Type.Literal('CN_EMS'),
    Type.Literal('CN_EQUICK'),
    Type.Literal('CN_JCEX'),
    Type.Literal('CN_PAYPAL_PACKAGE'),
    Type.Literal('CN_POST56'),
    Type.Literal('CN_SF_EXPRESS'),
    Type.Literal('CN_STO'),
    Type.Literal('CN_WEDO'),
    Type.Literal('CN_WISHPOST'),
    Type.Literal('CN_YUNDA'),
    Type.Literal('COLIS_PRIVE'),
    Type.Literal('COLLECTCO'),
    Type.Literal('COLLIVERY'),
    Type.Literal('COMET_TECH'),
    Type.Literal('CONTINENTAL'),
    Type.Literal('CON_WAY'),
    Type.Literal('COORDINADORA'),
    Type.Literal('COPA_COURIER'),
    Type.Literal('COPE'),
    Type.Literal('CORPORATECOURIERS_WEBHOOK'),
    Type.Literal('CORREOS_DE_MEXICO'),
    Type.Literal('CORREOS_ES'),
    Type.Literal('CORREOS_EXPRESS'),
    Type.Literal('CORREO_UY'),
    Type.Literal('COSTMETICSNOW'),
    Type.Literal('COURANT_PLUS'),
    Type.Literal('COUREX'),
    Type.Literal('COURIERS_PLEASE'),
    Type.Literal('CPACKET'),
    Type.Literal('CPEX'),
    Type.Literal('CROSHOT'),
    Type.Literal('CSE'),
    Type.Literal('CTC_EXPRESS'),
    Type.Literal('CUBYN'),
    Type.Literal('CUCKOOEXPRESS'),
    Type.Literal('CYPRUS_POST_CYP'),
    Type.Literal('DAIGLOBALTRACK'),
    Type.Literal('DAJIN'),
    Type.Literal('DANSKE_FRAGT'),
    Type.Literal('DAWN_WING'),
    Type.Literal('DAYTON_FREIGHT'),
    Type.Literal('DBSCHENKER_B2B'),
    Type.Literal('DBSCHENKER_SE'),
    Type.Literal('DBSCHENKER_SV'),
    Type.Literal('DDEXPRESS'),
    Type.Literal('DEALERSEND'),
    Type.Literal('DELIVERYONTIME'),
    Type.Literal('DELNEXT'),
    Type.Literal('DELTEC_UK'),
    Type.Literal('DEMANDSHIP'),
    Type.Literal('DESCARTES'),
    Type.Literal('DESIGNERTRANSPORT_WEBHOOK'),
    Type.Literal('DESTINY'),
    Type.Literal('DEX_I'),
    Type.Literal('DE_ASENDIA'),
    Type.Literal('DE_DEUTSCHE'),
    Type.Literal('DE_DEUTSCHE_POST_DHL_WITHIN_EUROPE_TRACKNET'),
    Type.Literal('DE_DHL_EXPRESS'),
    Type.Literal('DE_DPD_DELISTRACK'),
    Type.Literal('DE_GLS'),
    Type.Literal('DHL'),
    Type.Literal('DHL_ACTIVE_TRACING'),
    Type.Literal('DHL_AU'),
    Type.Literal('DHL_BENELUX'),
    Type.Literal('DHL_ECOMERCE_ASA'),
    Type.Literal('DHL_ES'),
    Type.Literal('DHL_FR'),
    Type.Literal('DHL_FREIGHT'),
    Type.Literal('DHL_GLOBAL_MAIL_ASIA'),
    Type.Literal('DHL_HK'),
    Type.Literal('DHL_JP'),
    Type.Literal('DHL_PARCEL_ES'),
    Type.Literal('DHL_PARCEL_NL'),
    Type.Literal('DHL_PARCEL_RU'),
    Type.Literal('DHL_PL'),
    Type.Literal('DHL_REFR'),
    Type.Literal('DHL_SG'),
    Type.Literal('DHL_SUPPLY_CHAIN'),
    Type.Literal('DHL_UK'),
    Type.Literal('DIAMOND_EUROGISTICS'),
    Type.Literal('DICOM'),
    Type.Literal('DIDADI'),
    Type.Literal('DIMERCO'),
    Type.Literal('DIRECTCOURIERS'),
    Type.Literal('DIRECTLOG'),
    Type.Literal('DIRECTPARCELS'),
    Type.Literal('DMM_NETWORK'),
    Type.Literal('DMS_MATRIX'),
    Type.Literal('DOBROPOST'),
    Type.Literal('DOORA'),
    Type.Literal('DOORDASH_WEBHOOK'),
    Type.Literal('DPD'),
    Type.Literal('DPD_DELISTRACK'),
    Type.Literal('DPD_FR'),
    Type.Literal('DPD_HGRY'),
    Type.Literal('DPD_HK'),
    Type.Literal('DPD_IR'),
    Type.Literal('DPD_LOCAL'),
    Type.Literal('DPD_LOCAL_REF'),
    Type.Literal('DPD_POLAND'),
    Type.Literal('DPD_RO'),
    Type.Literal('DPD_RU'),
    Type.Literal('DPEX'),
    Type.Literal('DPE_EXPRESS'),
    Type.Literal('DPE_SOUTH_AFRC'),
    Type.Literal('DSV'),
    Type.Literal('DTDC_AU'),
    Type.Literal('DTDC_EXPRESS'),
    Type.Literal('DTDC_IN'),
    Type.Literal('DTD_EXPR'),
    Type.Literal('DX_SFTP'),
    Type.Literal('DYLT'),
    Type.Literal('DYNALOGIC'),
    Type.Literal('EASY_MAIL'),
    Type.Literal('ECEXPRESS'),
    Type.Literal('ECHO'),
    Type.Literal('ECMS'),
    Type.Literal('ECOSCOOTING'),
    Type.Literal('EFEX'),
    Type.Literal('EFS'),
    Type.Literal('EKART'),
    Type.Literal('ELIAN_POST'),
    Type.Literal('EMPS_CN'),
    Type.Literal('ENDEAVOUR_DELIVERY'),
    Type.Literal('ENVIALIA_REFERENCE'),
    Type.Literal('EPARCEL_KR'),
    Type.Literal('EPST_GLBL'),
    Type.Literal('EP_BOX'),
    Type.Literal('ESHIPPING'),
    Type.Literal('ESP_ASM'),
    Type.Literal('ESP_ENVIALIA'),
    Type.Literal('ESP_MRW'),
    Type.Literal('ESP_NACEX'),
    Type.Literal('ESP_PACKLINK'),
    Type.Literal('ESP_REDUR'),
    Type.Literal('ETOMARS'),
    Type.Literal('ETOTAL'),
    Type.Literal('ETS_EXPRESS'),
    Type.Literal('EU_FLEET_SOLUTIONS'),
    Type.Literal('EU_IMX'),
    Type.Literal('EXPRESSSALE'),
    Type.Literal('FARGOOD'),
    Type.Literal('FAR_INTERNATIONAL'),
    Type.Literal('FASTRACK'),
    Type.Literal('FASTRK_SERV'),
    Type.Literal('FASTWAY_IR'),
    Type.Literal('FASTWAY_NZ'),
    Type.Literal('FDSEXPRESS'),
    Type.Literal('FEDEX'),
    Type.Literal('FEDEX_CROSSBORDER'),
    Type.Literal('FEDEX_FR'),
    Type.Literal('FEDEX_INTL_MLSERV'),
    Type.Literal('FEDEX_POLAND'),
    Type.Literal('FEDEX_UK'),
    Type.Literal('FETCHR_WEBHOOK'),
    Type.Literal('FIEGE'),
    Type.Literal('FIEGE_NL'),
    Type.Literal('FIRSTMILE'),
    Type.Literal('FLASHEXPRESS'),
    Type.Literal('FMX'),
    Type.Literal('FONSEN'),
    Type.Literal('FORRUN'),
    Type.Literal('FREIGHTQUOTE'),
    Type.Literal('FRETERAPIDO'),
    Type.Literal('FR_BERT'),
    Type.Literal('FR_COLIS'),
    Type.Literal('FR_EXAPAQ'),
    Type.Literal('FR_GEODIS'),
    Type.Literal('FR_GLS'),
    Type.Literal('FULFILLA'),
    Type.Literal('FULFILLME'),
    Type.Literal('FURDECO'),
    Type.Literal('GAC'),
    Type.Literal('GANGBAO'),
    Type.Literal('GBA'),
    Type.Literal('GBS_BROKER'),
    Type.Literal('GB_APC'),
    Type.Literal('GB_ARROW'),
    Type.Literal('GB_NORSK'),
    Type.Literal('GB_PANTHER'),
    Type.Literal('GB_TUFFNELLS'),
    Type.Literal('GEIS'),
    Type.Literal('GEL_EXPRESS'),
    Type.Literal('GEMWORLDWIDE'),
    Type.Literal('GENERAL_OVERNIGHT'),
    Type.Literal('GENIKI_GR'),
    Type.Literal('GEODIS_ESPACE'),
    Type.Literal('GESWL'),
    Type.Literal('GIAO_HANG'),
    Type.Literal('GIO_EXPRESS'),
    Type.Literal('GLOBALTRANZ'),
    Type.Literal('GLOBAL_ABF'),
    Type.Literal('GLOBAL_ESTES'),
    Type.Literal('GLOBAL_EXPRESS'),
    Type.Literal('GLOBAL_IPARCEL'),
    Type.Literal('GLOBAL_TNT'),
    Type.Literal('GLOBAVEND'),
    Type.Literal('GLS_CROTIA'),
    Type.Literal('GLS_CZ'),
    Type.Literal('GLS_IT'),
    Type.Literal('GLS_ITALY'),
    Type.Literal('GLS_SLOV'),
    Type.Literal('GLS_SLOVEN'),
    Type.Literal('GOGLOBALPOST'),
    Type.Literal('GOJEK'),
    Type.Literal('GRAB_WEBHOOK'),
    Type.Literal('GRUPO'),
    Type.Literal('GR_ELTA'),
    Type.Literal('GSI_EXPRESS'),
    Type.Literal('GSO'),
    Type.Literal('HAPPY2POINT'),
    Type.Literal('HCT_LOGISTICS'),
    Type.Literal('HDB'),
    Type.Literal('HDB_BOX'),
    Type.Literal('HELLMANN'),
    Type.Literal('HELTHJEM'),
    Type.Literal('HEPPNER'),
    Type.Literal('HEPPNER_FR'),
    Type.Literal('HERMES'),
    Type.Literal('HERMES_2MANN_HANDLING'),
    Type.Literal('HERMES_DE'),
    Type.Literal('HH_EXP'),
    Type.Literal('HIPSHIPPER'),
    Type.Literal('HKD'),
    Type.Literal('HK_FLYT_EXPRESS'),
    Type.Literal('HK_FOUR_PX_EXPRESS'),
    Type.Literal('HK_POST'),
    Type.Literal('HK_TGX'),
    Type.Literal('HOLISOL'),
    Type.Literal('HOME_DELIVERY_SOLUTIONS'),
    Type.Literal('HOUNDEXPRESS'),
    Type.Literal('HRPARCEL'),
    Type.Literal('HRV_HRVATSKA'),
    Type.Literal('HUAHAN_EXPRESS'),
    Type.Literal('HUNTER_EXPRESS'),
    Type.Literal('HUODULL'),
    Type.Literal('HX_EXPRESS'),
    Type.Literal('IBEONE'),
    Type.Literal('ICUMULUS'),
    Type.Literal('IDEXPRESS'),
    Type.Literal('IDN_JNE'),
    Type.Literal('IDN_LION_PARCEL'),
    Type.Literal('IDN_PANDU'),
    Type.Literal('IML'),
    Type.Literal('INDOPAKET'),
    Type.Literal('IND_BLUEDART'),
    Type.Literal('IND_DELHIVERY'),
    Type.Literal('IND_DELIVREE'),
    Type.Literal('IND_DOTZOT'),
    Type.Literal('IND_ECOM'),
    Type.Literal('IND_FIRSTFLIGHT'),
    Type.Literal('IND_GATI'),
    Type.Literal('IND_GOJAVAS'),
    Type.Literal('IND_PROFESSIONAL_COURIERS'),
    Type.Literal('IND_SAFEEXPRESS'),
    Type.Literal('IND_XPRESSBEES'),
    Type.Literal('INPOST_PACZKOMATY'),
    Type.Literal('INTEGRA2_FTP'),
    Type.Literal('INTELIPOST'),
    Type.Literal('INTEL_VALLEY'),
    Type.Literal('INTERPARCEL_AU'),
    Type.Literal('INTERPARCEL_NZ'),
    Type.Literal('INTERPARCEL_UK'),
    Type.Literal('INTEXPRESS'),
    Type.Literal('ISRAEL_POST'),
    Type.Literal('ISR_POST_DOMESTIC'),
    Type.Literal('IT_DHL_ECOMMERCE'),
    Type.Literal('IT_FERCAM'),
    Type.Literal('IT_NEXIVE'),
    Type.Literal('IT_POSTE_ITALIA'),
    Type.Literal('IT_TNT'),
    Type.Literal('IVOY_WEBHOOK'),
    Type.Literal('I_DIKA'),
    Type.Literal('JANCO'),
    Type.Literal('JANIO'),
    Type.Literal('JERSEY_POST'),
    Type.Literal('JET_SHIP'),
    Type.Literal('JINDOUYUN'),
    Type.Literal('JINSUNG'),
    Type.Literal('JOCOM'),
    Type.Literal('JOOM_LOGIS'),
    Type.Literal('JOYING_BOX'),
    Type.Literal('JPN_JAPAN_POST'),
    Type.Literal('JPN_SAGAWA'),
    Type.Literal('JP_KURO_NEKO_YAMATO_UNYUU'),
    Type.Literal('JS_EXPRESS'),
    Type.Literal('JTEXPRESS'),
    Type.Literal('JTEXPRESS_VN'),
    Type.Literal('JX'),
    Type.Literal('J_NET'),
    Type.Literal('K1_EXPRESS'),
    Type.Literal('KANGAROO_MY'),
    Type.Literal('KEC'),
    Type.Literal('KERRYTJ'),
    Type.Literal('KERRYTTC_VN'),
    Type.Literal('KERRY_ECOMMERCE'),
    Type.Literal('KGMHUB'),
    Type.Literal('KHM_CAMBODIA_POST'),
    Type.Literal('KOR_ECARGO'),
    Type.Literal('KPOST'),
    Type.Literal('KR_KOREA_POST'),
    Type.Literal('KUEHNE'),
    Type.Literal('KURASI'),
    Type.Literal('KWE_GLOBAL'),
    Type.Literal('KWT'),
    Type.Literal('KYUNGDONG_PARCEL'),
    Type.Literal('KY_EXPRESS'),
    Type.Literal('LALAMOVE'),
    Type.Literal('LANDMARK_GLOBAL'),
    Type.Literal('LANDMARK_GLOBAL_REFERENCE'),
    Type.Literal('LATVIJAS_PASTS'),
    Type.Literal('LA_POSTE_SUIVI'),
    Type.Literal('LBCEXPRESS_FTP'),
    Type.Literal('LEADER'),
    Type.Literal('LEGION_EXPRESS'),
    Type.Literal('LEXSHIP'),
    Type.Literal('LHT_EXPRESS'),
    Type.Literal('LICCARDI_EXPRESS'),
    Type.Literal('LIEFERY'),
    Type.Literal('LINE'),
    Type.Literal('LINKBRIDGE'),
    Type.Literal('LOCUS_WEBHOOK'),
    Type.Literal('LOGISTERS'),
    Type.Literal('LOGISTICSWORLDWIDE_HK'),
    Type.Literal('LOGISTIKA'),
    Type.Literal('LOGISTYX_TRANSGROUP'),
    Type.Literal('LONESTAR'),
    Type.Literal('LOOMIS_EXPRESS'),
    Type.Literal('LOTTE'),
    Type.Literal('LTIANEXP'),
    Type.Literal('LTL'),
    Type.Literal('LTU_LIETUVOS'),
    Type.Literal('MAGYAR_HU'),
    Type.Literal('MAILAMERICAS'),
    Type.Literal('MAILPLUS_JPN'),
    Type.Literal('MAIL_PLUS'),
    Type.Literal('MAINFREIGHT'),
    Type.Literal('MAINWAY'),
    Type.Literal('MATDESPATCH'),
    Type.Literal('MATKAHUOLTO'),
    Type.Literal('MBW'),
    Type.Literal('MEX_AEROFLASH'),
    Type.Literal('MEX_ESTAFETA'),
    Type.Literal('MEX_REDPACK'),
    Type.Literal('MEX_SENDA'),
    Type.Literal('MGLOBAL'),
    Type.Literal('MIKROPAKKET'),
    Type.Literal('MIKROPAKKET_BE'),
    Type.Literal('MILKMAN'),
    Type.Literal('MORE_LINK'),
    Type.Literal('MORNING_EXPRESS'),
    Type.Literal('MRW_FTP'),
    Type.Literal('MXE'),
    Type.Literal('MX_CARGO'),
    Type.Literal('MYHERMES'),
    Type.Literal('MYS_AIRPAK'),
    Type.Literal('MYS_EMS'),
    Type.Literal('MYS_GDEX'),
    Type.Literal('MYS_MYPOST_ONLINE'),
    Type.Literal('MYS_MYS_POST'),
    Type.Literal('MYS_SKYNET'),
    Type.Literal('M_XPRESS'),
    Type.Literal('NACEX'),
    Type.Literal('NACEX_ES'),
    Type.Literal('NANJINGWOYUAN'),
    Type.Literal('NATIONAL_SAMEDAY'),
    Type.Literal('NATIONEX'),
    Type.Literal('NATIONWIDE_MY'),
    Type.Literal('NEWAY'),
    Type.Literal('NEWEGGEXPRESS'),
    Type.Literal('NEWGISTICS'),
    Type.Literal('NEWZEALAND_COURIERS'),
    Type.Literal('NG_COURIERPLUS'),
    Type.Literal('NHANS_SOLUTIONS'),
    Type.Literal('NIM_EXPRESS'),
    Type.Literal('NINJAVAN_MY'),
    Type.Literal('NINJAVAN_SG'),
    Type.Literal('NINJAVAN_THAI'),
    Type.Literal('NINJAVAN_WB'),
    Type.Literal('NIPOST_NG'),
    Type.Literal('NLD_DHL'),
    Type.Literal('NLD_GLS'),
    Type.Literal('NLD_POSTNL'),
    Type.Literal('NLD_TRANSMISSION'),
    Type.Literal('NOVA_POSHTA'),
    Type.Literal('NOVA_POSHTA_INT'),
    Type.Literal('NOX_NACHTEXPRESS'),
    Type.Literal('NOX_NIGHT_TIME_EXPRESS'),
    Type.Literal('NTLOGISTICS_VN'),
    Type.Literal('NZ_COURIER_POST'),
    Type.Literal('NZ_NZ_POST'),
    Type.Literal('OCS'),
    Type.Literal('OCS_WORLDWIDE'),
    Type.Literal('OKAYPARCEL'),
    Type.Literal('OMNIPARCEL'),
    Type.Literal('OMNIVA'),
    Type.Literal('ONECLICK'),
    Type.Literal('ONEWORLDEXPRESS'),
    Type.Literal('ORANGE_DS'),
    Type.Literal('OSM_WORLDWIDE'),
    Type.Literal('OVERSE_EXP'),
    Type.Literal('P2P_TRC'),
    Type.Literal('PAACK_WEBHOOK'),
    Type.Literal('PADTF'),
    Type.Literal('PAGO'),
    Type.Literal('PALEXPRESS'),
    Type.Literal('PALLETWAYS'),
    Type.Literal('PALLET_NETWORK'),
    Type.Literal('PANTHER_REFERENCE'),
    Type.Literal('PAN_ASIA'),
    Type.Literal('PAPERFLY'),
    Type.Literal('PAPER_EXPRESS'),
    Type.Literal('PAQUETEXPRESS'),
    Type.Literal('PARCEL2GO'),
    Type.Literal('PARCELINKLOGISTICS'),
    Type.Literal('PARCELLED_IN'),
    Type.Literal('PARCELONE'),
    Type.Literal('PARCELPAL_WEBHOOK'),
    Type.Literal('PARCELPOINT'),
    Type.Literal('PARCELPOST_SG'),
    Type.Literal('PARCEL_2_POST'),
    Type.Literal('PARKNPARCEL'),
    Type.Literal('PCFCORP'),
    Type.Literal('PFCEXPRESS'),
    Type.Literal('PFLOGISTICS'),
    Type.Literal('PHL_AIR21'),
    Type.Literal('PHL_AIRSPEED'),
    Type.Literal('PHL_JAMEXPRESS'),
    Type.Literal('PICKRR'),
    Type.Literal('PICKUP'),
    Type.Literal('PICKUPP_MYS'),
    Type.Literal('PICKUPP_SGP'),
    Type.Literal('PILOT_FREIGHT'),
    Type.Literal('PIL_LOGISTICS'),
    Type.Literal('PITNEY_BOWES'),
    Type.Literal('PITTOHIO'),
    Type.Literal('PIXSELL'),
    Type.Literal('PLANZER'),
    Type.Literal('PLUS_LOG_UK'),
    Type.Literal('PL_POCZTA_POLSKA'),
    Type.Literal('POL_SIODEMKA'),
    Type.Literal('PONY_EXPRESS'),
    Type.Literal('POSTA_PLUS'),
    Type.Literal('POSTA_RO'),
    Type.Literal('POSTA_UKR'),
    Type.Literal('POSTEN_NORGE'),
    Type.Literal('POSTI'),
    Type.Literal('POSTNL_INTL_3S'),
    Type.Literal('POSTNL_INT_3_S'),
    Type.Literal('POSTNORD_LOGISTICS'),
    Type.Literal('POSTNORD_LOGISTICS_DK'),
    Type.Literal('POSTUR_IS'),
    Type.Literal('POST_SERBIA'),
    Type.Literal('POST_SLOVENIA'),
    Type.Literal('PRESIDENT_TRANS'),
    Type.Literal('PRESSIODE'),
    Type.Literal('PRIMAMULTICIPTA'),
    Type.Literal('PROMEDDELIVERY'),
    Type.Literal('PRT_CHRONOPOST'),
    Type.Literal('PRT_CTT'),
    Type.Literal('PRT_INT_SEUR'),
    Type.Literal('PRT_SEUR'),
    Type.Literal('PTS'),
    Type.Literal('PTT_POST'),
    Type.Literal('QUANTIUM'),
    Type.Literal('QWINTRY'),
    Type.Literal('RABEN_GROUP'),
    Type.Literal('RAF_PH'),
    Type.Literal('RAIDEREX'),
    Type.Literal('RAM'),
    Type.Literal('RCL'),
    Type.Literal('RINCOS'),
    Type.Literal('RL_US'),
    Type.Literal('ROADBULL'),
    Type.Literal('ROADRUNNER_FREIGHT'),
    Type.Literal('ROCKET_PARCEL'),
    Type.Literal('ROUTIFIC_WEBHOOK'),
    Type.Literal('ROYAL_MAIL'),
    Type.Literal('RPD2MAN'),
    Type.Literal('RPX'),
    Type.Literal('RPXLOGISTICS'),
    Type.Literal('RPX_ID'),
    Type.Literal('RUSSIAN_POST'),
    Type.Literal('RUSTON'),
    Type.Literal('RZYEXPRESS'),
    Type.Literal('SAIA_FREIGHT'),
    Type.Literal('SAILPOST'),
    Type.Literal('SAP_EXPRESS'),
    Type.Literal('SAU_SAUDI_POST'),
    Type.Literal('SCUDEX_EXPRESS'),
    Type.Literal('SDA_IT'),
    Type.Literal('SDH_SCM'),
    Type.Literal('SEFL'),
    Type.Literal('SEINO'),
    Type.Literal('SEKOLOGISTICS'),
    Type.Literal('SEKO_SFTP'),
    Type.Literal('SENDING'),
    Type.Literal('SENDIT'),
    Type.Literal('SENDLE'),
    Type.Literal('SEUR_ES'),
    Type.Literal('SEUR_SP_API'),
    Type.Literal('SFB2C'),
    Type.Literal('SFCSERVICE'),
    Type.Literal('SFC_LOGISTICS'),
    Type.Literal('SFPLUS_WEBHOOK'),
    Type.Literal('SF_EX'),
    Type.Literal('SG_DETRACK'),
    Type.Literal('SG_QXPRESS'),
    Type.Literal('SG_SG_POST'),
    Type.Literal('SG_SPEEDPOST'),
    Type.Literal('SG_TAQBIN'),
    Type.Literal('SHENZHEN'),
    Type.Literal('SHIPENTEGRA'),
    Type.Literal('SHIPPIT'),
    Type.Literal('SHIPTER'),
    Type.Literal('SHIPTOR'),
    Type.Literal('SHIP_GATE'),
    Type.Literal('SHIP_IT_ASIA'),
    Type.Literal('SHOPFANS'),
    Type.Literal('SHREENANDANCOURIER'),
    Type.Literal('SHREETIRUPATI'),
    Type.Literal('SHREE_ANJANI_COURIER'),
    Type.Literal('SHREE_MARUTI'),
    Type.Literal('SIMPLYPOST'),
    Type.Literal('SINOTRANS'),
    Type.Literal('SIN_GLBL'),
    Type.Literal('SKYBOX'),
    Type.Literal('SKYNET_UAE'),
    Type.Literal('SKYNET_UK'),
    Type.Literal('SKYNET_WORLDWIDE'),
    Type.Literal('SKYNET_ZA'),
    Type.Literal('SKY_POSTAL'),
    Type.Literal('SK_POSTA'),
    Type.Literal('SMG_EXPRESS'),
    Type.Literal('SMOOTH'),
    Type.Literal('SMSA_EXPRESS'),
    Type.Literal('SONICTL'),
    Type.Literal('SOUTH_AFRICAN_POST_OFFICE'),
    Type.Literal('SPEEDCOURIERS_GR'),
    Type.Literal('SPEEDEE'),
    Type.Literal('SPEEDEXCOURIER'),
    Type.Literal('SPOTON'),
    Type.Literal('SPRING_GDS'),
    Type.Literal('SRE_KOREA'),
    Type.Literal('STALLIONEXPRESS'),
    Type.Literal('STARKEN'),
    Type.Literal('STAR_TRACK_EXPRESS'),
    Type.Literal('STAR_TRACK_NEXT_FLIGHT'),
    Type.Literal('STEPFORWARDFS'),
    Type.Literal('STONE3PL'),
    Type.Literal('STRECK_TRANSPORT'),
    Type.Literal('SUTTON'),
    Type.Literal('SWE_POSTNORD'),
    Type.Literal('SWISHIP_DE'),
    Type.Literal('SWISS_POST_FTP'),
    Type.Literal('SYPOST'),
    Type.Literal('SZENDEX'),
    Type.Literal('TAQBIN_HK'),
    Type.Literal('TAQBIN_MY'),
    Type.Literal('TARRIVE'),
    Type.Literal('TAZMANIAN_FREIGHT'),
    Type.Literal('TCK_EXPRESS'),
    Type.Literal('TCS'),
    Type.Literal('TFM'),
    Type.Literal('TFORCE_FINALMILE'),
    Type.Literal('THABIT_LOGISTICS'),
    Type.Literal('THA_DYNAMIC_LOGISTICS'),
    Type.Literal('THA_KERRY'),
    Type.Literal('THA_THAILAND_POST'),
    Type.Literal('THECOURIERGUY'),
    Type.Literal('THEDELIVERYGROUP'),
    Type.Literal('THENILE_WEBHOOK'),
    Type.Literal('TIGFREIGHT'),
    Type.Literal('TIKI_ID'),
    Type.Literal('TIPSA'),
    Type.Literal('TNT'),
    Type.Literal('TNT_CLICK_IT'),
    Type.Literal('TNT_FR'),
    Type.Literal('TNT_NL'),
    Type.Literal('TNT_REFR'),
    Type.Literal('TNT_UK'),
    Type.Literal('TNT_UK_REFR'),
    Type.Literal('TOLL'),
    Type.Literal('TOLL_NZ'),
    Type.Literal('TOLOS'),
    Type.Literal('TOPHATTEREXPRESS'),
    Type.Literal('TOPYOU'),
    Type.Literal('TOTAL_EXPRESS'),
    Type.Literal('TOURLINE'),
    Type.Literal('TRACKON'),
    Type.Literal('TRANS_KARGO'),
    Type.Literal('TRUMPCARD'),
    Type.Literal('TRUNKRS_WEBHOOK'),
    Type.Literal('TUFFNELLS_REFERENCE'),
    Type.Literal('TWO_GO'),
    Type.Literal('TW_TAIWAN_POST'),
    Type.Literal('UBI_LOGISTICS'),
    Type.Literal('UC_EXPRE'),
    Type.Literal('UDS'),
    Type.Literal('UK_COLLECTPLUS'),
    Type.Literal('UK_DPD'),
    Type.Literal('UK_NIGHTLINE'),
    Type.Literal('UK_PARCELFORCE'),
    Type.Literal('UK_UK_MAIL'),
    Type.Literal('UK_XDP'),
    Type.Literal('UK_YODEL'),
    Type.Literal('UPS'),
    Type.Literal('UPS_FREIGHT'),
    Type.Literal('UPS_MAIL_INNOVATIONS'),
    Type.Literal('UPS_REFERENCE'),
    Type.Literal('USF_REDDAWAY'),
    Type.Literal('USHIP'),
    Type.Literal('USPS'),
    Type.Literal('US_GLOBEGISTICS'),
    Type.Literal('US_LASERSHIP'),
    Type.Literal('US_OLD_DOMINION'),
    Type.Literal('US_ONTRAC'),
    Type.Literal('US_YRC'),
    Type.Literal('VAMOX'),
    Type.Literal('VENIPAK'),
    Type.Literal('VIAEUROPE'),
    Type.Literal('VIA_EXPRESS'),
    Type.Literal('VIRTRANSPORT'),
    Type.Literal('VIWO'),
    Type.Literal('VNM_VIETNAM_POST'),
    Type.Literal('VNM_VIETTELPOST'),
    Type.Literal('WAHANA_ID'),
    Type.Literal('WANBEXPRESS'),
    Type.Literal('WEASHIP'),
    Type.Literal('WEPOST'),
    Type.Literal('WESTBANK_COURIER'),
    Type.Literal('WESTGATE_GL'),
    Type.Literal('WHISTL'),
    Type.Literal('WINIT'),
    Type.Literal('WISELOADS'),
    Type.Literal('WISE_EXPRESS'),
    Type.Literal('WIZMO'),
    Type.Literal('WMG'),
    Type.Literal('WNDIRECT'),
    Type.Literal('WYNGS'),
    Type.Literal('XDE_WEBHOOK'),
    Type.Literal('XDP_UK_REFERENCE'),
    Type.Literal('XL_EXPRESS'),
    Type.Literal('XPERT_DELIVERY'),
    Type.Literal('XPOST'),
    Type.Literal('XPO_LOGISTICS'),
    Type.Literal('XPRESSEN_DK'),
    Type.Literal('XQ_EXPRESS'),
    Type.Literal('YAKIT'),
    Type.Literal('YANWEN'),
    Type.Literal('YDH_EXPRESS'),
    Type.Literal('YINGNUO_LOGISTICS'),
    Type.Literal('YODEL_DIR'),
    Type.Literal('YODEL_INTNL'),
    Type.Literal('YTO'),
    Type.Literal('YUNEXPRESS'),
    Type.Literal('YURTICI_KARGO'),
    Type.Literal('YUSEN'),
    Type.Literal('ZAJIL_EXPRESS'),
    Type.Literal('ZA_COURIERIT'),
    Type.Literal('ZA_FASTWAY'),
    Type.Literal('ZA_SPECIALISED_FREIGHT'),
    Type.Literal('ZEEK_2_DOOR'),
    Type.Literal('ZELERIS'),
    Type.Literal('ZEPTO_EXPRESS'),
    Type.Literal('ZES_EXPRESS'),
    Type.Literal('ZIINGFINALMILE'),
    Type.Literal('ZINC'),
    Type.Literal('ZJS_EXPRESS'),
    Type.Literal('ZTO_EXPRESS'),
    Type.Literal('ZYLLEM'),
  ],
  {
    ref: 'carrier',
    description:
      'The carrier for the shipment. Carrier information is required when tracking_number is provided. Some carriers have a global version as well as local subsidiaries. The subsidiaries are repeated over many countries and might also have an entry in the global list. Choose the carrier for your country. If the carrier is not available for your country, choose the global version of the carrier. If your carrier name is not in the list, set `carrier` to `OTHER` and set carrier name in `carrier_name_other`. For allowed values, see <a href="/docs/tracking/reference/carriers/">Carriers</a>.',
  },
)

export type Carrier = Static<typeof CarrierSchema>

export const DateNoTimeSchema = Type.String({
  ref: 'date_no_time',
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$',
  minLength: 10,
  maxLength: 10,
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export type DateNoTime = Static<typeof DateNoTimeSchema>

export const DateTimeSchema = Type.String({
  ref: 'date_time',
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Static<typeof DateTimeSchema>

export const DefinitionsTrackerIdentifierListSchema = Type.Array(TrackerIdentifierSchema, {
  ref: 'definitions-tracker_identifier_list',
  minItems: 1,
  maxItems: 100,
  description: 'An array of tracking IDs.',
})

export type DefinitionsTrackerIdentifierList = Static<typeof DefinitionsTrackerIdentifierListSchema>

export const ErrorLocationSchema = Type.Optional(
  Type.Union([Type.Literal('body'), Type.Literal('path'), Type.Literal('query')], {
    ref: 'error_location',
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    default: 'body',
  }),
)

export type ErrorLocation = Static<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the field that caused the error.' }),
    ),
    location: Type.Optional(ErrorLocationSchema),
    issue: Type.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    ref: 'error_details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'error_link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type ErrorLinkDescription = Static<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INVALID_REQUEST')),
    message: Type.Optional(
      Type.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_400',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export type Error400 = Static<typeof Error400Schema>

export const Error401Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('AUTHENTICATION_FAILURE')),
    message: Type.Optional(
      Type.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_401',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export type Error401 = Static<typeof Error401Schema>

export const Error403Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('NOT_AUTHORIZED')),
    message: Type.Optional(Type.Literal('Authorization failed due to insufficient permissions.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_403',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export type Error403 = Static<typeof Error403Schema>

export const Error404Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_NOT_FOUND')),
    message: Type.Optional(Type.Literal('The specified resource does not exist.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_404',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export type Error404 = Static<typeof Error404Schema>

export const Error409Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_CONFLICT')),
    message: Type.Optional(
      Type.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_409',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export type Error409 = Static<typeof Error409Schema>

export const Error415Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: Type.Optional(
      Type.Literal("The server does not support the request payload's media type."),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_415',
    description: "The server does not support the request payload's media type.",
  },
)

export type Error415 = Static<typeof Error415Schema>

export const Error422Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNPROCESSABLE_ENTITY')),
    message: Type.Optional(
      Type.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_422',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export type Error422 = Static<typeof Error422Schema>

export const Error500Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INTERNAL_SERVER_ERROR')),
    message: Type.Optional(Type.Literal('An internal server error occurred.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_500',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
    examples: [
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
  },
)

export type Error500 = Static<typeof Error500Schema>

export const Error503Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('SERVICE_UNAVAILABLE')),
    message: Type.Optional(Type.Literal('Service Unavailable.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_503',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    examples: [
      {
        name: 'SERVICE_UNAVAILABLE',
        message: 'Service Unavailable.',
        debug_id: '90957fca61718',
        information_link:
          'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
      },
    ],
  },
)

export type Error503 = Static<typeof Error503Schema>

export const TrackingNumberTypeSchema = Type.Union(
  [Type.Literal('CARRIER_PROVIDED'), Type.Literal('E2E_PARTNER_PROVIDED')],
  { ref: 'tracking_number_type', description: 'The tracking number type.' },
)

export type TrackingNumberType = Static<typeof TrackingNumberTypeSchema>

export const TrackingStatusSchema = Type.Union(
  [
    Type.Literal('CANCELLED'),
    Type.Literal('DELIVERED'),
    Type.Literal('LOCAL_PICKUP'),
    Type.Literal('ON_HOLD'),
    Type.Literal('SHIPPED'),
    Type.Literal('SHIPMENT_CREATED'),
    Type.Literal('DROPPED_OFF'),
    Type.Literal('IN_TRANSIT'),
    Type.Literal('RETURNED'),
    Type.Literal('LABEL_PRINTED'),
    Type.Literal('ERROR'),
    Type.Literal('UNCONFIRMED'),
    Type.Literal('PICKUP_FAILED'),
    Type.Literal('DELIVERY_DELAYED'),
    Type.Literal('DELIVERY_SCHEDULED'),
    Type.Literal('DELIVERY_FAILED'),
    Type.Literal('INRETURN'),
    Type.Literal('IN_PROCESS'),
    Type.Literal('NEW'),
    Type.Literal('VOID'),
    Type.Literal('PROCESSED'),
    Type.Literal('NOT_SHIPPED'),
    Type.Literal('COMPLETED'),
  ],
  {
    ref: 'tracking_status',
    description:
      'The status of the item shipment. For allowed values, see <a href="/docs/tracking/reference/shipping-status/">Shipping Statuses</a>.',
  },
)

export type TrackingStatus = Static<typeof TrackingStatusSchema>

export const TrackerSchema = Type.Object(
  {
    transaction_id: Type.String({
      pattern: '^[a-zA-Z0-9]*$',
      minLength: 1,
      maxLength: 50,
      description: 'The PayPal transaction ID.',
    }),
    tracking_number: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The tracking number for the shipment. Carrier information, `carrier` is required if tracking_number is provided.',
      }),
    ),
    tracking_number_type: Type.Optional(TrackingNumberTypeSchema),
    status: TrackingStatusSchema,
    shipment_date: Type.Optional(DateNoTimeSchema),
    carrier: Type.Optional(CarrierSchema),
    carrier_name_other: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER.',
      }),
    ),
    postage_payment_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 64,
        description: 'The postage payment ID.',
        readOnly: true,
      }),
    ),
    notify_buyer: Type.Optional(
      Type.Boolean({
        description:
          'If true , sends an email notification to the buyer of the PayPal transaction. The email contains the tracking information that was uploaded through the API.',
        default: false,
      }),
    ),
    quantity: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 22,
        description: 'The quantity of items shipped.',
        readOnly: true,
      }),
    ),
    tracking_number_validated: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the carrier validated the tracking number.',
        readOnly: true,
      }),
    ),
    last_updated_time: Type.Optional(DateTimeSchema),
    shipment_direction: Type.Optional(
      Type.Union([Type.Literal('FORWARD'), Type.Literal('RETURN')], {
        description:
          'To denote whether the shipment is sent forward to the receiver or returned back.',
      }),
    ),
    shipment_uploader: Type.Optional(
      Type.Union([Type.Literal('MERCHANT'), Type.Literal('CONSUMER'), Type.Literal('PARTNER')], {
        description: 'To denote which party uploaded the shipment tracking info.',
        readOnly: true,
      }),
    ),
    account_id: Type.Optional(
      Type.String({
        pattern: '^[2-9A-HJ-NP-Z]{13}$',
        minLength: 13,
        maxLength: 13,
        description: 'Encrypted PayPal Account ID of the buyer or seller.',
        readOnly: true,
      }),
    ),
    tracking_url: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '^.*$',
        minLength: 1,
        maxLength: 250,
        description: 'Tracking Link of the shipment.',
      }),
    ),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'tracker', description: 'The tracking information for a shipment.' },
)

export type Tracker = Static<typeof TrackerSchema>

export const TrackerListSchema = Type.Array(TrackerSchema, {
  ref: 'tracker_list',
  minItems: 1,
  maxItems: 20,
  description: 'An array of tracking information for shipments.',
})

export type TrackerList = Static<typeof TrackerListSchema>

export const TrackerCollectionSchema = Type.Object(
  { trackers: Type.Optional(TrackerListSchema), links: Type.Optional(LinkDescriptionListSchema) },
  {
    ref: 'tracker_collection',
    description: 'The add tracking information for one or more transactions response details.',
  },
)

export type TrackerCollection = Static<typeof TrackerCollectionSchema>

export const TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema = Type.Array(
  LinkDescriptionSchema,
  {
    ref: 'tracker_identifier_collection_definitions-link_description_list',
    minItems: 1,
    maxItems: 1,
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  },
)

export type TrackerIdentifierCollectionDefinitionsLinkDescriptionList = Static<
  typeof TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema
>

export const TrackerIdentifierCollectionSchema = Type.Object(
  {
    tracker_identifiers: Type.Optional(DefinitionsTrackerIdentifierListSchema),
    links: Type.Optional(TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema),
  },
  {
    ref: 'tracker_identifier_collection',
    description: 'The add tracking information for a PayPal transaction response details.',
  },
)

export type TrackerIdentifierCollection = Static<typeof TrackerIdentifierCollectionSchema>

export const TransactionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TrackingNumberParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AccountIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ pattern: '^[2-9A-HJ-NP-Z]{13}$', minLength: 13, maxLength: 13 }),
  ),
)
export const IdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9-_]*$', minLength: 1, maxLength: 100 })),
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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TrackerCollectionSchema)) },
  },
}
