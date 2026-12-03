import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArnSchema = type('string')
  .and(/arn:[\w+=\/,.@-]+:acm:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Arn = typeof ArnSchema.infer

export const TagKeySchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe('A key-value pair that identifies or specifies metadata about an ACM resource.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagList = typeof TagListSchema.infer

export const AddTagsToCertificateRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>String that contains the ARN of the ACM certificate to which the tag is to be applied. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The key-value pair that defines the tag. The tag value is optional.'),
  ),
})

export type AddTagsToCertificateRequest = typeof AddTagsToCertificateRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidArnExceptionSchema = type('unknown')

export type InvalidArnException = typeof InvalidArnExceptionSchema.infer

export const InvalidTagExceptionSchema = type('unknown')

export type InvalidTagException = typeof InvalidTagExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const TagPolicyExceptionSchema = type('unknown')

export type TagPolicyException = typeof TagPolicyExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const DeleteCertificateRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>String that contains the ARN of the ACM certificate to be deleted. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
    ),
  ),
})

export type DeleteCertificateRequest = typeof DeleteCertificateRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const DomainNameStringSchema = type('string')
  .and(/^(\*\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type DomainNameString = typeof DomainNameStringSchema.infer

export const DomainListSchema = type(type(DomainNameStringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type DomainList = typeof DomainListSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ValidationEmailListSchema = type(StringSchema).array()

export type ValidationEmailList = typeof ValidationEmailListSchema.infer

export const DomainStatusSchema = type("'PENDING_VALIDATION' | 'SUCCESS' | 'FAILED'")

export type DomainStatus = typeof DomainStatusSchema.infer

export const RecordTypeSchema = type("'CNAME'")

export type RecordType = typeof RecordTypeSchema.infer

export const ResourceRecordSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      'The name of the DNS record to create in your domain. This is supplied by ACM.',
    ),
  ),
  Type: type(RecordTypeSchema).and(
    type('unknown').describe('The type of DNS record. Currently this can be <code>CNAME</code>.'),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'The value of the CNAME record to add to your DNS database. This is supplied by ACM.',
    ),
  ),
}).describe(
  'Contains a DNS record value that you can use to validate ownership or control of a domain. This is used by the <a>DescribeCertificate</a> action. ',
)

export type ResourceRecord = typeof ResourceRecordSchema.infer

export const ValidationMethodSchema = type("'EMAIL' | 'DNS'")

export type ValidationMethod = typeof ValidationMethodSchema.infer

export const DomainValidationSchema = type({
  DomainName: type(DomainNameStringSchema).and(
    type('unknown').describe(
      'A fully qualified domain name (FQDN) in the certificate. For example, <code>www.example.com</code> or <code>example.com</code>. ',
    ),
  ),
  'ValidationEmails?': type(ValidationEmailListSchema).and(
    type('unknown').describe(
      'A list of email addresses that ACM used to send domain validation emails.',
    ),
  ),
  'ValidationDomain?': type(DomainNameStringSchema).and(
    type('unknown').describe('The domain name that ACM used to send domain validation emails.'),
  ),
  'ValidationStatus?': type(DomainStatusSchema).and(
    type('unknown').describe(
      '<p>The validation status of the domain name. This can be one of the following values:</p> <ul> <li> <p> <code>PENDING_VALIDATION</code> </p> </li> <li> <p> <code/>SUCCESS</p> </li> <li> <p> <code/>FAILED</p> </li> </ul>',
    ),
  ),
  'ResourceRecord?': type(ResourceRecordSchema).and(
    type('unknown').describe(
      '<p>Contains the CNAME record that you add to your DNS database for domain validation. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">Use DNS to Validate Domain Ownership</a>.</p> <p>Note: The CNAME information that you need does not include the name of your domain. If you include&#x2028; your domain name in the DNS database CNAME record, validation fails.&#x2028; For example, if the name is "_a79865eb4cd1a6ab990a45779b4e0b96.yourdomain.com", only "_a79865eb4cd1a6ab990a45779b4e0b96" must be used.</p>',
    ),
  ),
  'ValidationMethod?': type(ValidationMethodSchema).and(
    type('unknown').describe('Specifies the domain validation method.'),
  ),
}).describe('Contains information about the validation of each domain name in the certificate.')

export type DomainValidation = typeof DomainValidationSchema.infer

export const DomainValidationListSchema = type(type(DomainValidationSchema).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type DomainValidationList = typeof DomainValidationListSchema.infer

export const TStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TStamp = typeof TStampSchema.infer

export const CertificateStatusSchema = type(
  "'PENDING_VALIDATION' | 'ISSUED' | 'INACTIVE' | 'EXPIRED' | 'VALIDATION_TIMED_OUT' | 'REVOKED' | 'FAILED'",
)

export type CertificateStatus = typeof CertificateStatusSchema.infer

export const RevocationReasonSchema = type(
  "'UNSPECIFIED' | 'KEY_COMPROMISE' | 'CA_COMPROMISE' | 'AFFILIATION_CHANGED' | 'SUPERCEDED' | 'CESSATION_OF_OPERATION' | 'CERTIFICATE_HOLD' | 'REMOVE_FROM_CRL' | 'PRIVILEGE_WITHDRAWN' | 'A_A_COMPROMISE'",
)

export type RevocationReason = typeof RevocationReasonSchema.infer

export const KeyAlgorithmSchema = type(
  "'RSA_1024' | 'RSA_2048' | 'RSA_3072' | 'RSA_4096' | 'EC_prime256v1' | 'EC_secp384r1' | 'EC_secp521r1'",
)

export type KeyAlgorithm = typeof KeyAlgorithmSchema.infer

export const InUseListSchema = type(StringSchema).array()

export type InUseList = typeof InUseListSchema.infer

export const FailureReasonSchema = type.enumerated(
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
)

export type FailureReason = typeof FailureReasonSchema.infer

export const CertificateTypeSchema = type("'IMPORTED' | 'AMAZON_ISSUED' | 'PRIVATE'")

export type CertificateType = typeof CertificateTypeSchema.infer

export const RenewalStatusSchema = type(
  "'PENDING_AUTO_RENEWAL' | 'PENDING_VALIDATION' | 'SUCCESS' | 'FAILED'",
)

export type RenewalStatus = typeof RenewalStatusSchema.infer

export const RenewalSummarySchema = type({
  RenewalStatus: type(RenewalStatusSchema).and(
    type('unknown').describe(
      'The status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> of the certificate.',
    ),
  ),
  DomainValidationOptions: type(DomainValidationListSchema).and(
    type('unknown').describe(
      'Contains information about the validation of each domain name in the certificate, as it pertains to ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a>. This is different from the initial validation that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
    ),
  ),
  'RenewalStatusReason?': type(FailureReasonSchema).and(
    type('unknown').describe('The reason that a renewal request was unsuccessful.'),
  ),
  UpdatedAt: type(TStampSchema).and(
    type('unknown').describe('The time at which the renewal summary was last updated.'),
  ),
}).describe(
  'Contains information about the status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This structure exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
)

export type RenewalSummary = typeof RenewalSummarySchema.infer

export const KeyUsageNameSchema = type(
  "'DIGITAL_SIGNATURE' | 'NON_REPUDIATION' | 'KEY_ENCIPHERMENT' | 'DATA_ENCIPHERMENT' | 'KEY_AGREEMENT' | 'CERTIFICATE_SIGNING' | 'CRL_SIGNING' | 'ENCIPHER_ONLY' | 'DECIPHER_ONLY' | 'ANY' | 'CUSTOM'",
)

export type KeyUsageName = typeof KeyUsageNameSchema.infer

export const KeyUsageSchema = type({
  'Name?': type(KeyUsageNameSchema).and(
    type('unknown').describe('A string value that contains a Key Usage extension name.'),
  ),
}).describe(
  'The Key Usage X.509 v3 extension defines the purpose of the public key contained in the certificate.',
)

export type KeyUsage = typeof KeyUsageSchema.infer

export const KeyUsageListSchema = type(KeyUsageSchema).array()

export type KeyUsageList = typeof KeyUsageListSchema.infer

export const ExtendedKeyUsageNameSchema = type(
  "'TLS_WEB_SERVER_AUTHENTICATION' | 'TLS_WEB_CLIENT_AUTHENTICATION' | 'CODE_SIGNING' | 'EMAIL_PROTECTION' | 'TIME_STAMPING' | 'OCSP_SIGNING' | 'IPSEC_END_SYSTEM' | 'IPSEC_TUNNEL' | 'IPSEC_USER' | 'ANY' | 'NONE' | 'CUSTOM'",
)

export type ExtendedKeyUsageName = typeof ExtendedKeyUsageNameSchema.infer

export const ExtendedKeyUsageSchema = type({
  'Name?': type(ExtendedKeyUsageNameSchema).and(
    type('unknown').describe('The name of an Extended Key Usage value.'),
  ),
  'OID?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An object identifier (OID) for the extension value. OIDs are strings of numbers separated by periods. The following OIDs are defined in RFC 3280 and RFC 5280. </p> <ul> <li> <p> <code>1.3.6.1.5.5.7.3.1 (TLS_WEB_SERVER_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.2 (TLS_WEB_CLIENT_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.3 (CODE_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.4 (EMAIL_PROTECTION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.8 (TIME_STAMPING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.9 (OCSP_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.5 (IPSEC_END_SYSTEM)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.6 (IPSEC_TUNNEL)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.7 (IPSEC_USER)</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  'The Extended Key Usage X.509 v3 extension defines one or more purposes for which the public key can be used. This is in addition to or in place of the basic purposes specified by the Key Usage extension. ',
)

export type ExtendedKeyUsage = typeof ExtendedKeyUsageSchema.infer

export const ExtendedKeyUsageListSchema = type(ExtendedKeyUsageSchema).array()

export type ExtendedKeyUsageList = typeof ExtendedKeyUsageListSchema.infer

export const RenewalEligibilitySchema = type("'ELIGIBLE' | 'INELIGIBLE'")

export type RenewalEligibility = typeof RenewalEligibilitySchema.infer

export const CertificateTransparencyLoggingPreferenceSchema = type("'ENABLED' | 'DISABLED'")

export type CertificateTransparencyLoggingPreference =
  typeof CertificateTransparencyLoggingPreferenceSchema.infer

export const CertificateOptionsSchema = type({
  'CertificateTransparencyLoggingPreference?': type(
    CertificateTransparencyLoggingPreferenceSchema,
  ).and(
    type('unknown').describe(
      'You can opt out of certificate transparency logging by specifying the <code>DISABLED</code> option. Opt in by specifying <code>ENABLED</code>. ',
    ),
  ),
}).describe(
  'Structure that contains options for your certificate. Currently, you can use this only to specify whether to opt in to or out of certificate transparency logging. Some browsers require that public certificates issued for your domain be recorded in a log. Certificates that are not logged typically generate a browser error. Transparency makes it possible for you to detect SSL/TLS certificates that have been mistakenly or maliciously issued for your domain. For general information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html#concept-transparency">Certificate Transparency Logging</a>. ',
)

export type CertificateOptions = typeof CertificateOptionsSchema.infer

export const CertificateDetailSchema = type({
  'CertificateArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the certificate. For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
  'DomainName?': type(DomainNameStringSchema).and(
    type('unknown').describe(
      'The fully qualified domain name for the certificate, such as www.example.com or example.com.',
    ),
  ),
  'SubjectAlternativeNames?': type(DomainListSchema).and(
    type('unknown').describe(
      'One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. ',
    ),
  ),
  'DomainValidationOptions?': type(DomainValidationListSchema).and(
    type('unknown').describe(
      'Contains information about the initial validation of each domain name that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
    ),
  ),
  'Serial?': type(StringSchema).and(
    type('unknown').describe('The serial number of the certificate.'),
  ),
  'Subject?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the entity that is associated with the public key contained in the certificate.',
    ),
  ),
  'Issuer?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the certificate authority that issued and signed the certificate.',
    ),
  ),
  'CreatedAt?': type(TStampSchema).and(
    type('unknown').describe('The time at which the certificate was requested.'),
  ),
  'IssuedAt?': type(TStampSchema).and(
    type('unknown').describe(
      'The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
    ),
  ),
  'ImportedAt?': type(TStampSchema).and(
    type('unknown').describe(
      'The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. ',
    ),
  ),
  'Status?': type(CertificateStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>',
    ),
  ),
  'RevokedAt?': type(TStampSchema).and(
    type('unknown').describe(
      'The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
    ),
  ),
  'RevocationReason?': type(RevocationReasonSchema).and(
    type('unknown').describe(
      'The reason the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
    ),
  ),
  'NotBefore?': type(TStampSchema).and(
    type('unknown').describe('The time before which the certificate is not valid.'),
  ),
  'NotAfter?': type(TStampSchema).and(
    type('unknown').describe('The time after which the certificate is not valid.'),
  ),
  'KeyAlgorithm?': type(KeyAlgorithmSchema).and(
    type('unknown').describe(
      'The algorithm that was used to generate the public-private key pair.',
    ),
  ),
  'SignatureAlgorithm?': type(StringSchema).and(
    type('unknown').describe('The algorithm that was used to sign the certificate.'),
  ),
  'InUseBy?': type(InUseListSchema).and(
    type('unknown').describe(
      'A list of ARNs for the Amazon Web Services resources that are using the certificate. A certificate can be used by multiple Amazon Web Services resources. ',
    ),
  ),
  'FailureReason?': type(FailureReasonSchema).and(
    type('unknown').describe(
      'The reason the certificate request failed. This value exists only when the certificate status is <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting.html#troubleshooting-failed">Certificate Request Failed</a> in the <i>Certificate Manager User Guide</i>. ',
    ),
  ),
  'Type?': type(CertificateTypeSchema).and(
    type('unknown').describe(
      'The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. ',
    ),
  ),
  'RenewalSummary?': type(RenewalSummarySchema).and(
    type('unknown').describe(
      'Contains information about the status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
    ),
  ),
  'KeyUsages?': type(KeyUsageListSchema).and(
    type('unknown').describe(
      'A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.',
    ),
  ),
  'ExtendedKeyUsages?': type(ExtendedKeyUsageListSchema).and(
    type('unknown').describe(
      'Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). ',
    ),
  ),
  'CertificateAuthorityArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that issued the certificate. This has the following format: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
  'RenewalEligibility?': type(RenewalEligibilitySchema).and(
    type('unknown').describe(
      'Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.',
    ),
  ),
  'Options?': type(CertificateOptionsSchema).and(
    type('unknown').describe(
      'Value that specifies whether to add the certificate to a transparency log. Certificate transparency makes it possible to detect SSL certificates that have been mistakenly or maliciously issued. A browser might respond to certificate that has not been logged by showing an error message. The logs are cryptographically secure. ',
    ),
  ),
}).describe(
  'Contains metadata about an ACM certificate. This structure is returned in the response to a <a>DescribeCertificate</a> request. ',
)

export type CertificateDetail = typeof CertificateDetailSchema.infer

export const DescribeCertificateResponseSchema = type({
  'Certificate?': type(CertificateDetailSchema).and(
    type('unknown').describe('Metadata about an ACM certificate.'),
  ),
})

export type DescribeCertificateResponse = typeof DescribeCertificateResponseSchema.infer

export const DescribeCertificateRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the ACM certificate. The ARN must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
    ),
  ),
})

export type DescribeCertificateRequest = typeof DescribeCertificateRequestSchema.infer

export const CertificateBodySchema = type('string')
  .and(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type CertificateBody = typeof CertificateBodySchema.infer

export const CertificateChainSchema = type('string')
  .and(
    /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))

export type CertificateChain = typeof CertificateChainSchema.infer

export const PrivateKeySchema = type('string')
  .and(
    /-{5}BEGIN PRIVATE KEY-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END PRIVATE KEY-{5}(\u000D?\u000A)?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 524288 || ctx.mustBe('at most 524288 characters'))

export type PrivateKey = typeof PrivateKeySchema.infer

export const ExportCertificateResponseSchema = type({
  'Certificate?': type(CertificateBodySchema).and(
    type('unknown').describe('The base64 PEM-encoded certificate.'),
  ),
  'CertificateChain?': type(CertificateChainSchema).and(
    type('unknown').describe(
      'The base64 PEM-encoded certificate chain. This does not include the certificate that you are exporting.',
    ),
  ),
  'PrivateKey?': type(PrivateKeySchema).and(
    type('unknown').describe(
      'The encrypted private key associated with the public key in the certificate. The key is output in PKCS #8 format and is base64 PEM-encoded. ',
    ),
  ),
})

export type ExportCertificateResponse = typeof ExportCertificateResponseSchema.infer

export const PassphraseBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PassphraseBlob = typeof PassphraseBlobSchema.infer

export const ExportCertificateRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>An Amazon Resource Name (ARN) of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:region:account:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
  Passphrase: type(PassphraseBlobSchema).and(
    type('unknown').describe(
      '<p>Passphrase to associate with the encrypted exported private key. </p> <note> <p>When creating your passphrase, you can use any ASCII character except #, $, or %.</p> </note> <p>If you want to later decrypt the private key, you must have the passphrase. You can use the following OpenSSL command to decrypt a private key. After entering the command, you are prompted for the passphrase.</p> <p> <code>openssl rsa -in encrypted_key.pem -out decrypted_key.pem</code> </p>',
    ),
  ),
})

export type ExportCertificateRequest = typeof ExportCertificateRequestSchema.infer

export const RequestInProgressExceptionSchema = type('unknown')

export type RequestInProgressException = typeof RequestInProgressExceptionSchema.infer

export const PositiveIntegerSchema = type('number.integer >= 1')

export type PositiveInteger = typeof PositiveIntegerSchema.infer

export const ExpiryEventsConfigurationSchema = type({
  'DaysBeforeExpiry?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'Specifies the number of days prior to certificate expiration when ACM starts generating <code>EventBridge</code> events. ACM sends one event per day per certificate until the certificate expires. By default, accounts receive events starting 45 days before certificate expiration.',
    ),
  ),
}).describe(
  'Object containing expiration events options associated with an Amazon Web Services account.',
)

export type ExpiryEventsConfiguration = typeof ExpiryEventsConfigurationSchema.infer

export const GetAccountConfigurationResponseSchema = type({
  'ExpiryEvents?': type(ExpiryEventsConfigurationSchema).and(
    type('unknown').describe(
      'Expiration events configuration options associated with the Amazon Web Services account.',
    ),
  ),
})

export type GetAccountConfigurationResponse = typeof GetAccountConfigurationResponseSchema.infer

export const GetCertificateResponseSchema = type({
  'Certificate?': type(CertificateBodySchema).and(
    type('unknown').describe(
      'The ACM-issued certificate corresponding to the ARN specified as input.',
    ),
  ),
  'CertificateChain?': type(CertificateChainSchema).and(
    type('unknown').describe(
      "Certificates forming the requested certificate's chain of trust. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. ",
    ),
  ),
})

export type GetCertificateResponse = typeof GetCertificateResponseSchema.infer

export const GetCertificateRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>String that contains a certificate ARN in the following format:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
    ),
  ),
})

export type GetCertificateRequest = typeof GetCertificateRequestSchema.infer

export const ImportCertificateResponseSchema = type({
  'CertificateArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the imported certificate.',
    ),
  ),
})

export type ImportCertificateResponse = typeof ImportCertificateResponseSchema.infer

export const CertificateBodyBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type CertificateBodyBlob = typeof CertificateBodyBlobSchema.infer

export const PrivateKeyBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))

export type PrivateKeyBlob = typeof PrivateKeyBlobSchema.infer

export const CertificateChainBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))

export type CertificateChainBlob = typeof CertificateChainBlobSchema.infer

export const ImportCertificateRequestSchema = type({
  'CertificateArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an imported certificate to replace. To import a new certificate, omit this field. ',
    ),
  ),
  Certificate: type(CertificateBodyBlobSchema).and(
    type('unknown').describe('The certificate to import.'),
  ),
  PrivateKey: type(PrivateKeyBlobSchema).and(
    type('unknown').describe('The private key that matches the public key in the certificate.'),
  ),
  'CertificateChain?': type(CertificateChainBlobSchema).and(
    type('unknown').describe('The PEM encoded certificate chain.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>One or more resource tags to associate with the imported certificate. </p> <p>Note: You cannot apply tags when reimporting a certificate.</p>',
    ),
  ),
})

export type ImportCertificateRequest = typeof ImportCertificateRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const NextTokenSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const KeyUsageNamesSchema = type(KeyUsageNameSchema).array()

export type KeyUsageNames = typeof KeyUsageNamesSchema.infer

export const ExtendedKeyUsageNamesSchema = type(ExtendedKeyUsageNameSchema).array()

export type ExtendedKeyUsageNames = typeof ExtendedKeyUsageNamesSchema.infer

export const CertificateSummarySchema = type({
  'CertificateArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>Amazon Resource Name (ARN) of the certificate. This is of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
    ),
  ),
  'DomainName?': type(DomainNameStringSchema).and(
    type('unknown').describe(
      'Fully qualified domain name (FQDN), such as www.example.com or example.com, for the certificate.',
    ),
  ),
  'SubjectAlternativeNameSummaries?': type(DomainListSchema).and(
    type('unknown').describe(
      '<p>One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. </p> <p>When called by <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_ListCertificates.html">ListCertificates</a>, this parameter will only return the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_DescribeCertificate.html">DescribeCertificate</a>.</p>',
    ),
  ),
  'HasAdditionalSubjectAlternativeNames?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'When called by <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_ListCertificates.html">ListCertificates</a>, indicates whether the full list of subject alternative names has been included in the response. If false, the response includes all of the subject alternative names included in the certificate. If true, the response only includes the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_DescribeCertificate.html">DescribeCertificate</a>.',
    ),
  ),
  'Status?': type(CertificateStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>',
    ),
  ),
  'Type?': type(CertificateTypeSchema).and(
    type('unknown').describe(
      'The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. ',
    ),
  ),
  'KeyAlgorithm?': type(KeyAlgorithmSchema).and(
    type('unknown').describe(
      'The algorithm that was used to generate the public-private key pair.',
    ),
  ),
  'KeyUsages?': type(KeyUsageNamesSchema).and(
    type('unknown').describe(
      'A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.',
    ),
  ),
  'ExtendedKeyUsages?': type(ExtendedKeyUsageNamesSchema).and(
    type('unknown').describe(
      'Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). ',
    ),
  ),
  'InUse?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the certificate is currently in use by any Amazon Web Services resources.',
    ),
  ),
  'Exported?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the certificate has been exported. This value exists only when the certificate type is <code>PRIVATE</code>.',
    ),
  ),
  'RenewalEligibility?': type(RenewalEligibilitySchema).and(
    type('unknown').describe(
      'Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.',
    ),
  ),
  'NotBefore?': type(TStampSchema).and(
    type('unknown').describe('The time before which the certificate is not valid.'),
  ),
  'NotAfter?': type(TStampSchema).and(
    type('unknown').describe('The time after which the certificate is not valid.'),
  ),
  'CreatedAt?': type(TStampSchema).and(
    type('unknown').describe('The time at which the certificate was requested.'),
  ),
  'IssuedAt?': type(TStampSchema).and(
    type('unknown').describe(
      'The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
    ),
  ),
  'ImportedAt?': type(TStampSchema).and(
    type('unknown').describe(
      'The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. ',
    ),
  ),
  'RevokedAt?': type(TStampSchema).and(
    type('unknown').describe(
      'The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
    ),
  ),
}).describe('This structure is returned in the response object of <a>ListCertificates</a> action. ')

export type CertificateSummary = typeof CertificateSummarySchema.infer

export const CertificateSummaryListSchema = type(CertificateSummarySchema).array()

export type CertificateSummaryList = typeof CertificateSummaryListSchema.infer

export const ListCertificatesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When the list is truncated, this value is present and contains the value to use for the <code>NextToken</code> parameter in a subsequent pagination request.',
    ),
  ),
  'CertificateSummaryList?': type(CertificateSummaryListSchema).and(
    type('unknown').describe('A list of ACM certificates.'),
  ),
})

export type ListCertificatesResponse = typeof ListCertificatesResponseSchema.infer

export const CertificateStatusesSchema = type(CertificateStatusSchema).array()

export type CertificateStatuses = typeof CertificateStatusesSchema.infer

export const ExtendedKeyUsageFilterListSchema = type(ExtendedKeyUsageNameSchema).array()

export type ExtendedKeyUsageFilterList = typeof ExtendedKeyUsageFilterListSchema.infer

export const KeyUsageFilterListSchema = type(KeyUsageNameSchema).array()

export type KeyUsageFilterList = typeof KeyUsageFilterListSchema.infer

export const KeyAlgorithmListSchema = type(KeyAlgorithmSchema).array()

export type KeyAlgorithmList = typeof KeyAlgorithmListSchema.infer

export const FiltersSchema = type({
  'extendedKeyUsage?': type(ExtendedKeyUsageFilterListSchema).and(
    type('unknown').describe('Specify one or more <a>ExtendedKeyUsage</a> extension values.'),
  ),
  'keyUsage?': type(KeyUsageFilterListSchema).and(
    type('unknown').describe('Specify one or more <a>KeyUsage</a> extension values.'),
  ),
  'keyTypes?': type(KeyAlgorithmListSchema).and(
    type('unknown').describe(
      '<p>Specify one or more algorithms that can be used to generate key pairs.</p> <p>Default filtering returns only <code>RSA_1024</code> and <code>RSA_2048</code> certificates that have at least one domain. To return other certificate types, provide the desired type signatures in a comma-separated list. For example, <code>"keyTypes": ["RSA_2048","RSA_4096"]</code> returns both <code>RSA_2048</code> and <code>RSA_4096</code> certificates.</p>',
    ),
  ),
}).describe(
  'This structure can be used in the <a>ListCertificates</a> action to filter the output of the certificate list. ',
)

export type Filters = typeof FiltersSchema.infer

export const MaxItemsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxItems = typeof MaxItemsSchema.infer

export const SortBySchema = type("'CREATED_AT'")

export type SortBy = typeof SortBySchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrder = typeof SortOrderSchema.infer

export const ListCertificatesRequestSchema = type({
  'CertificateStatuses?': type(CertificateStatusesSchema).and(
    type('unknown').describe('Filter the certificate list by status value.'),
  ),
  'Includes?': type(FiltersSchema).and(
    type('unknown').describe(
      'Filter the certificate list. For more information, see the <a>Filters</a> structure.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Use this parameter only when paginating results and only in a subsequent request after you receive a response with truncated results. Set it to the value of <code>NextToken</code> from the response you just received.',
    ),
  ),
  'MaxItems?': type(MaxItemsSchema).and(
    type('unknown').describe(
      'Use this parameter when paginating results to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <code>NextToken</code> element is sent in the response. Use this <code>NextToken</code> value in a subsequent request to retrieve additional items.',
    ),
  ),
  'SortBy?': type(SortBySchema).and(
    type('unknown').describe(
      'Specifies the field to sort results by. If you specify <code>SortBy</code>, you must also specify <code>SortOrder</code>.',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      'Specifies the order of sorted results. If you specify <code>SortOrder</code>, you must also specify <code>SortBy</code>.',
    ),
  ),
})

export type ListCertificatesRequest = typeof ListCertificatesRequestSchema.infer

export const InvalidArgsExceptionSchema = type('unknown')

export type InvalidArgsException = typeof InvalidArgsExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ListTagsForCertificateResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key-value pairs that define the applied tags.'),
  ),
})

export type ListTagsForCertificateResponse = typeof ListTagsForCertificateResponseSchema.infer

export const ListTagsForCertificateRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>String that contains the ARN of the ACM certificate for which you want to list the tags. This must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
    ),
  ),
})

export type ListTagsForCertificateRequest = typeof ListTagsForCertificateRequestSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/\w+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

export const PutAccountConfigurationRequestSchema = type({
  'ExpiryEvents?': type(ExpiryEventsConfigurationSchema).and(
    type('unknown').describe('Specifies expiration events associated with an account.'),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Customer-chosen string used to distinguish between calls to <code>PutAccountConfiguration</code>. Idempotency tokens time out after one hour. If you call <code>PutAccountConfiguration</code> multiple times with the same unexpired idempotency token, ACM treats it as the same request and returns the original result. If you change the idempotency token for each call, ACM treats each call as a new request.',
    ),
  ),
})

export type PutAccountConfigurationRequest = typeof PutAccountConfigurationRequestSchema.infer

export const RemoveTagsFromCertificateRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>String that contains the ARN of the ACM Certificate with one or more tags that you want to remove. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The key-value pair that defines the tag to remove.'),
  ),
})

export type RemoveTagsFromCertificateRequest = typeof RemoveTagsFromCertificateRequestSchema.infer

export const RenewCertificateRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>String that contains the ARN of the ACM certificate to be renewed. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
    ),
  ),
})

export type RenewCertificateRequest = typeof RenewCertificateRequestSchema.infer

export const RequestCertificateResponseSchema = type({
  'CertificateArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>String that contains the ARN of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
})

export type RequestCertificateResponse = typeof RequestCertificateResponseSchema.infer

export const DomainValidationOptionSchema = type({
  DomainName: type(DomainNameStringSchema).and(
    type('unknown').describe('A fully qualified domain name (FQDN) in the certificate request.'),
  ),
  ValidationDomain: type(DomainNameStringSchema).and(
    type('unknown').describe(
      '<p>The domain name that you want ACM to use to send you validation emails. This domain name is the suffix of the email addresses that you want ACM to use. This must be the same as the <code>DomainName</code> value or a superdomain of the <code>DomainName</code> value. For example, if you request a certificate for <code>testing.example.com</code>, you can specify <code>example.com</code> for this value. In that case, ACM sends domain validation emails to the following five addresses:</p> <ul> <li> <p>admin@example.com</p> </li> <li> <p>administrator@example.com</p> </li> <li> <p>hostmaster@example.com</p> </li> <li> <p>postmaster@example.com</p> </li> <li> <p>webmaster@example.com</p> </li> </ul>',
    ),
  ),
}).describe(
  'Contains information about the domain names that you want ACM to use to send you emails that enable you to validate domain ownership.',
)

export type DomainValidationOption = typeof DomainValidationOptionSchema.infer

export const DomainValidationOptionListSchema = type(
  type(DomainValidationOptionSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type DomainValidationOptionList = typeof DomainValidationOptionListSchema.infer

export const PcaArnSchema = type('string')
  .and(/arn:[\w+=\/,.@-]+:acm-pca:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PcaArn = typeof PcaArnSchema.infer

export const RequestCertificateRequestSchema = type({
  DomainName: type(DomainNameStringSchema).and(
    type('unknown').describe(
      '<p>Fully qualified domain name (FQDN), such as www.example.com, that you want to secure with an ACM certificate. Use an asterisk (*) to create a wildcard certificate that protects several sites in the same domain. For example, *.example.com protects www.example.com, site.example.com, and images.example.com. </p> <p>In compliance with <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>, the length of the domain name (technically, the Common Name) that you provide cannot exceed 64 octets (characters), including periods. To add a longer domain name, specify it in the Subject Alternative Name field, which supports names up to 253 octets in length. </p>',
    ),
  ),
  'ValidationMethod?': type(ValidationMethodSchema).and(
    type('unknown').describe(
      'The method you want to use if you are requesting a public certificate to validate that you own or control domain. You can <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">validate with DNS</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-email.html">validate with email</a>. We recommend that you use DNS validation. ',
    ),
  ),
  'SubjectAlternativeNames?': type(DomainListSchema).and(
    type('unknown').describe(
      '<p>Additional FQDNs to be included in the Subject Alternative Name extension of the ACM certificate. For example, add the name www.example.net to a certificate for which the <code>DomainName</code> field is www.example.com if users can reach your site by using either name. The maximum number of domain names that you can add to an ACM certificate is 100. However, the initial quota is 10 domain names. If you need more than 10 names, you must request a quota increase. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html">Quotas</a>.</p> <p> The maximum length of a SAN DNS name is 253 octets. The name is made up of multiple labels separated by periods. No label can be longer than 63 octets. Consider the following examples: </p> <ul> <li> <p> <code>(63 octets).(63 octets).(63 octets).(61 octets)</code> is legal because the total length is 253 octets (63+1+63+1+63+1+61) and no label exceeds 63 octets.</p> </li> <li> <p> <code>(64 octets).(63 octets).(63 octets).(61 octets)</code> is not legal because the total length exceeds 253 octets (64+1+63+1+63+1+61) and the first label exceeds 63 octets.</p> </li> <li> <p> <code>(63 octets).(63 octets).(63 octets).(62 octets)</code> is not legal because the total length of the DNS name (63+1+63+1+63+1+62) exceeds 253 octets.</p> </li> </ul>',
    ),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Customer chosen string that can be used to distinguish between calls to <code>RequestCertificate</code>. Idempotency tokens time out after one hour. Therefore, if you call <code>RequestCertificate</code> multiple times with the same idempotency token within one hour, ACM recognizes that you are requesting only one certificate and will issue only one. If you change the idempotency token for each call, ACM recognizes that you are requesting multiple certificates.',
    ),
  ),
  'DomainValidationOptions?': type(DomainValidationOptionListSchema).and(
    type('unknown').describe(
      'The domain name that you want ACM to use to send you emails so that you can validate domain ownership.',
    ),
  ),
  'Options?': type(CertificateOptionsSchema).and(
    type('unknown').describe(
      'Currently, you can use this parameter to specify whether to add the certificate to a certificate transparency log. Certificate transparency makes it possible to detect SSL/TLS certificates that have been mistakenly or maliciously issued. Certificates that have not been logged typically produce an error message in a browser. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-bestpractices.html#best-practices-transparency">Opting Out of Certificate Transparency Logging</a>.',
    ),
  ),
  'CertificateAuthorityArn?': type(PcaArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that will be used to issue the certificate. If you do not provide an ARN and you are trying to request a private certificate, ACM will attempt to issue a public certificate. For more information about private CAs, see the <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html">Amazon Web Services Private Certificate Authority</a> user guide. The ARN must have the following form: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('One or more resource tags to associate with the certificate.'),
  ),
  'KeyAlgorithm?': type(KeyAlgorithmSchema).and(
    type('unknown').describe(
      '<p>Specifies the algorithm of the public and private key pair that your certificate uses to encrypt data. RSA is the default key algorithm for ACM certificates. Elliptic Curve Digital Signature Algorithm (ECDSA) keys are smaller, offering security comparable to RSA keys but with greater computing efficiency. However, ECDSA is not supported by all network clients. Some AWS services may require RSA keys, or only support ECDSA keys of a particular size, while others allow the use of either RSA and ECDSA keys to ensure that compatibility is not broken. Check the requirements for the AWS service where you plan to deploy your certificate.</p> <p>Default: RSA_2048</p>',
    ),
  ),
})

export type RequestCertificateRequest = typeof RequestCertificateRequestSchema.infer

export const InvalidDomainValidationOptionsExceptionSchema = type('unknown')

export type InvalidDomainValidationOptionsException =
  typeof InvalidDomainValidationOptionsExceptionSchema.infer

export const ResendValidationEmailRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>String that contains the ARN of the requested certificate. The certificate ARN is generated and returned by the <a>RequestCertificate</a> action as soon as the request is made. By default, using this parameter causes email to be sent to all top-level domains you specified in the certificate request. The ARN must be of the form: </p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
    ),
  ),
  Domain: type(DomainNameStringSchema).and(
    type('unknown').describe(
      'The fully qualified domain name (FQDN) of the certificate that needs to be validated.',
    ),
  ),
  ValidationDomain: type(DomainNameStringSchema).and(
    type('unknown').describe(
      '<p>The base validation domain that will act as the suffix of the email addresses that are used to send the emails. This must be the same as the <code>Domain</code> value or a superdomain of the <code>Domain</code> value. For example, if you requested a certificate for <code>site.subdomain.example.com</code> and specify a <b>ValidationDomain</b> of <code>subdomain.example.com</code>, ACM sends email to the domain registrant, technical contact, and administrative contact in WHOIS and the following five addresses:</p> <ul> <li> <p>admin@subdomain.example.com</p> </li> <li> <p>administrator@subdomain.example.com</p> </li> <li> <p>hostmaster@subdomain.example.com</p> </li> <li> <p>postmaster@subdomain.example.com</p> </li> <li> <p>webmaster@subdomain.example.com</p> </li> </ul>',
    ),
  ),
})

export type ResendValidationEmailRequest = typeof ResendValidationEmailRequestSchema.infer

export const InvalidStateExceptionSchema = type('unknown')

export type InvalidStateException = typeof InvalidStateExceptionSchema.infer

export const UpdateCertificateOptionsRequestSchema = type({
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>ARN of the requested certificate to update. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:<i>account</i>:certificate/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
  Options: type(CertificateOptionsSchema).and(
    type('unknown').describe(
      'Use to update the options for your certificate. Currently, you can specify whether to add your certificate to a transparency log. Certificate transparency makes it possible to detect SSL/TLS certificates that have been mistakenly or maliciously issued. Certificates that have not been logged typically produce an error message in a browser. ',
    ),
  ),
})

export type UpdateCertificateOptionsRequest = typeof UpdateCertificateOptionsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetCertificateManagerAddTagsToCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.AddTagsToCertificate'",
    })['~standard'],
  },
  json: { '~standard': AddTagsToCertificateRequestSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerDeleteCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.DeleteCertificate'",
    })['~standard'],
  },
  json: { '~standard': DeleteCertificateRequestSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerDescribeCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.DescribeCertificate'",
    })['~standard'],
  },
  json: { '~standard': DescribeCertificateRequestSchema['~standard'] },
  response: { '~standard': DescribeCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerExportCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.ExportCertificate'",
    })['~standard'],
  },
  json: { '~standard': ExportCertificateRequestSchema['~standard'] },
  response: { '~standard': ExportCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerGetAccountConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.GetAccountConfiguration'",
    })['~standard'],
  },
  response: { '~standard': GetAccountConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerGetCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.GetCertificate'",
    })['~standard'],
  },
  json: { '~standard': GetCertificateRequestSchema['~standard'] },
  response: { '~standard': GetCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerImportCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.ImportCertificate'",
    })['~standard'],
  },
  json: { '~standard': ImportCertificateRequestSchema['~standard'] },
  response: { '~standard': ImportCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerListCertificatesHandler = defineHandler({
  query: { '~standard': type({ 'MaxItems?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.ListCertificates'",
    })['~standard'],
  },
  json: { '~standard': ListCertificatesRequestSchema['~standard'] },
  response: { '~standard': ListCertificatesResponseSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerListTagsForCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.ListTagsForCertificate'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForCertificateRequestSchema['~standard'] },
  response: { '~standard': ListTagsForCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerPutAccountConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.PutAccountConfiguration'",
    })['~standard'],
  },
  json: { '~standard': PutAccountConfigurationRequestSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerRemoveTagsFromCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.RemoveTagsFromCertificate'",
    })['~standard'],
  },
  json: { '~standard': RemoveTagsFromCertificateRequestSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerRenewCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.RenewCertificate'",
    })['~standard'],
  },
  json: { '~standard': RenewCertificateRequestSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerRequestCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.RequestCertificate'",
    })['~standard'],
  },
  json: { '~standard': RequestCertificateRequestSchema['~standard'] },
  response: { '~standard': RequestCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerResendValidationEmailHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.ResendValidationEmail'",
    })['~standard'],
  },
  json: { '~standard': ResendValidationEmailRequestSchema['~standard'] },
})

export const postXAmzTargetCertificateManagerUpdateCertificateOptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.UpdateCertificateOptions'",
    })['~standard'],
  },
  json: { '~standard': UpdateCertificateOptionsRequestSchema['~standard'] },
})
