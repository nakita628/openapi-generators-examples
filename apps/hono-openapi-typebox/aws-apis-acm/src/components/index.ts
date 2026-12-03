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

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: 'arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*',
  minLength: 20,
  maxLength: 2048,
})

export type Arn = Static<typeof ArnSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
    ),
  },
  {
    ref: 'Tag',
    description: 'A key-value pair that identifies or specifies metadata about an ACM resource.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const AddTagsToCertificateRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>String that contains the ARN of the ACM certificate to which the tag is to be applied. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'The key-value pair that defines the tag. The tag value is optional.',
      }),
    ]),
  },
  { ref: 'AddTagsToCertificateRequest' },
)

export type AddTagsToCertificateRequest = Static<typeof AddTagsToCertificateRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidArnExceptionSchema = Type.Any({ ref: 'InvalidArnException' })

export type InvalidArnException = Static<typeof InvalidArnExceptionSchema>

export const InvalidTagExceptionSchema = Type.Any({ ref: 'InvalidTagException' })

export type InvalidTagException = Static<typeof InvalidTagExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const TagPolicyExceptionSchema = Type.Any({ ref: 'TagPolicyException' })

export type TagPolicyException = Static<typeof TagPolicyExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const DeleteCertificateRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>String that contains the ARN of the ACM certificate to be deleted. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
    ]),
  },
  { ref: 'DeleteCertificateRequest' },
)

export type DeleteCertificateRequest = Static<typeof DeleteCertificateRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const DomainNameStringSchema = Type.String({
  ref: 'DomainNameString',
  pattern:
    '^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 253,
})

export type DomainNameString = Static<typeof DomainNameStringSchema>

export const DomainListSchema = Type.Array(DomainNameStringSchema, {
  ref: 'DomainList',
  minItems: 1,
  maxItems: 100,
})

export type DomainList = Static<typeof DomainListSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ValidationEmailListSchema = Type.Array(StringSchema, { ref: 'ValidationEmailList' })

export type ValidationEmailList = Static<typeof ValidationEmailListSchema>

export const DomainStatusSchema = Type.Union(
  [Type.Literal('PENDING_VALIDATION'), Type.Literal('SUCCESS'), Type.Literal('FAILED')],
  { ref: 'DomainStatus' },
)

export type DomainStatus = Static<typeof DomainStatusSchema>

export const RecordTypeSchema = Type.Literal('CNAME', { ref: 'RecordType' })

export type RecordType = Static<typeof RecordTypeSchema>

export const ResourceRecordSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the DNS record to create in your domain. This is supplied by ACM.',
      }),
    ]),
    Type: Type.Intersect([
      RecordTypeSchema,
      Type.Any({
        description: 'The type of DNS record. Currently this can be <code>CNAME</code>.',
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The value of the CNAME record to add to your DNS database. This is supplied by ACM.',
      }),
    ]),
  },
  {
    ref: 'ResourceRecord',
    description:
      'Contains a DNS record value that you can use to validate ownership or control of a domain. This is used by the <a>DescribeCertificate</a> action. ',
  },
)

export type ResourceRecord = Static<typeof ResourceRecordSchema>

export const ValidationMethodSchema = Type.Union([Type.Literal('EMAIL'), Type.Literal('DNS')], {
  ref: 'ValidationMethod',
})

export type ValidationMethod = Static<typeof ValidationMethodSchema>

export const DomainValidationSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameStringSchema,
      Type.Any({
        description:
          'A fully qualified domain name (FQDN) in the certificate. For example, <code>www.example.com</code> or <code>example.com</code>. ',
      }),
    ]),
    ValidationEmails: Type.Optional(
      Type.Intersect([
        ValidationEmailListSchema,
        Type.Any({
          description: 'A list of email addresses that ACM used to send domain validation emails.',
        }),
      ]),
    ),
    ValidationDomain: Type.Optional(
      Type.Intersect([
        DomainNameStringSchema,
        Type.Any({
          description: 'The domain name that ACM used to send domain validation emails.',
        }),
      ]),
    ),
    ValidationStatus: Type.Optional(
      Type.Intersect([
        DomainStatusSchema,
        Type.Any({
          description:
            '<p>The validation status of the domain name. This can be one of the following values:</p> <ul> <li> <p> <code>PENDING_VALIDATION</code> </p> </li> <li> <p> <code/>SUCCESS</p> </li> <li> <p> <code/>FAILED</p> </li> </ul>',
        }),
      ]),
    ),
    ResourceRecord: Type.Optional(
      Type.Intersect([
        ResourceRecordSchema,
        Type.Any({
          description:
            '<p>Contains the CNAME record that you add to your DNS database for domain validation. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">Use DNS to Validate Domain Ownership</a>.</p> <p>Note: The CNAME information that you need does not include the name of your domain. If you include&#x2028; your domain name in the DNS database CNAME record, validation fails.&#x2028; For example, if the name is "_a79865eb4cd1a6ab990a45779b4e0b96.yourdomain.com", only "_a79865eb4cd1a6ab990a45779b4e0b96" must be used.</p>',
        }),
      ]),
    ),
    ValidationMethod: Type.Optional(
      Type.Intersect([
        ValidationMethodSchema,
        Type.Any({ description: 'Specifies the domain validation method.' }),
      ]),
    ),
  },
  {
    ref: 'DomainValidation',
    description:
      'Contains information about the validation of each domain name in the certificate.',
  },
)

export type DomainValidation = Static<typeof DomainValidationSchema>

export const DomainValidationListSchema = Type.Array(DomainValidationSchema, {
  ref: 'DomainValidationList',
  minItems: 1,
  maxItems: 1000,
})

export type DomainValidationList = Static<typeof DomainValidationListSchema>

export const TStampSchema = Type.String({ ref: 'TStamp', format: 'date-time' })

export type TStamp = Static<typeof TStampSchema>

export const CertificateStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_VALIDATION'),
    Type.Literal('ISSUED'),
    Type.Literal('INACTIVE'),
    Type.Literal('EXPIRED'),
    Type.Literal('VALIDATION_TIMED_OUT'),
    Type.Literal('REVOKED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'CertificateStatus' },
)

export type CertificateStatus = Static<typeof CertificateStatusSchema>

export const RevocationReasonSchema = Type.Union(
  [
    Type.Literal('UNSPECIFIED'),
    Type.Literal('KEY_COMPROMISE'),
    Type.Literal('CA_COMPROMISE'),
    Type.Literal('AFFILIATION_CHANGED'),
    Type.Literal('SUPERCEDED'),
    Type.Literal('CESSATION_OF_OPERATION'),
    Type.Literal('CERTIFICATE_HOLD'),
    Type.Literal('REMOVE_FROM_CRL'),
    Type.Literal('PRIVILEGE_WITHDRAWN'),
    Type.Literal('A_A_COMPROMISE'),
  ],
  { ref: 'RevocationReason' },
)

export type RevocationReason = Static<typeof RevocationReasonSchema>

export const KeyAlgorithmSchema = Type.Union(
  [
    Type.Literal('RSA_1024'),
    Type.Literal('RSA_2048'),
    Type.Literal('RSA_3072'),
    Type.Literal('RSA_4096'),
    Type.Literal('EC_prime256v1'),
    Type.Literal('EC_secp384r1'),
    Type.Literal('EC_secp521r1'),
  ],
  { ref: 'KeyAlgorithm' },
)

export type KeyAlgorithm = Static<typeof KeyAlgorithmSchema>

export const InUseListSchema = Type.Array(StringSchema, { ref: 'InUseList' })

export type InUseList = Static<typeof InUseListSchema>

export const FailureReasonSchema = Type.Union(
  [
    Type.Literal('NO_AVAILABLE_CONTACTS'),
    Type.Literal('ADDITIONAL_VERIFICATION_REQUIRED'),
    Type.Literal('DOMAIN_NOT_ALLOWED'),
    Type.Literal('INVALID_PUBLIC_DOMAIN'),
    Type.Literal('DOMAIN_VALIDATION_DENIED'),
    Type.Literal('CAA_ERROR'),
    Type.Literal('PCA_LIMIT_EXCEEDED'),
    Type.Literal('PCA_INVALID_ARN'),
    Type.Literal('PCA_INVALID_STATE'),
    Type.Literal('PCA_REQUEST_FAILED'),
    Type.Literal('PCA_NAME_CONSTRAINTS_VALIDATION'),
    Type.Literal('PCA_RESOURCE_NOT_FOUND'),
    Type.Literal('PCA_INVALID_ARGS'),
    Type.Literal('PCA_INVALID_DURATION'),
    Type.Literal('PCA_ACCESS_DENIED'),
    Type.Literal('SLR_NOT_FOUND'),
    Type.Literal('OTHER'),
  ],
  { ref: 'FailureReason' },
)

export type FailureReason = Static<typeof FailureReasonSchema>

export const CertificateTypeSchema = Type.Union(
  [Type.Literal('IMPORTED'), Type.Literal('AMAZON_ISSUED'), Type.Literal('PRIVATE')],
  { ref: 'CertificateType' },
)

export type CertificateType = Static<typeof CertificateTypeSchema>

export const RenewalStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_AUTO_RENEWAL'),
    Type.Literal('PENDING_VALIDATION'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
  ],
  { ref: 'RenewalStatus' },
)

export type RenewalStatus = Static<typeof RenewalStatusSchema>

export const RenewalSummarySchema = Type.Object(
  {
    RenewalStatus: Type.Intersect([
      RenewalStatusSchema,
      Type.Any({
        description:
          'The status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> of the certificate.',
      }),
    ]),
    DomainValidationOptions: Type.Intersect([
      DomainValidationListSchema,
      Type.Any({
        description:
          'Contains information about the validation of each domain name in the certificate, as it pertains to ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a>. This is different from the initial validation that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
      }),
    ]),
    RenewalStatusReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'The reason that a renewal request was unsuccessful.' }),
      ]),
    ),
    UpdatedAt: Type.Intersect([
      TStampSchema,
      Type.Any({ description: 'The time at which the renewal summary was last updated.' }),
    ]),
  },
  {
    ref: 'RenewalSummary',
    description:
      'Contains information about the status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This structure exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
  },
)

export type RenewalSummary = Static<typeof RenewalSummarySchema>

export const KeyUsageNameSchema = Type.Union(
  [
    Type.Literal('DIGITAL_SIGNATURE'),
    Type.Literal('NON_REPUDIATION'),
    Type.Literal('KEY_ENCIPHERMENT'),
    Type.Literal('DATA_ENCIPHERMENT'),
    Type.Literal('KEY_AGREEMENT'),
    Type.Literal('CERTIFICATE_SIGNING'),
    Type.Literal('CRL_SIGNING'),
    Type.Literal('ENCIPHER_ONLY'),
    Type.Literal('DECIPHER_ONLY'),
    Type.Literal('ANY'),
    Type.Literal('CUSTOM'),
  ],
  { ref: 'KeyUsageName' },
)

export type KeyUsageName = Static<typeof KeyUsageNameSchema>

export const KeyUsageSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        KeyUsageNameSchema,
        Type.Any({ description: 'A string value that contains a Key Usage extension name.' }),
      ]),
    ),
  },
  {
    ref: 'KeyUsage',
    description:
      'The Key Usage X.509 v3 extension defines the purpose of the public key contained in the certificate.',
  },
)

export type KeyUsage = Static<typeof KeyUsageSchema>

export const KeyUsageListSchema = Type.Array(KeyUsageSchema, { ref: 'KeyUsageList' })

export type KeyUsageList = Static<typeof KeyUsageListSchema>

export const ExtendedKeyUsageNameSchema = Type.Union(
  [
    Type.Literal('TLS_WEB_SERVER_AUTHENTICATION'),
    Type.Literal('TLS_WEB_CLIENT_AUTHENTICATION'),
    Type.Literal('CODE_SIGNING'),
    Type.Literal('EMAIL_PROTECTION'),
    Type.Literal('TIME_STAMPING'),
    Type.Literal('OCSP_SIGNING'),
    Type.Literal('IPSEC_END_SYSTEM'),
    Type.Literal('IPSEC_TUNNEL'),
    Type.Literal('IPSEC_USER'),
    Type.Literal('ANY'),
    Type.Literal('NONE'),
    Type.Literal('CUSTOM'),
  ],
  { ref: 'ExtendedKeyUsageName' },
)

export type ExtendedKeyUsageName = Static<typeof ExtendedKeyUsageNameSchema>

export const ExtendedKeyUsageSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ExtendedKeyUsageNameSchema,
        Type.Any({ description: 'The name of an Extended Key Usage value.' }),
      ]),
    ),
    OID: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An object identifier (OID) for the extension value. OIDs are strings of numbers separated by periods. The following OIDs are defined in RFC 3280 and RFC 5280. </p> <ul> <li> <p> <code>1.3.6.1.5.5.7.3.1 (TLS_WEB_SERVER_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.2 (TLS_WEB_CLIENT_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.3 (CODE_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.4 (EMAIL_PROTECTION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.8 (TIME_STAMPING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.9 (OCSP_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.5 (IPSEC_END_SYSTEM)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.6 (IPSEC_TUNNEL)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.7 (IPSEC_USER)</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ExtendedKeyUsage',
    description:
      'The Extended Key Usage X.509 v3 extension defines one or more purposes for which the public key can be used. This is in addition to or in place of the basic purposes specified by the Key Usage extension. ',
  },
)

export type ExtendedKeyUsage = Static<typeof ExtendedKeyUsageSchema>

export const ExtendedKeyUsageListSchema = Type.Array(ExtendedKeyUsageSchema, {
  ref: 'ExtendedKeyUsageList',
})

export type ExtendedKeyUsageList = Static<typeof ExtendedKeyUsageListSchema>

export const RenewalEligibilitySchema = Type.Union(
  [Type.Literal('ELIGIBLE'), Type.Literal('INELIGIBLE')],
  { ref: 'RenewalEligibility' },
)

export type RenewalEligibility = Static<typeof RenewalEligibilitySchema>

export const CertificateTransparencyLoggingPreferenceSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'CertificateTransparencyLoggingPreference' },
)

export type CertificateTransparencyLoggingPreference = Static<
  typeof CertificateTransparencyLoggingPreferenceSchema
>

export const CertificateOptionsSchema = Type.Object(
  {
    CertificateTransparencyLoggingPreference: Type.Optional(
      Type.Intersect([
        CertificateTransparencyLoggingPreferenceSchema,
        Type.Any({
          description:
            'You can opt out of certificate transparency logging by specifying the <code>DISABLED</code> option. Opt in by specifying <code>ENABLED</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CertificateOptions',
    description:
      'Structure that contains options for your certificate. Currently, you can use this only to specify whether to opt in to or out of certificate transparency logging. Some browsers require that public certificates issued for your domain be recorded in a log. Certificates that are not logged typically generate a browser error. Transparency makes it possible for you to detect SSL/TLS certificates that have been mistakenly or maliciously issued for your domain. For general information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html#concept-transparency">Certificate Transparency Logging</a>. ',
  },
)

export type CertificateOptions = Static<typeof CertificateOptionsSchema>

export const CertificateDetailSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the certificate. For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameStringSchema,
        Type.Any({
          description:
            'The fully qualified domain name for the certificate, such as www.example.com or example.com.',
        }),
      ]),
    ),
    SubjectAlternativeNames: Type.Optional(
      Type.Intersect([
        DomainListSchema,
        Type.Any({
          description:
            'One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. ',
        }),
      ]),
    ),
    DomainValidationOptions: Type.Optional(
      Type.Intersect([
        DomainValidationListSchema,
        Type.Any({
          description:
            'Contains information about the initial validation of each domain name that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
        }),
      ]),
    ),
    Serial: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The serial number of the certificate.' }),
      ]),
    ),
    Subject: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the entity that is associated with the public key contained in the certificate.',
        }),
      ]),
    ),
    Issuer: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the certificate authority that issued and signed the certificate.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time at which the certificate was requested.' }),
      ]),
    ),
    IssuedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
        }),
      ]),
    ),
    ImportedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CertificateStatusSchema,
        Type.Any({
          description:
            '<p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>',
        }),
      ]),
    ),
    RevokedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
        }),
      ]),
    ),
    RevocationReason: Type.Optional(
      Type.Intersect([
        RevocationReasonSchema,
        Type.Any({
          description:
            'The reason the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
        }),
      ]),
    ),
    NotBefore: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time before which the certificate is not valid.' }),
      ]),
    ),
    NotAfter: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time after which the certificate is not valid.' }),
      ]),
    ),
    KeyAlgorithm: Type.Optional(
      Type.Intersect([
        KeyAlgorithmSchema,
        Type.Any({
          description: 'The algorithm that was used to generate the public-private key pair.',
        }),
      ]),
    ),
    SignatureAlgorithm: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The algorithm that was used to sign the certificate.' }),
      ]),
    ),
    InUseBy: Type.Optional(
      Type.Intersect([
        InUseListSchema,
        Type.Any({
          description:
            'A list of ARNs for the Amazon Web Services resources that are using the certificate. A certificate can be used by multiple Amazon Web Services resources. ',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'The reason the certificate request failed. This value exists only when the certificate status is <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting.html#troubleshooting-failed">Certificate Request Failed</a> in the <i>Certificate Manager User Guide</i>. ',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CertificateTypeSchema,
        Type.Any({
          description:
            'The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. ',
        }),
      ]),
    ),
    RenewalSummary: Type.Optional(
      Type.Intersect([
        RenewalSummarySchema,
        Type.Any({
          description:
            'Contains information about the status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
        }),
      ]),
    ),
    KeyUsages: Type.Optional(
      Type.Intersect([
        KeyUsageListSchema,
        Type.Any({
          description:
            'A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.',
        }),
      ]),
    ),
    ExtendedKeyUsages: Type.Optional(
      Type.Intersect([
        ExtendedKeyUsageListSchema,
        Type.Any({
          description:
            'Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). ',
        }),
      ]),
    ),
    CertificateAuthorityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that issued the certificate. This has the following format: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
    RenewalEligibility: Type.Optional(
      Type.Intersect([
        RenewalEligibilitySchema,
        Type.Any({
          description:
            'Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.',
        }),
      ]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        CertificateOptionsSchema,
        Type.Any({
          description:
            'Value that specifies whether to add the certificate to a transparency log. Certificate transparency makes it possible to detect SSL certificates that have been mistakenly or maliciously issued. A browser might respond to certificate that has not been logged by showing an error message. The logs are cryptographically secure. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CertificateDetail',
    description:
      'Contains metadata about an ACM certificate. This structure is returned in the response to a <a>DescribeCertificate</a> request. ',
  },
)

export type CertificateDetail = Static<typeof CertificateDetailSchema>

export const DescribeCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateDetailSchema,
        Type.Any({ description: 'Metadata about an ACM certificate.' }),
      ]),
    ),
  },
  { ref: 'DescribeCertificateResponse' },
)

export type DescribeCertificateResponse = Static<typeof DescribeCertificateResponseSchema>

export const DescribeCertificateRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the ACM certificate. The ARN must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
    ]),
  },
  { ref: 'DescribeCertificateRequest' },
)

export type DescribeCertificateRequest = Static<typeof DescribeCertificateRequestSchema>

export const CertificateBodySchema = Type.String({
  ref: 'CertificateBody',
  pattern:
    '-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 32768,
})

export type CertificateBody = Static<typeof CertificateBodySchema>

export const CertificateChainSchema = Type.String({
  ref: 'CertificateChain',
  pattern:
    '(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 2097152,
})

export type CertificateChain = Static<typeof CertificateChainSchema>

export const PrivateKeySchema = Type.String({
  ref: 'PrivateKey',
  pattern:
    '-{5}BEGIN PRIVATE KEY-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END PRIVATE KEY-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 524288,
})

export type PrivateKey = Static<typeof PrivateKeySchema>

export const ExportCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateBodySchema,
        Type.Any({ description: 'The base64 PEM-encoded certificate.' }),
      ]),
    ),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainSchema,
        Type.Any({
          description:
            'The base64 PEM-encoded certificate chain. This does not include the certificate that you are exporting.',
        }),
      ]),
    ),
    PrivateKey: Type.Optional(
      Type.Intersect([
        PrivateKeySchema,
        Type.Any({
          description:
            'The encrypted private key associated with the public key in the certificate. The key is output in PKCS #8 format and is base64 PEM-encoded. ',
        }),
      ]),
    ),
  },
  { ref: 'ExportCertificateResponse' },
)

export type ExportCertificateResponse = Static<typeof ExportCertificateResponseSchema>

export const PassphraseBlobSchema = Type.String({
  ref: 'PassphraseBlob',
  minLength: 4,
  maxLength: 128,
})

export type PassphraseBlob = Static<typeof PassphraseBlobSchema>

export const ExportCertificateRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>An Amazon Resource Name (ARN) of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:region:account:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
      }),
    ]),
    Passphrase: Type.Intersect([
      PassphraseBlobSchema,
      Type.Any({
        description:
          '<p>Passphrase to associate with the encrypted exported private key. </p> <note> <p>When creating your passphrase, you can use any ASCII character except #, $, or %.</p> </note> <p>If you want to later decrypt the private key, you must have the passphrase. You can use the following OpenSSL command to decrypt a private key. After entering the command, you are prompted for the passphrase.</p> <p> <code>openssl rsa -in encrypted_key.pem -out decrypted_key.pem</code> </p>',
      }),
    ]),
  },
  { ref: 'ExportCertificateRequest' },
)

export type ExportCertificateRequest = Static<typeof ExportCertificateRequestSchema>

export const RequestInProgressExceptionSchema = Type.Any({ ref: 'RequestInProgressException' })

export type RequestInProgressException = Static<typeof RequestInProgressExceptionSchema>

export const PositiveIntegerSchema = Type.Integer({ ref: 'PositiveInteger', minimum: 1 })

export type PositiveInteger = Static<typeof PositiveIntegerSchema>

export const ExpiryEventsConfigurationSchema = Type.Object(
  {
    DaysBeforeExpiry: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'Specifies the number of days prior to certificate expiration when ACM starts generating <code>EventBridge</code> events. ACM sends one event per day per certificate until the certificate expires. By default, accounts receive events starting 45 days before certificate expiration.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExpiryEventsConfiguration',
    description:
      'Object containing expiration events options associated with an Amazon Web Services account.',
  },
)

export type ExpiryEventsConfiguration = Static<typeof ExpiryEventsConfigurationSchema>

export const GetAccountConfigurationResponseSchema = Type.Object(
  {
    ExpiryEvents: Type.Optional(
      Type.Intersect([
        ExpiryEventsConfigurationSchema,
        Type.Any({
          description:
            'Expiration events configuration options associated with the Amazon Web Services account.',
        }),
      ]),
    ),
  },
  { ref: 'GetAccountConfigurationResponse' },
)

export type GetAccountConfigurationResponse = Static<typeof GetAccountConfigurationResponseSchema>

export const GetCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateBodySchema,
        Type.Any({
          description: 'The ACM-issued certificate corresponding to the ARN specified as input.',
        }),
      ]),
    ),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainSchema,
        Type.Any({
          description:
            "Certificates forming the requested certificate's chain of trust. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. ",
        }),
      ]),
    ),
  },
  { ref: 'GetCertificateResponse' },
)

export type GetCertificateResponse = Static<typeof GetCertificateResponseSchema>

export const GetCertificateRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>String that contains a certificate ARN in the following format:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
    ]),
  },
  { ref: 'GetCertificateRequest' },
)

export type GetCertificateRequest = Static<typeof GetCertificateRequestSchema>

export const ImportCertificateResponseSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the imported certificate.',
        }),
      ]),
    ),
  },
  { ref: 'ImportCertificateResponse' },
)

export type ImportCertificateResponse = Static<typeof ImportCertificateResponseSchema>

export const CertificateBodyBlobSchema = Type.String({
  ref: 'CertificateBodyBlob',
  minLength: 1,
  maxLength: 32768,
})

export type CertificateBodyBlob = Static<typeof CertificateBodyBlobSchema>

export const PrivateKeyBlobSchema = Type.String({
  ref: 'PrivateKeyBlob',
  minLength: 1,
  maxLength: 5120,
})

export type PrivateKeyBlob = Static<typeof PrivateKeyBlobSchema>

export const CertificateChainBlobSchema = Type.String({
  ref: 'CertificateChainBlob',
  minLength: 1,
  maxLength: 2097152,
})

export type CertificateChainBlob = Static<typeof CertificateChainBlobSchema>

export const ImportCertificateRequestSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an imported certificate to replace. To import a new certificate, omit this field. ',
        }),
      ]),
    ),
    Certificate: Type.Intersect([
      CertificateBodyBlobSchema,
      Type.Any({ description: 'The certificate to import.' }),
    ]),
    PrivateKey: Type.Intersect([
      PrivateKeyBlobSchema,
      Type.Any({ description: 'The private key that matches the public key in the certificate.' }),
    ]),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainBlobSchema,
        Type.Any({ description: 'The PEM encoded certificate chain.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>One or more resource tags to associate with the imported certificate. </p> <p>Note: You cannot apply tags when reimporting a certificate.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ImportCertificateRequest' },
)

export type ImportCertificateRequest = Static<typeof ImportCertificateRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 10000,
})

export type NextToken = Static<typeof NextTokenSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const KeyUsageNamesSchema = Type.Array(KeyUsageNameSchema, { ref: 'KeyUsageNames' })

export type KeyUsageNames = Static<typeof KeyUsageNamesSchema>

export const ExtendedKeyUsageNamesSchema = Type.Array(ExtendedKeyUsageNameSchema, {
  ref: 'ExtendedKeyUsageNames',
})

export type ExtendedKeyUsageNames = Static<typeof ExtendedKeyUsageNamesSchema>

export const CertificateSummarySchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>Amazon Resource Name (ARN) of the certificate. This is of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
        }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameStringSchema,
        Type.Any({
          description:
            'Fully qualified domain name (FQDN), such as www.example.com or example.com, for the certificate.',
        }),
      ]),
    ),
    SubjectAlternativeNameSummaries: Type.Optional(
      Type.Intersect([
        DomainListSchema,
        Type.Any({
          description:
            '<p>One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. </p> <p>When called by <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_ListCertificates.html">ListCertificates</a>, this parameter will only return the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_DescribeCertificate.html">DescribeCertificate</a>.</p>',
        }),
      ]),
    ),
    HasAdditionalSubjectAlternativeNames: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'When called by <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_ListCertificates.html">ListCertificates</a>, indicates whether the full list of subject alternative names has been included in the response. If false, the response includes all of the subject alternative names included in the certificate. If true, the response only includes the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_DescribeCertificate.html">DescribeCertificate</a>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CertificateStatusSchema,
        Type.Any({
          description:
            '<p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CertificateTypeSchema,
        Type.Any({
          description:
            'The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. ',
        }),
      ]),
    ),
    KeyAlgorithm: Type.Optional(
      Type.Intersect([
        KeyAlgorithmSchema,
        Type.Any({
          description: 'The algorithm that was used to generate the public-private key pair.',
        }),
      ]),
    ),
    KeyUsages: Type.Optional(
      Type.Intersect([
        KeyUsageNamesSchema,
        Type.Any({
          description:
            'A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.',
        }),
      ]),
    ),
    ExtendedKeyUsages: Type.Optional(
      Type.Intersect([
        ExtendedKeyUsageNamesSchema,
        Type.Any({
          description:
            'Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). ',
        }),
      ]),
    ),
    InUse: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Indicates whether the certificate is currently in use by any Amazon Web Services resources.',
        }),
      ]),
    ),
    Exported: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Indicates whether the certificate has been exported. This value exists only when the certificate type is <code>PRIVATE</code>.',
        }),
      ]),
    ),
    RenewalEligibility: Type.Optional(
      Type.Intersect([
        RenewalEligibilitySchema,
        Type.Any({
          description:
            'Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.',
        }),
      ]),
    ),
    NotBefore: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time before which the certificate is not valid.' }),
      ]),
    ),
    NotAfter: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time after which the certificate is not valid.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time at which the certificate was requested.' }),
      ]),
    ),
    IssuedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
        }),
      ]),
    ),
    ImportedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. ',
        }),
      ]),
    ),
    RevokedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CertificateSummary',
    description:
      'This structure is returned in the response object of <a>ListCertificates</a> action. ',
  },
)

export type CertificateSummary = Static<typeof CertificateSummarySchema>

export const CertificateSummaryListSchema = Type.Array(CertificateSummarySchema, {
  ref: 'CertificateSummaryList',
})

export type CertificateSummaryList = Static<typeof CertificateSummaryListSchema>

export const ListCertificatesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When the list is truncated, this value is present and contains the value to use for the <code>NextToken</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
    CertificateSummaryList: Type.Optional(
      Type.Intersect([
        CertificateSummaryListSchema,
        Type.Any({ description: 'A list of ACM certificates.' }),
      ]),
    ),
  },
  { ref: 'ListCertificatesResponse' },
)

export type ListCertificatesResponse = Static<typeof ListCertificatesResponseSchema>

export const CertificateStatusesSchema = Type.Array(CertificateStatusSchema, {
  ref: 'CertificateStatuses',
})

export type CertificateStatuses = Static<typeof CertificateStatusesSchema>

export const ExtendedKeyUsageFilterListSchema = Type.Array(ExtendedKeyUsageNameSchema, {
  ref: 'ExtendedKeyUsageFilterList',
})

export type ExtendedKeyUsageFilterList = Static<typeof ExtendedKeyUsageFilterListSchema>

export const KeyUsageFilterListSchema = Type.Array(KeyUsageNameSchema, {
  ref: 'KeyUsageFilterList',
})

export type KeyUsageFilterList = Static<typeof KeyUsageFilterListSchema>

export const KeyAlgorithmListSchema = Type.Array(KeyAlgorithmSchema, { ref: 'KeyAlgorithmList' })

export type KeyAlgorithmList = Static<typeof KeyAlgorithmListSchema>

export const FiltersSchema = Type.Object(
  {
    extendedKeyUsage: Type.Optional(
      Type.Intersect([
        ExtendedKeyUsageFilterListSchema,
        Type.Any({ description: 'Specify one or more <a>ExtendedKeyUsage</a> extension values.' }),
      ]),
    ),
    keyUsage: Type.Optional(
      Type.Intersect([
        KeyUsageFilterListSchema,
        Type.Any({ description: 'Specify one or more <a>KeyUsage</a> extension values.' }),
      ]),
    ),
    keyTypes: Type.Optional(
      Type.Intersect([
        KeyAlgorithmListSchema,
        Type.Any({
          description:
            '<p>Specify one or more algorithms that can be used to generate key pairs.</p> <p>Default filtering returns only <code>RSA_1024</code> and <code>RSA_2048</code> certificates that have at least one domain. To return other certificate types, provide the desired type signatures in a comma-separated list. For example, <code>"keyTypes": ["RSA_2048","RSA_4096"]</code> returns both <code>RSA_2048</code> and <code>RSA_4096</code> certificates.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Filters',
    description:
      'This structure can be used in the <a>ListCertificates</a> action to filter the output of the certificate list. ',
  },
)

export type Filters = Static<typeof FiltersSchema>

export const MaxItemsSchema = Type.Integer({ ref: 'MaxItems', minimum: 1, maximum: 1000 })

export type MaxItems = Static<typeof MaxItemsSchema>

export const SortBySchema = Type.Literal('CREATED_AT', { ref: 'SortBy' })

export type SortBy = Static<typeof SortBySchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const ListCertificatesRequestSchema = Type.Object(
  {
    CertificateStatuses: Type.Optional(
      Type.Intersect([
        CertificateStatusesSchema,
        Type.Any({ description: 'Filter the certificate list by status value.' }),
      ]),
    ),
    Includes: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'Filter the certificate list. For more information, see the <a>Filters</a> structure.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Use this parameter only when paginating results and only in a subsequent request after you receive a response with truncated results. Set it to the value of <code>NextToken</code> from the response you just received.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        MaxItemsSchema,
        Type.Any({
          description:
            'Use this parameter when paginating results to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <code>NextToken</code> element is sent in the response. Use this <code>NextToken</code> value in a subsequent request to retrieve additional items.',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortBySchema,
        Type.Any({
          description:
            'Specifies the field to sort results by. If you specify <code>SortBy</code>, you must also specify <code>SortOrder</code>.',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            'Specifies the order of sorted results. If you specify <code>SortOrder</code>, you must also specify <code>SortBy</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListCertificatesRequest' },
)

export type ListCertificatesRequest = Static<typeof ListCertificatesRequestSchema>

export const InvalidArgsExceptionSchema = Type.Any({ ref: 'InvalidArgsException' })

export type InvalidArgsException = Static<typeof InvalidArgsExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ListTagsForCertificateResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The key-value pairs that define the applied tags.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForCertificateResponse' },
)

export type ListTagsForCertificateResponse = Static<typeof ListTagsForCertificateResponseSchema>

export const ListTagsForCertificateRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>String that contains the ARN of the ACM certificate for which you want to list the tags. This must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
    ]),
  },
  { ref: 'ListTagsForCertificateRequest' },
)

export type ListTagsForCertificateRequest = Static<typeof ListTagsForCertificateRequestSchema>

export const IdempotencyTokenSchema = Type.String({
  ref: 'IdempotencyToken',
  pattern: '\\w+',
  minLength: 1,
  maxLength: 32,
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const PutAccountConfigurationRequestSchema = Type.Object(
  {
    ExpiryEvents: Type.Optional(
      Type.Intersect([
        ExpiryEventsConfigurationSchema,
        Type.Any({ description: 'Specifies expiration events associated with an account.' }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'Customer-chosen string used to distinguish between calls to <code>PutAccountConfiguration</code>. Idempotency tokens time out after one hour. If you call <code>PutAccountConfiguration</code> multiple times with the same unexpired idempotency token, ACM treats it as the same request and returns the original result. If you change the idempotency token for each call, ACM treats each call as a new request.',
      }),
    ]),
  },
  { ref: 'PutAccountConfigurationRequest' },
)

export type PutAccountConfigurationRequest = Static<typeof PutAccountConfigurationRequestSchema>

export const RemoveTagsFromCertificateRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>String that contains the ARN of the ACM Certificate with one or more tags that you want to remove. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The key-value pair that defines the tag to remove.' }),
    ]),
  },
  { ref: 'RemoveTagsFromCertificateRequest' },
)

export type RemoveTagsFromCertificateRequest = Static<typeof RemoveTagsFromCertificateRequestSchema>

export const RenewCertificateRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>String that contains the ARN of the ACM certificate to be renewed. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
    ]),
  },
  { ref: 'RenewCertificateRequest' },
)

export type RenewCertificateRequest = Static<typeof RenewCertificateRequestSchema>

export const RequestCertificateResponseSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>String that contains the ARN of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'RequestCertificateResponse' },
)

export type RequestCertificateResponse = Static<typeof RequestCertificateResponseSchema>

export const DomainValidationOptionSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameStringSchema,
      Type.Any({ description: 'A fully qualified domain name (FQDN) in the certificate request.' }),
    ]),
    ValidationDomain: Type.Intersect([
      DomainNameStringSchema,
      Type.Any({
        description:
          '<p>The domain name that you want ACM to use to send you validation emails. This domain name is the suffix of the email addresses that you want ACM to use. This must be the same as the <code>DomainName</code> value or a superdomain of the <code>DomainName</code> value. For example, if you request a certificate for <code>testing.example.com</code>, you can specify <code>example.com</code> for this value. In that case, ACM sends domain validation emails to the following five addresses:</p> <ul> <li> <p>admin@example.com</p> </li> <li> <p>administrator@example.com</p> </li> <li> <p>hostmaster@example.com</p> </li> <li> <p>postmaster@example.com</p> </li> <li> <p>webmaster@example.com</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'DomainValidationOption',
    description:
      'Contains information about the domain names that you want ACM to use to send you emails that enable you to validate domain ownership.',
  },
)

export type DomainValidationOption = Static<typeof DomainValidationOptionSchema>

export const DomainValidationOptionListSchema = Type.Array(DomainValidationOptionSchema, {
  ref: 'DomainValidationOptionList',
  minItems: 1,
  maxItems: 100,
})

export type DomainValidationOptionList = Static<typeof DomainValidationOptionListSchema>

export const PcaArnSchema = Type.String({
  ref: 'PcaArn',
  pattern: 'arn:[\\w+=/,.@-]+:acm-pca:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*',
  minLength: 20,
  maxLength: 2048,
})

export type PcaArn = Static<typeof PcaArnSchema>

export const RequestCertificateRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameStringSchema,
      Type.Any({
        description:
          '<p>Fully qualified domain name (FQDN), such as www.example.com, that you want to secure with an ACM certificate. Use an asterisk (*) to create a wildcard certificate that protects several sites in the same domain. For example, *.example.com protects www.example.com, site.example.com, and images.example.com. </p> <p>In compliance with <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>, the length of the domain name (technically, the Common Name) that you provide cannot exceed 64 octets (characters), including periods. To add a longer domain name, specify it in the Subject Alternative Name field, which supports names up to 253 octets in length. </p>',
      }),
    ]),
    ValidationMethod: Type.Optional(
      Type.Intersect([
        ValidationMethodSchema,
        Type.Any({
          description:
            'The method you want to use if you are requesting a public certificate to validate that you own or control domain. You can <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">validate with DNS</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-email.html">validate with email</a>. We recommend that you use DNS validation. ',
        }),
      ]),
    ),
    SubjectAlternativeNames: Type.Optional(
      Type.Intersect([
        DomainListSchema,
        Type.Any({
          description:
            '<p>Additional FQDNs to be included in the Subject Alternative Name extension of the ACM certificate. For example, add the name www.example.net to a certificate for which the <code>DomainName</code> field is www.example.com if users can reach your site by using either name. The maximum number of domain names that you can add to an ACM certificate is 100. However, the initial quota is 10 domain names. If you need more than 10 names, you must request a quota increase. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html">Quotas</a>.</p> <p> The maximum length of a SAN DNS name is 253 octets. The name is made up of multiple labels separated by periods. No label can be longer than 63 octets. Consider the following examples: </p> <ul> <li> <p> <code>(63 octets).(63 octets).(63 octets).(61 octets)</code> is legal because the total length is 253 octets (63+1+63+1+63+1+61) and no label exceeds 63 octets.</p> </li> <li> <p> <code>(64 octets).(63 octets).(63 octets).(61 octets)</code> is not legal because the total length exceeds 253 octets (64+1+63+1+63+1+61) and the first label exceeds 63 octets.</p> </li> <li> <p> <code>(63 octets).(63 octets).(63 octets).(62 octets)</code> is not legal because the total length of the DNS name (63+1+63+1+63+1+62) exceeds 253 octets.</p> </li> </ul>',
        }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Customer chosen string that can be used to distinguish between calls to <code>RequestCertificate</code>. Idempotency tokens time out after one hour. Therefore, if you call <code>RequestCertificate</code> multiple times with the same idempotency token within one hour, ACM recognizes that you are requesting only one certificate and will issue only one. If you change the idempotency token for each call, ACM recognizes that you are requesting multiple certificates.',
        }),
      ]),
    ),
    DomainValidationOptions: Type.Optional(
      Type.Intersect([
        DomainValidationOptionListSchema,
        Type.Any({
          description:
            'The domain name that you want ACM to use to send you emails so that you can validate domain ownership.',
        }),
      ]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        CertificateOptionsSchema,
        Type.Any({
          description:
            'Currently, you can use this parameter to specify whether to add the certificate to a certificate transparency log. Certificate transparency makes it possible to detect SSL/TLS certificates that have been mistakenly or maliciously issued. Certificates that have not been logged typically produce an error message in a browser. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-bestpractices.html#best-practices-transparency">Opting Out of Certificate Transparency Logging</a>.',
        }),
      ]),
    ),
    CertificateAuthorityArn: Type.Optional(
      Type.Intersect([
        PcaArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that will be used to issue the certificate. If you do not provide an ARN and you are trying to request a private certificate, ACM will attempt to issue a public certificate. For more information about private CAs, see the <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html">Amazon Web Services Private Certificate Authority</a> user guide. The ARN must have the following form: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'One or more resource tags to associate with the certificate.' }),
      ]),
    ),
    KeyAlgorithm: Type.Optional(
      Type.Intersect([
        KeyAlgorithmSchema,
        Type.Any({
          description:
            '<p>Specifies the algorithm of the public and private key pair that your certificate uses to encrypt data. RSA is the default key algorithm for ACM certificates. Elliptic Curve Digital Signature Algorithm (ECDSA) keys are smaller, offering security comparable to RSA keys but with greater computing efficiency. However, ECDSA is not supported by all network clients. Some AWS services may require RSA keys, or only support ECDSA keys of a particular size, while others allow the use of either RSA and ECDSA keys to ensure that compatibility is not broken. Check the requirements for the AWS service where you plan to deploy your certificate.</p> <p>Default: RSA_2048</p>',
        }),
      ]),
    ),
  },
  { ref: 'RequestCertificateRequest' },
)

export type RequestCertificateRequest = Static<typeof RequestCertificateRequestSchema>

export const InvalidDomainValidationOptionsExceptionSchema = Type.Any({
  ref: 'InvalidDomainValidationOptionsException',
})

export type InvalidDomainValidationOptionsException = Static<
  typeof InvalidDomainValidationOptionsExceptionSchema
>

export const ResendValidationEmailRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>String that contains the ARN of the requested certificate. The certificate ARN is generated and returned by the <a>RequestCertificate</a> action as soon as the request is made. By default, using this parameter causes email to be sent to all top-level domains you specified in the certificate request. The ARN must be of the form: </p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
      }),
    ]),
    Domain: Type.Intersect([
      DomainNameStringSchema,
      Type.Any({
        description:
          'The fully qualified domain name (FQDN) of the certificate that needs to be validated.',
      }),
    ]),
    ValidationDomain: Type.Intersect([
      DomainNameStringSchema,
      Type.Any({
        description:
          '<p>The base validation domain that will act as the suffix of the email addresses that are used to send the emails. This must be the same as the <code>Domain</code> value or a superdomain of the <code>Domain</code> value. For example, if you requested a certificate for <code>site.subdomain.example.com</code> and specify a <b>ValidationDomain</b> of <code>subdomain.example.com</code>, ACM sends email to the domain registrant, technical contact, and administrative contact in WHOIS and the following five addresses:</p> <ul> <li> <p>admin@subdomain.example.com</p> </li> <li> <p>administrator@subdomain.example.com</p> </li> <li> <p>hostmaster@subdomain.example.com</p> </li> <li> <p>postmaster@subdomain.example.com</p> </li> <li> <p>webmaster@subdomain.example.com</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'ResendValidationEmailRequest' },
)

export type ResendValidationEmailRequest = Static<typeof ResendValidationEmailRequestSchema>

export const InvalidStateExceptionSchema = Type.Any({ ref: 'InvalidStateException' })

export type InvalidStateException = Static<typeof InvalidStateExceptionSchema>

export const UpdateCertificateOptionsRequestSchema = Type.Object(
  {
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>ARN of the requested certificate to update. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:<i>account</i>:certificate/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
    Options: Type.Intersect([
      CertificateOptionsSchema,
      Type.Any({
        description:
          'Use to update the options for your certificate. Currently, you can specify whether to add your certificate to a transparency log. Certificate transparency makes it possible to detect SSL/TLS certificates that have been mistakenly or maliciously issued. Certificates that have not been logged typically produce an error message in a browser. ',
      }),
    ]),
  },
  { ref: 'UpdateCertificateOptionsRequest' },
)

export type UpdateCertificateOptionsRequest = Static<typeof UpdateCertificateOptionsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
