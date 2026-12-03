import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArnSchema = z
  .string()
  .regex(/arn:[\w+=\/,.@-]+:acm:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*/)
  .min(20)
  .max(2048)

export type Arn = z.infer<typeof ArnSchema>

export const TagKeySchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' }))
      .exactOptional(),
  })
  .meta({
    description: 'A key-value pair that identifies or specifies metadata about an ACM resource.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const AddTagsToCertificateRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>String that contains the ARN of the ACM certificate to which the tag is to be applied. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({ description: 'The key-value pair that defines the tag. The tag value is optional.' }),
  ),
})

export type AddTagsToCertificateRequest = z.infer<typeof AddTagsToCertificateRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidArnExceptionSchema = z.any()

export type InvalidArnException = z.infer<typeof InvalidArnExceptionSchema>

export const InvalidTagExceptionSchema = z.any()

export type InvalidTagException = z.infer<typeof InvalidTagExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const TagPolicyExceptionSchema = z.any()

export type TagPolicyException = z.infer<typeof TagPolicyExceptionSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const DeleteCertificateRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>String that contains the ARN of the ACM certificate to be deleted. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
  ),
})

export type DeleteCertificateRequest = z.infer<typeof DeleteCertificateRequestSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const DomainNameStringSchema = z
  .string()
  .regex(/^(\*\.)?(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/)
  .min(1)
  .max(253)

export type DomainNameString = z.infer<typeof DomainNameStringSchema>

export const DomainListSchema = z.array(DomainNameStringSchema).min(1).max(100)

export type DomainList = z.infer<typeof DomainListSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ValidationEmailListSchema = z.array(StringSchema)

export type ValidationEmailList = z.infer<typeof ValidationEmailListSchema>

export const DomainStatusSchema = z.enum(['PENDING_VALIDATION', 'SUCCESS', 'FAILED'])

export type DomainStatus = z.infer<typeof DomainStatusSchema>

export const RecordTypeSchema = z.literal('CNAME')

export type RecordType = z.infer<typeof RecordTypeSchema>

export const ResourceRecordSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the DNS record to create in your domain. This is supplied by ACM.',
        }),
    ),
    Type: z.intersection(
      RecordTypeSchema,
      z
        .any()
        .meta({ description: 'The type of DNS record. Currently this can be <code>CNAME</code>.' }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The value of the CNAME record to add to your DNS database. This is supplied by ACM.',
        }),
    ),
  })
  .meta({
    description:
      'Contains a DNS record value that you can use to validate ownership or control of a domain. This is used by the <a>DescribeCertificate</a> action. ',
  })

export type ResourceRecord = z.infer<typeof ResourceRecordSchema>

export const ValidationMethodSchema = z.enum(['EMAIL', 'DNS'])

export type ValidationMethod = z.infer<typeof ValidationMethodSchema>

export const DomainValidationSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameStringSchema,
      z
        .any()
        .meta({
          description:
            'A fully qualified domain name (FQDN) in the certificate. For example, <code>www.example.com</code> or <code>example.com</code>. ',
        }),
    ),
    ValidationEmails: z
      .intersection(
        ValidationEmailListSchema,
        z
          .any()
          .meta({
            description:
              'A list of email addresses that ACM used to send domain validation emails.',
          }),
      )
      .exactOptional(),
    ValidationDomain: z
      .intersection(
        DomainNameStringSchema,
        z
          .any()
          .meta({ description: 'The domain name that ACM used to send domain validation emails.' }),
      )
      .exactOptional(),
    ValidationStatus: z
      .intersection(
        DomainStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The validation status of the domain name. This can be one of the following values:</p> <ul> <li> <p> <code>PENDING_VALIDATION</code> </p> </li> <li> <p> <code/>SUCCESS</p> </li> <li> <p> <code/>FAILED</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResourceRecord: z
      .intersection(
        ResourceRecordSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains the CNAME record that you add to your DNS database for domain validation. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">Use DNS to Validate Domain Ownership</a>.</p> <p>Note: The CNAME information that you need does not include the name of your domain. If you include&#x2028; your domain name in the DNS database CNAME record, validation fails.&#x2028; For example, if the name is "_a79865eb4cd1a6ab990a45779b4e0b96.yourdomain.com", only "_a79865eb4cd1a6ab990a45779b4e0b96" must be used.</p>',
          }),
      )
      .exactOptional(),
    ValidationMethod: z
      .intersection(
        ValidationMethodSchema,
        z.any().meta({ description: 'Specifies the domain validation method.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the validation of each domain name in the certificate.',
  })

export type DomainValidation = z.infer<typeof DomainValidationSchema>

export const DomainValidationListSchema = z.array(DomainValidationSchema).min(1).max(1000)

export type DomainValidationList = z.infer<typeof DomainValidationListSchema>

export const TStampSchema = z.iso.datetime({ offset: true })

export type TStamp = z.infer<typeof TStampSchema>

export const CertificateStatusSchema = z.enum([
  'PENDING_VALIDATION',
  'ISSUED',
  'INACTIVE',
  'EXPIRED',
  'VALIDATION_TIMED_OUT',
  'REVOKED',
  'FAILED',
])

export type CertificateStatus = z.infer<typeof CertificateStatusSchema>

export const RevocationReasonSchema = z.enum([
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

export type RevocationReason = z.infer<typeof RevocationReasonSchema>

export const KeyAlgorithmSchema = z.enum([
  'RSA_1024',
  'RSA_2048',
  'RSA_3072',
  'RSA_4096',
  'EC_prime256v1',
  'EC_secp384r1',
  'EC_secp521r1',
])

export type KeyAlgorithm = z.infer<typeof KeyAlgorithmSchema>

export const InUseListSchema = z.array(StringSchema)

export type InUseList = z.infer<typeof InUseListSchema>

export const FailureReasonSchema = z.enum([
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

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const CertificateTypeSchema = z.enum(['IMPORTED', 'AMAZON_ISSUED', 'PRIVATE'])

export type CertificateType = z.infer<typeof CertificateTypeSchema>

export const RenewalStatusSchema = z.enum([
  'PENDING_AUTO_RENEWAL',
  'PENDING_VALIDATION',
  'SUCCESS',
  'FAILED',
])

export type RenewalStatus = z.infer<typeof RenewalStatusSchema>

export const RenewalSummarySchema = z
  .object({
    RenewalStatus: z.intersection(
      RenewalStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> of the certificate.',
        }),
    ),
    DomainValidationOptions: z.intersection(
      DomainValidationListSchema,
      z
        .any()
        .meta({
          description:
            'Contains information about the validation of each domain name in the certificate, as it pertains to ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a>. This is different from the initial validation that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
        }),
    ),
    RenewalStatusReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'The reason that a renewal request was unsuccessful.' }),
      )
      .exactOptional(),
    UpdatedAt: z.intersection(
      TStampSchema,
      z.any().meta({ description: 'The time at which the renewal summary was last updated.' }),
    ),
  })
  .meta({
    description:
      'Contains information about the status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This structure exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
  })

export type RenewalSummary = z.infer<typeof RenewalSummarySchema>

export const KeyUsageNameSchema = z.enum([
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

export type KeyUsageName = z.infer<typeof KeyUsageNameSchema>

export const KeyUsageSchema = z
  .object({
    Name: z
      .intersection(
        KeyUsageNameSchema,
        z.any().meta({ description: 'A string value that contains a Key Usage extension name.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Key Usage X.509 v3 extension defines the purpose of the public key contained in the certificate.',
  })

export type KeyUsage = z.infer<typeof KeyUsageSchema>

export const KeyUsageListSchema = z.array(KeyUsageSchema)

export type KeyUsageList = z.infer<typeof KeyUsageListSchema>

export const ExtendedKeyUsageNameSchema = z.enum([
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

export type ExtendedKeyUsageName = z.infer<typeof ExtendedKeyUsageNameSchema>

export const ExtendedKeyUsageSchema = z
  .object({
    Name: z
      .intersection(
        ExtendedKeyUsageNameSchema,
        z.any().meta({ description: 'The name of an Extended Key Usage value.' }),
      )
      .exactOptional(),
    OID: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object identifier (OID) for the extension value. OIDs are strings of numbers separated by periods. The following OIDs are defined in RFC 3280 and RFC 5280. </p> <ul> <li> <p> <code>1.3.6.1.5.5.7.3.1 (TLS_WEB_SERVER_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.2 (TLS_WEB_CLIENT_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.3 (CODE_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.4 (EMAIL_PROTECTION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.8 (TIME_STAMPING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.9 (OCSP_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.5 (IPSEC_END_SYSTEM)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.6 (IPSEC_TUNNEL)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.7 (IPSEC_USER)</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Extended Key Usage X.509 v3 extension defines one or more purposes for which the public key can be used. This is in addition to or in place of the basic purposes specified by the Key Usage extension. ',
  })

export type ExtendedKeyUsage = z.infer<typeof ExtendedKeyUsageSchema>

export const ExtendedKeyUsageListSchema = z.array(ExtendedKeyUsageSchema)

export type ExtendedKeyUsageList = z.infer<typeof ExtendedKeyUsageListSchema>

export const RenewalEligibilitySchema = z.enum(['ELIGIBLE', 'INELIGIBLE'])

export type RenewalEligibility = z.infer<typeof RenewalEligibilitySchema>

export const CertificateTransparencyLoggingPreferenceSchema = z.enum(['ENABLED', 'DISABLED'])

export type CertificateTransparencyLoggingPreference = z.infer<
  typeof CertificateTransparencyLoggingPreferenceSchema
>

export const CertificateOptionsSchema = z
  .object({
    CertificateTransparencyLoggingPreference: z
      .intersection(
        CertificateTransparencyLoggingPreferenceSchema,
        z
          .any()
          .meta({
            description:
              'You can opt out of certificate transparency logging by specifying the <code>DISABLED</code> option. Opt in by specifying <code>ENABLED</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Structure that contains options for your certificate. Currently, you can use this only to specify whether to opt in to or out of certificate transparency logging. Some browsers require that public certificates issued for your domain be recorded in a log. Certificates that are not logged typically generate a browser error. Transparency makes it possible for you to detect SSL/TLS certificates that have been mistakenly or maliciously issued for your domain. For general information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html#concept-transparency">Certificate Transparency Logging</a>. ',
  })

export type CertificateOptions = z.infer<typeof CertificateOptionsSchema>

export const CertificateDetailSchema = z
  .object({
    CertificateArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the certificate. For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
          }),
      )
      .exactOptional(),
    DomainName: z
      .intersection(
        DomainNameStringSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified domain name for the certificate, such as www.example.com or example.com.',
          }),
      )
      .exactOptional(),
    SubjectAlternativeNames: z
      .intersection(
        DomainListSchema,
        z
          .any()
          .meta({
            description:
              'One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. ',
          }),
      )
      .exactOptional(),
    DomainValidationOptions: z
      .intersection(
        DomainValidationListSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the initial validation of each domain name that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
          }),
      )
      .exactOptional(),
    Serial: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The serial number of the certificate.' }),
      )
      .exactOptional(),
    Subject: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the entity that is associated with the public key contained in the certificate.',
          }),
      )
      .exactOptional(),
    Issuer: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the certificate authority that issued and signed the certificate.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time at which the certificate was requested.' }),
      )
      .exactOptional(),
    IssuedAt: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
          }),
      )
      .exactOptional(),
    ImportedAt: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CertificateStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>',
          }),
      )
      .exactOptional(),
    RevokedAt: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
          }),
      )
      .exactOptional(),
    RevocationReason: z
      .intersection(
        RevocationReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
          }),
      )
      .exactOptional(),
    NotBefore: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time before which the certificate is not valid.' }),
      )
      .exactOptional(),
    NotAfter: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time after which the certificate is not valid.' }),
      )
      .exactOptional(),
    KeyAlgorithm: z
      .intersection(
        KeyAlgorithmSchema,
        z
          .any()
          .meta({
            description: 'The algorithm that was used to generate the public-private key pair.',
          }),
      )
      .exactOptional(),
    SignatureAlgorithm: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The algorithm that was used to sign the certificate.' }),
      )
      .exactOptional(),
    InUseBy: z
      .intersection(
        InUseListSchema,
        z
          .any()
          .meta({
            description:
              'A list of ARNs for the Amazon Web Services resources that are using the certificate. A certificate can be used by multiple Amazon Web Services resources. ',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason the certificate request failed. This value exists only when the certificate status is <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting.html#troubleshooting-failed">Certificate Request Failed</a> in the <i>Certificate Manager User Guide</i>. ',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        CertificateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. ',
          }),
      )
      .exactOptional(),
    RenewalSummary: z
      .intersection(
        RenewalSummarySchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the status of ACM\'s <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.',
          }),
      )
      .exactOptional(),
    KeyUsages: z
      .intersection(
        KeyUsageListSchema,
        z
          .any()
          .meta({
            description:
              'A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.',
          }),
      )
      .exactOptional(),
    ExtendedKeyUsages: z
      .intersection(
        ExtendedKeyUsageListSchema,
        z
          .any()
          .meta({
            description:
              'Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). ',
          }),
      )
      .exactOptional(),
    CertificateAuthorityArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that issued the certificate. This has the following format: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>',
          }),
      )
      .exactOptional(),
    RenewalEligibility: z
      .intersection(
        RenewalEligibilitySchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.',
          }),
      )
      .exactOptional(),
    Options: z
      .intersection(
        CertificateOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Value that specifies whether to add the certificate to a transparency log. Certificate transparency makes it possible to detect SSL certificates that have been mistakenly or maliciously issued. A browser might respond to certificate that has not been logged by showing an error message. The logs are cryptographically secure. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata about an ACM certificate. This structure is returned in the response to a <a>DescribeCertificate</a> request. ',
  })

export type CertificateDetail = z.infer<typeof CertificateDetailSchema>

export const DescribeCertificateResponseSchema = z.object({
  Certificate: z
    .intersection(
      CertificateDetailSchema,
      z.any().meta({ description: 'Metadata about an ACM certificate.' }),
    )
    .exactOptional(),
})

export type DescribeCertificateResponse = z.infer<typeof DescribeCertificateResponseSchema>

export const DescribeCertificateRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the ACM certificate. The ARN must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
  ),
})

export type DescribeCertificateRequest = z.infer<typeof DescribeCertificateRequestSchema>

export const CertificateBodySchema = z
  .string()
  .regex(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .min(1)
  .max(32768)

export type CertificateBody = z.infer<typeof CertificateBodySchema>

export const CertificateChainSchema = z
  .string()
  .regex(
    /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .min(1)
  .max(2097152)

export type CertificateChain = z.infer<typeof CertificateChainSchema>

export const PrivateKeySchema = z
  .string()
  .regex(
    /-{5}BEGIN PRIVATE KEY-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END PRIVATE KEY-{5}(\u000D?\u000A)?/,
  )
  .min(1)
  .max(524288)

export type PrivateKey = z.infer<typeof PrivateKeySchema>

export const ExportCertificateResponseSchema = z.object({
  Certificate: z
    .intersection(
      CertificateBodySchema,
      z.any().meta({ description: 'The base64 PEM-encoded certificate.' }),
    )
    .exactOptional(),
  CertificateChain: z
    .intersection(
      CertificateChainSchema,
      z
        .any()
        .meta({
          description:
            'The base64 PEM-encoded certificate chain. This does not include the certificate that you are exporting.',
        }),
    )
    .exactOptional(),
  PrivateKey: z
    .intersection(
      PrivateKeySchema,
      z
        .any()
        .meta({
          description:
            'The encrypted private key associated with the public key in the certificate. The key is output in PKCS #8 format and is base64 PEM-encoded. ',
        }),
    )
    .exactOptional(),
})

export type ExportCertificateResponse = z.infer<typeof ExportCertificateResponseSchema>

export const PassphraseBlobSchema = z.string().min(4).max(128)

export type PassphraseBlob = z.infer<typeof PassphraseBlobSchema>

export const ExportCertificateRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>An Amazon Resource Name (ARN) of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:region:account:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
      }),
  ),
  Passphrase: z.intersection(
    PassphraseBlobSchema,
    z
      .any()
      .meta({
        description:
          '<p>Passphrase to associate with the encrypted exported private key. </p> <note> <p>When creating your passphrase, you can use any ASCII character except #, $, or %.</p> </note> <p>If you want to later decrypt the private key, you must have the passphrase. You can use the following OpenSSL command to decrypt a private key. After entering the command, you are prompted for the passphrase.</p> <p> <code>openssl rsa -in encrypted_key.pem -out decrypted_key.pem</code> </p>',
      }),
  ),
})

export type ExportCertificateRequest = z.infer<typeof ExportCertificateRequestSchema>

export const RequestInProgressExceptionSchema = z.any()

export type RequestInProgressException = z.infer<typeof RequestInProgressExceptionSchema>

export const PositiveIntegerSchema = z.int().min(1)

export type PositiveInteger = z.infer<typeof PositiveIntegerSchema>

export const ExpiryEventsConfigurationSchema = z
  .object({
    DaysBeforeExpiry: z
      .intersection(
        PositiveIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days prior to certificate expiration when ACM starts generating <code>EventBridge</code> events. ACM sends one event per day per certificate until the certificate expires. By default, accounts receive events starting 45 days before certificate expiration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Object containing expiration events options associated with an Amazon Web Services account.',
  })

export type ExpiryEventsConfiguration = z.infer<typeof ExpiryEventsConfigurationSchema>

export const GetAccountConfigurationResponseSchema = z.object({
  ExpiryEvents: z
    .intersection(
      ExpiryEventsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Expiration events configuration options associated with the Amazon Web Services account.',
        }),
    )
    .exactOptional(),
})

export type GetAccountConfigurationResponse = z.infer<typeof GetAccountConfigurationResponseSchema>

export const GetCertificateResponseSchema = z.object({
  Certificate: z
    .intersection(
      CertificateBodySchema,
      z
        .any()
        .meta({
          description: 'The ACM-issued certificate corresponding to the ARN specified as input.',
        }),
    )
    .exactOptional(),
  CertificateChain: z
    .intersection(
      CertificateChainSchema,
      z
        .any()
        .meta({
          description:
            "Certificates forming the requested certificate's chain of trust. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. ",
        }),
    )
    .exactOptional(),
})

export type GetCertificateResponse = z.infer<typeof GetCertificateResponseSchema>

export const GetCertificateRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>String that contains a certificate ARN in the following format:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
  ),
})

export type GetCertificateRequest = z.infer<typeof GetCertificateRequestSchema>

export const ImportCertificateResponseSchema = z.object({
  CertificateArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the imported certificate.',
        }),
    )
    .exactOptional(),
})

export type ImportCertificateResponse = z.infer<typeof ImportCertificateResponseSchema>

export const CertificateBodyBlobSchema = z.string().min(1).max(32768)

export type CertificateBodyBlob = z.infer<typeof CertificateBodyBlobSchema>

export const PrivateKeyBlobSchema = z.string().min(1).max(5120)

export type PrivateKeyBlob = z.infer<typeof PrivateKeyBlobSchema>

export const CertificateChainBlobSchema = z.string().min(1).max(2097152)

export type CertificateChainBlob = z.infer<typeof CertificateChainBlobSchema>

export const ImportCertificateRequestSchema = z.object({
  CertificateArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an imported certificate to replace. To import a new certificate, omit this field. ',
        }),
    )
    .exactOptional(),
  Certificate: z.intersection(
    CertificateBodyBlobSchema,
    z.any().meta({ description: 'The certificate to import.' }),
  ),
  PrivateKey: z.intersection(
    PrivateKeyBlobSchema,
    z
      .any()
      .meta({ description: 'The private key that matches the public key in the certificate.' }),
  ),
  CertificateChain: z
    .intersection(
      CertificateChainBlobSchema,
      z.any().meta({ description: 'The PEM encoded certificate chain.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>One or more resource tags to associate with the imported certificate. </p> <p>Note: You cannot apply tags when reimporting a certificate.</p>',
        }),
    )
    .exactOptional(),
})

export type ImportCertificateRequest = z.infer<typeof ImportCertificateRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .min(1)
  .max(10000)

export type NextToken = z.infer<typeof NextTokenSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const KeyUsageNamesSchema = z.array(KeyUsageNameSchema)

export type KeyUsageNames = z.infer<typeof KeyUsageNamesSchema>

export const ExtendedKeyUsageNamesSchema = z.array(ExtendedKeyUsageNameSchema)

export type ExtendedKeyUsageNames = z.infer<typeof ExtendedKeyUsageNamesSchema>

export const CertificateSummarySchema = z
  .object({
    CertificateArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>Amazon Resource Name (ARN) of the certificate. This is of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
          }),
      )
      .exactOptional(),
    DomainName: z
      .intersection(
        DomainNameStringSchema,
        z
          .any()
          .meta({
            description:
              'Fully qualified domain name (FQDN), such as www.example.com or example.com, for the certificate.',
          }),
      )
      .exactOptional(),
    SubjectAlternativeNameSummaries: z
      .intersection(
        DomainListSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. </p> <p>When called by <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_ListCertificates.html">ListCertificates</a>, this parameter will only return the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_DescribeCertificate.html">DescribeCertificate</a>.</p>',
          }),
      )
      .exactOptional(),
    HasAdditionalSubjectAlternativeNames: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'When called by <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_ListCertificates.html">ListCertificates</a>, indicates whether the full list of subject alternative names has been included in the response. If false, the response includes all of the subject alternative names included in the certificate. If true, the response only includes the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latestAPIReference/API_DescribeCertificate.html">DescribeCertificate</a>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CertificateStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        CertificateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. ',
          }),
      )
      .exactOptional(),
    KeyAlgorithm: z
      .intersection(
        KeyAlgorithmSchema,
        z
          .any()
          .meta({
            description: 'The algorithm that was used to generate the public-private key pair.',
          }),
      )
      .exactOptional(),
    KeyUsages: z
      .intersection(
        KeyUsageNamesSchema,
        z
          .any()
          .meta({
            description:
              'A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.',
          }),
      )
      .exactOptional(),
    ExtendedKeyUsages: z
      .intersection(
        ExtendedKeyUsageNamesSchema,
        z
          .any()
          .meta({
            description:
              'Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). ',
          }),
      )
      .exactOptional(),
    InUse: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the certificate is currently in use by any Amazon Web Services resources.',
          }),
      )
      .exactOptional(),
    Exported: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the certificate has been exported. This value exists only when the certificate type is <code>PRIVATE</code>.',
          }),
      )
      .exactOptional(),
    RenewalEligibility: z
      .intersection(
        RenewalEligibilitySchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.',
          }),
      )
      .exactOptional(),
    NotBefore: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time before which the certificate is not valid.' }),
      )
      .exactOptional(),
    NotAfter: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time after which the certificate is not valid.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time at which the certificate was requested.' }),
      )
      .exactOptional(),
    IssuedAt: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. ',
          }),
      )
      .exactOptional(),
    ImportedAt: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. ',
          }),
      )
      .exactOptional(),
    RevokedAt: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure is returned in the response object of <a>ListCertificates</a> action. ',
  })

export type CertificateSummary = z.infer<typeof CertificateSummarySchema>

export const CertificateSummaryListSchema = z.array(CertificateSummarySchema)

export type CertificateSummaryList = z.infer<typeof CertificateSummaryListSchema>

export const ListCertificatesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When the list is truncated, this value is present and contains the value to use for the <code>NextToken</code> parameter in a subsequent pagination request.',
        }),
    )
    .exactOptional(),
  CertificateSummaryList: z
    .intersection(
      CertificateSummaryListSchema,
      z.any().meta({ description: 'A list of ACM certificates.' }),
    )
    .exactOptional(),
})

export type ListCertificatesResponse = z.infer<typeof ListCertificatesResponseSchema>

export const CertificateStatusesSchema = z.array(CertificateStatusSchema)

export type CertificateStatuses = z.infer<typeof CertificateStatusesSchema>

export const ExtendedKeyUsageFilterListSchema = z.array(ExtendedKeyUsageNameSchema)

export type ExtendedKeyUsageFilterList = z.infer<typeof ExtendedKeyUsageFilterListSchema>

export const KeyUsageFilterListSchema = z.array(KeyUsageNameSchema)

export type KeyUsageFilterList = z.infer<typeof KeyUsageFilterListSchema>

export const KeyAlgorithmListSchema = z.array(KeyAlgorithmSchema)

export type KeyAlgorithmList = z.infer<typeof KeyAlgorithmListSchema>

export const FiltersSchema = z
  .object({
    extendedKeyUsage: z
      .intersection(
        ExtendedKeyUsageFilterListSchema,
        z
          .any()
          .meta({ description: 'Specify one or more <a>ExtendedKeyUsage</a> extension values.' }),
      )
      .exactOptional(),
    keyUsage: z
      .intersection(
        KeyUsageFilterListSchema,
        z.any().meta({ description: 'Specify one or more <a>KeyUsage</a> extension values.' }),
      )
      .exactOptional(),
    keyTypes: z
      .intersection(
        KeyAlgorithmListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify one or more algorithms that can be used to generate key pairs.</p> <p>Default filtering returns only <code>RSA_1024</code> and <code>RSA_2048</code> certificates that have at least one domain. To return other certificate types, provide the desired type signatures in a comma-separated list. For example, <code>"keyTypes": ["RSA_2048","RSA_4096"]</code> returns both <code>RSA_2048</code> and <code>RSA_4096</code> certificates.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure can be used in the <a>ListCertificates</a> action to filter the output of the certificate list. ',
  })

export type Filters = z.infer<typeof FiltersSchema>

export const MaxItemsSchema = z.int().min(1).max(1000)

export type MaxItems = z.infer<typeof MaxItemsSchema>

export const SortBySchema = z.literal('CREATED_AT')

export type SortBy = z.infer<typeof SortBySchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const ListCertificatesRequestSchema = z.object({
  CertificateStatuses: z
    .intersection(
      CertificateStatusesSchema,
      z.any().meta({ description: 'Filter the certificate list by status value.' }),
    )
    .exactOptional(),
  Includes: z
    .intersection(
      FiltersSchema,
      z
        .any()
        .meta({
          description:
            'Filter the certificate list. For more information, see the <a>Filters</a> structure.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when paginating results and only in a subsequent request after you receive a response with truncated results. Set it to the value of <code>NextToken</code> from the response you just received.',
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      MaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter when paginating results to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <code>NextToken</code> element is sent in the response. Use this <code>NextToken</code> value in a subsequent request to retrieve additional items.',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      SortBySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the field to sort results by. If you specify <code>SortBy</code>, you must also specify <code>SortOrder</code>.',
        }),
    )
    .exactOptional(),
  SortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the order of sorted results. If you specify <code>SortOrder</code>, you must also specify <code>SortBy</code>.',
        }),
    )
    .exactOptional(),
})

export type ListCertificatesRequest = z.infer<typeof ListCertificatesRequestSchema>

export const InvalidArgsExceptionSchema = z.any()

export type InvalidArgsException = z.infer<typeof InvalidArgsExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ListTagsForCertificateResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The key-value pairs that define the applied tags.' }),
    )
    .exactOptional(),
})

export type ListTagsForCertificateResponse = z.infer<typeof ListTagsForCertificateResponseSchema>

export const ListTagsForCertificateRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>String that contains the ARN of the ACM certificate for which you want to list the tags. This must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
  ),
})

export type ListTagsForCertificateRequest = z.infer<typeof ListTagsForCertificateRequestSchema>

export const IdempotencyTokenSchema = z.string().regex(/\w+/).min(1).max(32)

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const PutAccountConfigurationRequestSchema = z.object({
  ExpiryEvents: z
    .intersection(
      ExpiryEventsConfigurationSchema,
      z.any().meta({ description: 'Specifies expiration events associated with an account.' }),
    )
    .exactOptional(),
  IdempotencyToken: z.intersection(
    IdempotencyTokenSchema,
    z
      .any()
      .meta({
        description:
          'Customer-chosen string used to distinguish between calls to <code>PutAccountConfiguration</code>. Idempotency tokens time out after one hour. If you call <code>PutAccountConfiguration</code> multiple times with the same unexpired idempotency token, ACM treats it as the same request and returns the original result. If you change the idempotency token for each call, ACM treats each call as a new request.',
      }),
  ),
})

export type PutAccountConfigurationRequest = z.infer<typeof PutAccountConfigurationRequestSchema>

export const RemoveTagsFromCertificateRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>String that contains the ARN of the ACM Certificate with one or more tags that you want to remove. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The key-value pair that defines the tag to remove.' }),
  ),
})

export type RemoveTagsFromCertificateRequest = z.infer<
  typeof RemoveTagsFromCertificateRequestSchema
>

export const RenewCertificateRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>String that contains the ARN of the ACM certificate to be renewed. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>',
      }),
  ),
})

export type RenewCertificateRequest = z.infer<typeof RenewCertificateRequestSchema>

export const RequestCertificateResponseSchema = z.object({
  CertificateArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>String that contains the ARN of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
    )
    .exactOptional(),
})

export type RequestCertificateResponse = z.infer<typeof RequestCertificateResponseSchema>

export const DomainValidationOptionSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameStringSchema,
      z
        .any()
        .meta({ description: 'A fully qualified domain name (FQDN) in the certificate request.' }),
    ),
    ValidationDomain: z.intersection(
      DomainNameStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The domain name that you want ACM to use to send you validation emails. This domain name is the suffix of the email addresses that you want ACM to use. This must be the same as the <code>DomainName</code> value or a superdomain of the <code>DomainName</code> value. For example, if you request a certificate for <code>testing.example.com</code>, you can specify <code>example.com</code> for this value. In that case, ACM sends domain validation emails to the following five addresses:</p> <ul> <li> <p>admin@example.com</p> </li> <li> <p>administrator@example.com</p> </li> <li> <p>hostmaster@example.com</p> </li> <li> <p>postmaster@example.com</p> </li> <li> <p>webmaster@example.com</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'Contains information about the domain names that you want ACM to use to send you emails that enable you to validate domain ownership.',
  })

export type DomainValidationOption = z.infer<typeof DomainValidationOptionSchema>

export const DomainValidationOptionListSchema = z
  .array(DomainValidationOptionSchema)
  .min(1)
  .max(100)

export type DomainValidationOptionList = z.infer<typeof DomainValidationOptionListSchema>

export const PcaArnSchema = z
  .string()
  .regex(/arn:[\w+=\/,.@-]+:acm-pca:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*/)
  .min(20)
  .max(2048)

export type PcaArn = z.infer<typeof PcaArnSchema>

export const RequestCertificateRequestSchema = z.object({
  DomainName: z.intersection(
    DomainNameStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>Fully qualified domain name (FQDN), such as www.example.com, that you want to secure with an ACM certificate. Use an asterisk (*) to create a wildcard certificate that protects several sites in the same domain. For example, *.example.com protects www.example.com, site.example.com, and images.example.com. </p> <p>In compliance with <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>, the length of the domain name (technically, the Common Name) that you provide cannot exceed 64 octets (characters), including periods. To add a longer domain name, specify it in the Subject Alternative Name field, which supports names up to 253 octets in length. </p>',
      }),
  ),
  ValidationMethod: z
    .intersection(
      ValidationMethodSchema,
      z
        .any()
        .meta({
          description:
            'The method you want to use if you are requesting a public certificate to validate that you own or control domain. You can <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">validate with DNS</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-email.html">validate with email</a>. We recommend that you use DNS validation. ',
        }),
    )
    .exactOptional(),
  SubjectAlternativeNames: z
    .intersection(
      DomainListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Additional FQDNs to be included in the Subject Alternative Name extension of the ACM certificate. For example, add the name www.example.net to a certificate for which the <code>DomainName</code> field is www.example.com if users can reach your site by using either name. The maximum number of domain names that you can add to an ACM certificate is 100. However, the initial quota is 10 domain names. If you need more than 10 names, you must request a quota increase. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html">Quotas</a>.</p> <p> The maximum length of a SAN DNS name is 253 octets. The name is made up of multiple labels separated by periods. No label can be longer than 63 octets. Consider the following examples: </p> <ul> <li> <p> <code>(63 octets).(63 octets).(63 octets).(61 octets)</code> is legal because the total length is 253 octets (63+1+63+1+63+1+61) and no label exceeds 63 octets.</p> </li> <li> <p> <code>(64 octets).(63 octets).(63 octets).(61 octets)</code> is not legal because the total length exceeds 253 octets (64+1+63+1+63+1+61) and the first label exceeds 63 octets.</p> </li> <li> <p> <code>(63 octets).(63 octets).(63 octets).(62 octets)</code> is not legal because the total length of the DNS name (63+1+63+1+63+1+62) exceeds 253 octets.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'Customer chosen string that can be used to distinguish between calls to <code>RequestCertificate</code>. Idempotency tokens time out after one hour. Therefore, if you call <code>RequestCertificate</code> multiple times with the same idempotency token within one hour, ACM recognizes that you are requesting only one certificate and will issue only one. If you change the idempotency token for each call, ACM recognizes that you are requesting multiple certificates.',
        }),
    )
    .exactOptional(),
  DomainValidationOptions: z
    .intersection(
      DomainValidationOptionListSchema,
      z
        .any()
        .meta({
          description:
            'The domain name that you want ACM to use to send you emails so that you can validate domain ownership.',
        }),
    )
    .exactOptional(),
  Options: z
    .intersection(
      CertificateOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Currently, you can use this parameter to specify whether to add the certificate to a certificate transparency log. Certificate transparency makes it possible to detect SSL/TLS certificates that have been mistakenly or maliciously issued. Certificates that have not been logged typically produce an error message in a browser. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-bestpractices.html#best-practices-transparency">Opting Out of Certificate Transparency Logging</a>.',
        }),
    )
    .exactOptional(),
  CertificateAuthorityArn: z
    .intersection(
      PcaArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that will be used to issue the certificate. If you do not provide an ARN and you are trying to request a private certificate, ACM will attempt to issue a public certificate. For more information about private CAs, see the <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html">Amazon Web Services Private Certificate Authority</a> user guide. The ARN must have the following form: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'One or more resource tags to associate with the certificate.' }),
    )
    .exactOptional(),
  KeyAlgorithm: z
    .intersection(
      KeyAlgorithmSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the algorithm of the public and private key pair that your certificate uses to encrypt data. RSA is the default key algorithm for ACM certificates. Elliptic Curve Digital Signature Algorithm (ECDSA) keys are smaller, offering security comparable to RSA keys but with greater computing efficiency. However, ECDSA is not supported by all network clients. Some AWS services may require RSA keys, or only support ECDSA keys of a particular size, while others allow the use of either RSA and ECDSA keys to ensure that compatibility is not broken. Check the requirements for the AWS service where you plan to deploy your certificate.</p> <p>Default: RSA_2048</p>',
        }),
    )
    .exactOptional(),
})

export type RequestCertificateRequest = z.infer<typeof RequestCertificateRequestSchema>

export const InvalidDomainValidationOptionsExceptionSchema = z.any()

export type InvalidDomainValidationOptionsException = z.infer<
  typeof InvalidDomainValidationOptionsExceptionSchema
>

export const ResendValidationEmailRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>String that contains the ARN of the requested certificate. The certificate ARN is generated and returned by the <a>RequestCertificate</a> action as soon as the request is made. By default, using this parameter causes email to be sent to all top-level domains you specified in the certificate request. The ARN must be of the form: </p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>',
      }),
  ),
  Domain: z.intersection(
    DomainNameStringSchema,
    z
      .any()
      .meta({
        description:
          'The fully qualified domain name (FQDN) of the certificate that needs to be validated.',
      }),
  ),
  ValidationDomain: z.intersection(
    DomainNameStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The base validation domain that will act as the suffix of the email addresses that are used to send the emails. This must be the same as the <code>Domain</code> value or a superdomain of the <code>Domain</code> value. For example, if you requested a certificate for <code>site.subdomain.example.com</code> and specify a <b>ValidationDomain</b> of <code>subdomain.example.com</code>, ACM sends email to the domain registrant, technical contact, and administrative contact in WHOIS and the following five addresses:</p> <ul> <li> <p>admin@subdomain.example.com</p> </li> <li> <p>administrator@subdomain.example.com</p> </li> <li> <p>hostmaster@subdomain.example.com</p> </li> <li> <p>postmaster@subdomain.example.com</p> </li> <li> <p>webmaster@subdomain.example.com</p> </li> </ul>',
      }),
  ),
})

export type ResendValidationEmailRequest = z.infer<typeof ResendValidationEmailRequestSchema>

export const InvalidStateExceptionSchema = z.any()

export type InvalidStateException = z.infer<typeof InvalidStateExceptionSchema>

export const UpdateCertificateOptionsRequestSchema = z.object({
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>ARN of the requested certificate to update. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:<i>account</i>:certificate/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
  Options: z.intersection(
    CertificateOptionsSchema,
    z
      .any()
      .meta({
        description:
          'Use to update the options for your certificate. Currently, you can specify whether to add your certificate to a transparency log. Certificate transparency makes it possible to detect SSL/TLS certificates that have been mistakenly or maliciously issued. Certificates that have not been logged typically produce an error message in a browser. ',
      }),
  ),
})

export type UpdateCertificateOptionsRequest = z.infer<typeof UpdateCertificateOptionsRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetCertificateManagerAddTagsToCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.AddTagsToCertificate'),
  }),
  json: AddTagsToCertificateRequestSchema,
})

export const postXAmzTargetCertificateManagerDeleteCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.DeleteCertificate'),
  }),
  json: DeleteCertificateRequestSchema,
})

export const postXAmzTargetCertificateManagerDescribeCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.DescribeCertificate'),
  }),
  json: DescribeCertificateRequestSchema,
  response: DescribeCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerExportCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.ExportCertificate'),
  }),
  json: ExportCertificateRequestSchema,
  response: ExportCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerGetAccountConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.GetAccountConfiguration'),
  }),
  response: GetAccountConfigurationResponseSchema,
})

export const postXAmzTargetCertificateManagerGetCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.GetCertificate'),
  }),
  json: GetCertificateRequestSchema,
  response: GetCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerImportCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.ImportCertificate'),
  }),
  json: ImportCertificateRequestSchema,
  response: ImportCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerListCertificatesHandler = defineHandler({
  query: z.object({ MaxItems: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.ListCertificates'),
  }),
  json: ListCertificatesRequestSchema,
  response: ListCertificatesResponseSchema,
})

export const postXAmzTargetCertificateManagerListTagsForCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.ListTagsForCertificate'),
  }),
  json: ListTagsForCertificateRequestSchema,
  response: ListTagsForCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerPutAccountConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.PutAccountConfiguration'),
  }),
  json: PutAccountConfigurationRequestSchema,
})

export const postXAmzTargetCertificateManagerRemoveTagsFromCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.RemoveTagsFromCertificate'),
  }),
  json: RemoveTagsFromCertificateRequestSchema,
})

export const postXAmzTargetCertificateManagerRenewCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.RenewCertificate'),
  }),
  json: RenewCertificateRequestSchema,
})

export const postXAmzTargetCertificateManagerRequestCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.RequestCertificate'),
  }),
  json: RequestCertificateRequestSchema,
  response: RequestCertificateResponseSchema,
})

export const postXAmzTargetCertificateManagerResendValidationEmailHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.ResendValidationEmail'),
  }),
  json: ResendValidationEmailRequestSchema,
})

export const postXAmzTargetCertificateManagerUpdateCertificateOptionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('CertificateManager.UpdateCertificateOptions'),
  }),
  json: UpdateCertificateOptionsRequestSchema,
})
