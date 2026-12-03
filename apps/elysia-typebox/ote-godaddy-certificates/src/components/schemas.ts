import { t } from 'elysia'

export const CertificateActionSchema = t.Object({
  createdAt: t.String({ description: 'Date action created' }),
  type: t.UnionEnum(
    [
      'CERTIFICATE_ISSUED',
      'CERTIFICATE_ORDER_CANCELED',
      'CERTIFICATE_ORDER_CREATED',
      'CERTIFICATE_REVOKED',
      'DOMAIN_VALIDATION_COMPLETE',
      'FRAUD_DETECTED',
      'ORG_NAME_CHANGE',
      'ORG_VALIDATION_COMPLETE',
      'SAN_DROP',
    ],
    { default: undefined },
  ),
})

export const ArrayOfCertificateActionSchema = t.Array(CertificateActionSchema)

export const CertificateContactSchema = t.Object({
  email: t.String({ description: 'Email address of requestor contact' }),
  jobTitle: t.Optional(
    t.String({ description: 'Only used for EVSSL. Job title of requestor contact' }),
  ),
  nameFirst: t.String({ description: 'First name of requestor contact' }),
  nameLast: t.String({ description: 'Last name of requestor contact' }),
  nameMiddle: t.Optional(t.String({ description: 'Middle initial of requestor contact' })),
  phone: t.String({ description: 'Phone number for requestor contact' }),
  suffix: t.Optional(t.String({ description: 'Suffix of requestor contact' })),
})

export const CertificateAddressSchema = t.Object({
  address1: t.String({ description: 'Address line 1 of organization address' }),
  address2: t.Optional(t.String({ description: 'Address line 2 of organization address' })),
  city: t.Optional(t.String({ description: 'City/Locality of organization address' })),
  country: t.UnionEnum(
    [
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
    ],
    { description: 'Two character country code of organization', default: undefined },
  ),
  postalCode: t.Optional(t.String({ description: 'Postal code of organization address' })),
  state: t.Optional(
    t.String({ description: 'Full name of State/Province/Territory of organization address' }),
  ),
})

export const JurisdictionOfIncorporationSchema = t.Object({
  city: t.Optional(t.String()),
  country: t.String(),
  county: t.Optional(t.String()),
  state: t.Optional(t.String()),
})

export const CertificateOrganizationSchema = t.Object({
  address: CertificateAddressSchema,
  assumedName: t.Optional(
    t.String({
      description: 'Only for EVSSL. The DBA(does business as) name for the organization.',
    }),
  ),
  jurisdictionOfIncorporation: t.Optional(JurisdictionOfIncorporationSchema),
  name: t.String({ description: 'Name of organization that owns common name' }),
  phone: t.String({ description: 'Phone number for organization' }),
  registrationAgent: t.Optional(t.String({ description: 'Only for EVSSL.' })),
  registrationNumber: t.Optional(t.String({ description: 'Only for EVSSL.' })),
})

export const SubjectAlternativeNameDetailsSchema = t.Object({
  status: t.UnionEnum(['PENDING', 'INVALID', 'COMPLETED', 'FRAUD'], {
    description: 'Total number of page results',
    default: undefined,
  }),
  subjectAlternativeName: t.String({
    description: 'Subject alternative name to be included in certificate',
  }),
})

export const CertificateSchema = t.Object({
  certificateId: t.String({
    description:
      'The unique identifier of the certificate request. Only present if no errors returned',
  }),
  commonName: t.Optional(t.String({ description: 'Common name of certificate' })),
  contact: CertificateContactSchema,
  createdAt: t.String({ description: 'The date the certificate was ordered.' }),
  deniedReason: t.Optional(
    t.String({ description: 'Only present if certificate order has been denied' }),
  ),
  organization: t.Optional(CertificateOrganizationSchema),
  period: t.Integer({
    maximum: 9007199254740991,
    description: 'Validity period of order. Specified in years',
  }),
  productType: t.UnionEnum(
    [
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
    ],
    { description: 'Certificate product type', default: undefined },
  ),
  progress: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Percentage of completion for certificate vetting',
    }),
  ),
  revokedAt: t.Optional(
    t.String({ description: 'The revocation date of certificate (if revoked).' }),
  ),
  rootType: t.Optional(
    t.UnionEnum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'], {
      description: 'Root Type',
      default: undefined,
    }),
  ),
  serialNumber: t.Optional(
    t.String({ description: 'Serial number of certificate (if issued or revoked)' }),
  ),
  serialNumberHex: t.Optional(
    t.String({
      description: 'Hexadecmial format for Serial number of certificate(if issued or revoked)',
    }),
  ),
  slotSize: t.Optional(
    t.UnionEnum(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED'], {
      description: 'Number of subject alternative names(SAN) to be included in certificate ',
      default: undefined,
    }),
  ),
  status: t.UnionEnum(
    [
      'PENDING_ISSUANCE',
      'ISSUED',
      'REVOKED',
      'CANCELED',
      'DENIED',
      'PENDING_REVOCATION',
      'PENDING_REKEY',
      'UNUSED',
      'EXPIRED',
    ],
    { description: 'Status of certificate', default: undefined },
  ),
  subjectAlternativeNames: t.Optional(
    t.Array(SubjectAlternativeNameDetailsSchema, {
      description: 'Contains subject alternative names set',
    }),
  ),
  validEnd: t.Optional(
    t.String({ description: "The end date of the certificate's validity (if issued or revoked)." }),
  ),
  validStart: t.Optional(
    t.String({
      description: "The start date of the certificate's validity (if issued or revoked).",
    }),
  ),
})

export const PEMCertificatesSchema = t.Object({
  certificate: t.String({ description: 'End entity certificate in PEM format' }),
  cross: t.Optional(t.String({ description: 'CA Cross Intermediate certificate in PEM format' })),
  intermediate: t.Optional(
    t.String({ description: 'CA Signing Intermediate certificate in PEM format' }),
  ),
  root: t.Optional(t.String({ description: 'CA Root certificate in PEM format' })),
})

export const CertificateBundleSchema = t.Object({
  pems: PEMCertificatesSchema,
  serialNumber: t.String({ description: 'Serial number of certificate requested' }),
})

export const CertificateCallbackSchema = t.Object({
  callbackUrl: t.String({ description: 'Callback url registered to receive stateful actions' }),
})

export const CertificateOrganizationCreateSchema = t.Object({
  address: t.Optional(CertificateAddressSchema),
  assumedName: t.Optional(
    t.String({
      description: 'Only for EVSSL. The DBA(does business as) name for the organization.',
    }),
  ),
  name: t.String({ description: 'Name of organization that owns common name' }),
  phone: t.String({ description: 'Phone number for organization' }),
  registrationAgent: t.Optional(t.String({ description: 'Only for EVSSL.' })),
  registrationNumber: t.Optional(t.String({ description: 'Only for EVSSL.' })),
})

export const CertificateCreateSchema = t.Object({
  callbackUrl: t.Optional(
    t.String({
      description:
        'Required if client would like to receive stateful actions via callback during certificate lifecyle',
    }),
  ),
  commonName: t.Optional(
    t.String({
      description:
        'Name to be secured in certificate. If provided, CN field in CSR will be ignored.',
    }),
  ),
  contact: CertificateContactSchema,
  csr: t.String({ description: 'Certificate Signing Request' }),
  intelVPro: t.Optional(t.Boolean({ description: 'Only used for OV', default: false })),
  organization: t.Optional(CertificateOrganizationCreateSchema),
  period: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of years for certificate validity period',
  }),
  productType: t.UnionEnum(
    [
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
    ],
    {
      description: 'Type of product requesting a certificate. Only required non-renewal',
      default: undefined,
    },
  ),
  rootType: t.Optional(
    t.UnionEnum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'], {
      description:
        'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
      default: 'STARFIELD_SHA_2',
    }),
  ),
  slotSize: t.Optional(
    t.UnionEnum(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED'], {
      description: 'Number of subject alternative names(SAN) to be included in certificate ',
      default: undefined,
    }),
  ),
  subjectAlternativeNames: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      description:
        'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
    }),
  ),
})

export const CertificateDetailV2Schema = t.Object({
  certificateId: t.String({
    description:
      'The unique identifier of the certificate request. Only present if no errors returned',
  }),
  commonName: t.String({ description: 'Common name of certificate' }),
  completedAt: t.Optional(
    t.String({ description: 'The date the certificate request completed processing.' }),
  ),
  contact: CertificateContactSchema,
  createdAt: t.String({ description: 'The date the certificate was ordered.' }),
  csr: t.Optional(
    t.String({ description: 'Certificate signing request (if present) in PEM format' }),
  ),
  deniedReason: t.Optional(
    t.String({ description: 'Only present if certificate order has been denied' }),
  ),
  organization: t.Optional(CertificateOrganizationSchema),
  period: t.Integer({
    maximum: 9007199254740991,
    description: 'Validity period of order. Specified in years',
  }),
  progress: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Percentage of completion for certificate vetting',
    }),
  ),
  renewalAvailable: t.Optional(
    t.Boolean({ description: 'Only returned when a renewal is available.' }),
  ),
  revokedAt: t.Optional(
    t.String({ description: 'The revocation date of certificate (if revoked).' }),
  ),
  rootType: t.Optional(
    t.UnionEnum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'], {
      description:
        'Root type: \n  * `GODADDY_SHA_1` - GoDaddy (Secure Hash Algorithm 1) SHA-1 root type\n  * `GODADDY_SHA_2` - GoDaddy (Secure Hash Algorithm 2) SHA-2 root type\n  * `STARFIELD_SHA_1` - Starfield SHA-1 root type\n  * `STARFIELD_SHA_2` - Starfield SHA-2 root type\n',
      default: undefined,
    }),
  ),
  serialNumber: t.Optional(
    t.String({ description: 'Serial number of certificate (if issued or revoked)' }),
  ),
  serialNumberHex: t.Optional(
    t.String({
      description: 'Hexadecmial format for Serial number of certificate(if issued or revoked)',
    }),
  ),
  slotSize: t.Optional(
    t.UnionEnum(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED'], {
      description:
        'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
      default: undefined,
    }),
  ),
  status: t.UnionEnum(
    [
      'PENDING_ISSUANCE',
      'ISSUED',
      'REVOKED',
      'CANCELED',
      'DENIED',
      'PENDING_REVOCATION',
      'PENDING_REKEY',
      'UNUSED',
      'EXPIRED',
    ],
    {
      description:
        'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\\n  * `UNUSED` - Certificate in an error state\n',
      default: undefined,
    },
  ),
  subjectAlternativeNames: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      description:
        'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
    }),
  ),
  type: t.UnionEnum(
    [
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
    ],
    {
      description:
        'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
      default: undefined,
    },
  ),
  validEndAt: t.Optional(
    t.String({ description: "The end date of the certificate's validity (if issued or revoked)." }),
  ),
  validStartAt: t.Optional(
    t.String({
      description: "The start date of the certificate's validity (if issued or revoked).",
    }),
  ),
})

export const CertificateEmailHistorySchema = t.Object({
  accountId: t.Integer({
    maximum: 9007199254740991,
    description: 'Shopper Id requested certificate',
  }),
  body: t.String({ description: 'Email message' }),
  dateEntered: t.String({ description: 'Date email sent' }),
  fromType: t.String({ description: 'Email from address' }),
  id: t.Integer({ maximum: 9007199254740991, description: 'Email Id' }),
  recipients: t.String({ description: 'Email address email was sent' }),
  subject: t.String({ description: 'Email subject' }),
  templateType: t.String({ description: 'Email template type name' }),
})

export const CertificateIdentifierSchema = t.Object({
  certificateId: t.String({
    description: 'The unique identifier of the certificate request. Only present if verified.',
  }),
})

export const CertificateReissueSchema = t.Object({
  callbackUrl: t.Optional(
    t.String({
      description:
        'Required if client would like to receive stateful action via callback during certificate lifecyle',
    }),
  ),
  commonName: t.Optional(
    t.String({
      description: 'The common name of certificate to be secured',
      default: 'Existing common name',
    }),
  ),
  csr: t.Optional(
    t.String({ description: 'Certificate Signing Request.', default: 'Existing CSR' }),
  ),
  delayExistingRevoke: t.Optional(
    t.Integer({
      maximum: 168,
      description:
        'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
      default: 72,
    }),
  ),
  forceDomainRevetting: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      description:
        'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
    }),
  ),
  rootType: t.Optional(
    t.UnionEnum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'], {
      description:
        'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
      default: 'GODADDY_SHA_1',
    }),
  ),
  subjectAlternativeNames: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      description:
        'Only used for UCC products. An array of subject alternative names to include in certificate.',
    }),
  ),
})

export const CertificateRenewSchema = t.Object({
  callbackUrl: t.Optional(
    t.String({
      description:
        'Required if client would like to receive stateful actions via callback during certificate lifecyle',
    }),
  ),
  commonName: t.Optional(
    t.String({
      description: 'The common name of certificate to be secured',
      default: 'Existing common name',
    }),
  ),
  csr: t.Optional(
    t.String({ description: 'Certificate Signing Request.', default: 'Existing CSR' }),
  ),
  period: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of years for certificate validity period, if different from previous certificate',
      default: 0,
    }),
  ),
  rootType: t.Optional(
    t.UnionEnum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'], {
      description:
        'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
      default: 'GODADDY_SHA_1',
    }),
  ),
  subjectAlternativeNames: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      description:
        'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
    }),
  ),
})

export const CertificateRevokeSchema = t.Object({
  reason: t.UnionEnum(
    [
      'AFFILIATION_CHANGED',
      'CESSATION_OF_OPERATION',
      'KEY_COMPROMISE',
      'PRIVILEGE_WITHDRAWN',
      'SUPERSEDED',
    ],
    { description: 'Reason for revocation', default: undefined },
  ),
})

export const CertificateSiteSealSchema = t.Object({
  html: t.String({ description: 'Certificate Seal HTML' }),
})

export const CertificateSummaryV2Schema = t.Object({
  certificateId: t.String({ description: 'The unique identifier of the certificate request.' }),
  commonName: t.String({ description: 'Common name for the certificate request.' }),
  completedAt: t.Optional(
    t.String({
      description: 'The date the certificate request completed processing (if issued or revoked).',
    }),
  ),
  createdAt: t.String({ description: 'Date that the certificate request was received.' }),
  period: t.Integer({
    maximum: 9007199254740991,
    description: 'Validity period of order. Specified in years.',
  }),
  renewalAvailable: t.Optional(
    t.Boolean({ description: 'Only returned when a renewal is available.' }),
  ),
  revokedAt: t.Optional(
    t.String({ description: 'The revocation date of certificate (if revoked).' }),
  ),
  serialNumber: t.Optional(
    t.String({ description: 'Serial number of certificate (if issued or revoked).' }),
  ),
  slotSize: t.Optional(
    t.UnionEnum(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED'], {
      description:
        'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
      default: undefined,
    }),
  ),
  status: t.UnionEnum(
    [
      'ISSUED',
      'CANCELED',
      'DENIED',
      'EXPIRED',
      'PENDING_ISSUANCE',
      'PENDING_REKEY',
      'PENDING_REVOCATION',
      'REVOKED',
      'UNUSED',
    ],
    {
      description:
        'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\n  * `UNUSED` - Certificate in an error state\n',
      default: undefined,
    },
  ),
  subjectAlternativeNames: t.Optional(
    t.Array(t.String(), {
      uniqueItems: true,
      description:
        'Subject Alternative names (if UCC). Collection of subjectAlternativeNames to be included in certificate.',
    }),
  ),
  type: t.UnionEnum(
    [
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
    ],
    {
      description:
        'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
      default: undefined,
    },
  ),
  validEndAt: t.Optional(
    t.String({ description: "The end date of the certificate's validity (if issued or revoked)." }),
  ),
  validStartAt: t.Optional(
    t.String({
      description: "The start date of the certificate's validity (if issued or revoked).",
    }),
  ),
})

export const PaginationSchema = t.Object({
  first: t.Optional(t.String({ description: 'URI to access the first page' })),
  last: t.Optional(t.String({ description: 'URI to access the last page' })),
  next: t.Optional(t.String({ description: 'URI to access the next page' })),
  previous: t.Optional(t.String({ description: 'URI to access the previous page' })),
  total: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of records available' }),
  ),
})

export const CertificateSummariesV2Schema = t.Object({
  certificates: t.Array(CertificateSummaryV2Schema, {
    description: 'List of certificates for a specified customer.',
  }),
  pagination: PaginationSchema,
})

export const DomainVerificationSummarySchema = t.Object({
  createdAt: t.String({
    description: 'Timestamp indicating when the domain verification process was started',
  }),
  dceToken: t.Optional(
    t.String({ description: 'DCE verification type token (if DCE verification type).' }),
  ),
  domain: t.String({ description: 'Domain name' }),
  domainEntityId: t.Integer({
    maximum: 9007199254740991,
    description:
      'A unique identifier that can be leveraged for retrieving domain verification related information. Primarily used when troubleshooting a request',
  }),
  modifiedAt: t.String({
    description: 'Timestamp indicating when the domain verification process was last updated',
  }),
  status: t.UnionEnum(
    [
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
    ],
    {
      description:
        'Domain verification status: \n  * `AWAITING` - Verification pending customer input\n  * `INVALID` - SAN connected to a cancelled request\n  * `COMPLETED` - Verification completed\n  * `FAILED_VERIFICATION` - Verification failed\n  * `PENDING_POSSIBLE_FRAUD` - Flagged for a system level fraud review\n  * `VERIFIED_POSSIBLE_FRAUD` - Fraud detection reviewed but verified\n  * `DROPPED` - SAN dropped from request\n  * `REVOKED_CERT` - Certificate revoked\n  * `DROPPED_GOOGLE_SAFE_BROWSING` - SAN dropped from request due to Google Safe Browsing check\n  * `DROPPED_CERTIFICATE_AUTHORITY_AUTHORIZATION` - SAN dropped from request due to Certificate Authorization Authority DNS record check\n',
      default: undefined,
    },
  ),
  type: t.UnionEnum(
    [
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
    ],
    {
      description:
        'Domain verification type: \n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMIN` - Domain verified using domain control verification email sent to admin@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMINSTRATOR` - Domain verified using domain control verification email sent to administrator@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_HOST_MASTER` - Domain verified using domain control verification email sent to hostmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_POST_MASTER` - Domain verified using domain control verification email sent to postmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_WEB_MASTER` - Domain verified using domain control verification email sent to webmaster@<your.domain.com>\n  * `DOMAIN_ACCESS_EMAIL` - Domain verified using a domain access email\n  * `DOMAIN_ACCESS_LETTER` - Customer completed a domain access letter which was used for domain verification\n  * `DOMAIN_CONTROL_EMAIL` - Domain verified using HTML file or DNS zone file text value\n  * `DOMAIN_ZONE_CONTROL` - DNS zone file containing a pre-generated text value used for domain verification\n  * `MANUAL_DOMAIN_ACCESS_EMAIL` - DAE sent to an email address manually entered by a rep\n  * `PREVIOUS_DOMAIN_ACCESS_EMAIL` - Customers domain access email for a prior certificate request was used for domain verification\n  * `REGISTRATION_AUTHORITY_DOMAIN_ACCESS_LETTER` - Representative reviewed a customer provided domain access letter and verified domain\n  * `REGISTRATION_AUTHORITY_DOMAIN_ZONE_CONTROL` - Representative verified domain using a manual domain zone control check\n  * `REGISTRATION_AUTHORITY_OVERRIDE` - Representative verified domain using alternative methods\n  * `REGISTRATION_AUTHORITY_WEBSITE_CONTROL` - Representative verified domain using a manual website control check\n  * `CUSTOMER_OWNED` - Validated customer account information used for domain control verification\n  * `WEBSITE_CONTROL` - HTML file in root website directory containing pre-generated value used for domain control verification\n',
      default: undefined,
    },
  ),
  usage: t.UnionEnum(['COMMON_NAME', 'SUBJECT_ALTERNATIVE_NAME'], {
    description: 'Type of domain name used for domain verification',
    default: undefined,
  }),
})

export const DomainVerificationDetailSchema = t.Intersect([
  DomainVerificationSummarySchema,
  t.Object({
    certificateAuthorityAuthorization: t.Optional(
      t.Object(
        {
          completedAt: t.Optional(
            t.String({ description: 'The date the certificate request completed processing.' }),
          ),
          queryPaths: t.Optional(
            t.Array(t.String(), {
              description:
                'Details all the individual DNS paths that were scanned for CAA records for this domain, as detailed by RFC 6844. This element not only contains the parts determined from parsing the domain, but also any CNAME or DNAME targets specified by any of those individual parts.',
            }),
          ),
          recommendations: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'ADD_CA_TO_CAA',
                  'CREATE_TARGET_DOMAIN_CAA',
                  'DISABLE_DNSSEC',
                  'FIX_CRITICAL_TAG',
                  'VALIDATE_SOA',
                ],
                {
                  description:
                    "* `ADD_CA_TO_CAA` - The system found a CAA record in the domain hierarchy, but it did not find our CA in the record's values. Add `godaddy.com` or `starfieldtech.com` to the CAA record's values.\n* `CREATE_TARGET_DOMAIN_CAA` - Create a CAA record on the specified domain with `godaddy.com` or `starfieldtech.com` as the value. If the system finds a CAA record in the specified domain, it will stop scanning the domain hierarchy, thereby preventing potentially problematic parent domain paths from being scanned.\n* `DISABLE_DNSSEC` - Disable DNSSEC on the domain if CAA lookups fail and a DNSSEC scan is being used as the method for determining if the specified domain can remain in the certificate request.\n* `FIX_CRITICAL_TAG` - When setting the critical flag in a CAA record, you must ensure you're using a well-known tag, per RFC 6844.\n* `VALIDATE_SOA` - Make sure all queryPaths for the specified domain have an SOA record pointing to a valid publicly-accessible nameserver and respond in a timely fashion.\n",
                  default: undefined,
                },
              ),
              {
                description:
                  'Returns a list of fix recommendations if the query was unsuccessful, or if the domain was dropped from the certificate request, so that a subsequent certificate request with the specified domain will successfully pass its CAA scan.',
              },
            ),
          ),
          status: t.Optional(
            t.UnionEnum(
              [
                'PENDING',
                'REMOVED_DNS_ERROR',
                'REMOVED_DNSSEC_ENABLED',
                'REMOVED_NOT_FOUND_CA',
                'REMOVED_UNKNOWN_CRITICAL_TAG',
                'SUCCESS_CAA',
                'SUCCESS_DNSSEC',
              ],
              {
                description:
                  'Returns the status of the CAA Lookup for the specified domain:\n* `PENDING` - The CAA lookup has not yet been attempted for the specified domain.\n* `REMOVED_DNS_ERROR` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNS errors then prevented the system from determining if DNSSEC was enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_DNSSEC_ENABLED` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNSSEC was determined to be enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_NOT_FOUND_CA` - CAA records were found during the CAA lookup for the speicified domain, but `godaddy.com` or `starfieldtech.com` was not listed as a value, thereby not allowing us to issue a certificate with this domain. The specified domain was removed from the certificate request.\n* `REMOVED_UNKNOWN_CRITICAL_TAG` - A CAA record was found during the CAA lookup with its Critical bit set, as outlined by RFC 6844, yet the Tag of the CAA record was not understood (as outlined by RFC 6844). The specified domain was removed from the certificate request.\n* `SUCCESS_CAA` - The CAA lookup was successful for the specified domain, and the domain can remain in the certificate request.\n* `SUCCESS_DNSSEC` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. The system detemined that DNSSEC was not enabled for the specified domain, so the domain is allowed to remain in the certificate request.\n',
                default: undefined,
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
])

export const ErrorFieldSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: t.Optional(
    t.String({ description: 'Description of the problem with the contents of the field' }),
  ),
  path: t.String({
    description: 'JSONPath referring to the field within the submitted data containing an error',
  }),
})

export const ErrorSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(t.String({ description: 'Description of the error' })),
})

export const ErrorLimitSchema = t.Intersect([
  t.Object({
    retryAfterSec: t.Integer({
      format: 'integer-positive',
      maximum: 9007199254740991,
      description: 'Number of seconds to wait before attempting a similar request',
    }),
  }),
  ErrorSchema,
])

export const ExternalAccountBindingSchema = t.Object({
  directoryUrl: t.String({ format: 'url', description: 'ACME directory resource URL.' }),
  hmacKey: t.String({ description: 'EAB HMAC key for the ACME account' }),
  keyId: t.String({ description: 'EAB key identifier for the ACME account.' }),
})
