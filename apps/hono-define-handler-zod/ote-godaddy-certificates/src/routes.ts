import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CertificateActionSchema = z.object({
  createdAt: z.string().meta({ description: 'Date action created' }),
  type: z.enum([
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

export type CertificateAction = z.infer<typeof CertificateActionSchema>

export const ArrayOfCertificateActionSchema = z.array(CertificateActionSchema)

export type ArrayOfCertificateAction = z.infer<typeof ArrayOfCertificateActionSchema>

export const CertificateContactSchema = z.object({
  email: z.string().meta({ description: 'Email address of requestor contact' }),
  jobTitle: z
    .string()
    .meta({ description: 'Only used for EVSSL. Job title of requestor contact' })
    .exactOptional(),
  nameFirst: z.string().meta({ description: 'First name of requestor contact' }),
  nameLast: z.string().meta({ description: 'Last name of requestor contact' }),
  nameMiddle: z
    .string()
    .meta({ description: 'Middle initial of requestor contact' })
    .exactOptional(),
  phone: z.string().meta({ description: 'Phone number for requestor contact' }),
  suffix: z.string().meta({ description: 'Suffix of requestor contact' }).exactOptional(),
})

export type CertificateContact = z.infer<typeof CertificateContactSchema>

export const CertificateAddressSchema = z.object({
  address1: z.string().meta({ description: 'Address line 1 of organization address' }),
  address2: z
    .string()
    .meta({ description: 'Address line 2 of organization address' })
    .exactOptional(),
  city: z.string().meta({ description: 'City/Locality of organization address' }).exactOptional(),
  country: z
    .enum([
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
    ])
    .meta({ description: 'Two character country code of organization' }),
  postalCode: z
    .string()
    .meta({ description: 'Postal code of organization address' })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'Full name of State/Province/Territory of organization address' })
    .exactOptional(),
})

export type CertificateAddress = z.infer<typeof CertificateAddressSchema>

export const JurisdictionOfIncorporationSchema = z.object({
  city: z.string().exactOptional(),
  country: z.string(),
  county: z.string().exactOptional(),
  state: z.string().exactOptional(),
})

export type JurisdictionOfIncorporation = z.infer<typeof JurisdictionOfIncorporationSchema>

export const CertificateOrganizationSchema = z.object({
  address: CertificateAddressSchema,
  assumedName: z
    .string()
    .meta({ description: 'Only for EVSSL. The DBA(does business as) name for the organization.' })
    .exactOptional(),
  jurisdictionOfIncorporation: JurisdictionOfIncorporationSchema.exactOptional(),
  name: z.string().meta({ description: 'Name of organization that owns common name' }),
  phone: z.string().meta({ description: 'Phone number for organization' }),
  registrationAgent: z.string().meta({ description: 'Only for EVSSL.' }).exactOptional(),
  registrationNumber: z.string().meta({ description: 'Only for EVSSL.' }).exactOptional(),
})

export type CertificateOrganization = z.infer<typeof CertificateOrganizationSchema>

export const SubjectAlternativeNameDetailsSchema = z.object({
  status: z
    .enum(['PENDING', 'INVALID', 'COMPLETED', 'FRAUD'])
    .meta({ description: 'Total number of page results' }),
  subjectAlternativeName: z
    .string()
    .meta({ description: 'Subject alternative name to be included in certificate' }),
})

export type SubjectAlternativeNameDetails = z.infer<typeof SubjectAlternativeNameDetailsSchema>

export const CertificateSchema = z.object({
  certificateId: z
    .string()
    .meta({
      description:
        'The unique identifier of the certificate request. Only present if no errors returned',
    }),
  commonName: z.string().meta({ description: 'Common name of certificate' }).exactOptional(),
  contact: CertificateContactSchema,
  createdAt: z.string().meta({ description: 'The date the certificate was ordered.' }),
  deniedReason: z
    .string()
    .meta({ description: 'Only present if certificate order has been denied' })
    .exactOptional(),
  organization: CertificateOrganizationSchema.exactOptional(),
  period: z.int().meta({ description: 'Validity period of order. Specified in years' }),
  productType: z
    .enum([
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
    ])
    .meta({ description: 'Certificate product type' }),
  progress: z
    .int()
    .meta({ description: 'Percentage of completion for certificate vetting' })
    .exactOptional(),
  revokedAt: z
    .string()
    .meta({ description: 'The revocation date of certificate (if revoked).' })
    .exactOptional(),
  rootType: z
    .enum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'])
    .meta({ description: 'Root Type' })
    .exactOptional(),
  serialNumber: z
    .string()
    .meta({ description: 'Serial number of certificate (if issued or revoked)' })
    .exactOptional(),
  serialNumberHex: z
    .string()
    .meta({
      description: 'Hexadecmial format for Serial number of certificate(if issued or revoked)',
    })
    .exactOptional(),
  slotSize: z
    .enum(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED'])
    .meta({
      description: 'Number of subject alternative names(SAN) to be included in certificate ',
    })
    .exactOptional(),
  status: z
    .enum([
      'PENDING_ISSUANCE',
      'ISSUED',
      'REVOKED',
      'CANCELED',
      'DENIED',
      'PENDING_REVOCATION',
      'PENDING_REKEY',
      'UNUSED',
      'EXPIRED',
    ])
    .meta({ description: 'Status of certificate' }),
  subjectAlternativeNames: z
    .array(SubjectAlternativeNameDetailsSchema)
    .meta({ description: 'Contains subject alternative names set' })
    .exactOptional(),
  validEnd: z
    .string()
    .meta({ description: "The end date of the certificate's validity (if issued or revoked)." })
    .exactOptional(),
  validStart: z
    .string()
    .meta({ description: "The start date of the certificate's validity (if issued or revoked)." })
    .exactOptional(),
})

export type Certificate = z.infer<typeof CertificateSchema>

export const PEMCertificatesSchema = z.object({
  certificate: z.string().meta({ description: 'End entity certificate in PEM format' }),
  cross: z
    .string()
    .meta({ description: 'CA Cross Intermediate certificate in PEM format' })
    .exactOptional(),
  intermediate: z
    .string()
    .meta({ description: 'CA Signing Intermediate certificate in PEM format' })
    .exactOptional(),
  root: z.string().meta({ description: 'CA Root certificate in PEM format' }).exactOptional(),
})

export type PEMCertificates = z.infer<typeof PEMCertificatesSchema>

export const CertificateBundleSchema = z.object({
  pems: PEMCertificatesSchema,
  serialNumber: z.string().meta({ description: 'Serial number of certificate requested' }),
})

export type CertificateBundle = z.infer<typeof CertificateBundleSchema>

export const CertificateCallbackSchema = z.object({
  callbackUrl: z
    .string()
    .meta({ description: 'Callback url registered to receive stateful actions' }),
})

export type CertificateCallback = z.infer<typeof CertificateCallbackSchema>

export const CertificateOrganizationCreateSchema = z.object({
  address: CertificateAddressSchema.exactOptional(),
  assumedName: z
    .string()
    .meta({ description: 'Only for EVSSL. The DBA(does business as) name for the organization.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of organization that owns common name' }),
  phone: z.string().meta({ description: 'Phone number for organization' }),
  registrationAgent: z.string().meta({ description: 'Only for EVSSL.' }).exactOptional(),
  registrationNumber: z.string().meta({ description: 'Only for EVSSL.' }).exactOptional(),
})

export type CertificateOrganizationCreate = z.infer<typeof CertificateOrganizationCreateSchema>

export const CertificateCreateSchema = z.object({
  callbackUrl: z
    .string()
    .meta({
      description:
        'Required if client would like to receive stateful actions via callback during certificate lifecyle',
    })
    .exactOptional(),
  commonName: z
    .string()
    .meta({
      description:
        'Name to be secured in certificate. If provided, CN field in CSR will be ignored.',
    })
    .exactOptional(),
  contact: CertificateContactSchema,
  csr: z.string().meta({ description: 'Certificate Signing Request' }),
  intelVPro: z.boolean().default(false).meta({ description: 'Only used for OV' }).exactOptional(),
  organization: CertificateOrganizationCreateSchema.exactOptional(),
  period: z.int().meta({ description: 'Number of years for certificate validity period' }),
  productType: z
    .enum([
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
    ])
    .meta({ description: 'Type of product requesting a certificate. Only required non-renewal' }),
  rootType: z
    .enum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'])
    .default('STARFIELD_SHA_2')
    .meta({
      description:
        'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
    })
    .exactOptional(),
  slotSize: z
    .enum(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED'])
    .meta({
      description: 'Number of subject alternative names(SAN) to be included in certificate ',
    })
    .exactOptional(),
  subjectAlternativeNames: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
    })
    .exactOptional(),
})

export type CertificateCreate = z.infer<typeof CertificateCreateSchema>

export const CertificateDetailV2Schema = z.object({
  certificateId: z
    .string()
    .meta({
      description:
        'The unique identifier of the certificate request. Only present if no errors returned',
    }),
  commonName: z.string().meta({ description: 'Common name of certificate' }),
  completedAt: z
    .string()
    .meta({ description: 'The date the certificate request completed processing.' })
    .exactOptional(),
  contact: CertificateContactSchema,
  createdAt: z.string().meta({ description: 'The date the certificate was ordered.' }),
  csr: z
    .string()
    .meta({ description: 'Certificate signing request (if present) in PEM format' })
    .exactOptional(),
  deniedReason: z
    .string()
    .meta({ description: 'Only present if certificate order has been denied' })
    .exactOptional(),
  organization: CertificateOrganizationSchema.exactOptional(),
  period: z.int().meta({ description: 'Validity period of order. Specified in years' }),
  progress: z
    .int()
    .meta({ description: 'Percentage of completion for certificate vetting' })
    .exactOptional(),
  renewalAvailable: z
    .boolean()
    .meta({ description: 'Only returned when a renewal is available.' })
    .exactOptional(),
  revokedAt: z
    .string()
    .meta({ description: 'The revocation date of certificate (if revoked).' })
    .exactOptional(),
  rootType: z
    .enum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'])
    .meta({
      description:
        'Root type: \n  * `GODADDY_SHA_1` - GoDaddy (Secure Hash Algorithm 1) SHA-1 root type\n  * `GODADDY_SHA_2` - GoDaddy (Secure Hash Algorithm 2) SHA-2 root type\n  * `STARFIELD_SHA_1` - Starfield SHA-1 root type\n  * `STARFIELD_SHA_2` - Starfield SHA-2 root type\n',
    })
    .exactOptional(),
  serialNumber: z
    .string()
    .meta({ description: 'Serial number of certificate (if issued or revoked)' })
    .exactOptional(),
  serialNumberHex: z
    .string()
    .meta({
      description: 'Hexadecmial format for Serial number of certificate(if issued or revoked)',
    })
    .exactOptional(),
  slotSize: z
    .enum(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED'])
    .meta({
      description:
        'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
    })
    .exactOptional(),
  status: z
    .enum([
      'PENDING_ISSUANCE',
      'ISSUED',
      'REVOKED',
      'CANCELED',
      'DENIED',
      'PENDING_REVOCATION',
      'PENDING_REKEY',
      'UNUSED',
      'EXPIRED',
    ])
    .meta({
      description:
        'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\\n  * `UNUSED` - Certificate in an error state\n',
    }),
  subjectAlternativeNames: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Subject Alternative names. Collection of subjectAlternativeNames to be included in certificate.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
    }),
  validEndAt: z
    .string()
    .meta({ description: "The end date of the certificate's validity (if issued or revoked)." })
    .exactOptional(),
  validStartAt: z
    .string()
    .meta({ description: "The start date of the certificate's validity (if issued or revoked)." })
    .exactOptional(),
})

export type CertificateDetailV2 = z.infer<typeof CertificateDetailV2Schema>

export const CertificateEmailHistorySchema = z.object({
  accountId: z.int().meta({ description: 'Shopper Id requested certificate' }),
  body: z.string().meta({ description: 'Email message' }),
  dateEntered: z.string().meta({ description: 'Date email sent' }),
  fromType: z.string().meta({ description: 'Email from address' }),
  id: z.int().meta({ description: 'Email Id' }),
  recipients: z.string().meta({ description: 'Email address email was sent' }),
  subject: z.string().meta({ description: 'Email subject' }),
  templateType: z.string().meta({ description: 'Email template type name' }),
})

export type CertificateEmailHistory = z.infer<typeof CertificateEmailHistorySchema>

export const CertificateIdentifierSchema = z.object({
  certificateId: z
    .string()
    .meta({
      description: 'The unique identifier of the certificate request. Only present if verified.',
    }),
})

export type CertificateIdentifier = z.infer<typeof CertificateIdentifierSchema>

export const CertificateReissueSchema = z.object({
  callbackUrl: z
    .string()
    .meta({
      description:
        'Required if client would like to receive stateful action via callback during certificate lifecyle',
    })
    .exactOptional(),
  commonName: z
    .string()
    .default('Existing common name')
    .meta({ description: 'The common name of certificate to be secured' })
    .exactOptional(),
  csr: z
    .string()
    .default('Existing CSR')
    .meta({ description: 'Certificate Signing Request.' })
    .exactOptional(),
  delayExistingRevoke: z
    .int()
    .max(168)
    .default(72)
    .meta({
      description:
        'In hours, time to delay revoking existing certificate after issuance of new certificate. If revokeExistingCertOnIssuance is enabled, this value will be ignored',
    })
    .exactOptional(),
  forceDomainRevetting: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Optional field. Domain verification will be required for each domain listed here. Specify a value of * to indicate that all domains associated with the request should have their domain information reverified.',
    })
    .exactOptional(),
  rootType: z
    .enum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'])
    .default('GODADDY_SHA_1')
    .meta({
      description:
        'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
    })
    .exactOptional(),
  subjectAlternativeNames: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Only used for UCC products. An array of subject alternative names to include in certificate.',
    })
    .exactOptional(),
})

export type CertificateReissue = z.infer<typeof CertificateReissueSchema>

export const CertificateRenewSchema = z.object({
  callbackUrl: z
    .string()
    .meta({
      description:
        'Required if client would like to receive stateful actions via callback during certificate lifecyle',
    })
    .exactOptional(),
  commonName: z
    .string()
    .default('Existing common name')
    .meta({ description: 'The common name of certificate to be secured' })
    .exactOptional(),
  csr: z
    .string()
    .default('Existing CSR')
    .meta({ description: 'Certificate Signing Request.' })
    .exactOptional(),
  period: z
    .int()
    .default(0)
    .meta({
      description:
        'Number of years for certificate validity period, if different from previous certificate',
    })
    .exactOptional(),
  rootType: z
    .enum(['GODADDY_SHA_1', 'GODADDY_SHA_2', 'STARFIELD_SHA_1', 'STARFIELD_SHA_2'])
    .default('GODADDY_SHA_1')
    .meta({
      description:
        'Root Type. Depending on certificate expiration date, SHA_1 not be allowed. Will default to SHA_2 if expiration date exceeds sha1 allowed date',
    })
    .exactOptional(),
  subjectAlternativeNames: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Only used for UCC products. An array of subject alternative names to include in certificate. Not including a subject alternative name that was in the previous certificate will remove it from the renewed certificate.',
    })
    .exactOptional(),
})

export type CertificateRenew = z.infer<typeof CertificateRenewSchema>

export const CertificateRevokeSchema = z.object({
  reason: z
    .enum([
      'AFFILIATION_CHANGED',
      'CESSATION_OF_OPERATION',
      'KEY_COMPROMISE',
      'PRIVILEGE_WITHDRAWN',
      'SUPERSEDED',
    ])
    .meta({ description: 'Reason for revocation' }),
})

export type CertificateRevoke = z.infer<typeof CertificateRevokeSchema>

export const CertificateSiteSealSchema = z.object({
  html: z.string().meta({ description: 'Certificate Seal HTML' }),
})

export type CertificateSiteSeal = z.infer<typeof CertificateSiteSealSchema>

export const CertificateSummaryV2Schema = z.object({
  certificateId: z
    .string()
    .meta({ description: 'The unique identifier of the certificate request.' }),
  commonName: z.string().meta({ description: 'Common name for the certificate request.' }),
  completedAt: z
    .string()
    .meta({
      description: 'The date the certificate request completed processing (if issued or revoked).',
    })
    .exactOptional(),
  createdAt: z.string().meta({ description: 'Date that the certificate request was received.' }),
  period: z.int().meta({ description: 'Validity period of order. Specified in years.' }),
  renewalAvailable: z
    .boolean()
    .meta({ description: 'Only returned when a renewal is available.' })
    .exactOptional(),
  revokedAt: z
    .string()
    .meta({ description: 'The revocation date of certificate (if revoked).' })
    .exactOptional(),
  serialNumber: z
    .string()
    .meta({ description: 'Serial number of certificate (if issued or revoked).' })
    .exactOptional(),
  slotSize: z
    .enum(['FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FOURTY', 'FIFTY', 'ONE_HUNDRED'])
    .meta({
      description:
        'Number of subject alternative names (SAN) to be included in certificate (if UCC): \n  * `FIVE` - Five slot UCC request\n  * `TEN` - Ten slot UCC request\n  * `FIFTEEN` - Fifteen slot UCC request\n  * `TWENTY` - Twenty slot UCC request\n  * `THIRTY` - Thirty slot UCC request\n  * `FOURTY` - Fourty slot UCC request\n  * `FIFTY` - Fifty slot UCC request\n  * `ONE_HUNDRED` - One hundred slot UCC request\n',
    })
    .exactOptional(),
  status: z
    .enum([
      'ISSUED',
      'CANCELED',
      'DENIED',
      'EXPIRED',
      'PENDING_ISSUANCE',
      'PENDING_REKEY',
      'PENDING_REVOCATION',
      'REVOKED',
      'UNUSED',
    ])
    .meta({
      description:
        'Certificate status (if issued or revoked): \n  * `CANCELED` - Certificate request was canceled by customer\n  * `DENIED` - Certificate request was denied by customer\n  * `EXPIRED` - Issued certificate has exceeded the valid end date\n  * `ISSUED` - Certificate has been issued and is within validity period\n  * `PENDING_ISSUANCE` - Certificate request has completed domain verification and is in the process of being issued\n  * `PENDING_REKEY` - Previously issued certificate was rekeyed by customer and is in the process of being reissued\n  * `PENDING_REVOCATION` - Previously issued certificate is in the process of being revoked\n  * `REVOKED` - Issued certificate has been revoked\n  * `UNUSED` - Certificate in an error state\n',
    }),
  subjectAlternativeNames: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Subject Alternative names (if UCC). Collection of subjectAlternativeNames to be included in certificate.',
    })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        'Certificate type: \n  * `DV_SSL` - (Domain Validated Secure Sockets Layer) SSL certificate validated using domain name only\n  * `DV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using domain name only\n  * `EV_SSL` - (Extended Validation) SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `OV_CODE_SIGNING` - Code signing SSL certificate used by software developers to digitally sign apps. Validated using organization information\n  * `OV_DRIVER_SIGNING` - Driver signing SSL certificate request used by software developers to digitally sign secure code for Windows hardware drivers. Validated using organization information\n  * `OV_SSL` - SSL certificate validated using organization information and domain name\n  * `OV_WILDCARD_SSL` - SSL certificate containing subdomains which is validated using organization information and domain name\n  * `UCC_DV_SSL` - (Unified Communication Certificate) Multi domain SSL certificate validated using domain name only\n  * `UCC_EV_SSL` - Multi domain SSL certificate validated using organization information, domain name, business legal status, and other factors\n  * `UCC_OV_SSL` - Multi domain SSL certificate validated using organization information and domain name\n',
    }),
  validEndAt: z
    .string()
    .meta({ description: "The end date of the certificate's validity (if issued or revoked)." })
    .exactOptional(),
  validStartAt: z
    .string()
    .meta({ description: "The start date of the certificate's validity (if issued or revoked)." })
    .exactOptional(),
})

export type CertificateSummaryV2 = z.infer<typeof CertificateSummaryV2Schema>

export const PaginationSchema = z.object({
  first: z.string().meta({ description: 'URI to access the first page' }).exactOptional(),
  last: z.string().meta({ description: 'URI to access the last page' }).exactOptional(),
  next: z.string().meta({ description: 'URI to access the next page' }).exactOptional(),
  previous: z.string().meta({ description: 'URI to access the previous page' }).exactOptional(),
  total: z.int().meta({ description: 'Number of records available' }).exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const CertificateSummariesV2Schema = z.object({
  certificates: z
    .array(CertificateSummaryV2Schema)
    .meta({ description: 'List of certificates for a specified customer.' }),
  pagination: PaginationSchema,
})

export type CertificateSummariesV2 = z.infer<typeof CertificateSummariesV2Schema>

export const DomainVerificationSummarySchema = z.object({
  createdAt: z
    .string()
    .meta({ description: 'Timestamp indicating when the domain verification process was started' }),
  dceToken: z
    .string()
    .meta({ description: 'DCE verification type token (if DCE verification type).' })
    .exactOptional(),
  domain: z.string().meta({ description: 'Domain name' }),
  domainEntityId: z
    .int()
    .meta({
      description:
        'A unique identifier that can be leveraged for retrieving domain verification related information. Primarily used when troubleshooting a request',
    }),
  modifiedAt: z
    .string()
    .meta({
      description: 'Timestamp indicating when the domain verification process was last updated',
    }),
  status: z
    .enum([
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
    ])
    .meta({
      description:
        'Domain verification status: \n  * `AWAITING` - Verification pending customer input\n  * `INVALID` - SAN connected to a cancelled request\n  * `COMPLETED` - Verification completed\n  * `FAILED_VERIFICATION` - Verification failed\n  * `PENDING_POSSIBLE_FRAUD` - Flagged for a system level fraud review\n  * `VERIFIED_POSSIBLE_FRAUD` - Fraud detection reviewed but verified\n  * `DROPPED` - SAN dropped from request\n  * `REVOKED_CERT` - Certificate revoked\n  * `DROPPED_GOOGLE_SAFE_BROWSING` - SAN dropped from request due to Google Safe Browsing check\n  * `DROPPED_CERTIFICATE_AUTHORITY_AUTHORIZATION` - SAN dropped from request due to Certificate Authorization Authority DNS record check\n',
    }),
  type: z
    .enum([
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
    ])
    .meta({
      description:
        'Domain verification type: \n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMIN` - Domain verified using domain control verification email sent to admin@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_ADMINSTRATOR` - Domain verified using domain control verification email sent to administrator@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_HOST_MASTER` - Domain verified using domain control verification email sent to hostmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_POST_MASTER` - Domain verified using domain control verification email sent to postmaster@<your.domain.com>\n  * `AUTO_GENERATED_DOMAIN_ACCESS_EMAIL_WEB_MASTER` - Domain verified using domain control verification email sent to webmaster@<your.domain.com>\n  * `DOMAIN_ACCESS_EMAIL` - Domain verified using a domain access email\n  * `DOMAIN_ACCESS_LETTER` - Customer completed a domain access letter which was used for domain verification\n  * `DOMAIN_CONTROL_EMAIL` - Domain verified using HTML file or DNS zone file text value\n  * `DOMAIN_ZONE_CONTROL` - DNS zone file containing a pre-generated text value used for domain verification\n  * `MANUAL_DOMAIN_ACCESS_EMAIL` - DAE sent to an email address manually entered by a rep\n  * `PREVIOUS_DOMAIN_ACCESS_EMAIL` - Customers domain access email for a prior certificate request was used for domain verification\n  * `REGISTRATION_AUTHORITY_DOMAIN_ACCESS_LETTER` - Representative reviewed a customer provided domain access letter and verified domain\n  * `REGISTRATION_AUTHORITY_DOMAIN_ZONE_CONTROL` - Representative verified domain using a manual domain zone control check\n  * `REGISTRATION_AUTHORITY_OVERRIDE` - Representative verified domain using alternative methods\n  * `REGISTRATION_AUTHORITY_WEBSITE_CONTROL` - Representative verified domain using a manual website control check\n  * `CUSTOMER_OWNED` - Validated customer account information used for domain control verification\n  * `WEBSITE_CONTROL` - HTML file in root website directory containing pre-generated value used for domain control verification\n',
    }),
  usage: z
    .enum(['COMMON_NAME', 'SUBJECT_ALTERNATIVE_NAME'])
    .meta({ description: 'Type of domain name used for domain verification' }),
})

export type DomainVerificationSummary = z.infer<typeof DomainVerificationSummarySchema>

export const DomainVerificationDetailSchema = z.intersection(
  DomainVerificationSummarySchema,
  z.object({
    certificateAuthorityAuthorization: z
      .object({
        completedAt: z
          .string()
          .meta({ description: 'The date the certificate request completed processing.' })
          .exactOptional(),
        queryPaths: z
          .array(z.string())
          .meta({
            description:
              'Details all the individual DNS paths that were scanned for CAA records for this domain, as detailed by RFC 6844. This element not only contains the parts determined from parsing the domain, but also any CNAME or DNAME targets specified by any of those individual parts.',
          })
          .exactOptional(),
        recommendations: z
          .array(
            z
              .enum([
                'ADD_CA_TO_CAA',
                'CREATE_TARGET_DOMAIN_CAA',
                'DISABLE_DNSSEC',
                'FIX_CRITICAL_TAG',
                'VALIDATE_SOA',
              ])
              .meta({
                description:
                  "* `ADD_CA_TO_CAA` - The system found a CAA record in the domain hierarchy, but it did not find our CA in the record's values. Add `godaddy.com` or `starfieldtech.com` to the CAA record's values.\n* `CREATE_TARGET_DOMAIN_CAA` - Create a CAA record on the specified domain with `godaddy.com` or `starfieldtech.com` as the value. If the system finds a CAA record in the specified domain, it will stop scanning the domain hierarchy, thereby preventing potentially problematic parent domain paths from being scanned.\n* `DISABLE_DNSSEC` - Disable DNSSEC on the domain if CAA lookups fail and a DNSSEC scan is being used as the method for determining if the specified domain can remain in the certificate request.\n* `FIX_CRITICAL_TAG` - When setting the critical flag in a CAA record, you must ensure you're using a well-known tag, per RFC 6844.\n* `VALIDATE_SOA` - Make sure all queryPaths for the specified domain have an SOA record pointing to a valid publicly-accessible nameserver and respond in a timely fashion.\n",
              }),
          )
          .meta({
            description:
              'Returns a list of fix recommendations if the query was unsuccessful, or if the domain was dropped from the certificate request, so that a subsequent certificate request with the specified domain will successfully pass its CAA scan.',
          })
          .exactOptional(),
        status: z
          .enum([
            'PENDING',
            'REMOVED_DNS_ERROR',
            'REMOVED_DNSSEC_ENABLED',
            'REMOVED_NOT_FOUND_CA',
            'REMOVED_UNKNOWN_CRITICAL_TAG',
            'SUCCESS_CAA',
            'SUCCESS_DNSSEC',
          ])
          .meta({
            description:
              'Returns the status of the CAA Lookup for the specified domain:\n* `PENDING` - The CAA lookup has not yet been attempted for the specified domain.\n* `REMOVED_DNS_ERROR` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNS errors then prevented the system from determining if DNSSEC was enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_DNSSEC_ENABLED` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. DNSSEC was determined to be enabled for the specified domain, and it had to be removed from the certificate request.\n* `REMOVED_NOT_FOUND_CA` - CAA records were found during the CAA lookup for the speicified domain, but `godaddy.com` or `starfieldtech.com` was not listed as a value, thereby not allowing us to issue a certificate with this domain. The specified domain was removed from the certificate request.\n* `REMOVED_UNKNOWN_CRITICAL_TAG` - A CAA record was found during the CAA lookup with its Critical bit set, as outlined by RFC 6844, yet the Tag of the CAA record was not understood (as outlined by RFC 6844). The specified domain was removed from the certificate request.\n* `SUCCESS_CAA` - The CAA lookup was successful for the specified domain, and the domain can remain in the certificate request.\n* `SUCCESS_DNSSEC` - Repeated errors occurred while scanning for CAA records, thereby resulting in a DNSSEC scan. The system detemined that DNSSEC was not enabled for the specified domain, so the domain is allowed to remain in the certificate request.\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Contains information about the last Certificate Authority Authorization (CAA) Lookup details for the specified domain.\n\nIn order for a domain to be eligible to be included in the certificate, the entire domain hierarchy must be scanned for DNS CAA records, as outlined by RFC 6844.\n\nThe absence of any CAA records found in the domain hierarchy indicates that the domain may be included in the certificate. Alternatively, if CAA records are found when scanning the domain hierarchy, the domain may be included in the certificate as long as `godaddy.com` or `starfieldtech.com` is found in the DNS record value. However, if CAA records are found, yet `godaddy.com` or `starfieldtech.com` is not found in any CAA record's value, then we must drop the domain from the certificate request.\n\nIn the case where there are repeated DNS errors when scanning the domain hierarchy for CAA records, thus ending in an unsuccessful scan, then the domain can still be included in the certificate provided the primary domain is not setup with DNSSEC. Conversely, if DNSSEC is found to be setup on the primary domain when scanning following repeated CAA failures, the domain must be dropped from the certificate request. Finally, if DNS errors persist to the point where a successful DNSSEC query could not be obtained, then the domain must be dropped from the certificate request.\n",
      })
      .exactOptional(),
  }),
)

export type DomainVerificationDetail = z.infer<typeof DomainVerificationDetailSchema>

export const ErrorFieldSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  message: z
    .string()
    .meta({ description: 'Description of the problem with the contents of the field' })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description: 'JSONPath referring to the field within the submitted data containing an error',
    }),
})

export type ErrorField = z.infer<typeof ErrorFieldSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z.string().meta({ description: 'Description of the error' }).exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLimitSchema = z.intersection(
  z.object({
    retryAfterSec: z
      .int()
      .meta({ description: 'Number of seconds to wait before attempting a similar request' }),
  }),
  ErrorSchema,
)

export type ErrorLimit = z.infer<typeof ErrorLimitSchema>

export const ExternalAccountBindingSchema = z.object({
  directoryUrl: z.url().meta({ description: 'ACME directory resource URL.' }),
  hmacKey: z.string().meta({ description: 'EAB HMAC key for the ACME account' }),
  keyId: z.string().meta({ description: 'EAB key identifier for the ACME account.' }),
})

export type ExternalAccountBinding = z.infer<typeof ExternalAccountBindingSchema>

export const CertificateIdParamsSchema = z.string()
export const CustomerIdParamsSchema = z.string()
export const DomainParamsSchema = z.string()
export const LimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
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
  header: z.object({
    'x-market-id': z.string().default('Default locale for shopper account').exactOptional(),
  }),
  json: CertificateCreateSchema,
  response: CertificateIdentifierSchema,
})

export const postV1CertificatesValidateHandler = defineHandler({
  header: z.object({
    'x-market-id': z.string().default('Default locale for shopper account').exactOptional(),
  }),
  json: CertificateCreateSchema,
})

export const getV1CertificatesCertificateIdHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  response: CertificateSchema,
})

export const getV1CertificatesCertificateIdActionsHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  response: ArrayOfCertificateActionSchema,
})

export const getV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  response: CertificateCallbackSchema,
})

export const putV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  query: z.object({ callbackUrl: z.string() }),
})

export const deleteV1CertificatesCertificateIdCallbackHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
})

export const postV1CertificatesCertificateIdCancelHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
})

export const getV1CertificatesCertificateIdDownloadHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  response: CertificateBundleSchema,
})

export const getV1CertificatesCertificateIdEmailHistoryHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  response: CertificateEmailHistorySchema,
})

export const postV1CertificatesCertificateIdEmailResendEmailAddressHandler = defineHandler({
  param: z.object({ certificateId: z.string(), emailAddress: z.string() }),
  response: CertificateEmailHistorySchema,
})

export const postV1CertificatesCertificateIdEmailEmailIdResendHandler = defineHandler({
  param: z.object({ certificateId: z.string(), emailId: z.string() }),
})

export const postV1CertificatesCertificateIdEmailEmailIdResendEmailAddressHandler = defineHandler({
  param: z.object({ certificateId: z.string(), emailId: z.string(), emailAddress: z.string() }),
})

export const postV1CertificatesCertificateIdReissueHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  json: CertificateReissueSchema,
})

export const postV1CertificatesCertificateIdRenewHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  json: CertificateRenewSchema,
})

export const postV1CertificatesCertificateIdRevokeHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  json: CertificateRevokeSchema,
})

export const getV1CertificatesCertificateIdSiteSealHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
  query: z.object({
    theme: z.enum(['DARK', 'LIGHT']).default('LIGHT').exactOptional(),
    locale: z.string().default('en').exactOptional(),
  }),
  response: CertificateSiteSealSchema,
})

export const postV1CertificatesCertificateIdVerifyDomainControlHandler = defineHandler({
  param: z.object({ certificateId: z.string() }),
})

export const getV2CertificatesHandler = defineHandler({
  query: z.object({
    entitlementId: z.string(),
    latest: z.stringbool().default(true).exactOptional(),
  }),
  response: z.array(CertificateSchema),
})

export const getV2CertificatesDownloadHandler = defineHandler({
  query: z.object({ entitlementId: z.string() }),
  response: CertificateBundleSchema,
})

export const getV2CustomersCustomerIdCertificatesHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CertificateSummariesV2Schema,
})

export const getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingHandler = defineHandler({
  param: z.object({ customerId: z.string() }),
  response: ExternalAccountBindingSchema,
})

export const getV2CustomersCustomerIdCertificatesCertificateIdHandler = defineHandler({
  param: z.object({ customerId: z.string(), certificateId: z.string() }),
  response: CertificateDetailV2Schema,
})

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), certificateId: z.string() }),
    response: z.array(DomainVerificationSummarySchema),
  })

export const getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainHandler =
  defineHandler({
    param: z.object({ customerId: z.string(), certificateId: z.string(), domain: z.string() }),
    response: DomainVerificationDetailSchema,
  })
