import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const CertificateActionSchema = Type.Object(
  {
    createdAt: Type.String({ description: 'Date action created' }),
    type: Type.Union([
      Type.Literal('CERTIFICATE_ISSUED'),
      Type.Literal('CERTIFICATE_ORDER_CANCELED'),
      Type.Literal('CERTIFICATE_ORDER_CREATED'),
      Type.Literal('CERTIFICATE_REVOKED'),
      Type.Literal('DOMAIN_VALIDATION_COMPLETE'),
      Type.Literal('FRAUD_DETECTED'),
      Type.Literal('ORG_NAME_CHANGE'),
      Type.Literal('ORG_VALIDATION_COMPLETE'),
      Type.Literal('SAN_DROP'),
    ]),
  },
  { ref: 'CertificateAction' },
)

export type CertificateAction = Static<typeof CertificateActionSchema>

export const ArrayOfCertificateActionSchema = Type.Array(CertificateActionSchema, {
  ref: 'ArrayOfCertificateAction',
})

export type ArrayOfCertificateAction = Static<typeof ArrayOfCertificateActionSchema>

export const CertificateContactSchema = Type.Object(
  {
    email: Type.String({ description: 'Email address of requestor contact' }),
    jobTitle: Type.Optional(
      Type.String({ description: 'Only used for EVSSL. Job title of requestor contact' }),
    ),
    nameFirst: Type.String({ description: 'First name of requestor contact' }),
    nameLast: Type.String({ description: 'Last name of requestor contact' }),
    nameMiddle: Type.Optional(Type.String({ description: 'Middle initial of requestor contact' })),
    phone: Type.String({ description: 'Phone number for requestor contact' }),
    suffix: Type.Optional(Type.String({ description: 'Suffix of requestor contact' })),
  },
  { ref: 'CertificateContact' },
)

export type CertificateContact = Static<typeof CertificateContactSchema>

export const CertificateAddressSchema = Type.Object(
  {
    address1: Type.String({ description: 'Address line 1 of organization address' }),
    address2: Type.Optional(Type.String({ description: 'Address line 2 of organization address' })),
    city: Type.Optional(Type.String({ description: 'City/Locality of organization address' })),
    country: Type.Union(
      [
        Type.Literal('AC'),
        Type.Literal('AD'),
        Type.Literal('AE'),
        Type.Literal('AF'),
        Type.Literal('AG'),
        Type.Literal('AI'),
        Type.Literal('AL'),
        Type.Literal('AM'),
        Type.Literal('AN'),
        Type.Literal('AO'),
        Type.Literal('AQ'),
        Type.Literal('AR'),
        Type.Literal('AS'),
        Type.Literal('AT'),
        Type.Literal('AU'),
        Type.Literal('AW'),
        Type.Literal('AZ'),
        Type.Literal('BA'),
        Type.Literal('BB'),
        Type.Literal('BD'),
        Type.Literal('BE'),
        Type.Literal('BF'),
        Type.Literal('BG'),
        Type.Literal('BH'),
        Type.Literal('BI'),
        Type.Literal('BJ'),
        Type.Literal('BM'),
        Type.Literal('BN'),
        Type.Literal('BO'),
        Type.Literal('BR'),
        Type.Literal('BS'),
        Type.Literal('BT'),
        Type.Literal('BV'),
        Type.Literal('BW'),
        Type.Literal('BY'),
        Type.Literal('BZ'),
        Type.Literal('CA'),
        Type.Literal('CC'),
        Type.Literal('CD'),
        Type.Literal('CF'),
        Type.Literal('CG'),
        Type.Literal('CH'),
        Type.Literal('CI'),
        Type.Literal('CK'),
        Type.Literal('CL'),
        Type.Literal('CM'),
        Type.Literal('CN'),
        Type.Literal('CO'),
        Type.Literal('CR'),
        Type.Literal('CV'),
        Type.Literal('CX'),
        Type.Literal('CY'),
        Type.Literal('CZ'),
        Type.Literal('DE'),
        Type.Literal('DJ'),
        Type.Literal('DK'),
        Type.Literal('DM'),
        Type.Literal('DO'),
        Type.Literal('DZ'),
        Type.Literal('EC'),
        Type.Literal('EE'),
        Type.Literal('EG'),
        Type.Literal('EH'),
        Type.Literal('ER'),
        Type.Literal('ES'),
        Type.Literal('ET'),
        Type.Literal('FI'),
        Type.Literal('FJ'),
        Type.Literal('FK'),
        Type.Literal('FM'),
        Type.Literal('FO'),
        Type.Literal('FR'),
        Type.Literal('GA'),
        Type.Literal('GB'),
        Type.Literal('GD'),
        Type.Literal('GE'),
        Type.Literal('GF'),
        Type.Literal('GG'),
        Type.Literal('GH'),
        Type.Literal('GI'),
        Type.Literal('GL'),
        Type.Literal('GM'),
        Type.Literal('GN'),
        Type.Literal('GP'),
        Type.Literal('GQ'),
        Type.Literal('GR'),
        Type.Literal('GS'),
        Type.Literal('GT'),
        Type.Literal('GU'),
        Type.Literal('GW'),
        Type.Literal('GY'),
        Type.Literal('HK'),
        Type.Literal('HM'),
        Type.Literal('HN'),
        Type.Literal('HR'),
        Type.Literal('HT'),
        Type.Literal('HU'),
        Type.Literal('ID'),
        Type.Literal('IE'),
        Type.Literal('IL'),
        Type.Literal('IM'),
        Type.Literal('IN'),
        Type.Literal('IO'),
        Type.Literal('IQ'),
        Type.Literal('IS'),
        Type.Literal('IT'),
        Type.Literal('JE'),
        Type.Literal('JM'),
        Type.Literal('JO'),
        Type.Literal('JP'),
        Type.Literal('KE'),
        Type.Literal('KG'),
        Type.Literal('KH'),
        Type.Literal('KI'),
        Type.Literal('KM'),
        Type.Literal('KN'),
        Type.Literal('KR'),
        Type.Literal('KW'),
        Type.Literal('KY'),
        Type.Literal('KZ'),
        Type.Literal('LA'),
        Type.Literal('LB'),
        Type.Literal('LC'),
        Type.Literal('LI'),
        Type.Literal('LK'),
        Type.Literal('LR'),
        Type.Literal('LS'),
        Type.Literal('LT'),
        Type.Literal('LU'),
        Type.Literal('LV'),
        Type.Literal('LY'),
        Type.Literal('MA'),
        Type.Literal('MC'),
        Type.Literal('MD'),
        Type.Literal('ME'),
        Type.Literal('MG'),
        Type.Literal('MH'),
        Type.Literal('ML'),
        Type.Literal('MM'),
        Type.Literal('MN'),
        Type.Literal('MO'),
        Type.Literal('MP'),
        Type.Literal('MQ'),
        Type.Literal('MR'),
        Type.Literal('MS'),
        Type.Literal('MT'),
        Type.Literal('MU'),
        Type.Literal('MV'),
        Type.Literal('MW'),
        Type.Literal('MX'),
        Type.Literal('MY'),
        Type.Literal('MZ'),
        Type.Literal('NA'),
        Type.Literal('NC'),
        Type.Literal('NE'),
        Type.Literal('NF'),
        Type.Literal('NG'),
        Type.Literal('NI'),
        Type.Literal('NL'),
        Type.Literal('NO'),
        Type.Literal('NP'),
        Type.Literal('NR'),
        Type.Literal('NU'),
        Type.Literal('NZ'),
        Type.Literal('OM'),
        Type.Literal('PA'),
        Type.Literal('PE'),
        Type.Literal('PF'),
        Type.Literal('PG'),
        Type.Literal('PH'),
        Type.Literal('PK'),
        Type.Literal('PL'),
        Type.Literal('PM'),
        Type.Literal('PN'),
        Type.Literal('PR'),
        Type.Literal('PS'),
        Type.Literal('PT'),
        Type.Literal('PW'),
        Type.Literal('PY'),
        Type.Literal('QA'),
        Type.Literal('RE'),
        Type.Literal('RO'),
        Type.Literal('RS'),
        Type.Literal('RU'),
        Type.Literal('RW'),
        Type.Literal('SA'),
        Type.Literal('SB'),
        Type.Literal('SC'),
        Type.Literal('SE'),
        Type.Literal('SG'),
        Type.Literal('SH'),
        Type.Literal('SI'),
        Type.Literal('SJ'),
        Type.Literal('SK'),
        Type.Literal('SL'),
        Type.Literal('SM'),
        Type.Literal('SN'),
        Type.Literal('SO'),
        Type.Literal('SR'),
        Type.Literal('ST'),
        Type.Literal('SV'),
        Type.Literal('SZ'),
        Type.Literal('TC'),
        Type.Literal('TD'),
        Type.Literal('TF'),
        Type.Literal('TG'),
        Type.Literal('TH'),
        Type.Literal('TJ'),
        Type.Literal('TK'),
        Type.Literal('TL'),
        Type.Literal('TM'),
        Type.Literal('TN'),
        Type.Literal('TO'),
        Type.Literal('TP'),
        Type.Literal('TR'),
        Type.Literal('TT'),
        Type.Literal('TV'),
        Type.Literal('TW'),
        Type.Literal('TZ'),
        Type.Literal('UA'),
        Type.Literal('UG'),
        Type.Literal('UM'),
        Type.Literal('US'),
        Type.Literal('UY'),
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
        Type.Literal('YT'),
        Type.Literal('YU'),
        Type.Literal('ZA'),
        Type.Literal('ZM'),
        Type.Literal('ZW'),
      ],
      { description: 'Two character country code of organization' },
    ),
    postalCode: Type.Optional(Type.String({ description: 'Postal code of organization address' })),
    state: Type.Optional(
      Type.String({ description: 'Full name of State/Province/Territory of organization address' }),
    ),
  },
  { ref: 'CertificateAddress' },
)

export type CertificateAddress = Static<typeof CertificateAddressSchema>

export const JurisdictionOfIncorporationSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    country: Type.String(),
    county: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
  },
  { ref: 'JurisdictionOfIncorporation' },
)

export type JurisdictionOfIncorporation = Static<typeof JurisdictionOfIncorporationSchema>

export const CertificateOrganizationSchema = Type.Object(
  {
    address: CertificateAddressSchema,
    assumedName: Type.Optional(
      Type.String({
        description: 'Only for EVSSL. The DBA(does business as) name for the organization.',
      }),
    ),
    jurisdictionOfIncorporation: Type.Optional(JurisdictionOfIncorporationSchema),
    name: Type.String({ description: 'Name of organization that owns common name' }),
    phone: Type.String({ description: 'Phone number for organization' }),
    registrationAgent: Type.Optional(Type.String({ description: 'Only for EVSSL.' })),
    registrationNumber: Type.Optional(Type.String({ description: 'Only for EVSSL.' })),
  },
  { ref: 'CertificateOrganization' },
)

export type CertificateOrganization = Static<typeof CertificateOrganizationSchema>

export const SubjectAlternativeNameDetailsSchema = Type.Object(
  {
    status: Type.Union(
      [
        Type.Literal('PENDING'),
        Type.Literal('INVALID'),
        Type.Literal('COMPLETED'),
        Type.Literal('FRAUD'),
      ],
      { description: 'Total number of page results' },
    ),
    subjectAlternativeName: Type.String({
      description: 'Subject alternative name to be included in certificate',
    }),
  },
  { ref: 'SubjectAlternativeNameDetails' },
)

export type SubjectAlternativeNameDetails = Static<typeof SubjectAlternativeNameDetailsSchema>

export const CertificateSchema = Type.Object(
  {
    certificateId: Type.String({
      description:
        'The unique identifier of the certificate request. Only present if no errors returned',
    }),
    commonName: Type.Optional(Type.String({ description: 'Common name of certificate' })),
    contact: CertificateContactSchema,
    createdAt: Type.String({ description: 'The date the certificate was ordered.' }),
    deniedReason: Type.Optional(
      Type.String({ description: 'Only present if certificate order has been denied' }),
    ),
    organization: Type.Optional(CertificateOrganizationSchema),
    period: Type.Integer({ description: 'Validity period of order. Specified in years' }),
    productType: Type.Union(
      [
        Type.Literal('DV_SSL'),
        Type.Literal('DV_WILDCARD_SSL'),
        Type.Literal('EV_SSL'),
        Type.Literal('OV_CS'),
        Type.Literal('OV_DS'),
        Type.Literal('OV_SSL'),
        Type.Literal('OV_WILDCARD_SSL'),
        Type.Literal('UCC_DV_SSL'),
        Type.Literal('UCC_EV_SSL'),
        Type.Literal('UCC_OV_SSL'),
      ],
      { description: 'Certificate product type' },
    ),
    progress: Type.Optional(
      Type.Integer({ description: 'Percentage of completion for certificate vetting' }),
    ),
    revokedAt: Type.Optional(
      Type.String({ description: 'The revocation date of certificate (if revoked).' }),
    ),
    rootType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GODADDY_SHA_1'),
          Type.Literal('GODADDY_SHA_2'),
          Type.Literal('STARFIELD_SHA_1'),
          Type.Literal('STARFIELD_SHA_2'),
        ],
        { description: 'Root Type' },
      ),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Serial number of certificate (if issued or revoked)' }),
    ),
    serialNumberHex: Type.Optional(
      Type.String({
        description: 'Hexadecmial format for Serial number of certificate(if issued or revoked)',
      }),
    ),
    slotSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIVE'),
          Type.Literal('TEN'),
          Type.Literal('FIFTEEN'),
          Type.Literal('TWENTY'),
          Type.Literal('THIRTY'),
          Type.Literal('FOURTY'),
          Type.Literal('FIFTY'),
          Type.Literal('ONE_HUNDRED'),
        ],
        { description: 'Number of subject alternative names(SAN) to be included in certificate ' },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('PENDING_ISSUANCE'),
        Type.Literal('ISSUED'),
        Type.Literal('REVOKED'),
        Type.Literal('CANCELED'),
        Type.Literal('DENIED'),
        Type.Literal('PENDING_REVOCATION'),
        Type.Literal('PENDING_REKEY'),
        Type.Literal('UNUSED'),
        Type.Literal('EXPIRED'),
      ],
      { description: 'Status of certificate' },
    ),
    subjectAlternativeNames: Type.Optional(
      Type.Array(SubjectAlternativeNameDetailsSchema, {
        description: 'Contains subject alternative names set',
      }),
    ),
    validEnd: Type.Optional(
      Type.String({
        description: "The end date of the certificate's validity (if issued or revoked).",
      }),
    ),
    validStart: Type.Optional(
      Type.String({
        description: "The start date of the certificate's validity (if issued or revoked).",
      }),
    ),
  },
  { ref: 'Certificate' },
)

export type Certificate = Static<typeof CertificateSchema>

export const PEMCertificatesSchema = Type.Object(
  {
    certificate: Type.String({ description: 'End entity certificate in PEM format' }),
    cross: Type.Optional(
      Type.String({ description: 'CA Cross Intermediate certificate in PEM format' }),
    ),
    intermediate: Type.Optional(
      Type.String({ description: 'CA Signing Intermediate certificate in PEM format' }),
    ),
    root: Type.Optional(Type.String({ description: 'CA Root certificate in PEM format' })),
  },
  { ref: 'PEMCertificates' },
)

export type PEMCertificates = Static<typeof PEMCertificatesSchema>

export const CertificateBundleSchema = Type.Object(
  {
    pems: PEMCertificatesSchema,
    serialNumber: Type.String({ description: 'Serial number of certificate requested' }),
  },
  { ref: 'CertificateBundle' },
)

export type CertificateBundle = Static<typeof CertificateBundleSchema>

export const CertificateCallbackSchema = Type.Object(
  {
    callbackUrl: Type.String({
      description: 'Callback url registered to receive stateful actions',
    }),
  },
  { ref: 'CertificateCallback' },
)

export type CertificateCallback = Static<typeof CertificateCallbackSchema>

export const CertificateOrganizationCreateSchema = Type.Object(
  {
    address: Type.Optional(CertificateAddressSchema),
    assumedName: Type.Optional(
      Type.String({
        description: 'Only for EVSSL. The DBA(does business as) name for the organization.',
      }),
    ),
    name: Type.String({ description: 'Name of organization that owns common name' }),
    phone: Type.String({ description: 'Phone number for organization' }),
    registrationAgent: Type.Optional(Type.String({ description: 'Only for EVSSL.' })),
    registrationNumber: Type.Optional(Type.String({ description: 'Only for EVSSL.' })),
  },
  { ref: 'CertificateOrganizationCreate' },
)

export type CertificateOrganizationCreate = Static<typeof CertificateOrganizationCreateSchema>

export const CertificateCreateSchema = Type.Object(
  {
    callbackUrl: Type.Optional(
      Type.String({
        description:
          'Required if client would like to receive stateful actions via callback during certificate lifecyle',
      }),
    ),
    commonName: Type.Optional(
      Type.String({
        description:
          'Name to be secured in certificate. If provided, CN field in CSR will be ignored.',
      }),
    ),
    contact: CertificateContactSchema,
    csr: Type.String({ description: 'Certificate Signing Request' }),
    intelVPro: Type.Optional(Type.Boolean({ description: 'Only used for OV', default: false })),
    organization: Type.Optional(CertificateOrganizationCreateSchema),
    period: Type.Integer({ description: 'Number of years for certificate validity period' }),
    productType: Type.Union(
      [
        Type.Literal('DV_SSL'),
        Type.Literal('DV_WILDCARD_SSL'),
        Type.Literal('EV_SSL'),
        Type.Literal('OV_CS'),
        Type.Literal('OV_DS'),
        Type.Literal('OV_SSL'),
        Type.Literal('OV_WILDCARD_SSL'),
        Type.Literal('UCC_DV_SSL'),
        Type.Literal('UCC_EV_SSL'),
        Type.Literal('UCC_OV_SSL'),
      ],
      { description: 'Type of product requesting a certificate. Only required non-renewal' },
    ),
    rootType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GODADDY_SHA_1'),
          Type.Literal('GODADDY_SHA_2'),
          Type.Literal('STARFIELD_SHA_1'),
          Type.Literal('STARFIELD_SHA_2'),
        ],
        {
          description:
            'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
          default: 'STARFIELD_SHA_2',
        },
      ),
    ),
    slotSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIVE'),
          Type.Literal('TEN'),
          Type.Literal('FIFTEEN'),
          Type.Literal('TWENTY'),
          Type.Literal('THIRTY'),
          Type.Literal('FOURTY'),
          Type.Literal('FIFTY'),
          Type.Literal('ONE_HUNDRED'),
        ],
        { description: 'Number of subject alternative names(SAN) to be included in certificate ' },
      ),
    ),
    subjectAlternativeNames: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
      }),
    ),
  },
  { ref: 'CertificateCreate' },
)

export type CertificateCreate = Static<typeof CertificateCreateSchema>

export const CertificateDetailV2Schema = Type.Object(
  {
    certificateId: Type.String({
      description:
        'The unique identifier of the certificate request. Only present if no errors returned',
    }),
    commonName: Type.String({ description: 'Common name of certificate' }),
    completedAt: Type.Optional(
      Type.String({ description: 'The date the certificate request completed processing.' }),
    ),
    contact: CertificateContactSchema,
    createdAt: Type.String({ description: 'The date the certificate was ordered.' }),
    csr: Type.Optional(
      Type.String({ description: 'Certificate signing request (if present) in PEM format' }),
    ),
    deniedReason: Type.Optional(
      Type.String({ description: 'Only present if certificate order has been denied' }),
    ),
    organization: Type.Optional(CertificateOrganizationSchema),
    period: Type.Integer({ description: 'Validity period of order. Specified in years' }),
    progress: Type.Optional(
      Type.Integer({ description: 'Percentage of completion for certificate vetting' }),
    ),
    renewalAvailable: Type.Optional(
      Type.Boolean({ description: 'Only returned when a renewal is available.' }),
    ),
    revokedAt: Type.Optional(
      Type.String({ description: 'The revocation date of certificate (if revoked).' }),
    ),
    rootType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GODADDY_SHA_1'),
          Type.Literal('GODADDY_SHA_2'),
          Type.Literal('STARFIELD_SHA_1'),
          Type.Literal('STARFIELD_SHA_2'),
        ],
        {
          description:
            'Root type: \n  * `GODADDY_SHA_1` - GoDaddy (Secure Hash Algorithm 1) SHA-1 root type\n  * `GODADDY_SHA_2` - GoDaddy (Secure Hash Algorithm 2) SHA-2 root type\n  * `STARFIELD_SHA_1` - Starfield SHA-1 root type\n  * `STARFIELD_SHA_2` - Starfield SHA-2 root type\n',
        },
      ),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Serial number of certificate (if issued or revoked)' }),
    ),
    serialNumberHex: Type.Optional(
      Type.String({
        description: 'Hexadecmial format for Serial number of certificate(if issued or revoked)',
      }),
    ),
    slotSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIVE'),
          Type.Literal('TEN'),
          Type.Literal('FIFTEEN'),
          Type.Literal('TWENTY'),
          Type.Literal('THIRTY'),
          Type.Literal('FOURTY'),
          Type.Literal('FIFTY'),
          Type.Literal('ONE_HUNDRED'),
        ],
        {
          description:
            'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
        },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('PENDING_ISSUANCE'),
        Type.Literal('ISSUED'),
        Type.Literal('REVOKED'),
        Type.Literal('CANCELED'),
        Type.Literal('DENIED'),
        Type.Literal('PENDING_REVOCATION'),
        Type.Literal('PENDING_REKEY'),
        Type.Literal('UNUSED'),
        Type.Literal('EXPIRED'),
      ],
      {
        description:
          'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\\n  * `UNUSED` - Certificate in an error state\n',
      },
    ),
    subjectAlternativeNames: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('DV_SSL'),
        Type.Literal('DV_WILDCARD_SSL'),
        Type.Literal('EV_SSL'),
        Type.Literal('OV_CODE_SIGNING'),
        Type.Literal('OV_DRIVER_SIGNING'),
        Type.Literal('OV_SSL'),
        Type.Literal('OV_WILDCARD_SSL'),
        Type.Literal('UCC_DV_SSL'),
        Type.Literal('UCC_EV_SSL'),
        Type.Literal('UCC_OV_SSL'),
      ],
      {
        description:
          'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
      },
    ),
    validEndAt: Type.Optional(
      Type.String({
        description: "The end date of the certificate's validity (if issued or revoked).",
      }),
    ),
    validStartAt: Type.Optional(
      Type.String({
        description: "The start date of the certificate's validity (if issued or revoked).",
      }),
    ),
  },
  { ref: 'CertificateDetailV2' },
)

export type CertificateDetailV2 = Static<typeof CertificateDetailV2Schema>

export const CertificateEmailHistorySchema = Type.Object(
  {
    accountId: Type.Integer({ description: 'Shopper Id requested certificate' }),
    body: Type.String({ description: 'Email message' }),
    dateEntered: Type.String({ description: 'Date email sent' }),
    fromType: Type.String({ description: 'Email from address' }),
    id: Type.Integer({ description: 'Email Id' }),
    recipients: Type.String({ description: 'Email address email was sent' }),
    subject: Type.String({ description: 'Email subject' }),
    templateType: Type.String({ description: 'Email template type name' }),
  },
  { ref: 'CertificateEmailHistory' },
)

export type CertificateEmailHistory = Static<typeof CertificateEmailHistorySchema>

export const CertificateIdentifierSchema = Type.Object(
  {
    certificateId: Type.String({
      description: 'The unique identifier of the certificate request. Only present if verified.',
    }),
  },
  { ref: 'CertificateIdentifier' },
)

export type CertificateIdentifier = Static<typeof CertificateIdentifierSchema>

export const CertificateReissueSchema = Type.Object(
  {
    callbackUrl: Type.Optional(
      Type.String({
        description:
          'Required if client would like to receive stateful action via callback during certificate lifecyle',
      }),
    ),
    commonName: Type.Optional(
      Type.String({
        description: 'The common name of certificate to be secured',
        default: 'Existing common name',
      }),
    ),
    csr: Type.Optional(
      Type.String({ description: 'Certificate Signing Request.', default: 'Existing CSR' }),
    ),
    delayExistingRevoke: Type.Optional(
      Type.Integer({
        maximum: 168,
        description:
          'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
        default: 72,
      }),
    ),
    forceDomainRevetting: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
      }),
    ),
    rootType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GODADDY_SHA_1'),
          Type.Literal('GODADDY_SHA_2'),
          Type.Literal('STARFIELD_SHA_1'),
          Type.Literal('STARFIELD_SHA_2'),
        ],
        {
          description:
            'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
          default: 'GODADDY_SHA_1',
        },
      ),
    ),
    subjectAlternativeNames: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Only used for UCC products. An array of subject alternative names to include in certificate.',
      }),
    ),
  },
  { ref: 'CertificateReissue' },
)

export type CertificateReissue = Static<typeof CertificateReissueSchema>

export const CertificateRenewSchema = Type.Object(
  {
    callbackUrl: Type.Optional(
      Type.String({
        description:
          'Required if client would like to receive stateful actions via callback during certificate lifecyle',
      }),
    ),
    commonName: Type.Optional(
      Type.String({
        description: 'The common name of certificate to be secured',
        default: 'Existing common name',
      }),
    ),
    csr: Type.Optional(
      Type.String({ description: 'Certificate Signing Request.', default: 'Existing CSR' }),
    ),
    period: Type.Optional(
      Type.Integer({
        description:
          'Number of years for certificate validity period, if different from previous certificate',
        default: 0,
      }),
    ),
    rootType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GODADDY_SHA_1'),
          Type.Literal('GODADDY_SHA_2'),
          Type.Literal('STARFIELD_SHA_1'),
          Type.Literal('STARFIELD_SHA_2'),
        ],
        {
          description:
            'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
          default: 'GODADDY_SHA_1',
        },
      ),
    ),
    subjectAlternativeNames: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
      }),
    ),
  },
  { ref: 'CertificateRenew' },
)

export type CertificateRenew = Static<typeof CertificateRenewSchema>

export const CertificateRevokeSchema = Type.Object(
  {
    reason: Type.Union(
      [
        Type.Literal('AFFILIATION_CHANGED'),
        Type.Literal('CESSATION_OF_OPERATION'),
        Type.Literal('KEY_COMPROMISE'),
        Type.Literal('PRIVILEGE_WITHDRAWN'),
        Type.Literal('SUPERSEDED'),
      ],
      { description: 'Reason for revocation' },
    ),
  },
  { ref: 'CertificateRevoke' },
)

export type CertificateRevoke = Static<typeof CertificateRevokeSchema>

export const CertificateSiteSealSchema = Type.Object(
  { html: Type.String({ description: 'Certificate Seal HTML' }) },
  { ref: 'CertificateSiteSeal' },
)

export type CertificateSiteSeal = Static<typeof CertificateSiteSealSchema>

export const CertificateSummaryV2Schema = Type.Object(
  {
    certificateId: Type.String({
      description: 'The unique identifier of the certificate request.',
    }),
    commonName: Type.String({ description: 'Common name for the certificate request.' }),
    completedAt: Type.Optional(
      Type.String({
        description:
          'The date the certificate request completed processing (if issued or revoked).',
      }),
    ),
    createdAt: Type.String({ description: 'Date that the certificate request was received.' }),
    period: Type.Integer({ description: 'Validity period of order. Specified in years.' }),
    renewalAvailable: Type.Optional(
      Type.Boolean({ description: 'Only returned when a renewal is available.' }),
    ),
    revokedAt: Type.Optional(
      Type.String({ description: 'The revocation date of certificate (if revoked).' }),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Serial number of certificate (if issued or revoked).' }),
    ),
    slotSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('FIVE'),
          Type.Literal('TEN'),
          Type.Literal('FIFTEEN'),
          Type.Literal('TWENTY'),
          Type.Literal('THIRTY'),
          Type.Literal('FOURTY'),
          Type.Literal('FIFTY'),
          Type.Literal('ONE_HUNDRED'),
        ],
        {
          description:
            'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
        },
      ),
    ),
    status: Type.Union(
      [
        Type.Literal('ISSUED'),
        Type.Literal('CANCELED'),
        Type.Literal('DENIED'),
        Type.Literal('EXPIRED'),
        Type.Literal('PENDING_ISSUANCE'),
        Type.Literal('PENDING_REKEY'),
        Type.Literal('PENDING_REVOCATION'),
        Type.Literal('REVOKED'),
        Type.Literal('UNUSED'),
      ],
      {
        description:
          'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\n  * `UNUSED` - Certificate in an error state\n',
      },
    ),
    subjectAlternativeNames: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Subject Alternative names (if UCC). Collection of subjectAlternativeNames to be included in certificate.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('DV_SSL'),
        Type.Literal('DV_WILDCARD_SSL'),
        Type.Literal('EV_SSL'),
        Type.Literal('OV_CODE_SIGNING'),
        Type.Literal('OV_DRIVER_SIGNING'),
        Type.Literal('OV_SSL'),
        Type.Literal('OV_WILDCARD_SSL'),
        Type.Literal('UCC_DV_SSL'),
        Type.Literal('UCC_EV_SSL'),
        Type.Literal('UCC_OV_SSL'),
      ],
      {
        description:
          'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
      },
    ),
    validEndAt: Type.Optional(
      Type.String({
        description: "The end date of the certificate's validity (if issued or revoked).",
      }),
    ),
    validStartAt: Type.Optional(
      Type.String({
        description: "The start date of the certificate's validity (if issued or revoked).",
      }),
    ),
  },
  { ref: 'CertificateSummaryV2' },
)

export type CertificateSummaryV2 = Static<typeof CertificateSummaryV2Schema>

export const PaginationSchema = Type.Object(
  {
    first: Type.Optional(Type.String({ description: 'URI to access the first page' })),
    last: Type.Optional(Type.String({ description: 'URI to access the last page' })),
    next: Type.Optional(Type.String({ description: 'URI to access the next page' })),
    previous: Type.Optional(Type.String({ description: 'URI to access the previous page' })),
    total: Type.Optional(Type.Integer({ description: 'Number of records available' })),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const CertificateSummariesV2Schema = Type.Object(
  {
    certificates: Type.Array(CertificateSummaryV2Schema, {
      description: 'List of certificates for a specified customer.',
    }),
    pagination: PaginationSchema,
  },
  { ref: 'CertificateSummariesV2' },
)

export type CertificateSummariesV2 = Static<typeof CertificateSummariesV2Schema>

export const DomainVerificationSummarySchema = Type.Object(
  {
    createdAt: Type.String({
      description: 'Timestamp indicating when the domain verification process was started',
    }),
    dceToken: Type.Optional(
      Type.String({ description: 'DCE verification type token (if DCE verification type).' }),
    ),
    domain: Type.String({ description: 'Domain name' }),
    domainEntityId: Type.Integer({
      description:
        'A unique identifier that can be leveraged for retrieving domain verification related information. Primarily used when troubleshooting a request',
    }),
    modifiedAt: Type.String({
      description: 'Timestamp indicating when the domain verification process was last updated',
    }),
    status: Type.Union(
      [
        Type.Literal('COMPLETED'),
        Type.Literal('FAILED_VERIFICATION'),
        Type.Literal('VERIFIED_POSSIBLE_FRAUD'),
        Type.Literal('DROPPED'),
        Type.Literal('DROPPED_CERTIFICATE_AUTHORITY_AUTHORIZATION'),
        Type.Literal('DROPPED_GOOGLE_SAFE_BROWSING'),
        Type.Literal('INVALID'),
        Type.Literal('AWAITING'),
        Type.Literal('PENDING_POSSIBLE_FRAUD'),
        Type.Literal('REVOKED_CERTIFICATE'),
      ],
      {
        description:
          'Domain verification status: \n  * `AWAITING` - Verification pending customer input\n  * `INVALID` - SAN connected to a cancelled request\n  * `COMPLETED` - Verification completed\n  * `FAILED_VERIFICATION` - Verification failed\n  * `PENDING_POSSIBLE_FRAUD` - Flagged for a system level fraud review\n  * `VERIFIED_POSSIBLE_FRAUD` - Fraud detection reviewed but verified\n  * `DROPPED` - SAN dropped from request\n  * `REVOKED_CERT` - Certificate revoked\n  * `DROPPED_GOOGLE_SAFE_BROWSING` - SAN dropped from request due to Google Safe Browsing check\n  * `DROPPED_CERTIFICATE_AUTHORITY_AUTHORIZATION` - SAN dropped from request due to Certificate Authorization Authority DNS record check\n',
      },
    ),
    type: Type.Union(
      [
        Type.Literal('DOMAIN_CONTROL_EMAIL'),
        Type.Literal('AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMIN'),
        Type.Literal('AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMINSTRATOR'),
        Type.Literal('AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_HOST_MASTER'),
        Type.Literal('AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_POST_MASTER'),
        Type.Literal('AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_WEB_MASTER'),
        Type.Literal('DOMAIN_ACCESS_EMAIL'),
        Type.Literal('DOMAIN_ACCESS_LETTER'),
        Type.Literal('DOMAIN_ZONE_CONTROL'),
        Type.Literal('MANUAL_DOMAIN_ACCESS_EMAIL'),
        Type.Literal('PREVIOUS_DOMAIN_ACCESS_EMAIL'),
        Type.Literal('REGISTRATION_AUTHORITY_DOMAIN_ACCESS_LETTER'),
        Type.Literal('REGISTRATION_AUTHORITY_DOMAIN_ZONE_CONTROL'),
        Type.Literal('REGISTRATION_AUTHORITY_OVERRIDE'),
        Type.Literal('REGISTRATION_AUTHORITY_WEBSITE_CONTROL'),
        Type.Literal('CUSTOMER_OWNED'),
        Type.Literal('WEBSITE_CONTROL'),
      ],
      {
        description:
          'Domain verification type: \n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMIN` - Domain verified using domain control verification email sent to admin@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMINSTRATOR` - Domain verified using domain control verification email sent to administrator@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_HOST_MASTER` - Domain verified using domain control verification email sent to hostmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_POST_MASTER` - Domain verified using domain control verification email sent to postmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_WEB_MASTER` - Domain verified using domain control verification email sent to webmaster@<your.domain.com>\n  * `DOMAIN_ACCESS_EMAIL` - Domain verified using a domain access email\n  * `DOMAIN_ACCESS_LETTER` - Customer completed a domain access letter which was used for domain verification\n  * `DOMAIN_CONTROL_EMAIL` - Domain verified using HTML file or DNS zone file text value\n  * `DOMAIN_ZONE_CONTROL` - DNS zone file containing a pre-generated text value used for domain verification\n  * `MANUAL_DOMAIN_ACCESS_EMAIL` - DAE sent to an email address manually entered by a rep\n  * `PREVIOUS_DOMAIN_ACCESS_EMAIL` - Customers domain access email for a prior certificate request was used for domain verification\n  * `REGISTRATION_AUTHORITY_DOMAIN_ACCESS_LETTER` - Representative reviewed a customer provided domain access letter and verified domain\n  * `REGISTRATION_AUTHORITY_DOMAIN_ZONE_CONTROL` - Representative verified domain using a manual domain zone control check\n  * `REGISTRATION_AUTHORITY_OVERRIDE` - Representative verified domain using alternative methods\n  * `REGISTRATION_AUTHORITY_WEBSITE_CONTROL` - Representative verified domain using a manual website control check\n  * `CUSTOMER_OWNED` - Validated customer account information used for domain control verification\n  * `WEBSITE_CONTROL` - HTML file in root website directory containing pre-generated value used for domain control verification\n',
      },
    ),
    usage: Type.Union([Type.Literal('COMMON_NAME'), Type.Literal('SUBJECT_ALTERNATIVE_NAME')], {
      description: 'Type of domain name used for domain verification',
    }),
  },
  { ref: 'DomainVerificationSummary' },
)

export type DomainVerificationSummary = Static<typeof DomainVerificationSummarySchema>

export const DomainVerificationDetailSchema = Type.Intersect(
  [
    DomainVerificationSummarySchema,
    Type.Object({
      certificateAuthorityAuthorization: Type.Optional(
        Type.Object(
          {
            completedAt: Type.Optional(
              Type.String({
                description: 'The date the certificate request completed processing.',
              }),
            ),
            queryPaths: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Details all the individual DNS paths that were scanned for CAA records for this domain, as detailed by RFC 6844. This element not only contains the parts determined from parsing the domain, but also any CNAME or DNAME targets specified by any of those individual parts.',
              }),
            ),
            recommendations: Type.Optional(
              Type.Array(
                Type.Union(
                  [
                    Type.Literal('ADD_CA_TO_CAA'),
                    Type.Literal('CREATE_TARGET_DOMAIN_CAA'),
                    Type.Literal('DISABLE_DNSSEC'),
                    Type.Literal('FIX_CRITICAL_TAG'),
                    Type.Literal('VALIDATE_SOA'),
                  ],
                  {
                    description:
                      "* `ADD_CA_TO_CAA` - The system found a CAA record in the domain hierarchy, but it did not find our CA in the record's values. Add `godaddy.com` or `starfieldtech.com` to the CAA record's values.\n* `CREATE_TARGET_DOMAIN_CAA` - Create a CAA record on the specified domain with `godaddy.com` or `starfieldtech.com` as the value. If the system finds a CAA record in the specified domain, it will stop scanning the domain hierarchy, thereby preventing potentially problematic parent domain paths from being scanned.\n* `DISABLE_DNSSEC` - Disable DNSSEC on the domain if CAA lookups fail and a DNSSEC scan is being used as the method for determining if the specified domain can remain in the certificate request.\n* `FIX_CRITICAL_TAG` - When setting the critical flag in a CAA record, you must ensure you're using a well-known tag, per RFC 6844.\n* `VALIDATE_SOA` - Make sure all queryPaths for the specified domain have an SOA record pointing to a valid publicly-accessible nameserver and respond in a timely fashion.\n",
                  },
                ),
                {
                  description:
                    'Returns a list of fix recommendations if the query was unsuccessful, or if the domain was dropped from the certificate request, so that a subsequent certificate request with the specified domain will successfully pass its CAA scan.',
                },
              ),
            ),
            status: Type.Optional(
              Type.Union(
                [
                  Type.Literal('PENDING'),
                  Type.Literal('REMOVED_DNS_ERROR'),
                  Type.Literal('REMOVED_DNSSEC_ENABLED'),
                  Type.Literal('REMOVED_NOT_FOUND_CA'),
                  Type.Literal('REMOVED_UNKNOWN_CRITICAL_TAG'),
                  Type.Literal('SUCCESS_CAA'),
                  Type.Literal('SUCCESS_DNSSEC'),
                ],
                {
                  description:
                    'Returns the status of the CAA Lookup for the specified domain:\n* `PENDING` - The CAA lookup has not yet been attempted for the specified domain.\n* `REMOVED_DNS_ERROR` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNS errors then prevented the system from determining if DNSSEC was enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_DNSSEC_ENABLED` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNSSEC was determined to be enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_NOT_FOUND_CA` - CAA records were found during the CAA lookup for the speicified domain, but `godaddy.com` or `starfieldtech.com` was not listed as a value, thereby not allowing us to issue a certificate with this domain. The specified domain was removed from the certificate request.\n* `REMOVED_UNKNOWN_CRITICAL_TAG` - A CAA record was found during the CAA lookup with its Critical bit set, as outlined by RFC 6844, yet the Tag of the CAA record was not understood (as outlined by RFC 6844). The specified domain was removed from the certificate request.\n* `SUCCESS_CAA` - The CAA lookup was successful for the specified domain, and the domain can remain in the certificate request.\n* `SUCCESS_DNSSEC` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. The system detemined that DNSSEC was not enabled for the specified domain, so the domain is allowed to remain in the certificate request.\n',
                },
              ),
            ),
          },
          {
            description:
              "Contains information about the last Certificate Authority Authorization (CAA) Lookup details for the specified domain.\n\nIn order for a domain to be eligible to be included in the certificate, the entire domain hierarchy must be scanned for DNS CAA records, as outlined by RFC 6844.\n\nThe absence of any CAA records found in the domain hierarchy indicates that the domain may be included in the certificate. Alternatively, if CAA records are found when scanning the domain hierarchy, the domain may be included in the certificate as long as `godaddy.com` or `starfieldtech.com` is found in the DNS record value. However, if CAA records are found, yet `godaddy.com` or `starfieldtech.com` is not found in any CAA record's value, then we must drop the domain from the certificate request.\n\nIn the case where there are repeated DNS errors when scanning the domain hierarchy for CAA records, thus ending in an unsuccessful scan, then the domain can still be included in the certificate provided the primary domain is not setup with DNSSEC. Conversely, if DNSSEC is found to be setup on the primary domain when scanning following repeated CAA failures, the domain must be dropped from the certificate request. Finally, if DNS errors persist to the point where a successful DNSSEC query could not be obtained, then the domain must be dropped from the certificate request.\n",
          },
        ),
      ),
    }),
  ],
  { ref: 'DomainVerificationDetail' },
)

export type DomainVerificationDetail = Static<typeof DomainVerificationDetailSchema>

export const ErrorFieldSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    message: Type.Optional(
      Type.String({ description: 'Description of the problem with the contents of the field' }),
    ),
    path: Type.String({
      description: 'JSONPath referring to the field within the submitted data containing an error',
    }),
  },
  { ref: 'ErrorField' },
)

export type ErrorField = Static<typeof ErrorFieldSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'Description of the error' })),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorLimitSchema = Type.Intersect(
  [
    Type.Object({
      retryAfterSec: Type.Integer({
        description: 'Number of seconds to wait before attempting a similar request',
      }),
    }),
    ErrorSchema,
  ],
  { ref: 'ErrorLimit' },
)

export type ErrorLimit = Static<typeof ErrorLimitSchema>

export const ExternalAccountBindingSchema = Type.Object(
  {
    directoryUrl: Type.String({ description: 'ACME directory resource URL.' }),
    hmacKey: Type.String({ description: 'EAB HMAC key for the ACME account' }),
    keyId: Type.String({ description: 'EAB key identifier for the ACME account.' }),
  },
  { ref: 'ExternalAccountBinding' },
)

export type ExternalAccountBinding = Static<typeof ExternalAccountBindingSchema>

export const CertificateIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CustomerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomainParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)

export const _401Response = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Authentication info not sent or is invalid',
  'x-error-codes': ['UNAUTHORIZED'],
}
export const _403Response = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Authenticated user is not allowed access',
  'x-error-codes': ['ACCESS_DENIED'],
}
export const _404Response = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Resource not found',
  'x-error-codes': ['NOT_FOUND'],
}
export const _422Response = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Application-specific request error',
  'x-error-codes': ['INVALID_INPUT'],
}
export const _429Response = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) } },
  description: 'Too many requests received within interval',
  'x-error-codes': ['RATE_LIMITED'],
}
export const _500Response = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Internal server error',
  'x-error-codes': ['INTERNAL_SERVER_ERROR'],
}
