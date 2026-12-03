import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CertificateActionSchema = type({
  createdAt: type('string').describe('Date action created'),
  type: "'CERTIFICATE_ISSUED' | 'CERTIFICATE_ORDER_CANCELED' | 'CERTIFICATE_ORDER_CREATED' | 'CERTIFICATE_REVOKED' | 'DOMAIN_VALIDATION_COMPLETE' | 'FRAUD_DETECTED' | 'ORG_NAME_CHANGE' | 'ORG_VALIDATION_COMPLETE' | 'SAN_DROP'",
})

export type CertificateAction = typeof CertificateActionSchema.infer

export const ArrayOfCertificateActionSchema = type(CertificateActionSchema).array()

export type ArrayOfCertificateAction = typeof ArrayOfCertificateActionSchema.infer

export const CertificateContactSchema = type({
  email: type('string').describe('Email address of requestor contact'),
  'jobTitle?': type('string').describe('Only used for EVSSL. Job title of requestor contact'),
  nameFirst: type('string').describe('First name of requestor contact'),
  nameLast: type('string').describe('Last name of requestor contact'),
  'nameMiddle?': type('string').describe('Middle initial of requestor contact'),
  phone: type('string').describe('Phone number for requestor contact'),
  'suffix?': type('string').describe('Suffix of requestor contact'),
})

export type CertificateContact = typeof CertificateContactSchema.infer

export const CertificateAddressSchema = type({
  address1: type('string').describe('Address line 1 of organization address'),
  'address2?': type('string').describe('Address line 2 of organization address'),
  'city?': type('string').describe('City/Locality of organization address'),
  country: type
    .enumerated(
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
    )
    .describe('Two character country code of organization'),
  'postalCode?': type('string').describe('Postal code of organization address'),
  'state?': type('string').describe(
    'Full name of State/Province/Territory of organization address',
  ),
})

export type CertificateAddress = typeof CertificateAddressSchema.infer

export const JurisdictionOfIncorporationSchema = type({
  'city?': 'string',
  country: 'string',
  'county?': 'string',
  'state?': 'string',
})

export type JurisdictionOfIncorporation = typeof JurisdictionOfIncorporationSchema.infer

export const CertificateOrganizationSchema = type({
  address: CertificateAddressSchema,
  'assumedName?': type('string').describe(
    'Only for EVSSL. The DBA(does business as) name for the organization.',
  ),
  'jurisdictionOfIncorporation?': JurisdictionOfIncorporationSchema,
  name: type('string').describe('Name of organization that owns common name'),
  phone: type('string').describe('Phone number for organization'),
  'registrationAgent?': type('string').describe('Only for EVSSL.'),
  'registrationNumber?': type('string').describe('Only for EVSSL.'),
})

export type CertificateOrganization = typeof CertificateOrganizationSchema.infer

export const SubjectAlternativeNameDetailsSchema = type({
  status: type("'PENDING' | 'INVALID' | 'COMPLETED' | 'FRAUD'").describe(
    'Total number of page results',
  ),
  subjectAlternativeName: type('string').describe(
    'Subject alternative name to be included in certificate',
  ),
})

export type SubjectAlternativeNameDetails = typeof SubjectAlternativeNameDetailsSchema.infer

export const CertificateSchema = type({
  certificateId: type('string').describe(
    'The unique identifier of the certificate request. Only present if no errors returned',
  ),
  'commonName?': type('string').describe('Common name of certificate'),
  contact: CertificateContactSchema,
  createdAt: type('string').describe('The date the certificate was ordered.'),
  'deniedReason?': type('string').describe('Only present if certificate order has been denied'),
  'organization?': CertificateOrganizationSchema,
  period: type('number.integer').describe('Validity period of order. Specified in years'),
  productType: type(
    "'DV_SSL' | 'DV_WILDCARD_SSL' | 'EV_SSL' | 'OV_CS' | 'OV_DS' | 'OV_SSL' | 'OV_WILDCARD_SSL' | 'UCC_DV_SSL' | 'UCC_EV_SSL' | 'UCC_OV_SSL'",
  ).describe('Certificate product type'),
  'progress?': type('number.integer').describe('Percentage of completion for certificate vetting'),
  'revokedAt?': type('string').describe('The revocation date of certificate (if revoked).'),
  'rootType?': type(
    "'GODADDY_SHA_1' | 'GODADDY_SHA_2' | 'STARFIELD_SHA_1' | 'STARFIELD_SHA_2'",
  ).describe('Root Type'),
  'serialNumber?': type('string').describe('Serial number of certificate (if issued or revoked)'),
  'serialNumberHex?': type('string').describe(
    'Hexadecmial format for Serial number of certificate(if issued or revoked)',
  ),
  'slotSize?': type(
    "'FIVE' | 'TEN' | 'FIFTEEN' | 'TWENTY' | 'THIRTY' | 'FOURTY' | 'FIFTY' | 'ONE_HUNDRED'",
  ).describe('Number of subject alternative names(SAN) to be included in certificate '),
  status: type(
    "'PENDING_ISSUANCE' | 'ISSUED' | 'REVOKED' | 'CANCELED' | 'DENIED' | 'PENDING_REVOCATION' | 'PENDING_REKEY' | 'UNUSED' | 'EXPIRED'",
  ).describe('Status of certificate'),
  'subjectAlternativeNames?': type(SubjectAlternativeNameDetailsSchema)
    .array()
    .describe('Contains subject alternative names set'),
  'validEnd?': type('string').describe(
    "The end date of the certificate's validity (if issued or revoked).",
  ),
  'validStart?': type('string').describe(
    "The start date of the certificate's validity (if issued or revoked).",
  ),
})

export type Certificate = typeof CertificateSchema.infer

export const PEMCertificatesSchema = type({
  certificate: type('string').describe('End entity certificate in PEM format'),
  'cross?': type('string').describe('CA Cross Intermediate certificate in PEM format'),
  'intermediate?': type('string').describe('CA Signing Intermediate certificate in PEM format'),
  'root?': type('string').describe('CA Root certificate in PEM format'),
})

export type PEMCertificates = typeof PEMCertificatesSchema.infer

export const CertificateBundleSchema = type({
  pems: PEMCertificatesSchema,
  serialNumber: type('string').describe('Serial number of certificate requested'),
})

export type CertificateBundle = typeof CertificateBundleSchema.infer

export const CertificateCallbackSchema = type({
  callbackUrl: type('string').describe('Callback url registered to receive stateful actions'),
})

export type CertificateCallback = typeof CertificateCallbackSchema.infer

export const CertificateOrganizationCreateSchema = type({
  'address?': CertificateAddressSchema,
  'assumedName?': type('string').describe(
    'Only for EVSSL. The DBA(does business as) name for the organization.',
  ),
  name: type('string').describe('Name of organization that owns common name'),
  phone: type('string').describe('Phone number for organization'),
  'registrationAgent?': type('string').describe('Only for EVSSL.'),
  'registrationNumber?': type('string').describe('Only for EVSSL.'),
})

export type CertificateOrganizationCreate = typeof CertificateOrganizationCreateSchema.infer

export const CertificateCreateSchema = type({
  'callbackUrl?': type('string').describe(
    'Required if client would like to receive stateful actions via callback during certificate lifecyle',
  ),
  'commonName?': type('string').describe(
    'Name to be secured in certificate. If provided, CN field in CSR will be ignored.',
  ),
  contact: CertificateContactSchema,
  csr: type('string').describe('Certificate Signing Request'),
  'intelVPro?': type('boolean').describe('Only used for OV'),
  'organization?': CertificateOrganizationCreateSchema,
  period: type('number.integer').describe('Number of years for certificate validity period'),
  productType: type(
    "'DV_SSL' | 'DV_WILDCARD_SSL' | 'EV_SSL' | 'OV_CS' | 'OV_DS' | 'OV_SSL' | 'OV_WILDCARD_SSL' | 'UCC_DV_SSL' | 'UCC_EV_SSL' | 'UCC_OV_SSL'",
  ).describe('Type of product requesting a certificate. Only required non-renewal'),
  'rootType?': type(
    "'GODADDY_SHA_1' | 'GODADDY_SHA_2' | 'STARFIELD_SHA_1' | 'STARFIELD_SHA_2'",
  ).describe(
    'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
  ),
  'slotSize?': type(
    "'FIVE' | 'TEN' | 'FIFTEEN' | 'TWENTY' | 'THIRTY' | 'FOURTY' | 'FIFTY' | 'ONE_HUNDRED'",
  ).describe('Number of subject alternative names(SAN) to be included in certificate '),
  'subjectAlternativeNames?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
    ),
})

export type CertificateCreate = typeof CertificateCreateSchema.infer

export const CertificateDetailV2Schema = type({
  certificateId: type('string').describe(
    'The unique identifier of the certificate request. Only present if no errors returned',
  ),
  commonName: type('string').describe('Common name of certificate'),
  'completedAt?': type('string').describe('The date the certificate request completed processing.'),
  contact: CertificateContactSchema,
  createdAt: type('string').describe('The date the certificate was ordered.'),
  'csr?': type('string').describe('Certificate signing request (if present) in PEM format'),
  'deniedReason?': type('string').describe('Only present if certificate order has been denied'),
  'organization?': CertificateOrganizationSchema,
  period: type('number.integer').describe('Validity period of order. Specified in years'),
  'progress?': type('number.integer').describe('Percentage of completion for certificate vetting'),
  'renewalAvailable?': type('boolean').describe('Only returned when a renewal is available.'),
  'revokedAt?': type('string').describe('The revocation date of certificate (if revoked).'),
  'rootType?': type(
    "'GODADDY_SHA_1' | 'GODADDY_SHA_2' | 'STARFIELD_SHA_1' | 'STARFIELD_SHA_2'",
  ).describe(
    'Root type: \n  * `GODADDY_SHA_1` - GoDaddy (Secure Hash Algorithm 1) SHA-1 root type\n  * `GODADDY_SHA_2` - GoDaddy (Secure Hash Algorithm 2) SHA-2 root type\n  * `STARFIELD_SHA_1` - Starfield SHA-1 root type\n  * `STARFIELD_SHA_2` - Starfield SHA-2 root type\n',
  ),
  'serialNumber?': type('string').describe('Serial number of certificate (if issued or revoked)'),
  'serialNumberHex?': type('string').describe(
    'Hexadecmial format for Serial number of certificate(if issued or revoked)',
  ),
  'slotSize?': type(
    "'FIVE' | 'TEN' | 'FIFTEEN' | 'TWENTY' | 'THIRTY' | 'FOURTY' | 'FIFTY' | 'ONE_HUNDRED'",
  ).describe(
    'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
  ),
  status: type(
    "'PENDING_ISSUANCE' | 'ISSUED' | 'REVOKED' | 'CANCELED' | 'DENIED' | 'PENDING_REVOCATION' | 'PENDING_REKEY' | 'UNUSED' | 'EXPIRED'",
  ).describe(
    'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\\n  * `UNUSED` - Certificate in an error state\n',
  ),
  'subjectAlternativeNames?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
    ),
  type: type(
    "'DV_SSL' | 'DV_WILDCARD_SSL' | 'EV_SSL' | 'OV_CODE_SIGNING' | 'OV_DRIVER_SIGNING' | 'OV_SSL' | 'OV_WILDCARD_SSL' | 'UCC_DV_SSL' | 'UCC_EV_SSL' | 'UCC_OV_SSL'",
  ).describe(
    'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
  ),
  'validEndAt?': type('string').describe(
    "The end date of the certificate's validity (if issued or revoked).",
  ),
  'validStartAt?': type('string').describe(
    "The start date of the certificate's validity (if issued or revoked).",
  ),
})

export type CertificateDetailV2 = typeof CertificateDetailV2Schema.infer

export const CertificateEmailHistorySchema = type({
  accountId: type('number.integer').describe('Shopper Id requested certificate'),
  body: type('string').describe('Email message'),
  dateEntered: type('string').describe('Date email sent'),
  fromType: type('string').describe('Email from address'),
  id: type('number.integer').describe('Email Id'),
  recipients: type('string').describe('Email address email was sent'),
  subject: type('string').describe('Email subject'),
  templateType: type('string').describe('Email template type name'),
})

export type CertificateEmailHistory = typeof CertificateEmailHistorySchema.infer

export const CertificateIdentifierSchema = type({
  certificateId: type('string').describe(
    'The unique identifier of the certificate request. Only present if verified.',
  ),
})

export type CertificateIdentifier = typeof CertificateIdentifierSchema.infer

export const CertificateReissueSchema = type({
  'callbackUrl?': type('string').describe(
    'Required if client would like to receive stateful action via callback during certificate lifecyle',
  ),
  'commonName?': type('string').describe('The common name of certificate to be secured'),
  'csr?': type('string').describe('Certificate Signing Request.'),
  'delayExistingRevoke?': type('number.integer <= 168').describe(
    'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
  ),
  'forceDomainRevetting?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
    ),
  'rootType?': type(
    "'GODADDY_SHA_1' | 'GODADDY_SHA_2' | 'STARFIELD_SHA_1' | 'STARFIELD_SHA_2'",
  ).describe(
    'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
  ),
  'subjectAlternativeNames?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Only used for UCC products. An array of subject alternative names to include in certificate.',
    ),
})

export type CertificateReissue = typeof CertificateReissueSchema.infer

export const CertificateRenewSchema = type({
  'callbackUrl?': type('string').describe(
    'Required if client would like to receive stateful actions via callback during certificate lifecyle',
  ),
  'commonName?': type('string').describe('The common name of certificate to be secured'),
  'csr?': type('string').describe('Certificate Signing Request.'),
  'period?': type('number.integer').describe(
    'Number of years for certificate validity period, if different from previous certificate',
  ),
  'rootType?': type(
    "'GODADDY_SHA_1' | 'GODADDY_SHA_2' | 'STARFIELD_SHA_1' | 'STARFIELD_SHA_2'",
  ).describe(
    'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
  ),
  'subjectAlternativeNames?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
    ),
})

export type CertificateRenew = typeof CertificateRenewSchema.infer

export const CertificateRevokeSchema = type({
  reason: type(
    "'AFFILIATION_CHANGED' | 'CESSATION_OF_OPERATION' | 'KEY_COMPROMISE' | 'PRIVILEGE_WITHDRAWN' | 'SUPERSEDED'",
  ).describe('Reason for revocation'),
})

export type CertificateRevoke = typeof CertificateRevokeSchema.infer

export const CertificateSiteSealSchema = type({
  html: type('string').describe('Certificate Seal HTML'),
})

export type CertificateSiteSeal = typeof CertificateSiteSealSchema.infer

export const CertificateSummaryV2Schema = type({
  certificateId: type('string').describe('The unique identifier of the certificate request.'),
  commonName: type('string').describe('Common name for the certificate request.'),
  'completedAt?': type('string').describe(
    'The date the certificate request completed processing (if issued or revoked).',
  ),
  createdAt: type('string').describe('Date that the certificate request was received.'),
  period: type('number.integer').describe('Validity period of order. Specified in years.'),
  'renewalAvailable?': type('boolean').describe('Only returned when a renewal is available.'),
  'revokedAt?': type('string').describe('The revocation date of certificate (if revoked).'),
  'serialNumber?': type('string').describe('Serial number of certificate (if issued or revoked).'),
  'slotSize?': type(
    "'FIVE' | 'TEN' | 'FIFTEEN' | 'TWENTY' | 'THIRTY' | 'FOURTY' | 'FIFTY' | 'ONE_HUNDRED'",
  ).describe(
    'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
  ),
  status: type(
    "'ISSUED' | 'CANCELED' | 'DENIED' | 'EXPIRED' | 'PENDING_ISSUANCE' | 'PENDING_REKEY' | 'PENDING_REVOCATION' | 'REVOKED' | 'UNUSED'",
  ).describe(
    'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\n  * `UNUSED` - Certificate in an error state\n',
  ),
  'subjectAlternativeNames?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Subject Alternative names (if UCC). Collection of subjectAlternativeNames to be included in certificate.',
    ),
  type: type(
    "'DV_SSL' | 'DV_WILDCARD_SSL' | 'EV_SSL' | 'OV_CODE_SIGNING' | 'OV_DRIVER_SIGNING' | 'OV_SSL' | 'OV_WILDCARD_SSL' | 'UCC_DV_SSL' | 'UCC_EV_SSL' | 'UCC_OV_SSL'",
  ).describe(
    'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
  ),
  'validEndAt?': type('string').describe(
    "The end date of the certificate's validity (if issued or revoked).",
  ),
  'validStartAt?': type('string').describe(
    "The start date of the certificate's validity (if issued or revoked).",
  ),
})

export type CertificateSummaryV2 = typeof CertificateSummaryV2Schema.infer

export const PaginationSchema = type({
  'first?': type('string').describe('URI to access the first page'),
  'last?': type('string').describe('URI to access the last page'),
  'next?': type('string').describe('URI to access the next page'),
  'previous?': type('string').describe('URI to access the previous page'),
  'total?': type('number.integer').describe('Number of records available'),
})

export type Pagination = typeof PaginationSchema.infer

export const CertificateSummariesV2Schema = type({
  certificates: type(CertificateSummaryV2Schema)
    .array()
    .describe('List of certificates for a specified customer.'),
  pagination: PaginationSchema,
})

export type CertificateSummariesV2 = typeof CertificateSummariesV2Schema.infer

export const DomainVerificationSummarySchema = type({
  createdAt: type('string').describe(
    'Timestamp indicating when the domain verification process was started',
  ),
  'dceToken?': type('string').describe('DCE verification type token (if DCE verification type).'),
  domain: type('string').describe('Domain name'),
  domainEntityId: type('number.integer').describe(
    'A unique identifier that can be leveraged for retrieving domain verification related information. Primarily used when troubleshooting a request',
  ),
  modifiedAt: type('string').describe(
    'Timestamp indicating when the domain verification process was last updated',
  ),
  status: type(
    "'COMPLETED' | 'FAILED_VERIFICATION' | 'VERIFIED_POSSIBLE_FRAUD' | 'DROPPED' | 'DROPPED_CERTIFICATE_AUTHORITY_AUTHORIZATION' | 'DROPPED_GOOGLE_SAFE_BROWSING' | 'INVALID' | 'AWAITING' | 'PENDING_POSSIBLE_FRAUD' | 'REVOKED_CERTIFICATE'",
  ).describe(
    'Domain verification status: \n  * `AWAITING` - Verification pending customer input\n  * `INVALID` - SAN connected to a cancelled request\n  * `COMPLETED` - Verification completed\n  * `FAILED_VERIFICATION` - Verification failed\n  * `PENDING_POSSIBLE_FRAUD` - Flagged for a system level fraud review\n  * `VERIFIED_POSSIBLE_FRAUD` - Fraud detection reviewed but verified\n  * `DROPPED` - SAN dropped from request\n  * `REVOKED_CERT` - Certificate revoked\n  * `DROPPED_GOOGLE_SAFE_BROWSING` - SAN dropped from request due to Google Safe Browsing check\n  * `DROPPED_CERTIFICATE_AUTHORITY_AUTHORIZATION` - SAN dropped from request due to Certificate Authorization Authority DNS record check\n',
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      'Domain verification type: \n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMIN` - Domain verified using domain control verification email sent to admin@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMINSTRATOR` - Domain verified using domain control verification email sent to administrator@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_HOST_MASTER` - Domain verified using domain control verification email sent to hostmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_POST_MASTER` - Domain verified using domain control verification email sent to postmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_WEB_MASTER` - Domain verified using domain control verification email sent to webmaster@<your.domain.com>\n  * `DOMAIN_ACCESS_EMAIL` - Domain verified using a domain access email\n  * `DOMAIN_ACCESS_LETTER` - Customer completed a domain access letter which was used for domain verification\n  * `DOMAIN_CONTROL_EMAIL` - Domain verified using HTML file or DNS zone file text value\n  * `DOMAIN_ZONE_CONTROL` - DNS zone file containing a pre-generated text value used for domain verification\n  * `MANUAL_DOMAIN_ACCESS_EMAIL` - DAE sent to an email address manually entered by a rep\n  * `PREVIOUS_DOMAIN_ACCESS_EMAIL` - Customers domain access email for a prior certificate request was used for domain verification\n  * `REGISTRATION_AUTHORITY_DOMAIN_ACCESS_LETTER` - Representative reviewed a customer provided domain access letter and verified domain\n  * `REGISTRATION_AUTHORITY_DOMAIN_ZONE_CONTROL` - Representative verified domain using a manual domain zone control check\n  * `REGISTRATION_AUTHORITY_OVERRIDE` - Representative verified domain using alternative methods\n  * `REGISTRATION_AUTHORITY_WEBSITE_CONTROL` - Representative verified domain using a manual website control check\n  * `CUSTOMER_OWNED` - Validated customer account information used for domain control verification\n  * `WEBSITE_CONTROL` - HTML file in root website directory containing pre-generated value used for domain control verification\n',
    ),
  usage: type("'COMMON_NAME' | 'SUBJECT_ALTERNATIVE_NAME'").describe(
    'Type of domain name used for domain verification',
  ),
})

export type DomainVerificationSummary = typeof DomainVerificationSummarySchema.infer

export const DomainVerificationDetailSchema = type(DomainVerificationSummarySchema).and(
  type({
    'certificateAuthorityAuthorization?': type({
      'completedAt?': type('string').describe(
        'The date the certificate request completed processing.',
      ),
      'queryPaths?': type('string[]').describe(
        'Details all the individual DNS paths that were scanned for CAA records for this domain, as detailed by RFC 6844. This element not only contains the parts determined from parsing the domain, but also any CNAME or DNAME targets specified by any of those individual parts.',
      ),
      'recommendations?': type(
        type(
          "'ADD_CA_TO_CAA' | 'CREATE_TARGET_DOMAIN_CAA' | 'DISABLE_DNSSEC' | 'FIX_CRITICAL_TAG' | 'VALIDATE_SOA'",
        ).describe(
          "* `ADD_CA_TO_CAA` - The system found a CAA record in the domain hierarchy, but it did not find our CA in the record's values. Add `godaddy.com` or `starfieldtech.com` to the CAA record's values.\n* `CREATE_TARGET_DOMAIN_CAA` - Create a CAA record on the specified domain with `godaddy.com` or `starfieldtech.com` as the value. If the system finds a CAA record in the specified domain, it will stop scanning the domain hierarchy, thereby preventing potentially problematic parent domain paths from being scanned.\n* `DISABLE_DNSSEC` - Disable DNSSEC on the domain if CAA lookups fail and a DNSSEC scan is being used as the method for determining if the specified domain can remain in the certificate request.\n* `FIX_CRITICAL_TAG` - When setting the critical flag in a CAA record, you must ensure you're using a well-known tag, per RFC 6844.\n* `VALIDATE_SOA` - Make sure all queryPaths for the specified domain have an SOA record pointing to a valid publicly-accessible nameserver and respond in a timely fashion.\n",
        ),
      )
        .array()
        .describe(
          'Returns a list of fix recommendations if the query was unsuccessful, or if the domain was dropped from the certificate request, so that a subsequent certificate request with the specified domain will successfully pass its CAA scan.',
        ),
      'status?': type(
        "'PENDING' | 'REMOVED_DNS_ERROR' | 'REMOVED_DNSSEC_ENABLED' | 'REMOVED_NOT_FOUND_CA' | 'REMOVED_UNKNOWN_CRITICAL_TAG' | 'SUCCESS_CAA' | 'SUCCESS_DNSSEC'",
      ).describe(
        'Returns the status of the CAA Lookup for the specified domain:\n* `PENDING` - The CAA lookup has not yet been attempted for the specified domain.\n* `REMOVED_DNS_ERROR` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNS errors then prevented the system from determining if DNSSEC was enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_DNSSEC_ENABLED` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNSSEC was determined to be enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_NOT_FOUND_CA` - CAA records were found during the CAA lookup for the speicified domain, but `godaddy.com` or `starfieldtech.com` was not listed as a value, thereby not allowing us to issue a certificate with this domain. The specified domain was removed from the certificate request.\n* `REMOVED_UNKNOWN_CRITICAL_TAG` - A CAA record was found during the CAA lookup with its Critical bit set, as outlined by RFC 6844, yet the Tag of the CAA record was not understood (as outlined by RFC 6844). The specified domain was removed from the certificate request.\n* `SUCCESS_CAA` - The CAA lookup was successful for the specified domain, and the domain can remain in the certificate request.\n* `SUCCESS_DNSSEC` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. The system detemined that DNSSEC was not enabled for the specified domain, so the domain is allowed to remain in the certificate request.\n',
      ),
    }).describe(
      "Contains information about the last Certificate Authority Authorization (CAA) Lookup details for the specified domain.\n\nIn order for a domain to be eligible to be included in the certificate, the entire domain hierarchy must be scanned for DNS CAA records, as outlined by RFC 6844.\n\nThe absence of any CAA records found in the domain hierarchy indicates that the domain may be included in the certificate. Alternatively, if CAA records are found when scanning the domain hierarchy, the domain may be included in the certificate as long as `godaddy.com` or `starfieldtech.com` is found in the DNS record value. However, if CAA records are found, yet `godaddy.com` or `starfieldtech.com` is not found in any CAA record's value, then we must drop the domain from the certificate request.\n\nIn the case where there are repeated DNS errors when scanning the domain hierarchy for CAA records, thus ending in an unsuccessful scan, then the domain can still be included in the certificate provided the primary domain is not setup with DNSSEC. Conversely, if DNSSEC is found to be setup on the primary domain when scanning following repeated CAA failures, the domain must be dropped from the certificate request. Finally, if DNS errors persist to the point where a successful DNSSEC query could not be obtained, then the domain must be dropped from the certificate request.\n",
    ),
  }),
)

export type DomainVerificationDetail = typeof DomainVerificationDetailSchema.infer

export const ErrorFieldSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe('Description of the problem with the contents of the field'),
  path: type('string').describe(
    'JSONPath referring to the field within the submitted data containing an error',
  ),
})

export type ErrorField = typeof ErrorFieldSchema.infer

export const ErrorSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Description of the error'),
})

export type Error = typeof ErrorSchema.infer

export const ErrorLimitSchema = type(
  type({
    retryAfterSec: type('number.integer').describe(
      'Number of seconds to wait before attempting a similar request',
    ),
  }),
).and(ErrorSchema)

export type ErrorLimit = typeof ErrorLimitSchema.infer

export const ExternalAccountBindingSchema = type({
  directoryUrl: type('string.url').describe('ACME directory resource URL.'),
  hmacKey: type('string').describe('EAB HMAC key for the ACME account'),
  keyId: type('string').describe('EAB key identifier for the ACME account.'),
})

export type ExternalAccountBinding = typeof ExternalAccountBindingSchema.infer

export const CertificateIdParamsSchema = type('string')
export const CustomerIdParamsSchema = type('string')
export const DomainParamsSchema = type('string')
export const LimitParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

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
  header: { '~standard': type({ 'x-market-id?': 'string' })['~standard'] },
  json: { '~standard': CertificateCreateSchema['~standard'] },
  response: { '~standard': CertificateIdentifierSchema['~standard'] },
})

export const postV1CertificatesValidateHandler = defineHandler({
  header: { '~standard': type({ 'x-market-id?': 'string' })['~standard'] },
  json: { '~standard': CertificateCreateSchema['~standard'] },
})

export const getV1CertificatesCertificateIdHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  response: { '~standard': CertificateSchema['~standard'] },
})

export const getV1CertificatesCertificateIdActionsHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  response: { '~standard': ArrayOfCertificateActionSchema['~standard'] },
})

export const getV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  response: { '~standard': CertificateCallbackSchema['~standard'] },
})

export const putV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  query: { '~standard': type({ callbackUrl: 'string' })['~standard'] },
})

export const deleteV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
})

export const postV1CertificatesCertificateIdCancelHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
})

export const getV1CertificatesCertificateIdDownloadHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  response: { '~standard': CertificateBundleSchema['~standard'] },
})

export const getV1CertificatesCertificateIdEmailHistoryHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  response: { '~standard': CertificateEmailHistorySchema['~standard'] },
})

export const postV1CertificatesCertificateIdEmailResendEmailAddressHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string', emailAddress: 'string' })['~standard'] },
  response: { '~standard': CertificateEmailHistorySchema['~standard'] },
})

export const postV1CertificatesCertificateIdEmailEmailIdResendHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string', emailId: 'string' })['~standard'] },
})

export const postV1CertificatesCertificateIdEmailEmailIdResendEmailAddressHandler = defineHandler({
  param: {
    '~standard': type({ certificateId: 'string', emailId: 'string', emailAddress: 'string' })[
      '~standard'
    ],
  },
})

export const postV1CertificatesCertificateIdReissueHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  json: { '~standard': CertificateReissueSchema['~standard'] },
})

export const postV1CertificatesCertificateIdRenewHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  json: { '~standard': CertificateRenewSchema['~standard'] },
})

export const postV1CertificatesCertificateIdRevokeHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  json: { '~standard': CertificateRevokeSchema['~standard'] },
})

export const getV1CertificatesCertificateIdSiteSealHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
  query: { '~standard': type({ 'theme?': "'DARK' | 'LIGHT'", 'locale?': 'string' })['~standard'] },
  response: { '~standard': CertificateSiteSealSchema['~standard'] },
})

export const postV1CertificatesCertificateIdVerifyDomainControlHandler = defineHandler({
  param: { '~standard': type({ certificateId: 'string' })['~standard'] },
})

export const getV2CertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      entitlementId: 'string',
      'latest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(CertificateSchema).array()['~standard'] },
})

export const getV2CertificatesDownloadHandler = defineHandler({
  query: { '~standard': type({ entitlementId: 'string' })['~standard'] },
  response: { '~standard': CertificateBundleSchema['~standard'] },
})

export const getV2CustomersCustomerIdCertificatesHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CertificateSummariesV2Schema['~standard'] },
})

export const getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string' })['~standard'] },
  response: { '~standard': ExternalAccountBindingSchema['~standard'] },
})

export const getV2CustomersCustomerIdCertificatesCertificateIdHandler = defineHandler({
  param: { '~standard': type({ customerId: 'string', certificateId: 'string' })['~standard'] },
  response: { '~standard': CertificateDetailV2Schema['~standard'] },
})

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsHandler =
  defineHandler({
    param: { '~standard': type({ customerId: 'string', certificateId: 'string' })['~standard'] },
    response: { '~standard': type(DomainVerificationSummarySchema).array()['~standard'] },
  })

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainHandler =
  defineHandler({
    param: {
      '~standard': type({ customerId: 'string', certificateId: 'string', domain: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': DomainVerificationDetailSchema['~standard'] },
  })
