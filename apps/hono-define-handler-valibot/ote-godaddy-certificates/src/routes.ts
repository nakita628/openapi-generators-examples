import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CertificateActionSchema = v.object({
  createdAt: v.pipe(v.string(), v.description('Date action created')),
  type: v.picklist([
    'CERTIFICATE_ISSUED',
    'CERTIFICATE_ORDER_CANCELED',
    'CERTIFICATE_ORDER_CREATED',
    'CERTIFICATE_REVOKED',
    'DOMAIN_VALIDATION_COMPLETE',
    'FRAUD_DETECTED',
    'ORG_NAME_CHANGE',
    'ORG_VALIDATION_COMPLETE',
    'SAN_DROP',
  ]),
})

export type CertificateAction = v.InferOutput<typeof CertificateActionSchema>

export const ArrayOfCertificateActionSchema = v.array(CertificateActionSchema)

export type ArrayOfCertificateAction = v.InferOutput<typeof ArrayOfCertificateActionSchema>

export const CertificateContactSchema = v.object({
  email: v.pipe(v.string(), v.description('Email address of requestor contact')),
  jobTitle: v.optional(
    v.pipe(v.string(), v.description('Only used for EVSSL. Job title of requestor contact')),
  ),
  nameFirst: v.pipe(v.string(), v.description('First name of requestor contact')),
  nameLast: v.pipe(v.string(), v.description('Last name of requestor contact')),
  nameMiddle: v.optional(v.pipe(v.string(), v.description('Middle initial of requestor contact'))),
  phone: v.pipe(v.string(), v.description('Phone number for requestor contact')),
  suffix: v.optional(v.pipe(v.string(), v.description('Suffix of requestor contact'))),
})

export type CertificateContact = v.InferOutput<typeof CertificateContactSchema>

export const CertificateAddressSchema = v.object({
  address1: v.pipe(v.string(), v.description('Address line 1 of organization address')),
  address2: v.optional(v.pipe(v.string(), v.description('Address line 2 of organization address'))),
  city: v.optional(v.pipe(v.string(), v.description('City/Locality of organization address'))),
  country: v.pipe(
    v.picklist([
      'AC',
      'AD',
      'AE',
      'AF',
      'AG',
      'AI',
      'AL',
      'AM',
      'AN',
      'AO',
      'AQ',
      'AR',
      'AS',
      'AT',
      'AU',
      'AW',
      'AZ',
      'BA',
      'BB',
      'BD',
      'BE',
      'BF',
      'BG',
      'BH',
      'BI',
      'BJ',
      'BM',
      'BN',
      'BO',
      'BR',
      'BS',
      'BT',
      'BV',
      'BW',
      'BY',
      'BZ',
      'CA',
      'CC',
      'CD',
      'CF',
      'CG',
      'CH',
      'CI',
      'CK',
      'CL',
      'CM',
      'CN',
      'CO',
      'CR',
      'CV',
      'CX',
      'CY',
      'CZ',
      'DE',
      'DJ',
      'DK',
      'DM',
      'DO',
      'DZ',
      'EC',
      'EE',
      'EG',
      'EH',
      'ER',
      'ES',
      'ET',
      'FI',
      'FJ',
      'FK',
      'FM',
      'FO',
      'FR',
      'GA',
      'GB',
      'GD',
      'GE',
      'GF',
      'GG',
      'GH',
      'GI',
      'GL',
      'GM',
      'GN',
      'GP',
      'GQ',
      'GR',
      'GS',
      'GT',
      'GU',
      'GW',
      'GY',
      'HK',
      'HM',
      'HN',
      'HR',
      'HT',
      'HU',
      'ID',
      'IE',
      'IL',
      'IM',
      'IN',
      'IO',
      'IQ',
      'IS',
      'IT',
      'JE',
      'JM',
      'JO',
      'JP',
      'KE',
      'KG',
      'KH',
      'KI',
      'KM',
      'KN',
      'KR',
      'KW',
      'KY',
      'KZ',
      'LA',
      'LB',
      'LC',
      'LI',
      'LK',
      'LR',
      'LS',
      'LT',
      'LU',
      'LV',
      'LY',
      'MA',
      'MC',
      'MD',
      'ME',
      'MG',
      'MH',
      'ML',
      'MM',
      'MN',
      'MO',
      'MP',
      'MQ',
      'MR',
      'MS',
      'MT',
      'MU',
      'MV',
      'MW',
      'MX',
      'MY',
      'MZ',
      'NA',
      'NC',
      'NE',
      'NF',
      'NG',
      'NI',
      'NL',
      'NO',
      'NP',
      'NR',
      'NU',
      'NZ',
      'OM',
      'PA',
      'PE',
      'PF',
      'PG',
      'PH',
      'PK',
      'PL',
      'PM',
      'PN',
      'PR',
      'PS',
      'PT',
      'PW',
      'PY',
      'QA',
      'RE',
      'RO',
      'RS',
      'RU',
      'RW',
      'SA',
      'SB',
      'SC',
      'SE',
      'SG',
      'SH',
      'SI',
      'SJ',
      'SK',
      'SL',
      'SM',
      'SN',
      'SO',
      'SR',
      'ST',
      'SV',
      'SZ',
      'TC',
      'TD',
      'TF',
      'TG',
      'TH',
      'TJ',
      'TK',
      'TL',
      'TM',
      'TN',
      'TO',
      'TP',
      'TR',
      'TT',
      'TV',
      'TW',
      'TZ',
      'UA',
      'UG',
      'UM',
      'US',
      'UY',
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
      'YT',
      'YU',
      'ZA',
      'ZM',
      'ZW',
    ]),
    v.description('Two character country code of organization'),
  ),
  postalCode: v.optional(v.pipe(v.string(), v.description('Postal code of organization address'))),
  state: v.optional(
    v.pipe(
      v.string(),
      v.description('Full name of State/Province/Territory of organization address'),
    ),
  ),
})

export type CertificateAddress = v.InferOutput<typeof CertificateAddressSchema>

export const JurisdictionOfIncorporationSchema = v.object({
  city: v.optional(v.string()),
  country: v.string(),
  county: v.optional(v.string()),
  state: v.optional(v.string()),
})

export type JurisdictionOfIncorporation = v.InferOutput<typeof JurisdictionOfIncorporationSchema>

export const CertificateOrganizationSchema = v.object({
  address: CertificateAddressSchema,
  assumedName: v.optional(
    v.pipe(
      v.string(),
      v.description('Only for EVSSL. The DBA(does business as) name for the organization.'),
    ),
  ),
  jurisdictionOfIncorporation: v.optional(JurisdictionOfIncorporationSchema),
  name: v.pipe(v.string(), v.description('Name of organization that owns common name')),
  phone: v.pipe(v.string(), v.description('Phone number for organization')),
  registrationAgent: v.optional(v.pipe(v.string(), v.description('Only for EVSSL.'))),
  registrationNumber: v.optional(v.pipe(v.string(), v.description('Only for EVSSL.'))),
})

export type CertificateOrganization = v.InferOutput<typeof CertificateOrganizationSchema>

export const SubjectAlternativeNameDetailsSchema = v.object({
  status: v.pipe(
    v.picklist(['PENDING', 'INVALID', 'COMPLETED', 'FRAUD']),
    v.description('Total number of page results'),
  ),
  subjectAlternativeName: v.pipe(
    v.string(),
    v.description('Subject alternative name to be included in certificate'),
  ),
})

export type SubjectAlternativeNameDetails = v.InferOutput<
  typeof SubjectAlternativeNameDetailsSchema
>

export const CertificateSchema = v.object({
  certificateId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the certificate request. Only present if no errors returned',
    ),
  ),
  commonName: v.optional(v.pipe(v.string(), v.description('Common name of certificate'))),
  contact: CertificateContactSchema,
  createdAt: v.pipe(v.string(), v.description('The date the certificate was ordered.')),
  deniedReason: v.optional(
    v.pipe(v.string(), v.description('Only present if certificate order has been denied')),
  ),
  organization: v.optional(CertificateOrganizationSchema),
  period: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Validity period of order. Specified in years'),
  ),
  productType: v.pipe(
    v.picklist([
      'DV_SSL',
      'DV_WILDCARD_SSL',
      'EV_SSL',
      'OV_CS',
      'OV_DS',
      'OV_SSL',
      'OV_WILDCARD_SSL',
      'UCC_DV_SSL',
      'UCC_EV_SSL',
      'UCC_OV_SSL',
    ]),
    v.description('Certificate product type'),
  ),
  progress: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Percentage of completion for certificate vetting'),
    ),
  ),
  revokedAt: v.optional(
    v.pipe(v.string(), v.description('The revocation date of certificate (if revoked).')),
  ),
  rootType: v.optional(
    v.pipe(
      v.picklist(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2']),
      v.description('Root Type'),
    ),
  ),
  serialNumber: v.optional(
    v.pipe(v.string(), v.description('Serial number of certificate (if issued or revoked)')),
  ),
  serialNumberHex: v.optional(
    v.pipe(
      v.string(),
      v.description('Hexadecmial format for Serial number of certificate(if issued or revoked)'),
    ),
  ),
  slotSize: v.optional(
    v.pipe(
      v.picklist(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED']),
      v.description('Number of subject alternative names(SAN) to be included in certificate '),
    ),
  ),
  status: v.pipe(
    v.picklist([
      'PENDING_ISSUANCE',
      'ISSUED',
      'REVOKED',
      'CANCELED',
      'DENIED',
      'PENDING_REVOCATION',
      'PENDING_REKEY',
      'UNUSED',
      'EXPIRED',
    ]),
    v.description('Status of certificate'),
  ),
  subjectAlternativeNames: v.optional(
    v.pipe(
      v.array(SubjectAlternativeNameDetailsSchema),
      v.description('Contains subject alternative names set'),
    ),
  ),
  validEnd: v.optional(
    v.pipe(
      v.string(),
      v.description("The end date of the certificate's validity (if issued or revoked)."),
    ),
  ),
  validStart: v.optional(
    v.pipe(
      v.string(),
      v.description("The start date of the certificate's validity (if issued or revoked)."),
    ),
  ),
})

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const PEMCertificatesSchema = v.object({
  certificate: v.pipe(v.string(), v.description('End entity certificate in PEM format')),
  cross: v.optional(
    v.pipe(v.string(), v.description('CA Cross Intermediate certificate in PEM format')),
  ),
  intermediate: v.optional(
    v.pipe(v.string(), v.description('CA Signing Intermediate certificate in PEM format')),
  ),
  root: v.optional(v.pipe(v.string(), v.description('CA Root certificate in PEM format'))),
})

export type PEMCertificates = v.InferOutput<typeof PEMCertificatesSchema>

export const CertificateBundleSchema = v.object({
  pems: PEMCertificatesSchema,
  serialNumber: v.pipe(v.string(), v.description('Serial number of certificate requested')),
})

export type CertificateBundle = v.InferOutput<typeof CertificateBundleSchema>

export const CertificateCallbackSchema = v.object({
  callbackUrl: v.pipe(
    v.string(),
    v.description('Callback url registered to receive stateful actions'),
  ),
})

export type CertificateCallback = v.InferOutput<typeof CertificateCallbackSchema>

export const CertificateOrganizationCreateSchema = v.object({
  address: v.optional(CertificateAddressSchema),
  assumedName: v.optional(
    v.pipe(
      v.string(),
      v.description('Only for EVSSL. The DBA(does business as) name for the organization.'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of organization that owns common name')),
  phone: v.pipe(v.string(), v.description('Phone number for organization')),
  registrationAgent: v.optional(v.pipe(v.string(), v.description('Only for EVSSL.'))),
  registrationNumber: v.optional(v.pipe(v.string(), v.description('Only for EVSSL.'))),
})

export type CertificateOrganizationCreate = v.InferOutput<
  typeof CertificateOrganizationCreateSchema
>

export const CertificateCreateSchema = v.object({
  callbackUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if client would like to receive stateful actions via callback during certificate lifecyle',
      ),
    ),
  ),
  commonName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name to be secured in certificate. If provided, CN field in CSR will be ignored.',
      ),
    ),
  ),
  contact: CertificateContactSchema,
  csr: v.pipe(v.string(), v.description('Certificate Signing Request')),
  intelVPro: v.pipe(v.optional(v.boolean(), false), v.description('Only used for OV')),
  organization: v.optional(CertificateOrganizationCreateSchema),
  period: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of years for certificate validity period'),
  ),
  productType: v.pipe(
    v.picklist([
      'DV_SSL',
      'DV_WILDCARD_SSL',
      'EV_SSL',
      'OV_CS',
      'OV_DS',
      'OV_SSL',
      'OV_WILDCARD_SSL',
      'UCC_DV_SSL',
      'UCC_EV_SSL',
      'UCC_OV_SSL',
    ]),
    v.description('Type of product requesting a certificate. Only required non-renewal'),
  ),
  rootType: v.pipe(
    v.optional(
      v.picklist(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2']),
      'STARFIELD_SHA_2',
    ),
    v.description(
      'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
    ),
  ),
  slotSize: v.optional(
    v.pipe(
      v.picklist(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED']),
      v.description('Number of subject alternative names(SAN) to be included in certificate '),
    ),
  ),
  subjectAlternativeNames: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
      ),
    ),
  ),
})

export type CertificateCreate = v.InferOutput<typeof CertificateCreateSchema>

export const CertificateDetailV2Schema = v.object({
  certificateId: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the certificate request. Only present if no errors returned',
    ),
  ),
  commonName: v.pipe(v.string(), v.description('Common name of certificate')),
  completedAt: v.optional(
    v.pipe(v.string(), v.description('The date the certificate request completed processing.')),
  ),
  contact: CertificateContactSchema,
  createdAt: v.pipe(v.string(), v.description('The date the certificate was ordered.')),
  csr: v.optional(
    v.pipe(v.string(), v.description('Certificate signing request (if present) in PEM format')),
  ),
  deniedReason: v.optional(
    v.pipe(v.string(), v.description('Only present if certificate order has been denied')),
  ),
  organization: v.optional(CertificateOrganizationSchema),
  period: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Validity period of order. Specified in years'),
  ),
  progress: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Percentage of completion for certificate vetting'),
    ),
  ),
  renewalAvailable: v.optional(
    v.pipe(v.boolean(), v.description('Only returned when a renewal is available.')),
  ),
  revokedAt: v.optional(
    v.pipe(v.string(), v.description('The revocation date of certificate (if revoked).')),
  ),
  rootType: v.optional(
    v.pipe(
      v.picklist(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2']),
      v.description(
        'Root type: \n  * `GODADDY_SHA_1` - GoDaddy (Secure Hash Algorithm 1) SHA-1 root type\n  * `GODADDY_SHA_2` - GoDaddy (Secure Hash Algorithm 2) SHA-2 root type\n  * `STARFIELD_SHA_1` - Starfield SHA-1 root type\n  * `STARFIELD_SHA_2` - Starfield SHA-2 root type\n',
      ),
    ),
  ),
  serialNumber: v.optional(
    v.pipe(v.string(), v.description('Serial number of certificate (if issued or revoked)')),
  ),
  serialNumberHex: v.optional(
    v.pipe(
      v.string(),
      v.description('Hexadecmial format for Serial number of certificate(if issued or revoked)'),
    ),
  ),
  slotSize: v.optional(
    v.pipe(
      v.picklist(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED']),
      v.description(
        'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
      ),
    ),
  ),
  status: v.pipe(
    v.picklist([
      'PENDING_ISSUANCE',
      'ISSUED',
      'REVOKED',
      'CANCELED',
      'DENIED',
      'PENDING_REVOCATION',
      'PENDING_REKEY',
      'UNUSED',
      'EXPIRED',
    ]),
    v.description(
      'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\\n  * `UNUSED` - Certificate in an error state\n',
    ),
  ),
  subjectAlternativeNames: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
      'DV_SSL',
      'DV_WILDCARD_SSL',
      'EV_SSL',
      'OV_CODE_SIGNING',
      'OV_DRIVER_SIGNING',
      'OV_SSL',
      'OV_WILDCARD_SSL',
      'UCC_DV_SSL',
      'UCC_EV_SSL',
      'UCC_OV_SSL',
    ]),
    v.description(
      'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
    ),
  ),
  validEndAt: v.optional(
    v.pipe(
      v.string(),
      v.description("The end date of the certificate's validity (if issued or revoked)."),
    ),
  ),
  validStartAt: v.optional(
    v.pipe(
      v.string(),
      v.description("The start date of the certificate's validity (if issued or revoked)."),
    ),
  ),
})

export type CertificateDetailV2 = v.InferOutput<typeof CertificateDetailV2Schema>

export const CertificateEmailHistorySchema = v.object({
  accountId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Shopper Id requested certificate'),
  ),
  body: v.pipe(v.string(), v.description('Email message')),
  dateEntered: v.pipe(v.string(), v.description('Date email sent')),
  fromType: v.pipe(v.string(), v.description('Email from address')),
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Email Id')),
  recipients: v.pipe(v.string(), v.description('Email address email was sent')),
  subject: v.pipe(v.string(), v.description('Email subject')),
  templateType: v.pipe(v.string(), v.description('Email template type name')),
})

export type CertificateEmailHistory = v.InferOutput<typeof CertificateEmailHistorySchema>

export const CertificateIdentifierSchema = v.object({
  certificateId: v.pipe(
    v.string(),
    v.description('The unique identifier of the certificate request. Only present if verified.'),
  ),
})

export type CertificateIdentifier = v.InferOutput<typeof CertificateIdentifierSchema>

export const CertificateReissueSchema = v.object({
  callbackUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if client would like to receive stateful action via callback during certificate lifecyle',
      ),
    ),
  ),
  commonName: v.pipe(
    v.optional(v.string(), 'Existing common name'),
    v.description('The common name of certificate to be secured'),
  ),
  csr: v.pipe(
    v.optional(v.string(), 'Existing CSR'),
    v.description('Certificate Signing Request.'),
  ),
  delayExistingRevoke: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.maxValue(168)), 72),
    v.description(
      'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
    ),
  ),
  forceDomainRevetting: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
      ),
    ),
  ),
  rootType: v.pipe(
    v.optional(
      v.picklist(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2']),
      'GODADDY_SHA_1',
    ),
    v.description(
      'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
    ),
  ),
  subjectAlternativeNames: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Only used for UCC products. An array of subject alternative names to include in certificate.',
      ),
    ),
  ),
})

export type CertificateReissue = v.InferOutput<typeof CertificateReissueSchema>

export const CertificateRenewSchema = v.object({
  callbackUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if client would like to receive stateful actions via callback during certificate lifecyle',
      ),
    ),
  ),
  commonName: v.pipe(
    v.optional(v.string(), 'Existing common name'),
    v.description('The common name of certificate to be secured'),
  ),
  csr: v.pipe(
    v.optional(v.string(), 'Existing CSR'),
    v.description('Certificate Signing Request.'),
  ),
  period: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description(
      'Number of years for certificate validity period, if different from previous certificate',
    ),
  ),
  rootType: v.pipe(
    v.optional(
      v.picklist(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2']),
      'GODADDY_SHA_1',
    ),
    v.description(
      'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
    ),
  ),
  subjectAlternativeNames: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
      ),
    ),
  ),
})

export type CertificateRenew = v.InferOutput<typeof CertificateRenewSchema>

export const CertificateRevokeSchema = v.object({
  reason: v.pipe(
    v.picklist([
      'AFFILIATION_CHANGED',
      'CESSATION_OF_OPERATION',
      'KEY_COMPROMISE',
      'PRIVILEGE_WITHDRAWN',
      'SUPERSEDED',
    ]),
    v.description('Reason for revocation'),
  ),
})

export type CertificateRevoke = v.InferOutput<typeof CertificateRevokeSchema>

export const CertificateSiteSealSchema = v.object({
  html: v.pipe(v.string(), v.description('Certificate Seal HTML')),
})

export type CertificateSiteSeal = v.InferOutput<typeof CertificateSiteSealSchema>

export const CertificateSummaryV2Schema = v.object({
  certificateId: v.pipe(
    v.string(),
    v.description('The unique identifier of the certificate request.'),
  ),
  commonName: v.pipe(v.string(), v.description('Common name for the certificate request.')),
  completedAt: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date the certificate request completed processing (if issued or revoked).',
      ),
    ),
  ),
  createdAt: v.pipe(v.string(), v.description('Date that the certificate request was received.')),
  period: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Validity period of order. Specified in years.'),
  ),
  renewalAvailable: v.optional(
    v.pipe(v.boolean(), v.description('Only returned when a renewal is available.')),
  ),
  revokedAt: v.optional(
    v.pipe(v.string(), v.description('The revocation date of certificate (if revoked).')),
  ),
  serialNumber: v.optional(
    v.pipe(v.string(), v.description('Serial number of certificate (if issued or revoked).')),
  ),
  slotSize: v.optional(
    v.pipe(
      v.picklist(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED']),
      v.description(
        'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
      ),
    ),
  ),
  status: v.pipe(
    v.picklist([
      'ISSUED',
      'CANCELED',
      'DENIED',
      'EXPIRED',
      'PENDING_ISSUANCE',
      'PENDING_REKEY',
      'PENDING_REVOCATION',
      'REVOKED',
      'UNUSED',
    ]),
    v.description(
      'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\n  * `UNUSED` - Certificate in an error state\n',
    ),
  ),
  subjectAlternativeNames: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Subject Alternative names (if UCC). Collection of subjectAlternativeNames to be included in certificate.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
      'DV_SSL',
      'DV_WILDCARD_SSL',
      'EV_SSL',
      'OV_CODE_SIGNING',
      'OV_DRIVER_SIGNING',
      'OV_SSL',
      'OV_WILDCARD_SSL',
      'UCC_DV_SSL',
      'UCC_EV_SSL',
      'UCC_OV_SSL',
    ]),
    v.description(
      'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
    ),
  ),
  validEndAt: v.optional(
    v.pipe(
      v.string(),
      v.description("The end date of the certificate's validity (if issued or revoked)."),
    ),
  ),
  validStartAt: v.optional(
    v.pipe(
      v.string(),
      v.description("The start date of the certificate's validity (if issued or revoked)."),
    ),
  ),
})

export type CertificateSummaryV2 = v.InferOutput<typeof CertificateSummaryV2Schema>

export const PaginationSchema = v.partial(
  v.object({
    first: v.pipe(v.string(), v.description('URI to access the first page')),
    last: v.pipe(v.string(), v.description('URI to access the last page')),
    next: v.pipe(v.string(), v.description('URI to access the next page')),
    previous: v.pipe(v.string(), v.description('URI to access the previous page')),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of records available')),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const CertificateSummariesV2Schema = v.object({
  certificates: v.pipe(
    v.array(CertificateSummaryV2Schema),
    v.description('List of certificates for a specified customer.'),
  ),
  pagination: PaginationSchema,
})

export type CertificateSummariesV2 = v.InferOutput<typeof CertificateSummariesV2Schema>

export const DomainVerificationSummarySchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.description('Timestamp indicating when the domain verification process was started'),
  ),
  dceToken: v.optional(
    v.pipe(v.string(), v.description('DCE verification type token (if DCE verification type).')),
  ),
  domain: v.pipe(v.string(), v.description('Domain name')),
  domainEntityId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A unique identifier that can be leveraged for retrieving domain verification related information. Primarily used when troubleshooting a request',
    ),
  ),
  modifiedAt: v.pipe(
    v.string(),
    v.description('Timestamp indicating when the domain verification process was last updated'),
  ),
  status: v.pipe(
    v.picklist([
      'COMPLETED',
      'FAILED_VERIFICATION',
      'VERIFIED_POSSIBLE_FRAUD',
      'DROPPED',
      'DROPPED_CERTIFICATE_AUTHORITY_AUTHORIZATION',
      'DROPPED_GOOGLE_SAFE_BROWSING',
      'INVALID',
      'AWAITING',
      'PENDING_POSSIBLE_FRAUD',
      'REVOKED_CERTIFICATE',
    ]),
    v.description(
      'Domain verification status: \n  * `AWAITING` - Verification pending customer input\n  * `INVALID` - SAN connected to a cancelled request\n  * `COMPLETED` - Verification completed\n  * `FAILED_VERIFICATION` - Verification failed\n  * `PENDING_POSSIBLE_FRAUD` - Flagged for a system level fraud review\n  * `VERIFIED_POSSIBLE_FRAUD` - Fraud detection reviewed but verified\n  * `DROPPED` - SAN dropped from request\n  * `REVOKED_CERT` - Certificate revoked\n  * `DROPPED_GOOGLE_SAFE_BROWSING` - SAN dropped from request due to Google Safe Browsing check\n  * `DROPPED_CERTIFICATE_AUTHORITY_AUTHORIZATION` - SAN dropped from request due to Certificate Authorization Authority DNS record check\n',
    ),
  ),
  type: v.pipe(
    v.picklist([
      'DOMAIN_CONTROL_EMAIL',
      'AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMIN',
      'AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMINSTRATOR',
      'AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_HOST_MASTER',
      'AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_POST_MASTER',
      'AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_WEB_MASTER',
      'DOMAIN_ACCESS_EMAIL',
      'DOMAIN_ACCESS_LETTER',
      'DOMAIN_ZONE_CONTROL',
      'MANUAL_DOMAIN_ACCESS_EMAIL',
      'PREVIOUS_DOMAIN_ACCESS_EMAIL',
      'REGISTRATION_AUTHORITY_DOMAIN_ACCESS_LETTER',
      'REGISTRATION_AUTHORITY_DOMAIN_ZONE_CONTROL',
      'REGISTRATION_AUTHORITY_OVERRIDE',
      'REGISTRATION_AUTHORITY_WEBSITE_CONTROL',
      'CUSTOMER_OWNED',
      'WEBSITE_CONTROL',
    ]),
    v.description(
      'Domain verification type: \n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMIN` - Domain verified using domain control verification email sent to admin@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMINSTRATOR` - Domain verified using domain control verification email sent to administrator@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_HOST_MASTER` - Domain verified using domain control verification email sent to hostmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_POST_MASTER` - Domain verified using domain control verification email sent to postmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_WEB_MASTER` - Domain verified using domain control verification email sent to webmaster@<your.domain.com>\n  * `DOMAIN_ACCESS_EMAIL` - Domain verified using a domain access email\n  * `DOMAIN_ACCESS_LETTER` - Customer completed a domain access letter which was used for domain verification\n  * `DOMAIN_CONTROL_EMAIL` - Domain verified using HTML file or DNS zone file text value\n  * `DOMAIN_ZONE_CONTROL` - DNS zone file containing a pre-generated text value used for domain verification\n  * `MANUAL_DOMAIN_ACCESS_EMAIL` - DAE sent to an email address manually entered by a rep\n  * `PREVIOUS_DOMAIN_ACCESS_EMAIL` - Customers domain access email for a prior certificate request was used for domain verification\n  * `REGISTRATION_AUTHORITY_DOMAIN_ACCESS_LETTER` - Representative reviewed a customer provided domain access letter and verified domain\n  * `REGISTRATION_AUTHORITY_DOMAIN_ZONE_CONTROL` - Representative verified domain using a manual domain zone control check\n  * `REGISTRATION_AUTHORITY_OVERRIDE` - Representative verified domain using alternative methods\n  * `REGISTRATION_AUTHORITY_WEBSITE_CONTROL` - Representative verified domain using a manual website control check\n  * `CUSTOMER_OWNED` - Validated customer account information used for domain control verification\n  * `WEBSITE_CONTROL` - HTML file in root website directory containing pre-generated value used for domain control verification\n',
    ),
  ),
  usage: v.pipe(
    v.picklist(['COMMON_NAME', 'SUBJECT_ALTERNATIVE_NAME']),
    v.description('Type of domain name used for domain verification'),
  ),
})

export type DomainVerificationSummary = v.InferOutput<typeof DomainVerificationSummarySchema>

export const DomainVerificationDetailSchema = v.intersect([
  DomainVerificationSummarySchema,
  v.partial(
    v.object({
      certificateAuthorityAuthorization: v.pipe(
        v.partial(
          v.object({
            completedAt: v.pipe(
              v.string(),
              v.description('The date the certificate request completed processing.'),
            ),
            queryPaths: v.pipe(
              v.array(v.string()),
              v.description(
                'Details all the individual DNS paths that were scanned for CAA records for this domain, as detailed by RFC 6844. This element not only contains the parts determined from parsing the domain, but also any CNAME or DNAME targets specified by any of those individual parts.',
              ),
            ),
            recommendations: v.pipe(
              v.array(
                v.pipe(
                  v.picklist([
                    'ADD_CA_TO_CAA',
                    'CREATE_TARGET_DOMAIN_CAA',
                    'DISABLE_DNSSEC',
                    'FIX_CRITICAL_TAG',
                    'VALIDATE_SOA',
                  ]),
                  v.description(
                    "* `ADD_CA_TO_CAA` - The system found a CAA record in the domain hierarchy, but it did not find our CA in the record's values. Add `godaddy.com` or `starfieldtech.com` to the CAA record's values.\n* `CREATE_TARGET_DOMAIN_CAA` - Create a CAA record on the specified domain with `godaddy.com` or `starfieldtech.com` as the value. If the system finds a CAA record in the specified domain, it will stop scanning the domain hierarchy, thereby preventing potentially problematic parent domain paths from being scanned.\n* `DISABLE_DNSSEC` - Disable DNSSEC on the domain if CAA lookups fail and a DNSSEC scan is being used as the method for determining if the specified domain can remain in the certificate request.\n* `FIX_CRITICAL_TAG` - When setting the critical flag in a CAA record, you must ensure you're using a well-known tag, per RFC 6844.\n* `VALIDATE_SOA` - Make sure all queryPaths for the specified domain have an SOA record pointing to a valid publicly-accessible nameserver and respond in a timely fashion.\n",
                  ),
                ),
              ),
              v.description(
                'Returns a list of fix recommendations if the query was unsuccessful, or if the domain was dropped from the certificate request, so that a subsequent certificate request with the specified domain will successfully pass its CAA scan.',
              ),
            ),
            status: v.pipe(
              v.picklist([
                'PENDING',
                'REMOVED_DNS_ERROR',
                'REMOVED_DNSSEC_ENABLED',
                'REMOVED_NOT_FOUND_CA',
                'REMOVED_UNKNOWN_CRITICAL_TAG',
                'SUCCESS_CAA',
                'SUCCESS_DNSSEC',
              ]),
              v.description(
                'Returns the status of the CAA Lookup for the specified domain:\n* `PENDING` - The CAA lookup has not yet been attempted for the specified domain.\n* `REMOVED_DNS_ERROR` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNS errors then prevented the system from determining if DNSSEC was enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_DNSSEC_ENABLED` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNSSEC was determined to be enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_NOT_FOUND_CA` - CAA records were found during the CAA lookup for the speicified domain, but `godaddy.com` or `starfieldtech.com` was not listed as a value, thereby not allowing us to issue a certificate with this domain. The specified domain was removed from the certificate request.\n* `REMOVED_UNKNOWN_CRITICAL_TAG` - A CAA record was found during the CAA lookup with its Critical bit set, as outlined by RFC 6844, yet the Tag of the CAA record was not understood (as outlined by RFC 6844). The specified domain was removed from the certificate request.\n* `SUCCESS_CAA` - The CAA lookup was successful for the specified domain, and the domain can remain in the certificate request.\n* `SUCCESS_DNSSEC` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. The system detemined that DNSSEC was not enabled for the specified domain, so the domain is allowed to remain in the certificate request.\n',
              ),
            ),
          }),
        ),
        v.description(
          "Contains information about the last Certificate Authority Authorization (CAA) Lookup details for the specified domain.\n\nIn order for a domain to be eligible to be included in the certificate, the entire domain hierarchy must be scanned for DNS CAA records, as outlined by RFC 6844.\n\nThe absence of any CAA records found in the domain hierarchy indicates that the domain may be included in the certificate. Alternatively, if CAA records are found when scanning the domain hierarchy, the domain may be included in the certificate as long as `godaddy.com` or `starfieldtech.com` is found in the DNS record value. However, if CAA records are found, yet `godaddy.com` or `starfieldtech.com` is not found in any CAA record's value, then we must drop the domain from the certificate request.\n\nIn the case where there are repeated DNS errors when scanning the domain hierarchy for CAA records, thus ending in an unsuccessful scan, then the domain can still be included in the certificate provided the primary domain is not setup with DNSSEC. Conversely, if DNSSEC is found to be setup on the primary domain when scanning following repeated CAA failures, the domain must be dropped from the certificate request. Finally, if DNS errors persist to the point where a successful DNSSEC query could not be obtained, then the domain must be dropped from the certificate request.\n",
        ),
      ),
    }),
  ),
])

export type DomainVerificationDetail = v.InferOutput<typeof DomainVerificationDetailSchema>

export const ErrorFieldSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Description of the problem with the contents of the field')),
  ),
  path: v.pipe(
    v.string(),
    v.description('JSONPath referring to the field within the submitted data containing an error'),
  ),
})

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(ErrorFieldSchema),
      v.description('List of the specific fields, and the errors found with their contents'),
    ),
  ),
  message: v.optional(v.pipe(v.string(), v.description('Description of the error'))),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLimitSchema = v.intersect([
  v.object({
    retryAfterSec: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of seconds to wait before attempting a similar request'),
    ),
  }),
  ErrorSchema,
])

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

export const ExternalAccountBindingSchema = v.object({
  directoryUrl: v.pipe(v.pipe(v.string(), v.url()), v.description('ACME directory resource URL.')),
  hmacKey: v.pipe(v.string(), v.description('EAB HMAC key for the ACME account')),
  keyId: v.pipe(v.string(), v.description('EAB key identifier for the ACME account.')),
})

export type ExternalAccountBinding = v.InferOutput<typeof ExternalAccountBindingSchema>

export const CertificateIdParamsSchema = v.string()
export const CustomerIdParamsSchema = v.string()
export const DomainParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)

export const _401Response = {
  content: { '*/*': { schema: ErrorSchema } },
  description: 'Authentication info not sent or is invalid',
  'x-error-codes': ['UNAUTHORIZED'],
}
export const _403Response = {
  content: { '*/*': { schema: ErrorSchema } },
  description: 'Authenticated user is not allowed access',
  'x-error-codes': ['ACCESS_DENIED'],
}
export const _404Response = {
  content: { '*/*': { schema: ErrorSchema } },
  description: 'Resource not found',
  'x-error-codes': ['NOT_FOUND'],
}
export const _422Response = {
  content: { '*/*': { schema: ErrorSchema } },
  description: 'Application-specific request error',
  'x-error-codes': ['INVALID_INPUT'],
}
export const _429Response = {
  content: { '*/*': { schema: ErrorLimitSchema } },
  description: 'Too many requests received within interval',
  'x-error-codes': ['RATE_LIMITED'],
}
export const _500Response = {
  content: { '*/*': { schema: ErrorSchema } },
  description: 'Internal server error',
  'x-error-codes': ['INTERNAL_SERVER_ERROR'],
}

export const postV1CertificatesHandler = defineHandler({
  header: v.object({ 'x-market-id': v.optional(v.string(), 'Default locale for shopper account') }),
  json: CertificateCreateSchema,
  response: CertificateIdentifierSchema,
})

export const postV1CertificatesValidateHandler = defineHandler({
  header: v.object({ 'x-market-id': v.optional(v.string(), 'Default locale for shopper account') }),
  json: CertificateCreateSchema,
})

export const getV1CertificatesCertificateIdHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  response: CertificateSchema,
})

export const getV1CertificatesCertificateIdActionsHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  response: ArrayOfCertificateActionSchema,
})

export const getV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  response: CertificateCallbackSchema,
})

export const putV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  query: v.object({ callbackUrl: v.string() }),
})

export const deleteV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
})

export const postV1CertificatesCertificateIdCancelHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
})

export const getV1CertificatesCertificateIdDownloadHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  response: CertificateBundleSchema,
})

export const getV1CertificatesCertificateIdEmailHistoryHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  response: CertificateEmailHistorySchema,
})

export const postV1CertificatesCertificateIdEmailResendEmailAddressHandler = defineHandler({
  param: v.object({ certificateId: v.string(), emailAddress: v.string() }),
  response: CertificateEmailHistorySchema,
})

export const postV1CertificatesCertificateIdEmailEmailIdResendHandler = defineHandler({
  param: v.object({ certificateId: v.string(), emailId: v.string() }),
})

export const postV1CertificatesCertificateIdEmailEmailIdResendEmailAddressHandler = defineHandler({
  param: v.object({ certificateId: v.string(), emailId: v.string(), emailAddress: v.string() }),
})

export const postV1CertificatesCertificateIdReissueHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  json: CertificateReissueSchema,
})

export const postV1CertificatesCertificateIdRenewHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  json: CertificateRenewSchema,
})

export const postV1CertificatesCertificateIdRevokeHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  json: CertificateRevokeSchema,
})

export const getV1CertificatesCertificateIdSiteSealHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
  query: v.object({
    theme: v.optional(v.picklist(['DARK', 'LIGHT']), 'LIGHT'),
    locale: v.optional(v.string(), 'en'),
  }),
  response: CertificateSiteSealSchema,
})

export const postV1CertificatesCertificateIdVerifyDomainControlHandler = defineHandler({
  param: v.object({ certificateId: v.string() }),
})

export const getV2CertificatesHandler = defineHandler({
  query: v.object({
    entitlementId: v.string(),
    latest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(CertificateSchema),
})

export const getV2CertificatesDownloadHandler = defineHandler({
  query: v.object({ entitlementId: v.string() }),
  response: CertificateBundleSchema,
})

export const getV2CustomersCustomerIdCertificatesHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CertificateSummariesV2Schema,
})

export const getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  response: ExternalAccountBindingSchema,
})

export const getV2CustomersCustomerIdCertificatesCertificateIdHandler = defineHandler({
  param: v.object({ customerId: v.string(), certificateId: v.string() }),
  response: CertificateDetailV2Schema,
})

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), certificateId: v.string() }),
    response: v.array(DomainVerificationSummarySchema),
  })

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), certificateId: v.string(), domain: v.string() }),
    response: DomainVerificationDetailSchema,
  })
