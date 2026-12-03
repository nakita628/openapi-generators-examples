import { t } from 'elysia'

export const ArnSchema = t.String({
  pattern: 'arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*',
  minLength: 20,
  maxLength: 2048,
})

export const TagKeySchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'A key-value pair that identifies or specifies metadata about an ACM resource.' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const AddTagsToCertificateRequestSchema = t.Object(
  {
    CertificateArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'AddTagsToCertificateRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidArnExceptionSchema = t.Unknown()

export const InvalidTagExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const TagPolicyExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const DeleteCertificateRequestSchema = t.Object(
  { CertificateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteCertificateRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const DomainNameStringSchema = t.String({
  pattern:
    '^(\\*\\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 253,
})

export const DomainListSchema = t.Array(DomainNameStringSchema, { minItems: 1, maxItems: 100 })

export const StringSchema = t.String()

export const ValidationEmailListSchema = t.Array(StringSchema)

export const DomainStatusSchema = t.UnionEnum(['PENDING_VALIDATION', 'SUCCESS', 'FAILED'], {
  default: undefined,
})

export const RecordTypeSchema = t.Literal('CNAME')

export const ResourceRecordSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Type: t.Intersect([RecordTypeSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Contains a DNS record value that you can use to validate ownership or control of a domain. This is used by the <a>DescribeCertificate</a> action. ',
  },
)

export const ValidationMethodSchema = t.UnionEnum(['EMAIL', 'DNS'], { default: undefined })

export const DomainValidationSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameStringSchema, t.Unknown()]),
    ValidationEmails: t.Optional(t.Intersect([ValidationEmailListSchema, t.Unknown()])),
    ValidationDomain: t.Optional(t.Intersect([DomainNameStringSchema, t.Unknown()])),
    ValidationStatus: t.Optional(t.Intersect([DomainStatusSchema, t.Unknown()])),
    ResourceRecord: t.Optional(t.Intersect([ResourceRecordSchema, t.Unknown()])),
    ValidationMethod: t.Optional(t.Intersect([ValidationMethodSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the validation of each domain name in the certificate.',
  },
)

export const DomainValidationListSchema = t.Array(DomainValidationSchema, {
  minItems: 1,
  maxItems: 1000,
})

export const TStampSchema = t.Date()

export const CertificateStatusSchema = t.UnionEnum(
  [
    'PENDING_VALIDATION',
    'ISSUED',
    'INACTIVE',
    'EXPIRED',
    'VALIDATION_TIMED_OUT',
    'REVOKED',
    'FAILED',
  ],
  { default: undefined },
)

export const RevocationReasonSchema = t.UnionEnum(
  [
    'UNSPECIFIED',
    'KEY_COMPROMISE',
    'CA_COMPROMISE',
    'AFFILIATION_CHANGED',
    'SUPERCEDED',
    'CESSATION_OF_OPERATION',
    'CERTIFICATE_HOLD',
    'REMOVE_FROM_CRL',
    'PRIVILEGE_WITHDRAWN',
    'A_A_COMPROMISE',
  ],
  { default: undefined },
)

export const KeyAlgorithmSchema = t.UnionEnum(
  ['RSA_1024', 'RSA_2048', 'RSA_3072', 'RSA_4096', 'EC_prime256v1', 'EC_secp384r1', 'EC_secp521r1'],
  { default: undefined },
)

export const InUseListSchema = t.Array(StringSchema)

export const FailureReasonSchema = t.UnionEnum(
  [
    'NO_AVAILABLE_CONTACTS',
    'ADDITIONAL_VERIFICATION_REQUIRED',
    'DOMAIN_NOT_ALLOWED',
    'INVALID_PUBLIC_DOMAIN',
    'DOMAIN_VALIDATION_DENIED',
    'CAA_ERROR',
    'PCA_LIMIT_EXCEEDED',
    'PCA_INVALID_ARN',
    'PCA_INVALID_STATE',
    'PCA_REQUEST_FAILED',
    'PCA_NAME_CONSTRAINTS_VALIDATION',
    'PCA_RESOURCE_NOT_FOUND',
    'PCA_INVALID_ARGS',
    'PCA_INVALID_DURATION',
    'PCA_ACCESS_DENIED',
    'SLR_NOT_FOUND',
    'OTHER',
  ],
  { default: undefined },
)

export const CertificateTypeSchema = t.UnionEnum(['IMPORTED', 'AMAZON_ISSUED', 'PRIVATE'], {
  default: undefined,
})

export const RenewalStatusSchema = t.UnionEnum(
  ['PENDING_AUTO_RENEWAL', 'PENDING_VALIDATION', 'SUCCESS', 'FAILED'],
  { default: undefined },
)

export const RenewalSummarySchema = t.Object(
  {
    RenewalStatus: t.Intersect([RenewalStatusSchema, t.Unknown()]),
    DomainValidationOptions: t.Intersect([DomainValidationListSchema, t.Unknown()]),
    RenewalStatusReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    UpdatedAt: t.Intersect([TStampSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about the status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This structure exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
  },
)

export const KeyUsageNameSchema = t.UnionEnum(
  [
    'DIGITAL_SIGNATURE',
    'NON_REPUDIATION',
    'KEY_ENCIPHERMENT',
    'DATA_ENCIPHERMENT',
    'KEY_AGREEMENT',
    'CERTIFICATE_SIGNING',
    'CRL_SIGNING',
    'ENCIPHER_ONLY',
    'DECIPHER_ONLY',
    'ANY',
    'CUSTOM',
  ],
  { default: undefined },
)

export const KeyUsageSchema = t.Object(
  { Name: t.Optional(t.Intersect([KeyUsageNameSchema, t.Unknown()])) },
  {
    description:
      'The Key Usage X.509 v3 extension defines the purpose of the public key contained in the certificate.',
  },
)

export const KeyUsageListSchema = t.Array(KeyUsageSchema)

export const ExtendedKeyUsageNameSchema = t.UnionEnum(
  [
    'TLS_WEB_SERVER_AUTHENTICATION',
    'TLS_WEB_CLIENT_AUTHENTICATION',
    'CODE_SIGNING',
    'EMAIL_PROTECTION',
    'TIME_STAMPING',
    'OCSP_SIGNING',
    'IPSEC_END_SYSTEM',
    'IPSEC_TUNNEL',
    'IPSEC_USER',
    'ANY',
    'NONE',
    'CUSTOM',
  ],
  { default: undefined },
)

export const ExtendedKeyUsageSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ExtendedKeyUsageNameSchema, t.Unknown()])),
    OID: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The Extended Key Usage X.509 v3 extension defines one or more purposes for which the public key can be used. This is in addition to or in place of the basic purposes specified by the Key Usage extension. ',
  },
)

export const ExtendedKeyUsageListSchema = t.Array(ExtendedKeyUsageSchema)

export const RenewalEligibilitySchema = t.UnionEnum(['ELIGIBLE', 'INELIGIBLE'], {
  default: undefined,
})

export const CertificateTransparencyLoggingPreferenceSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const CertificateOptionsSchema = t.Object(
  {
    CertificateTransparencyLoggingPreference: t.Optional(
      t.Intersect([CertificateTransparencyLoggingPreferenceSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Structure that contains options for your certificate. Currently, you can use this only to specify whether to opt in to or out of certificate transparency logging. Some browsers require that public certificates issued for your domain be recorded in a log. Certificates that are not logged typically generate a browser error. Transparency makes it possible for you to detect SSL/TLS certificates that have been mistakenly or maliciously issued for your domain. For general information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html#concept-transparency">Certificate Transparency Logging</a>. ',
  },
)

export const CertificateDetailSchema = t.Object(
  {
    CertificateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([DomainNameStringSchema, t.Unknown()])),
    SubjectAlternativeNames: t.Optional(t.Intersect([DomainListSchema, t.Unknown()])),
    DomainValidationOptions: t.Optional(t.Intersect([DomainValidationListSchema, t.Unknown()])),
    Serial: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subject: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Issuer: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    IssuedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ImportedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CertificateStatusSchema, t.Unknown()])),
    RevokedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    RevocationReason: t.Optional(t.Intersect([RevocationReasonSchema, t.Unknown()])),
    NotBefore: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NotAfter: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    KeyAlgorithm: t.Optional(t.Intersect([KeyAlgorithmSchema, t.Unknown()])),
    SignatureAlgorithm: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InUseBy: t.Optional(t.Intersect([InUseListSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([CertificateTypeSchema, t.Unknown()])),
    RenewalSummary: t.Optional(t.Intersect([RenewalSummarySchema, t.Unknown()])),
    KeyUsages: t.Optional(t.Intersect([KeyUsageListSchema, t.Unknown()])),
    ExtendedKeyUsages: t.Optional(t.Intersect([ExtendedKeyUsageListSchema, t.Unknown()])),
    CertificateAuthorityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RenewalEligibility: t.Optional(t.Intersect([RenewalEligibilitySchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([CertificateOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains metadata about an ACM certificate. This structure is returned in the response to a <a>DescribeCertificate</a> request. ',
  },
)

export const DescribeCertificateResponseSchema = t.Object({
  Certificate: t.Optional(t.Intersect([CertificateDetailSchema, t.Unknown()])),
})

export const DescribeCertificateRequestSchema = t.Object(
  { CertificateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeCertificateRequest' },
)

export const CertificateBodySchema = t.String({
  pattern:
    '-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 32768,
})

export const CertificateChainSchema = t.String({
  pattern:
    '(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 2097152,
})

export const PrivateKeySchema = t.String({
  pattern:
    '-{5}BEGIN PRIVATE KEY-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END PRIVATE KEY-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 524288,
})

export const ExportCertificateResponseSchema = t.Object({
  Certificate: t.Optional(t.Intersect([CertificateBodySchema, t.Unknown()])),
  CertificateChain: t.Optional(t.Intersect([CertificateChainSchema, t.Unknown()])),
  PrivateKey: t.Optional(t.Intersect([PrivateKeySchema, t.Unknown()])),
})

export const PassphraseBlobSchema = t.String({ minLength: 4, maxLength: 128 })

export const ExportCertificateRequestSchema = t.Object(
  {
    CertificateArn: t.Intersect([ArnSchema, t.Unknown()]),
    Passphrase: t.Intersect([PassphraseBlobSchema, t.Unknown()]),
  },
  { title: 'ExportCertificateRequest' },
)

export const RequestInProgressExceptionSchema = t.Unknown()

export const PositiveIntegerSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ExpiryEventsConfigurationSchema = t.Object(
  { DaysBeforeExpiry: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])) },
  {
    description:
      'Object containing expiration events options associated with an Amazon Web Services account.',
  },
)

export const GetAccountConfigurationResponseSchema = t.Object({
  ExpiryEvents: t.Optional(t.Intersect([ExpiryEventsConfigurationSchema, t.Unknown()])),
})

export const GetCertificateResponseSchema = t.Object({
  Certificate: t.Optional(t.Intersect([CertificateBodySchema, t.Unknown()])),
  CertificateChain: t.Optional(t.Intersect([CertificateChainSchema, t.Unknown()])),
})

export const GetCertificateRequestSchema = t.Object(
  { CertificateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetCertificateRequest' },
)

export const ImportCertificateResponseSchema = t.Object({
  CertificateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const CertificateBodyBlobSchema = t.String({ minLength: 1, maxLength: 32768 })

export const PrivateKeyBlobSchema = t.String({ minLength: 1, maxLength: 5120 })

export const CertificateChainBlobSchema = t.String({ minLength: 1, maxLength: 2097152 })

export const ImportCertificateRequestSchema = t.Object(
  {
    CertificateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Certificate: t.Intersect([CertificateBodyBlobSchema, t.Unknown()]),
    PrivateKey: t.Intersect([PrivateKeyBlobSchema, t.Unknown()]),
    CertificateChain: t.Optional(t.Intersect([CertificateChainBlobSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'ImportCertificateRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const NextTokenSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 10000,
})

export const NullableBooleanSchema = t.Boolean()

export const KeyUsageNamesSchema = t.Array(KeyUsageNameSchema)

export const ExtendedKeyUsageNamesSchema = t.Array(ExtendedKeyUsageNameSchema)

export const CertificateSummarySchema = t.Object(
  {
    CertificateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([DomainNameStringSchema, t.Unknown()])),
    SubjectAlternativeNameSummaries: t.Optional(t.Intersect([DomainListSchema, t.Unknown()])),
    HasAdditionalSubjectAlternativeNames: t.Optional(
      t.Intersect([NullableBooleanSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([CertificateStatusSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([CertificateTypeSchema, t.Unknown()])),
    KeyAlgorithm: t.Optional(t.Intersect([KeyAlgorithmSchema, t.Unknown()])),
    KeyUsages: t.Optional(t.Intersect([KeyUsageNamesSchema, t.Unknown()])),
    ExtendedKeyUsages: t.Optional(t.Intersect([ExtendedKeyUsageNamesSchema, t.Unknown()])),
    InUse: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    Exported: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    RenewalEligibility: t.Optional(t.Intersect([RenewalEligibilitySchema, t.Unknown()])),
    NotBefore: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NotAfter: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    IssuedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    ImportedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    RevokedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      'This structure is returned in the response object of <a>ListCertificates</a> action. ',
  },
)

export const CertificateSummaryListSchema = t.Array(CertificateSummarySchema)

export const ListCertificatesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  CertificateSummaryList: t.Optional(t.Intersect([CertificateSummaryListSchema, t.Unknown()])),
})

export const CertificateStatusesSchema = t.Array(CertificateStatusSchema)

export const ExtendedKeyUsageFilterListSchema = t.Array(ExtendedKeyUsageNameSchema)

export const KeyUsageFilterListSchema = t.Array(KeyUsageNameSchema)

export const KeyAlgorithmListSchema = t.Array(KeyAlgorithmSchema)

export const FiltersSchema = t.Object(
  {
    extendedKeyUsage: t.Optional(t.Intersect([ExtendedKeyUsageFilterListSchema, t.Unknown()])),
    keyUsage: t.Optional(t.Intersect([KeyUsageFilterListSchema, t.Unknown()])),
    keyTypes: t.Optional(t.Intersect([KeyAlgorithmListSchema, t.Unknown()])),
  },
  {
    description:
      'This structure can be used in the <a>ListCertificates</a> action to filter the output of the certificate list. ',
  },
)

export const MaxItemsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const SortBySchema = t.Literal('CREATED_AT')

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const ListCertificatesRequestSchema = t.Object(
  {
    CertificateStatuses: t.Optional(t.Intersect([CertificateStatusesSchema, t.Unknown()])),
    Includes: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([MaxItemsSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { title: 'ListCertificatesRequest' },
)

export const InvalidArgsExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ListTagsForCertificateResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForCertificateRequestSchema = t.Object(
  { CertificateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForCertificateRequest' },
)

export const IdempotencyTokenSchema = t.String({ pattern: '\\w+', minLength: 1, maxLength: 32 })

export const PutAccountConfigurationRequestSchema = t.Object(
  {
    ExpiryEvents: t.Optional(t.Intersect([ExpiryEventsConfigurationSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'PutAccountConfigurationRequest' },
)

export const RemoveTagsFromCertificateRequestSchema = t.Object(
  {
    CertificateArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsFromCertificateRequest' },
)

export const RenewCertificateRequestSchema = t.Object(
  { CertificateArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'RenewCertificateRequest' },
)

export const RequestCertificateResponseSchema = t.Object({
  CertificateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const DomainValidationOptionSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameStringSchema, t.Unknown()]),
    ValidationDomain: t.Intersect([DomainNameStringSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about the domain names that you want ACM to use to send you emails that enable you to validate domain ownership.',
  },
)

export const DomainValidationOptionListSchema = t.Array(DomainValidationOptionSchema, {
  minItems: 1,
  maxItems: 100,
})

export const PcaArnSchema = t.String({
  pattern: 'arn:[\\w+=/,.@-]+:acm-pca:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*',
  minLength: 20,
  maxLength: 2048,
})

export const RequestCertificateRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameStringSchema, t.Unknown()]),
    ValidationMethod: t.Optional(t.Intersect([ValidationMethodSchema, t.Unknown()])),
    SubjectAlternativeNames: t.Optional(t.Intersect([DomainListSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    DomainValidationOptions: t.Optional(
      t.Intersect([DomainValidationOptionListSchema, t.Unknown()]),
    ),
    Options: t.Optional(t.Intersect([CertificateOptionsSchema, t.Unknown()])),
    CertificateAuthorityArn: t.Optional(t.Intersect([PcaArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    KeyAlgorithm: t.Optional(t.Intersect([KeyAlgorithmSchema, t.Unknown()])),
  },
  { title: 'RequestCertificateRequest' },
)

export const InvalidDomainValidationOptionsExceptionSchema = t.Unknown()

export const ResendValidationEmailRequestSchema = t.Object(
  {
    CertificateArn: t.Intersect([ArnSchema, t.Unknown()]),
    Domain: t.Intersect([DomainNameStringSchema, t.Unknown()]),
    ValidationDomain: t.Intersect([DomainNameStringSchema, t.Unknown()]),
  },
  { title: 'ResendValidationEmailRequest' },
)

export const InvalidStateExceptionSchema = t.Unknown()

export const UpdateCertificateOptionsRequestSchema = t.Object(
  {
    CertificateArn: t.Intersect([ArnSchema, t.Unknown()]),
    Options: t.Intersect([CertificateOptionsSchema, t.Unknown()]),
  },
  { title: 'UpdateCertificateOptionsRequest' },
)
