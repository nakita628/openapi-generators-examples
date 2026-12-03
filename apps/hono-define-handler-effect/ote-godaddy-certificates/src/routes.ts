import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CertificateActionSchema = Schema.Struct({
  createdAt: Schema.String.annotate({ description: 'Date action created' }),
  type: Schema.Literals([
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

export type CertificateAction = Schema.Schema.Type<typeof CertificateActionSchema>

export const ArrayOfCertificateActionSchema = Schema.Array(CertificateActionSchema)

export type ArrayOfCertificateAction = Schema.Schema.Type<typeof ArrayOfCertificateActionSchema>

export const CertificateContactSchema = Schema.Struct({
  email: Schema.String.annotate({ description: 'Email address of requestor contact' }),
  jobTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only used for EVSSL. Job title of requestor contact' }),
  ),
  nameFirst: Schema.String.annotate({ description: 'First name of requestor contact' }),
  nameLast: Schema.String.annotate({ description: 'Last name of requestor contact' }),
  nameMiddle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Middle initial of requestor contact' }),
  ),
  phone: Schema.String.annotate({ description: 'Phone number for requestor contact' }),
  suffix: Schema.optionalKey(
    Schema.String.annotate({ description: 'Suffix of requestor contact' }),
  ),
})

export type CertificateContact = Schema.Schema.Type<typeof CertificateContactSchema>

export const CertificateAddressSchema = Schema.Struct({
  address1: Schema.String.annotate({ description: 'Address line 1 of organization address' }),
  address2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Address line 2 of organization address' }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'City/Locality of organization address' }),
  ),
  country: Schema.Literals([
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
  ]).annotate({ description: 'Two character country code of organization' }),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code of organization address' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full name of State/Province/Territory of organization address',
    }),
  ),
})

export type CertificateAddress = Schema.Schema.Type<typeof CertificateAddressSchema>

export const JurisdictionOfIncorporationSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  country: Schema.String,
  county: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
})

export type JurisdictionOfIncorporation = Schema.Schema.Type<
  typeof JurisdictionOfIncorporationSchema
>

export const CertificateOrganizationSchema = Schema.Struct({
  address: CertificateAddressSchema,
  assumedName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only for EVSSL. The DBA(does business as) name for the organization.',
    }),
  ),
  jurisdictionOfIncorporation: Schema.optionalKey(JurisdictionOfIncorporationSchema),
  name: Schema.String.annotate({ description: 'Name of organization that owns common name' }),
  phone: Schema.String.annotate({ description: 'Phone number for organization' }),
  registrationAgent: Schema.optionalKey(Schema.String.annotate({ description: 'Only for EVSSL.' })),
  registrationNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only for EVSSL.' }),
  ),
})

export type CertificateOrganization = Schema.Schema.Type<typeof CertificateOrganizationSchema>

export const SubjectAlternativeNameDetailsSchema = Schema.Struct({
  status: Schema.Literals(['PENDING', 'INVALID', 'COMPLETED', 'FRAUD']).annotate({
    description: 'Total number of page results',
  }),
  subjectAlternativeName: Schema.String.annotate({
    description: 'Subject alternative name to be included in certificate',
  }),
})

export type SubjectAlternativeNameDetails = Schema.Schema.Type<
  typeof SubjectAlternativeNameDetailsSchema
>

export const CertificateSchema = Schema.Struct({
  certificateId: Schema.String.annotate({
    description:
      'The unique identifier of the certificate request. Only present if no errors returned',
  }),
  commonName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Common name of certificate' }),
  ),
  contact: CertificateContactSchema,
  createdAt: Schema.String.annotate({ description: 'The date the certificate was ordered.' }),
  deniedReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only present if certificate order has been denied' }),
  ),
  organization: Schema.optionalKey(CertificateOrganizationSchema),
  period: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Validity period of order. Specified in years',
  }),
  productType: Schema.Literals([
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
  ]).annotate({ description: 'Certificate product type' }),
  progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Percentage of completion for certificate vetting',
    }),
  ),
  revokedAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'The revocation date of certificate (if revoked).' }),
  ),
  rootType: Schema.optionalKey(
    Schema.Literals([
      'GODADDY_SHA_1',
      'GODADDY_SHA_2',
      'STARFIELD_SHA_1',
      'STARFIELD_SHA_2',
    ]).annotate({ description: 'Root Type' }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Serial number of certificate (if issued or revoked)' }),
  ),
  serialNumberHex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hexadecmial format for Serial number of certificate(if issued or revoked)',
    }),
  ),
  slotSize: Schema.optionalKey(
    Schema.Literals([
      'FIVE',
      'TEN',
      'FIFTEEN',
      'TWENTY',
      'THIRTY',
      'FOURTY',
      'FIFTY',
      'ONE_HUNDRED',
    ]).annotate({
      description: 'Number of subject alternative names(SAN) to be included in certificate ',
    }),
  ),
  status: Schema.Literals([
    'PENDING_ISSUANCE',
    'ISSUED',
    'REVOKED',
    'CANCELED',
    'DENIED',
    'PENDING_REVOCATION',
    'PENDING_REKEY',
    'UNUSED',
    'EXPIRED',
  ]).annotate({ description: 'Status of certificate' }),
  subjectAlternativeNames: Schema.optionalKey(
    Schema.Array(SubjectAlternativeNameDetailsSchema).annotate({
      description: 'Contains subject alternative names set',
    }),
  ),
  validEnd: Schema.optionalKey(
    Schema.String.annotate({
      description: "The end date of the certificate's validity (if issued or revoked).",
    }),
  ),
  validStart: Schema.optionalKey(
    Schema.String.annotate({
      description: "The start date of the certificate's validity (if issued or revoked).",
    }),
  ),
})

export type Certificate = Schema.Schema.Type<typeof CertificateSchema>

export const PEMCertificatesSchema = Schema.Struct({
  certificate: Schema.String.annotate({ description: 'End entity certificate in PEM format' }),
  cross: Schema.optionalKey(
    Schema.String.annotate({ description: 'CA Cross Intermediate certificate in PEM format' }),
  ),
  intermediate: Schema.optionalKey(
    Schema.String.annotate({ description: 'CA Signing Intermediate certificate in PEM format' }),
  ),
  root: Schema.optionalKey(
    Schema.String.annotate({ description: 'CA Root certificate in PEM format' }),
  ),
})

export type PEMCertificates = Schema.Schema.Type<typeof PEMCertificatesSchema>

export const CertificateBundleSchema = Schema.Struct({
  pems: PEMCertificatesSchema,
  serialNumber: Schema.String.annotate({ description: 'Serial number of certificate requested' }),
})

export type CertificateBundle = Schema.Schema.Type<typeof CertificateBundleSchema>

export const CertificateCallbackSchema = Schema.Struct({
  callbackUrl: Schema.String.annotate({
    description: 'Callback url registered to receive stateful actions',
  }),
})

export type CertificateCallback = Schema.Schema.Type<typeof CertificateCallbackSchema>

export const CertificateOrganizationCreateSchema = Schema.Struct({
  address: Schema.optionalKey(CertificateAddressSchema),
  assumedName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only for EVSSL. The DBA(does business as) name for the organization.',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of organization that owns common name' }),
  phone: Schema.String.annotate({ description: 'Phone number for organization' }),
  registrationAgent: Schema.optionalKey(Schema.String.annotate({ description: 'Only for EVSSL.' })),
  registrationNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only for EVSSL.' }),
  ),
})

export type CertificateOrganizationCreate = Schema.Schema.Type<
  typeof CertificateOrganizationCreateSchema
>

export const CertificateCreateSchema = Schema.Struct({
  callbackUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if client would like to receive stateful actions via callback during certificate lifecyle',
    }),
  ),
  commonName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name to be secured in certificate. If provided, CN field in CSR will be ignored.',
    }),
  ),
  contact: CertificateContactSchema,
  csr: Schema.String.annotate({ description: 'Certificate Signing Request' }),
  intelVPro: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Only used for OV',
  }),
  organization: Schema.optionalKey(CertificateOrganizationCreateSchema),
  period: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of years for certificate validity period',
  }),
  productType: Schema.Literals([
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
  ]).annotate({
    description: 'Type of product requesting a certificate. Only required non-renewal',
  }),
  rootType: Schema.Literals([
    'GODADDY_SHA_1',
    'GODADDY_SHA_2',
    'STARFIELD_SHA_1',
    'STARFIELD_SHA_2',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('STARFIELD_SHA_2')))
    .annotate({
      description:
        'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
    }),
  slotSize: Schema.optionalKey(
    Schema.Literals([
      'FIVE',
      'TEN',
      'FIFTEEN',
      'TWENTY',
      'THIRTY',
      'FOURTY',
      'FIFTY',
      'ONE_HUNDRED',
    ]).annotate({
      description: 'Number of subject alternative names(SAN) to be included in certificate ',
    }),
  ),
  subjectAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
      }),
  ),
})

export type CertificateCreate = Schema.Schema.Type<typeof CertificateCreateSchema>

export const CertificateDetailV2Schema = Schema.Struct({
  certificateId: Schema.String.annotate({
    description:
      'The unique identifier of the certificate request. Only present if no errors returned',
  }),
  commonName: Schema.String.annotate({ description: 'Common name of certificate' }),
  completedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the certificate request completed processing.',
    }),
  ),
  contact: CertificateContactSchema,
  createdAt: Schema.String.annotate({ description: 'The date the certificate was ordered.' }),
  csr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Certificate signing request (if present) in PEM format',
    }),
  ),
  deniedReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only present if certificate order has been denied' }),
  ),
  organization: Schema.optionalKey(CertificateOrganizationSchema),
  period: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Validity period of order. Specified in years',
  }),
  progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Percentage of completion for certificate vetting',
    }),
  ),
  renewalAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only returned when a renewal is available.' }),
  ),
  revokedAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'The revocation date of certificate (if revoked).' }),
  ),
  rootType: Schema.optionalKey(
    Schema.Literals([
      'GODADDY_SHA_1',
      'GODADDY_SHA_2',
      'STARFIELD_SHA_1',
      'STARFIELD_SHA_2',
    ]).annotate({
      description:
        'Root type: \n  * `GODADDY_SHA_1` - GoDaddy (Secure Hash Algorithm 1) SHA-1 root type\n  * `GODADDY_SHA_2` - GoDaddy (Secure Hash Algorithm 2) SHA-2 root type\n  * `STARFIELD_SHA_1` - Starfield SHA-1 root type\n  * `STARFIELD_SHA_2` - Starfield SHA-2 root type\n',
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Serial number of certificate (if issued or revoked)' }),
  ),
  serialNumberHex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hexadecmial format for Serial number of certificate(if issued or revoked)',
    }),
  ),
  slotSize: Schema.optionalKey(
    Schema.Literals([
      'FIVE',
      'TEN',
      'FIFTEEN',
      'TWENTY',
      'THIRTY',
      'FOURTY',
      'FIFTY',
      'ONE_HUNDRED',
    ]).annotate({
      description:
        'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
    }),
  ),
  status: Schema.Literals([
    'PENDING_ISSUANCE',
    'ISSUED',
    'REVOKED',
    'CANCELED',
    'DENIED',
    'PENDING_REVOCATION',
    'PENDING_REKEY',
    'UNUSED',
    'EXPIRED',
  ]).annotate({
    description:
      'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\\n  * `UNUSED` - Certificate in an error state\n',
  }),
  subjectAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
      }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
  }),
  validEndAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The end date of the certificate's validity (if issued or revoked).",
    }),
  ),
  validStartAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The start date of the certificate's validity (if issued or revoked).",
    }),
  ),
})

export type CertificateDetailV2 = Schema.Schema.Type<typeof CertificateDetailV2Schema>

export const CertificateEmailHistorySchema = Schema.Struct({
  accountId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Shopper Id requested certificate',
  }),
  body: Schema.String.annotate({ description: 'Email message' }),
  dateEntered: Schema.String.annotate({ description: 'Date email sent' }),
  fromType: Schema.String.annotate({ description: 'Email from address' }),
  id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Email Id' }),
  recipients: Schema.String.annotate({ description: 'Email address email was sent' }),
  subject: Schema.String.annotate({ description: 'Email subject' }),
  templateType: Schema.String.annotate({ description: 'Email template type name' }),
})

export type CertificateEmailHistory = Schema.Schema.Type<typeof CertificateEmailHistorySchema>

export const CertificateIdentifierSchema = Schema.Struct({
  certificateId: Schema.String.annotate({
    description: 'The unique identifier of the certificate request. Only present if verified.',
  }),
})

export type CertificateIdentifier = Schema.Schema.Type<typeof CertificateIdentifierSchema>

export const CertificateReissueSchema = Schema.Struct({
  callbackUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if client would like to receive stateful action via callback during certificate lifecyle',
    }),
  ),
  commonName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Existing common name')),
  ).annotate({ description: 'The common name of certificate to be secured' }),
  csr: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Existing CSR'))).annotate({
    description: 'Certificate Signing Request.',
  }),
  delayExistingRevoke: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(168))
    .pipe(Schema.withDecodingDefault(Effect.succeed(72)))
    .annotate({
      description:
        'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
    }),
  forceDomainRevetting: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
      }),
  ),
  rootType: Schema.Literals([
    'GODADDY_SHA_1',
    'GODADDY_SHA_2',
    'STARFIELD_SHA_1',
    'STARFIELD_SHA_2',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('GODADDY_SHA_1')))
    .annotate({
      description:
        'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
    }),
  subjectAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Only used for UCC products. An array of subject alternative names to include in certificate.',
      }),
  ),
})

export type CertificateReissue = Schema.Schema.Type<typeof CertificateReissueSchema>

export const CertificateRenewSchema = Schema.Struct({
  callbackUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if client would like to receive stateful actions via callback during certificate lifecyle',
    }),
  ),
  commonName: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Existing common name')),
  ).annotate({ description: 'The common name of certificate to be secured' }),
  csr: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Existing CSR'))).annotate({
    description: 'Certificate Signing Request.',
  }),
  period: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Number of years for certificate validity period, if different from previous certificate',
    }),
  rootType: Schema.Literals([
    'GODADDY_SHA_1',
    'GODADDY_SHA_2',
    'STARFIELD_SHA_1',
    'STARFIELD_SHA_2',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('GODADDY_SHA_1')))
    .annotate({
      description:
        'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
    }),
  subjectAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
      }),
  ),
})

export type CertificateRenew = Schema.Schema.Type<typeof CertificateRenewSchema>

export const CertificateRevokeSchema = Schema.Struct({
  reason: Schema.Literals([
    'AFFILIATION_CHANGED',
    'CESSATION_OF_OPERATION',
    'KEY_COMPROMISE',
    'PRIVILEGE_WITHDRAWN',
    'SUPERSEDED',
  ]).annotate({ description: 'Reason for revocation' }),
})

export type CertificateRevoke = Schema.Schema.Type<typeof CertificateRevokeSchema>

export const CertificateSiteSealSchema = Schema.Struct({
  html: Schema.String.annotate({ description: 'Certificate Seal HTML' }),
})

export type CertificateSiteSeal = Schema.Schema.Type<typeof CertificateSiteSealSchema>

export const CertificateSummaryV2Schema = Schema.Struct({
  certificateId: Schema.String.annotate({
    description: 'The unique identifier of the certificate request.',
  }),
  commonName: Schema.String.annotate({ description: 'Common name for the certificate request.' }),
  completedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the certificate request completed processing (if issued or revoked).',
    }),
  ),
  createdAt: Schema.String.annotate({
    description: 'Date that the certificate request was received.',
  }),
  period: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Validity period of order. Specified in years.',
  }),
  renewalAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only returned when a renewal is available.' }),
  ),
  revokedAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'The revocation date of certificate (if revoked).' }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Serial number of certificate (if issued or revoked).' }),
  ),
  slotSize: Schema.optionalKey(
    Schema.Literals([
      'FIVE',
      'TEN',
      'FIFTEEN',
      'TWENTY',
      'THIRTY',
      'FOURTY',
      'FIFTY',
      'ONE_HUNDRED',
    ]).annotate({
      description:
        'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
    }),
  ),
  status: Schema.Literals([
    'ISSUED',
    'CANCELED',
    'DENIED',
    'EXPIRED',
    'PENDING_ISSUANCE',
    'PENDING_REKEY',
    'PENDING_REVOCATION',
    'REVOKED',
    'UNUSED',
  ]).annotate({
    description:
      'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\n  * `UNUSED` - Certificate in an error state\n',
  }),
  subjectAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({
        description:
          'Subject Alternative names (if UCC). Collection of subjectAlternativeNames to be included in certificate.',
      }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
  }),
  validEndAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The end date of the certificate's validity (if issued or revoked).",
    }),
  ),
  validStartAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The start date of the certificate's validity (if issued or revoked).",
    }),
  ),
})

export type CertificateSummaryV2 = Schema.Schema.Type<typeof CertificateSummaryV2Schema>

export const PaginationSchema = Schema.Struct({
  first: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI to access the first page' }),
  ),
  last: Schema.optionalKey(Schema.String.annotate({ description: 'URI to access the last page' })),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'URI to access the next page' })),
  previous: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI to access the previous page' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of records available' }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const CertificateSummariesV2Schema = Schema.Struct({
  certificates: Schema.Array(CertificateSummaryV2Schema).annotate({
    description: 'List of certificates for a specified customer.',
  }),
  pagination: PaginationSchema,
})

export type CertificateSummariesV2 = Schema.Schema.Type<typeof CertificateSummariesV2Schema>

export const DomainVerificationSummarySchema = Schema.Struct({
  createdAt: Schema.String.annotate({
    description: 'Timestamp indicating when the domain verification process was started',
  }),
  dceToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DCE verification type token (if DCE verification type).',
    }),
  ),
  domain: Schema.String.annotate({ description: 'Domain name' }),
  domainEntityId: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A unique identifier that can be leveraged for retrieving domain verification related information. Primarily used when troubleshooting a request',
  }),
  modifiedAt: Schema.String.annotate({
    description: 'Timestamp indicating when the domain verification process was last updated',
  }),
  status: Schema.Literals([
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
  ]).annotate({
    description:
      'Domain verification status: \n  * `AWAITING` - Verification pending customer input\n  * `INVALID` - SAN connected to a cancelled request\n  * `COMPLETED` - Verification completed\n  * `FAILED_VERIFICATION` - Verification failed\n  * `PENDING_POSSIBLE_FRAUD` - Flagged for a system level fraud review\n  * `VERIFIED_POSSIBLE_FRAUD` - Fraud detection reviewed but verified\n  * `DROPPED` - SAN dropped from request\n  * `REVOKED_CERT` - Certificate revoked\n  * `DROPPED_GOOGLE_SAFE_BROWSING` - SAN dropped from request due to Google Safe Browsing check\n  * `DROPPED_CERTIFICATE_AUTHORITY_AUTHORIZATION` - SAN dropped from request due to Certificate Authorization Authority DNS record check\n',
  }),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      'Domain verification type: \n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMIN` - Domain verified using domain control verification email sent to admin@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMINSTRATOR` - Domain verified using domain control verification email sent to administrator@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_HOST_MASTER` - Domain verified using domain control verification email sent to hostmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_POST_MASTER` - Domain verified using domain control verification email sent to postmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_WEB_MASTER` - Domain verified using domain control verification email sent to webmaster@<your.domain.com>\n  * `DOMAIN_ACCESS_EMAIL` - Domain verified using a domain access email\n  * `DOMAIN_ACCESS_LETTER` - Customer completed a domain access letter which was used for domain verification\n  * `DOMAIN_CONTROL_EMAIL` - Domain verified using HTML file or DNS zone file text value\n  * `DOMAIN_ZONE_CONTROL` - DNS zone file containing a pre-generated text value used for domain verification\n  * `MANUAL_DOMAIN_ACCESS_EMAIL` - DAE sent to an email address manually entered by a rep\n  * `PREVIOUS_DOMAIN_ACCESS_EMAIL` - Customers domain access email for a prior certificate request was used for domain verification\n  * `REGISTRATION_AUTHORITY_DOMAIN_ACCESS_LETTER` - Representative reviewed a customer provided domain access letter and verified domain\n  * `REGISTRATION_AUTHORITY_DOMAIN_ZONE_CONTROL` - Representative verified domain using a manual domain zone control check\n  * `REGISTRATION_AUTHORITY_OVERRIDE` - Representative verified domain using alternative methods\n  * `REGISTRATION_AUTHORITY_WEBSITE_CONTROL` - Representative verified domain using a manual website control check\n  * `CUSTOMER_OWNED` - Validated customer account information used for domain control verification\n  * `WEBSITE_CONTROL` - HTML file in root website directory containing pre-generated value used for domain control verification\n',
  }),
  usage: Schema.Literals(['COMMON_NAME', 'SUBJECT_ALTERNATIVE_NAME']).annotate({
    description: 'Type of domain name used for domain verification',
  }),
})

export type DomainVerificationSummary = Schema.Schema.Type<typeof DomainVerificationSummarySchema>

export const DomainVerificationDetailSchema = (() => {
  const M0 = DomainVerificationSummarySchema
  const M1 = Schema.Struct({
    certificateAuthorityAuthorization: Schema.optionalKey(
      Schema.Struct({
        completedAt: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The date the certificate request completed processing.',
          }),
        ),
        queryPaths: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'Details all the individual DNS paths that were scanned for CAA records for this domain, as detailed by RFC 6844. This element not only contains the parts determined from parsing the domain, but also any CNAME or DNAME targets specified by any of those individual parts.',
          }),
        ),
        recommendations: Schema.optionalKey(
          Schema.Array(
            Schema.Literals([
              'ADD_CA_TO_CAA',
              'CREATE_TARGET_DOMAIN_CAA',
              'DISABLE_DNSSEC',
              'FIX_CRITICAL_TAG',
              'VALIDATE_SOA',
            ]).annotate({
              description:
                "* `ADD_CA_TO_CAA` - The system found a CAA record in the domain hierarchy, but it did not find our CA in the record's values. Add `godaddy.com` or `starfieldtech.com` to the CAA record's values.\n* `CREATE_TARGET_DOMAIN_CAA` - Create a CAA record on the specified domain with `godaddy.com` or `starfieldtech.com` as the value. If the system finds a CAA record in the specified domain, it will stop scanning the domain hierarchy, thereby preventing potentially problematic parent domain paths from being scanned.\n* `DISABLE_DNSSEC` - Disable DNSSEC on the domain if CAA lookups fail and a DNSSEC scan is being used as the method for determining if the specified domain can remain in the certificate request.\n* `FIX_CRITICAL_TAG` - When setting the critical flag in a CAA record, you must ensure you're using a well-known tag, per RFC 6844.\n* `VALIDATE_SOA` - Make sure all queryPaths for the specified domain have an SOA record pointing to a valid publicly-accessible nameserver and respond in a timely fashion.\n",
            }),
          ).annotate({
            description:
              'Returns a list of fix recommendations if the query was unsuccessful, or if the domain was dropped from the certificate request, so that a subsequent certificate request with the specified domain will successfully pass its CAA scan.',
          }),
        ),
        status: Schema.optionalKey(
          Schema.Literals([
            'PENDING',
            'REMOVED_DNS_ERROR',
            'REMOVED_DNSSEC_ENABLED',
            'REMOVED_NOT_FOUND_CA',
            'REMOVED_UNKNOWN_CRITICAL_TAG',
            'SUCCESS_CAA',
            'SUCCESS_DNSSEC',
          ]).annotate({
            description:
              'Returns the status of the CAA Lookup for the specified domain:\n* `PENDING` - The CAA lookup has not yet been attempted for the specified domain.\n* `REMOVED_DNS_ERROR` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNS errors then prevented the system from determining if DNSSEC was enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_DNSSEC_ENABLED` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNSSEC was determined to be enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_NOT_FOUND_CA` - CAA records were found during the CAA lookup for the speicified domain, but `godaddy.com` or `starfieldtech.com` was not listed as a value, thereby not allowing us to issue a certificate with this domain. The specified domain was removed from the certificate request.\n* `REMOVED_UNKNOWN_CRITICAL_TAG` - A CAA record was found during the CAA lookup with its Critical bit set, as outlined by RFC 6844, yet the Tag of the CAA record was not understood (as outlined by RFC 6844). The specified domain was removed from the certificate request.\n* `SUCCESS_CAA` - The CAA lookup was successful for the specified domain, and the domain can remain in the certificate request.\n* `SUCCESS_DNSSEC` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. The system detemined that DNSSEC was not enabled for the specified domain, so the domain is allowed to remain in the certificate request.\n',
          }),
        ),
      }).annotate({
        description:
          "Contains information about the last Certificate Authority Authorization (CAA) Lookup details for the specified domain.\n\nIn order for a domain to be eligible to be included in the certificate, the entire domain hierarchy must be scanned for DNS CAA records, as outlined by RFC 6844.\n\nThe absence of any CAA records found in the domain hierarchy indicates that the domain may be included in the certificate. Alternatively, if CAA records are found when scanning the domain hierarchy, the domain may be included in the certificate as long as `godaddy.com` or `starfieldtech.com` is found in the DNS record value. However, if CAA records are found, yet `godaddy.com` or `starfieldtech.com` is not found in any CAA record's value, then we must drop the domain from the certificate request.\n\nIn the case where there are repeated DNS errors when scanning the domain hierarchy for CAA records, thus ending in an unsuccessful scan, then the domain can still be included in the certificate provided the primary domain is not setup with DNSSEC. Conversely, if DNSSEC is found to be setup on the primary domain when scanning following repeated CAA failures, the domain must be dropped from the certificate request. Finally, if DNS errors persist to the point where a successful DNSSEC query could not be obtained, then the domain must be dropped from the certificate request.\n",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DomainVerificationDetail = Schema.Schema.Type<typeof DomainVerificationDetailSchema>

export const ErrorFieldSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description: 'JSONPath referring to the field within the submitted data containing an error',
  }),
})

export type ErrorField = Schema.Schema.Type<typeof ErrorFieldSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Description of the error' })),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorLimitSchema = (() => {
  const M0 = Schema.Struct({
    retryAfterSec: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of seconds to wait before attempting a similar request',
    }),
  })
  const M1 = ErrorSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ErrorLimit = Schema.Schema.Type<typeof ErrorLimitSchema>

export const ExternalAccountBindingSchema = Schema.Struct({
  directoryUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'ACME directory resource URL.',
  }),
  hmacKey: Schema.String.annotate({ description: 'EAB HMAC key for the ACME account' }),
  keyId: Schema.String.annotate({ description: 'EAB key identifier for the ACME account.' }),
})

export type ExternalAccountBinding = Schema.Schema.Type<typeof ExternalAccountBindingSchema>

export const CertificateIdParamsSchema = Schema.String
export const CustomerIdParamsSchema = Schema.String
export const DomainParamsSchema = Schema.String
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())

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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-market-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Default locale for shopper account')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CertificateCreateSchema),
  response: Schema.toStandardSchemaV1(CertificateIdentifierSchema),
})

export const postV1CertificatesValidateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-market-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Default locale for shopper account')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CertificateCreateSchema),
})

export const getV1CertificatesCertificateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  response: Schema.toStandardSchemaV1(CertificateSchema),
})

export const getV1CertificatesCertificateIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  response: Schema.toStandardSchemaV1(ArrayOfCertificateActionSchema),
})

export const getV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  response: Schema.toStandardSchemaV1(CertificateCallbackSchema),
})

export const putV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ callbackUrl: Schema.String })),
})

export const deleteV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
})

export const postV1CertificatesCertificateIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
})

export const getV1CertificatesCertificateIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  response: Schema.toStandardSchemaV1(CertificateBundleSchema),
})

export const getV1CertificatesCertificateIdEmailHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  response: Schema.toStandardSchemaV1(CertificateEmailHistorySchema),
})

export const postV1CertificatesCertificateIdEmailResendEmailAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ certificateId: Schema.String, emailAddress: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CertificateEmailHistorySchema),
})

export const postV1CertificatesCertificateIdEmailEmailIdResendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ certificateId: Schema.String, emailId: Schema.String }),
  ),
})

export const postV1CertificatesCertificateIdEmailEmailIdResendEmailAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateId: Schema.String,
      emailId: Schema.String,
      emailAddress: Schema.String,
    }),
  ),
})

export const postV1CertificatesCertificateIdReissueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  json: Schema.toStandardSchemaV1(CertificateReissueSchema),
})

export const postV1CertificatesCertificateIdRenewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  json: Schema.toStandardSchemaV1(CertificateRenewSchema),
})

export const postV1CertificatesCertificateIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  json: Schema.toStandardSchemaV1(CertificateRevokeSchema),
})

export const getV1CertificatesCertificateIdSiteSealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      theme: Schema.Literals(['DARK', 'LIGHT']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('LIGHT')),
      ),
      locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CertificateSiteSealSchema),
})

export const postV1CertificatesCertificateIdVerifyDomainControlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ certificateId: Schema.String })),
})

export const getV2CertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entitlementId: Schema.String,
      latest: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CertificateSchema)),
})

export const getV2CertificatesDownloadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ entitlementId: Schema.String })),
  response: Schema.toStandardSchemaV1(CertificateBundleSchema),
})

export const getV2CustomersCustomerIdCertificatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CertificateSummariesV2Schema),
})

export const getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  response: Schema.toStandardSchemaV1(ExternalAccountBindingSchema),
})

export const getV2CustomersCustomerIdCertificatesCertificateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, certificateId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CertificateDetailV2Schema),
})

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, certificateId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(DomainVerificationSummarySchema)),
  })

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        customerId: Schema.String,
        certificateId: Schema.String,
        domain: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(DomainVerificationDetailSchema),
  })
