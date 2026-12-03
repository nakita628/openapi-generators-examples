import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[\w+=\/,.@-]+:acm:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
    Value: v.optional(
      v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    ),
  }),
  v.description('A key-value pair that identifies or specifies metadata about an ACM resource.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50))

export type TagList = v.InferOutput<typeof TagListSchema>

export const AddTagsToCertificateRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>String that contains the ARN of the ACM certificate to which the tag is to be applied. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description('The key-value pair that defines the tag. The tag value is optional.'),
    ),
  ]),
})

export type AddTagsToCertificateRequest = v.InferOutput<typeof AddTagsToCertificateRequestSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidArnExceptionSchema = v.any()

export type InvalidArnException = v.InferOutput<typeof InvalidArnExceptionSchema>

export const InvalidTagExceptionSchema = v.any()

export type InvalidTagException = v.InferOutput<typeof InvalidTagExceptionSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const TagPolicyExceptionSchema = v.any()

export type TagPolicyException = v.InferOutput<typeof TagPolicyExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const DeleteCertificateRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>String that contains the ARN of the ACM certificate to be deleted. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      ),
    ),
  ]),
})

export type DeleteCertificateRequest = v.InferOutput<typeof DeleteCertificateRequestSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const DomainNameStringSchema = v.pipe(
  v.string(),
  v.regex(/^(\*\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/),
  v.minCodePoints(1),
  v.maxCodePoints(253),
)

export type DomainNameString = v.InferOutput<typeof DomainNameStringSchema>

export const DomainListSchema = v.pipe(
  v.array(DomainNameStringSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type DomainList = v.InferOutput<typeof DomainListSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ValidationEmailListSchema = v.array(StringSchema)

export type ValidationEmailList = v.InferOutput<typeof ValidationEmailListSchema>

export const DomainStatusSchema = v.picklist(['PENDING_VALIDATION', 'SUCCESS', 'FAILED'])

export type DomainStatus = v.InferOutput<typeof DomainStatusSchema>

export const RecordTypeSchema = v.literal('CNAME')

export type RecordType = v.InferOutput<typeof RecordTypeSchema>

export const ResourceRecordSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the DNS record to create in your domain. This is supplied by ACM.',
        ),
      ),
    ]),
    Type: v.intersect([
      RecordTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of DNS record. Currently this can be <code>CNAME</code>.'),
      ),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the CNAME record to add to your DNS database. This is supplied by ACM.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains a DNS record value that you can use to validate ownership or control of a domain. This is used by the <a>DescribeCertificate</a> action. ',
  ),
)

export type ResourceRecord = v.InferOutput<typeof ResourceRecordSchema>

export const ValidationMethodSchema = v.picklist(['EMAIL', 'DNS'])

export type ValidationMethod = v.InferOutput<typeof ValidationMethodSchema>

export const DomainValidationSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A fully qualified domain name (FQDN) in the certificate. For example, <code>www.example.com</code> or <code>example.com</code>. ',
        ),
      ),
    ]),
    ValidationEmails: v.optional(
      v.intersect([
        ValidationEmailListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of email addresses that ACM used to send domain validation emails.',
          ),
        ),
      ]),
    ),
    ValidationDomain: v.optional(
      v.intersect([
        DomainNameStringSchema,
        v.pipe(
          v.any(),
          v.description('The domain name that ACM used to send domain validation emails.'),
        ),
      ]),
    ),
    ValidationStatus: v.optional(
      v.intersect([
        DomainStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The validation status of the domain name. This can be one of the following values:</p> <ul> <li> <p> <code>PENDING_VALIDATION</code> </p> </li> <li> <p> <code/>SUCCESS</p> </li> <li> <p> <code/>FAILED</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ResourceRecord: v.optional(
      v.intersect([
        ResourceRecordSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains the CNAME record that you add to your DNS database for domain validation. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">Use DNS to Validate Domain Ownership</a>.</p> <p>Note: The CNAME information that you need does not include the name of your domain. If you include&#x2028; your domain name in the DNS database CNAME record, validation fails.&#x2028; For example, if the name is "_a79865eb4cd1a6ab990a45779b4e0b96.yourdomain.com", only "_a79865eb4cd1a6ab990a45779b4e0b96" must be used.</p>',
          ),
        ),
      ]),
    ),
    ValidationMethod: v.optional(
      v.intersect([
        ValidationMethodSchema,
        v.pipe(v.any(), v.description('Specifies the domain validation method.')),
      ]),
    ),
  }),
  v.description(
    'Contains information about the validation of each domain name in the certificate.',
  ),
)

export type DomainValidation = v.InferOutput<typeof DomainValidationSchema>

export const DomainValidationListSchema = v.pipe(
  v.array(DomainValidationSchema),
  v.minLength(1),
  v.maxLength(1000),
)

export type DomainValidationList = v.InferOutput<typeof DomainValidationListSchema>

export const TStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TStamp = v.InferOutput<typeof TStampSchema>

export const CertificateStatusSchema = v.picklist([
  'PENDING_VALIDATION',
  'ISSUED',
  'INACTIVE',
  'EXPIRED',
  'VALIDATION_TIMED_OUT',
  'REVOKED',
  'FAILED',
])

export type CertificateStatus = v.InferOutput<typeof CertificateStatusSchema>

export const RevocationReasonSchema = v.picklist([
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
])

export type RevocationReason = v.InferOutput<typeof RevocationReasonSchema>

export const KeyAlgorithmSchema = v.picklist([
  'RSA_1024',
  'RSA_2048',
  'RSA_3072',
  'RSA_4096',
  'EC_prime256v1',
  'EC_secp384r1',
  'EC_secp521r1',
])

export type KeyAlgorithm = v.InferOutput<typeof KeyAlgorithmSchema>

export const InUseListSchema = v.array(StringSchema)

export type InUseList = v.InferOutput<typeof InUseListSchema>

export const FailureReasonSchema = v.picklist([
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
])

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const CertificateTypeSchema = v.picklist(['IMPORTED', 'AMAZON_ISSUED', 'PRIVATE'])

export type CertificateType = v.InferOutput<typeof CertificateTypeSchema>

export const RenewalStatusSchema = v.picklist([
  'PENDING_AUTO_RENEWAL',
  'PENDING_VALIDATION',
  'SUCCESS',
  'FAILED',
])

export type RenewalStatus = v.InferOutput<typeof RenewalStatusSchema>

export const RenewalSummarySchema = v.pipe(
  v.object({
    RenewalStatus: v.intersect([
      RenewalStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> of the certificate.',
        ),
      ),
    ]),
    DomainValidationOptions: v.intersect([
      DomainValidationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the validation of each domain name in the certificate, as it pertains to ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a>. This is different from the initial validation that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
        ),
      ),
    ]),
    RenewalStatusReason: v.optional(
      v.intersect([
        FailureReasonSchema,
        v.pipe(v.any(), v.description('The reason that a renewal request was unsuccessful.')),
      ]),
    ),
    UpdatedAt: v.intersect([
      TStampSchema,
      v.pipe(v.any(), v.description('The time at which the renewal summary was last updated.')),
    ]),
  }),
  v.description(
    'Contains information about the status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This structure exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
  ),
)

export type RenewalSummary = v.InferOutput<typeof RenewalSummarySchema>

export const KeyUsageNameSchema = v.picklist([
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
])

export type KeyUsageName = v.InferOutput<typeof KeyUsageNameSchema>

export const KeyUsageSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        KeyUsageNameSchema,
        v.pipe(v.any(), v.description('A string value that contains a Key Usage extension name.')),
      ]),
    }),
  ),
  v.description(
    'The Key Usage X.509 v3 extension defines the purpose of the public key contained in the certificate.',
  ),
)

export type KeyUsage = v.InferOutput<typeof KeyUsageSchema>

export const KeyUsageListSchema = v.array(KeyUsageSchema)

export type KeyUsageList = v.InferOutput<typeof KeyUsageListSchema>

export const ExtendedKeyUsageNameSchema = v.picklist([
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
])

export type ExtendedKeyUsageName = v.InferOutput<typeof ExtendedKeyUsageNameSchema>

export const ExtendedKeyUsageSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ExtendedKeyUsageNameSchema,
        v.pipe(v.any(), v.description('The name of an Extended Key Usage value.')),
      ]),
      OID: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object identifier (OID) for the extension value. OIDs are strings of numbers separated by periods. The following OIDs are defined in RFC 3280 and RFC 5280. </p> <ul> <li> <p> <code>1.3.6.1.5.5.7.3.1 (TLS_WEB_SERVER_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.2 (TLS_WEB_CLIENT_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.3 (CODE_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.4 (EMAIL_PROTECTION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.8 (TIME_STAMPING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.9 (OCSP_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.5 (IPSEC_END_SYSTEM)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.6 (IPSEC_TUNNEL)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.7 (IPSEC_USER)</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The Extended Key Usage X.509 v3 extension defines one or more purposes for which the public key can be used. This is in addition to or in place of the basic purposes specified by the Key Usage extension. ',
  ),
)

export type ExtendedKeyUsage = v.InferOutput<typeof ExtendedKeyUsageSchema>

export const ExtendedKeyUsageListSchema = v.array(ExtendedKeyUsageSchema)

export type ExtendedKeyUsageList = v.InferOutput<typeof ExtendedKeyUsageListSchema>

export const RenewalEligibilitySchema = v.picklist(['ELIGIBLE', 'INELIGIBLE'])

export type RenewalEligibility = v.InferOutput<typeof RenewalEligibilitySchema>

export const CertificateTransparencyLoggingPreferenceSchema = v.picklist(['ENABLED', 'DISABLED'])

export type CertificateTransparencyLoggingPreference = v.InferOutput<
  typeof CertificateTransparencyLoggingPreferenceSchema
>

export const CertificateOptionsSchema = v.pipe(
  v.partial(
    v.object({
      CertificateTransparencyLoggingPreference: v.intersect([
        CertificateTransparencyLoggingPreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can opt out of certificate transparency logging by specifying the <code>DISABLED</code> option. Opt in by specifying <code>ENABLED</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Structure that contains options for your certificate. Currently, you can use this only to specify whether to opt in to or out of certificate transparency logging. Some browsers require that public certificates issued for your domain be recorded in a log. Certificates that are not logged typically generate a browser error. Transparency makes it possible for you to detect SSL/TLS certificates that have been mistakenly or maliciously issued for your domain. For general information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html#concept-transparency">Certificate Transparency Logging</a>. ',
  ),
)

export type CertificateOptions = v.InferOutput<typeof CertificateOptionsSchema>

export const CertificateDetailSchema = v.pipe(
  v.partial(
    v.object({
      CertificateArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the certificate. For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          ),
        ),
      ]),
      DomainName: v.intersect([
        DomainNameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified domain name for the certificate, such as www.example.com or example.com.',
          ),
        ),
      ]),
      SubjectAlternativeNames: v.intersect([
        DomainListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. ',
          ),
        ),
      ]),
      DomainValidationOptions: v.intersect([
        DomainValidationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the initial validation of each domain name that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
          ),
        ),
      ]),
      Serial: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The serial number of the certificate.')),
      ]),
      Subject: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the entity that is associated with the public key contained in the certificate.',
          ),
        ),
      ]),
      Issuer: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the certificate authority that issued and signed the certificate.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time at which the certificate was requested.')),
      ]),
      IssuedAt: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
          ),
        ),
      ]),
      ImportedAt: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. ',
          ),
        ),
      ]),
      Status: v.intersect([
        CertificateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>',
          ),
        ),
      ]),
      RevokedAt: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
          ),
        ),
      ]),
      RevocationReason: v.intersect([
        RevocationReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
          ),
        ),
      ]),
      NotBefore: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time before which the certificate is not valid.')),
      ]),
      NotAfter: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time after which the certificate is not valid.')),
      ]),
      KeyAlgorithm: v.intersect([
        KeyAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description('The algorithm that was used to generate the public-private key pair.'),
        ),
      ]),
      SignatureAlgorithm: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The algorithm that was used to sign the certificate.')),
      ]),
      InUseBy: v.intersect([
        InUseListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of ARNs for the Amazon Web Services resources that are using the certificate. A certificate can be used by multiple Amazon Web Services resources. ',
          ),
        ),
      ]),
      FailureReason: v.intersect([
        FailureReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason the certificate request failed. This value exists only when the certificate status is <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting.html#troubleshooting-failed">Certificate Request Failed</a> in the <i>Certificate Manager User Guide</i>. ',
          ),
        ),
      ]),
      Type: v.intersect([
        CertificateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. ',
          ),
        ),
      ]),
      RenewalSummary: v.intersect([
        RenewalSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
          ),
        ),
      ]),
      KeyUsages: v.intersect([
        KeyUsageListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.',
          ),
        ),
      ]),
      ExtendedKeyUsages: v.intersect([
        ExtendedKeyUsageListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). ',
          ),
        ),
      ]),
      CertificateAuthorityArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that issued the certificate. This has the following format: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>',
          ),
        ),
      ]),
      RenewalEligibility: v.intersect([
        RenewalEligibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.',
          ),
        ),
      ]),
      Options: v.intersect([
        CertificateOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Value that specifies whether to add the certificate to a transparency log. Certificate transparency makes it possible to detect SSL certificates that have been mistakenly or maliciously issued. A browser might respond to certificate that has not been logged by showing an error message. The logs are cryptographically secure. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains metadata about an ACM certificate. This structure is returned in the response to a <a>DescribeCertificate</a> request. ',
  ),
)

export type CertificateDetail = v.InferOutput<typeof CertificateDetailSchema>

export const DescribeCertificateResponseSchema = v.partial(
  v.object({
    Certificate: v.intersect([
      CertificateDetailSchema,
      v.pipe(v.any(), v.description('Metadata about an ACM certificate.')),
    ]),
  }),
)

export type DescribeCertificateResponse = v.InferOutput<typeof DescribeCertificateResponseSchema>

export const DescribeCertificateRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the ACM certificate. The ARN must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      ),
    ),
  ]),
})

export type DescribeCertificateRequest = v.InferOutput<typeof DescribeCertificateRequestSchema>

export const CertificateBodySchema = v.pipe(
  v.string(),
  v.regex(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(32768),
)

export type CertificateBody = v.InferOutput<typeof CertificateBodySchema>

export const CertificateChainSchema = v.pipe(
  v.string(),
  v.regex(
    /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2097152),
)

export type CertificateChain = v.InferOutput<typeof CertificateChainSchema>

export const PrivateKeySchema = v.pipe(
  v.string(),
  v.regex(
    /-{5}BEGIN PRIVATE KEY-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END PRIVATE KEY-{5}(\u000D?\u000A)?/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(524288),
)

export type PrivateKey = v.InferOutput<typeof PrivateKeySchema>

export const ExportCertificateResponseSchema = v.partial(
  v.object({
    Certificate: v.intersect([
      CertificateBodySchema,
      v.pipe(v.any(), v.description('The base64 PEM-encoded certificate.')),
    ]),
    CertificateChain: v.intersect([
      CertificateChainSchema,
      v.pipe(
        v.any(),
        v.description(
          'The base64 PEM-encoded certificate chain. This does not include the certificate that you are exporting.',
        ),
      ),
    ]),
    PrivateKey: v.intersect([
      PrivateKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The encrypted private key associated with the public key in the certificate. The key is output in PKCS #8 format and is base64 PEM-encoded. ',
        ),
      ),
    ]),
  }),
)

export type ExportCertificateResponse = v.InferOutput<typeof ExportCertificateResponseSchema>

export const PassphraseBlobSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(128))

export type PassphraseBlob = v.InferOutput<typeof PassphraseBlobSchema>

export const ExportCertificateRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An Amazon Resource Name (ARN) of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:region:account:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
      ),
    ),
  ]),
  Passphrase: v.intersect([
    PassphraseBlobSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Passphrase to associate with the encrypted exported private key. </p> <note> <p>When creating your passphrase, you can use any ASCII character except #, $, or %.</p> </note> <p>If you want to later decrypt the private key, you must have the passphrase. You can use the following OpenSSL command to decrypt a private key. After entering the command, you are prompted for the passphrase.</p> <p> <code>openssl rsa -in encrypted_key.pem -out decrypted_key.pem</code> </p>',
      ),
    ),
  ]),
})

export type ExportCertificateRequest = v.InferOutput<typeof ExportCertificateRequestSchema>

export const RequestInProgressExceptionSchema = v.any()

export type RequestInProgressException = v.InferOutput<typeof RequestInProgressExceptionSchema>

export const PositiveIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveInteger = v.InferOutput<typeof PositiveIntegerSchema>

export const ExpiryEventsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DaysBeforeExpiry: v.intersect([
        PositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of days prior to certificate expiration when ACM starts generating <code>EventBridge</code> events. ACM sends one event per day per certificate until the certificate expires. By default, accounts receive events starting 45 days before certificate expiration.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Object containing expiration events options associated with an Amazon Web Services account.',
  ),
)

export type ExpiryEventsConfiguration = v.InferOutput<typeof ExpiryEventsConfigurationSchema>

export const GetAccountConfigurationResponseSchema = v.partial(
  v.object({
    ExpiryEvents: v.intersect([
      ExpiryEventsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Expiration events configuration options associated with the Amazon Web Services account.',
        ),
      ),
    ]),
  }),
)

export type GetAccountConfigurationResponse = v.InferOutput<
  typeof GetAccountConfigurationResponseSchema
>

export const GetCertificateResponseSchema = v.partial(
  v.object({
    Certificate: v.intersect([
      CertificateBodySchema,
      v.pipe(
        v.any(),
        v.description('The ACM-issued certificate corresponding to the ARN specified as input.'),
      ),
    ]),
    CertificateChain: v.intersect([
      CertificateChainSchema,
      v.pipe(
        v.any(),
        v.description(
          "Certificates forming the requested certificate's chain of trust. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. ",
        ),
      ),
    ]),
  }),
)

export type GetCertificateResponse = v.InferOutput<typeof GetCertificateResponseSchema>

export const GetCertificateRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>String that contains a certificate ARN in the following format:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      ),
    ),
  ]),
})

export type GetCertificateRequest = v.InferOutput<typeof GetCertificateRequestSchema>

export const ImportCertificateResponseSchema = v.partial(
  v.object({
    CertificateArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the imported certificate.',
        ),
      ),
    ]),
  }),
)

export type ImportCertificateResponse = v.InferOutput<typeof ImportCertificateResponseSchema>

export const CertificateBodyBlobSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(32768),
)

export type CertificateBodyBlob = v.InferOutput<typeof CertificateBodyBlobSchema>

export const PrivateKeyBlobSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5120))

export type PrivateKeyBlob = v.InferOutput<typeof PrivateKeyBlobSchema>

export const CertificateChainBlobSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2097152),
)

export type CertificateChainBlob = v.InferOutput<typeof CertificateChainBlobSchema>

export const ImportCertificateRequestSchema = v.object({
  CertificateArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an imported certificate to replace. To import a new certificate, omit this field. ',
        ),
      ),
    ]),
  ),
  Certificate: v.intersect([
    CertificateBodyBlobSchema,
    v.pipe(v.any(), v.description('The certificate to import.')),
  ]),
  PrivateKey: v.intersect([
    PrivateKeyBlobSchema,
    v.pipe(
      v.any(),
      v.description('The private key that matches the public key in the certificate.'),
    ),
  ]),
  CertificateChain: v.optional(
    v.intersect([
      CertificateChainBlobSchema,
      v.pipe(v.any(), v.description('The PEM encoded certificate chain.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more resource tags to associate with the imported certificate. </p> <p>Note: You cannot apply tags when reimporting a certificate.</p>',
        ),
      ),
    ]),
  ),
})

export type ImportCertificateRequest = v.InferOutput<typeof ImportCertificateRequestSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(10000),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const KeyUsageNamesSchema = v.array(KeyUsageNameSchema)

export type KeyUsageNames = v.InferOutput<typeof KeyUsageNamesSchema>

export const ExtendedKeyUsageNamesSchema = v.array(ExtendedKeyUsageNameSchema)

export type ExtendedKeyUsageNames = v.InferOutput<typeof ExtendedKeyUsageNamesSchema>

export const CertificateSummarySchema = v.pipe(
  v.partial(
    v.object({
      CertificateArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Amazon Resource Name (ARN) of the certificate. This is of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
          ),
        ),
      ]),
      DomainName: v.intersect([
        DomainNameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Fully qualified domain name (FQDN), such as www.example.com or example.com, for the certificate.',
          ),
        ),
      ]),
      SubjectAlternativeNameSummaries: v.intersect([
        DomainListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. </p> <p>When called by <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_ListCertificates.html">ListCertificates</a>, this parameter will only return the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_DescribeCertificate.html">DescribeCertificate</a>.</p>',
          ),
        ),
      ]),
      HasAdditionalSubjectAlternativeNames: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When called by <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_ListCertificates.html">ListCertificates</a>, indicates whether the full list of subject alternative names has been included in the response. If false, the response includes all of the subject alternative names included in the certificate. If true, the response only includes the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_DescribeCertificate.html">DescribeCertificate</a>.',
          ),
        ),
      ]),
      Status: v.intersect([
        CertificateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>',
          ),
        ),
      ]),
      Type: v.intersect([
        CertificateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. ',
          ),
        ),
      ]),
      KeyAlgorithm: v.intersect([
        KeyAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description('The algorithm that was used to generate the public-private key pair.'),
        ),
      ]),
      KeyUsages: v.intersect([
        KeyUsageNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.',
          ),
        ),
      ]),
      ExtendedKeyUsages: v.intersect([
        ExtendedKeyUsageNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). ',
          ),
        ),
      ]),
      InUse: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the certificate is currently in use by any Amazon Web Services resources.',
          ),
        ),
      ]),
      Exported: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the certificate has been exported. This value exists only when the certificate type is <code>PRIVATE</code>.',
          ),
        ),
      ]),
      RenewalEligibility: v.intersect([
        RenewalEligibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.',
          ),
        ),
      ]),
      NotBefore: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time before which the certificate is not valid.')),
      ]),
      NotAfter: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time after which the certificate is not valid.')),
      ]),
      CreatedAt: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time at which the certificate was requested.')),
      ]),
      IssuedAt: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
          ),
        ),
      ]),
      ImportedAt: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. ',
          ),
        ),
      ]),
      RevokedAt: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This structure is returned in the response object of <a>ListCertificates</a> action. ',
  ),
)

export type CertificateSummary = v.InferOutput<typeof CertificateSummarySchema>

export const CertificateSummaryListSchema = v.array(CertificateSummarySchema)

export type CertificateSummaryList = v.InferOutput<typeof CertificateSummaryListSchema>

export const ListCertificatesResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the list is truncated, this value is present and contains the value to use for the <code>NextToken</code> parameter in a subsequent pagination request.',
        ),
      ),
    ]),
    CertificateSummaryList: v.intersect([
      CertificateSummaryListSchema,
      v.pipe(v.any(), v.description('A list of ACM certificates.')),
    ]),
  }),
)

export type ListCertificatesResponse = v.InferOutput<typeof ListCertificatesResponseSchema>

export const CertificateStatusesSchema = v.array(CertificateStatusSchema)

export type CertificateStatuses = v.InferOutput<typeof CertificateStatusesSchema>

export const ExtendedKeyUsageFilterListSchema = v.array(ExtendedKeyUsageNameSchema)

export type ExtendedKeyUsageFilterList = v.InferOutput<typeof ExtendedKeyUsageFilterListSchema>

export const KeyUsageFilterListSchema = v.array(KeyUsageNameSchema)

export type KeyUsageFilterList = v.InferOutput<typeof KeyUsageFilterListSchema>

export const KeyAlgorithmListSchema = v.array(KeyAlgorithmSchema)

export type KeyAlgorithmList = v.InferOutput<typeof KeyAlgorithmListSchema>

export const FiltersSchema = v.pipe(
  v.partial(
    v.object({
      extendedKeyUsage: v.intersect([
        ExtendedKeyUsageFilterListSchema,
        v.pipe(
          v.any(),
          v.description('Specify one or more <a>ExtendedKeyUsage</a> extension values.'),
        ),
      ]),
      keyUsage: v.intersect([
        KeyUsageFilterListSchema,
        v.pipe(v.any(), v.description('Specify one or more <a>KeyUsage</a> extension values.')),
      ]),
      keyTypes: v.intersect([
        KeyAlgorithmListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify one or more algorithms that can be used to generate key pairs.</p> <p>Default filtering returns only <code>RSA_1024</code> and <code>RSA_2048</code> certificates that have at least one domain. To return other certificate types, provide the desired type signatures in a comma-separated list. For example, <code>"keyTypes": ["RSA_2048","RSA_4096"]</code> returns both <code>RSA_2048</code> and <code>RSA_4096</code> certificates.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This structure can be used in the <a>ListCertificates</a> action to filter the output of the certificate list. ',
  ),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const MaxItemsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxItems = v.InferOutput<typeof MaxItemsSchema>

export const SortBySchema = v.literal('CREATED_AT')

export type SortBy = v.InferOutput<typeof SortBySchema>

export const SortOrderSchema = v.picklist(['ASCENDING', 'DESCENDING'])

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const ListCertificatesRequestSchema = v.partial(
  v.object({
    CertificateStatuses: v.intersect([
      CertificateStatusesSchema,
      v.pipe(v.any(), v.description('Filter the certificate list by status value.')),
    ]),
    Includes: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filter the certificate list. For more information, see the <a>Filters</a> structure.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when paginating results and only in a subsequent request after you receive a response with truncated results. Set it to the value of <code>NextToken</code> from the response you just received.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      MaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter when paginating results to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <code>NextToken</code> element is sent in the response. Use this <code>NextToken</code> value in a subsequent request to retrieve additional items.',
        ),
      ),
    ]),
    SortBy: v.intersect([
      SortBySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the field to sort results by. If you specify <code>SortBy</code>, you must also specify <code>SortOrder</code>.',
        ),
      ),
    ]),
    SortOrder: v.intersect([
      SortOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the order of sorted results. If you specify <code>SortOrder</code>, you must also specify <code>SortBy</code>.',
        ),
      ),
    ]),
  }),
)

export type ListCertificatesRequest = v.InferOutput<typeof ListCertificatesRequestSchema>

export const InvalidArgsExceptionSchema = v.any()

export type InvalidArgsException = v.InferOutput<typeof InvalidArgsExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ListTagsForCertificateResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The key-value pairs that define the applied tags.')),
    ]),
  }),
)

export type ListTagsForCertificateResponse = v.InferOutput<
  typeof ListTagsForCertificateResponseSchema
>

export const ListTagsForCertificateRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>String that contains the ARN of the ACM certificate for which you want to list the tags. This must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      ),
    ),
  ]),
})

export type ListTagsForCertificateRequest = v.InferOutput<
  typeof ListTagsForCertificateRequestSchema
>

export const IdempotencyTokenSchema = v.pipe(
  v.string(),
  v.regex(/\w+/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const PutAccountConfigurationRequestSchema = v.object({
  ExpiryEvents: v.optional(
    v.intersect([
      ExpiryEventsConfigurationSchema,
      v.pipe(v.any(), v.description('Specifies expiration events associated with an account.')),
    ]),
  ),
  IdempotencyToken: v.intersect([
    IdempotencyTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Customer-chosen string used to distinguish between calls to <code>PutAccountConfiguration</code>. Idempotency tokens time out after one hour. If you call <code>PutAccountConfiguration</code> multiple times with the same unexpired idempotency token, ACM treats it as the same request and returns the original result. If you change the idempotency token for each call, ACM treats each call as a new request.',
      ),
    ),
  ]),
})

export type PutAccountConfigurationRequest = v.InferOutput<
  typeof PutAccountConfigurationRequestSchema
>

export const RemoveTagsFromCertificateRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>String that contains the ARN of the ACM Certificate with one or more tags that you want to remove. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The key-value pair that defines the tag to remove.')),
  ]),
})

export type RemoveTagsFromCertificateRequest = v.InferOutput<
  typeof RemoveTagsFromCertificateRequestSchema
>

export const RenewCertificateRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>String that contains the ARN of the ACM certificate to be renewed. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      ),
    ),
  ]),
})

export type RenewCertificateRequest = v.InferOutput<typeof RenewCertificateRequestSchema>

export const RequestCertificateResponseSchema = v.partial(
  v.object({
    CertificateArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>String that contains the ARN of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
        ),
      ),
    ]),
  }),
)

export type RequestCertificateResponse = v.InferOutput<typeof RequestCertificateResponseSchema>

export const DomainValidationOptionSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameStringSchema,
      v.pipe(
        v.any(),
        v.description('A fully qualified domain name (FQDN) in the certificate request.'),
      ),
    ]),
    ValidationDomain: v.intersect([
      DomainNameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The domain name that you want ACM to use to send you validation emails. This domain name is the suffix of the email addresses that you want ACM to use. This must be the same as the <code>DomainName</code> value or a superdomain of the <code>DomainName</code> value. For example, if you request a certificate for <code>testing.example.com</code>, you can specify <code>example.com</code> for this value. In that case, ACM sends domain validation emails to the following five addresses:</p> <ul> <li> <p>admin@example.com</p> </li> <li> <p>administrator@example.com</p> </li> <li> <p>hostmaster@example.com</p> </li> <li> <p>postmaster@example.com</p> </li> <li> <p>webmaster@example.com</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains information about the domain names that you want ACM to use to send you emails that enable you to validate domain ownership.',
  ),
)

export type DomainValidationOption = v.InferOutput<typeof DomainValidationOptionSchema>

export const DomainValidationOptionListSchema = v.pipe(
  v.array(DomainValidationOptionSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type DomainValidationOptionList = v.InferOutput<typeof DomainValidationOptionListSchema>

export const PcaArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[\w+=\/,.@-]+:acm-pca:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type PcaArn = v.InferOutput<typeof PcaArnSchema>

export const RequestCertificateRequestSchema = v.object({
  DomainName: v.intersect([
    DomainNameStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Fully qualified domain name (FQDN), such as www.example.com, that you want to secure with an ACM certificate. Use an asterisk (*) to create a wildcard certificate that protects several sites in the same domain. For example, *.example.com protects www.example.com, site.example.com, and images.example.com. </p> <p>In compliance with <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>, the length of the domain name (technically, the Common Name) that you provide cannot exceed 64 octets (characters), including periods. To add a longer domain name, specify it in the Subject Alternative Name field, which supports names up to 253 octets in length. </p>',
      ),
    ),
  ]),
  ValidationMethod: v.optional(
    v.intersect([
      ValidationMethodSchema,
      v.pipe(
        v.any(),
        v.description(
          'The method you want to use if you are requesting a public certificate to validate that you own or control domain. You can <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">validate with DNS</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-email.html">validate with email</a>. We recommend that you use DNS validation. ',
        ),
      ),
    ]),
  ),
  SubjectAlternativeNames: v.optional(
    v.intersect([
      DomainListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Additional FQDNs to be included in the Subject Alternative Name extension of the ACM certificate. For example, add the name www.example.net to a certificate for which the <code>DomainName</code> field is www.example.com if users can reach your site by using either name. The maximum number of domain names that you can add to an ACM certificate is 100. However, the initial quota is 10 domain names. If you need more than 10 names, you must request a quota increase. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html">Quotas</a>.</p> <p> The maximum length of a SAN DNS name is 253 octets. The name is made up of multiple labels separated by periods. No label can be longer than 63 octets. Consider the following examples: </p> <ul> <li> <p> <code>(63 octets).(63 octets).(63 octets).(61 octets)</code> is legal because the total length is 253 octets (63+1+63+1+63+1+61) and no label exceeds 63 octets.</p> </li> <li> <p> <code>(64 octets).(63 octets).(63 octets).(61 octets)</code> is not legal because the total length exceeds 253 octets (64+1+63+1+63+1+61) and the first label exceeds 63 octets.</p> </li> <li> <p> <code>(63 octets).(63 octets).(63 octets).(62 octets)</code> is not legal because the total length of the DNS name (63+1+63+1+63+1+62) exceeds 253 octets.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  IdempotencyToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Customer chosen string that can be used to distinguish between calls to <code>RequestCertificate</code>. Idempotency tokens time out after one hour. Therefore, if you call <code>RequestCertificate</code> multiple times with the same idempotency token within one hour, ACM recognizes that you are requesting only one certificate and will issue only one. If you change the idempotency token for each call, ACM recognizes that you are requesting multiple certificates.',
        ),
      ),
    ]),
  ),
  DomainValidationOptions: v.optional(
    v.intersect([
      DomainValidationOptionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The domain name that you want ACM to use to send you emails so that you can validate domain ownership.',
        ),
      ),
    ]),
  ),
  Options: v.optional(
    v.intersect([
      CertificateOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Currently, you can use this parameter to specify whether to add the certificate to a certificate transparency log. Certificate transparency makes it possible to detect SSL/TLS certificates that have been mistakenly or maliciously issued. Certificates that have not been logged typically produce an error message in a browser. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-bestpractices.html#best-practices-transparency">Opting Out of Certificate Transparency Logging</a>.',
        ),
      ),
    ]),
  ),
  CertificateAuthorityArn: v.optional(
    v.intersect([
      PcaArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that will be used to issue the certificate. If you do not provide an ARN and you are trying to request a private certificate, ACM will attempt to issue a public certificate. For more information about private CAs, see the <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html">Amazon Web Services Private Certificate Authority</a> user guide. The ARN must have the following form: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('One or more resource tags to associate with the certificate.'),
      ),
    ]),
  ),
  KeyAlgorithm: v.optional(
    v.intersect([
      KeyAlgorithmSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the algorithm of the public and private key pair that your certificate uses to encrypt data. RSA is the default key algorithm for ACM certificates. Elliptic Curve Digital Signature Algorithm (ECDSA) keys are smaller, offering security comparable to RSA keys but with greater computing efficiency. However, ECDSA is not supported by all network clients. Some AWS services may require RSA keys, or only support ECDSA keys of a particular size, while others allow the use of either RSA and ECDSA keys to ensure that compatibility is not broken. Check the requirements for the AWS service where you plan to deploy your certificate.</p> <p>Default: RSA_2048</p>',
        ),
      ),
    ]),
  ),
})

export type RequestCertificateRequest = v.InferOutput<typeof RequestCertificateRequestSchema>

export const InvalidDomainValidationOptionsExceptionSchema = v.any()

export type InvalidDomainValidationOptionsException = v.InferOutput<
  typeof InvalidDomainValidationOptionsExceptionSchema
>

export const ResendValidationEmailRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>String that contains the ARN of the requested certificate. The certificate ARN is generated and returned by the <a>RequestCertificate</a> action as soon as the request is made. By default, using this parameter causes email to be sent to all top-level domains you specified in the certificate request. The ARN must be of the form: </p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
      ),
    ),
  ]),
  Domain: v.intersect([
    DomainNameStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The fully qualified domain name (FQDN) of the certificate that needs to be validated.',
      ),
    ),
  ]),
  ValidationDomain: v.intersect([
    DomainNameStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The base validation domain that will act as the suffix of the email addresses that are used to send the emails. This must be the same as the <code>Domain</code> value or a superdomain of the <code>Domain</code> value. For example, if you requested a certificate for <code>site.subdomain.example.com</code> and specify a <b>ValidationDomain</b> of <code>subdomain.example.com</code>, ACM sends email to the domain registrant, technical contact, and administrative contact in WHOIS and the following five addresses:</p> <ul> <li> <p>admin@subdomain.example.com</p> </li> <li> <p>administrator@subdomain.example.com</p> </li> <li> <p>hostmaster@subdomain.example.com</p> </li> <li> <p>postmaster@subdomain.example.com</p> </li> <li> <p>webmaster@subdomain.example.com</p> </li> </ul>',
      ),
    ),
  ]),
})

export type ResendValidationEmailRequest = v.InferOutput<typeof ResendValidationEmailRequestSchema>

export const InvalidStateExceptionSchema = v.any()

export type InvalidStateException = v.InferOutput<typeof InvalidStateExceptionSchema>

export const UpdateCertificateOptionsRequestSchema = v.object({
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>ARN of the requested certificate to update. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:<i>account</i>:certificate/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
  Options: v.intersect([
    CertificateOptionsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Use to update the options for your certificate. Currently, you can specify whether to add your certificate to a transparency log. Certificate transparency makes it possible to detect SSL/TLS certificates that have been mistakenly or maliciously issued. Certificates that have not been logged typically produce an error message in a browser. ',
      ),
    ),
  ]),
})

export type UpdateCertificateOptionsRequest = v.InferOutput<
  typeof UpdateCertificateOptionsRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetCertificateManagerAddTagsToCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.AddTagsToCertificate'),
  }),
  json: AddTagsToCertificateRequestSchema,
})

export const postXAmzTargetCertificateManagerDeleteCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.DeleteCertificate'),
  }),
  json: DeleteCertificateRequestSchema,
})

export const postXAmzTargetCertificateManagerDescribeCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.DescribeCertificate'),
  }),
  json: DescribeCertificateRequestSchema,
  response: DescribeCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerExportCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.ExportCertificate'),
  }),
  json: ExportCertificateRequestSchema,
  response: ExportCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerGetAccountConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.GetAccountConfiguration'),
  }),
  response: GetAccountConfigurationResponseSchema,
})

export const postXAmzTargetCertificateManagerGetCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.GetCertificate'),
  }),
  json: GetCertificateRequestSchema,
  response: GetCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerImportCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.ImportCertificate'),
  }),
  json: ImportCertificateRequestSchema,
  response: ImportCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerListCertificatesHandler = defineHandler({
  query: v.partial(v.object({ MaxItems: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.ListCertificates'),
  }),
  json: ListCertificatesRequestSchema,
  response: ListCertificatesResponseSchema,
})

export const postXAmzTargetCertificateManagerListTagsForCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.ListTagsForCertificate'),
  }),
  json: ListTagsForCertificateRequestSchema,
  response: ListTagsForCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerPutAccountConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.PutAccountConfiguration'),
  }),
  json: PutAccountConfigurationRequestSchema,
})

export const postXAmzTargetCertificateManagerRemoveTagsFromCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.RemoveTagsFromCertificate'),
  }),
  json: RemoveTagsFromCertificateRequestSchema,
})

export const postXAmzTargetCertificateManagerRenewCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.RenewCertificate'),
  }),
  json: RenewCertificateRequestSchema,
})

export const postXAmzTargetCertificateManagerRequestCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.RequestCertificate'),
  }),
  json: RequestCertificateRequestSchema,
  response: RequestCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerResendValidationEmailHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.ResendValidationEmail'),
  }),
  json: ResendValidationEmailRequestSchema,
})

export const postXAmzTargetCertificateManagerUpdateCertificateOptionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CertificateManager.UpdateCertificateOptions'),
  }),
  json: UpdateCertificateOptionsRequestSchema,
})
