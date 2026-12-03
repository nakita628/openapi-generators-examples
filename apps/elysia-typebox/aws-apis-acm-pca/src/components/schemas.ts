import { t } from 'elysia'

export const ArnSchema = t.String({
  pattern: 'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(/[\\w+=,.@-]+)*',
  minLength: 5,
  maxLength: 200,
})

export const CreateCertificateAuthorityResponseSchema = t.Object({
  CertificateAuthorityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const KeyAlgorithmSchema = t.UnionEnum(
  ['RSA_2048', 'RSA_4096', 'EC_prime256v1', 'EC_secp384r1'],
  { default: undefined },
)

export const SigningAlgorithmSchema = t.UnionEnum(
  [
    'SHA256WITHECDSA',
    'SHA384WITHECDSA',
    'SHA512WITHECDSA',
    'SHA256WITHRSA',
    'SHA384WITHRSA',
    'SHA512WITHRSA',
  ],
  { default: undefined },
)

export const CountryCodeStringSchema = t.String({
  pattern: '[A-Za-z]{2}',
  minLength: 2,
  maxLength: 2,
})

export const String64Schema = t.String({ minLength: 0, maxLength: 64 })

export const ASN1PrintableString64Schema = t.String({
  pattern: "[a-zA-Z0-9'()+-.?:/= ]*",
  minLength: 0,
  maxLength: 64,
})

export const String128Schema = t.String({ minLength: 0, maxLength: 128 })

export const String40Schema = t.String({ minLength: 0, maxLength: 40 })

export const String16Schema = t.String({ minLength: 0, maxLength: 16 })

export const String5Schema = t.String({ minLength: 0, maxLength: 5 })

export const String3Schema = t.String({ minLength: 0, maxLength: 3 })

export const CustomObjectIdentifierSchema = t.String({
  pattern: '^([0-2])\\.([0-9]|([0-3][0-9]))((\\.([0-9]+)){0,126})$',
  minLength: 0,
  maxLength: 64,
})

export const String1To256Schema = t.String({ minLength: 1, maxLength: 256 })

export const CustomAttributeSchema = t.Object(
  {
    ObjectIdentifier: t.Intersect([CustomObjectIdentifierSchema, t.Unknown()]),
    Value: t.Intersect([String1To256Schema, t.Unknown()]),
  },
  { description: 'Defines the X.500 relative distinguished name (RDN).' },
)

export const CustomAttributeListSchema = t.Array(CustomAttributeSchema, {
  minItems: 1,
  maxItems: 30,
})

export const ASN1SubjectSchema = t.Object(
  {
    Country: t.Optional(t.Intersect([CountryCodeStringSchema, t.Unknown()])),
    Organization: t.Optional(t.Intersect([String64Schema, t.Unknown()])),
    OrganizationalUnit: t.Optional(t.Intersect([String64Schema, t.Unknown()])),
    DistinguishedNameQualifier: t.Optional(t.Intersect([ASN1PrintableString64Schema, t.Unknown()])),
    State: t.Optional(t.Intersect([String128Schema, t.Unknown()])),
    CommonName: t.Optional(t.Intersect([String64Schema, t.Unknown()])),
    SerialNumber: t.Optional(t.Intersect([ASN1PrintableString64Schema, t.Unknown()])),
    Locality: t.Optional(t.Intersect([String128Schema, t.Unknown()])),
    Title: t.Optional(t.Intersect([String64Schema, t.Unknown()])),
    Surname: t.Optional(t.Intersect([String40Schema, t.Unknown()])),
    GivenName: t.Optional(t.Intersect([String16Schema, t.Unknown()])),
    Initials: t.Optional(t.Intersect([String5Schema, t.Unknown()])),
    Pseudonym: t.Optional(t.Intersect([String128Schema, t.Unknown()])),
    GenerationQualifier: t.Optional(t.Intersect([String3Schema, t.Unknown()])),
    CustomAttributes: t.Optional(t.Intersect([CustomAttributeListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the certificate subject. The <code>Subject</code> field in the certificate identifies the entity that owns or controls the public key in the certificate. The entity can be a user, computer, device, or service. The <code>Subject </code>must contain an X.500 distinguished name (DN). A DN is a sequence of relative distinguished names (RDNs). The RDNs are separated by commas in the certificate.',
  },
)

export const BooleanSchema = t.Boolean()

export const KeyUsageSchema = t.Object(
  {
    DigitalSignature: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NonRepudiation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KeyEncipherment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DataEncipherment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KeyAgreement: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KeyCertSign: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CRLSign: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EncipherOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DecipherOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Defines one or more purposes for which the key contained in the certificate can be used. Default value for each option is false.',
  },
)

export const AccessMethodTypeSchema = t.UnionEnum(
  ['CA_REPOSITORY', 'RESOURCE_PKI_MANIFEST', 'RESOURCE_PKI_NOTIFY'],
  { default: undefined },
)

export const AccessMethodSchema = t.Object(
  {
    CustomObjectIdentifier: t.Optional(t.Intersect([CustomObjectIdentifierSchema, t.Unknown()])),
    AccessMethodType: t.Optional(t.Intersect([AccessMethodTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the type and format of extension access. Only one of <code>CustomObjectIdentifier</code> or <code>AccessMethodType</code> may be provided. Providing both results in <code>InvalidArgsException</code>.',
  },
)

export const String256Schema = t.String({ minLength: 0, maxLength: 256 })

export const OtherNameSchema = t.Object(
  {
    TypeId: t.Intersect([CustomObjectIdentifierSchema, t.Unknown()]),
    Value: t.Intersect([String256Schema, t.Unknown()]),
  },
  {
    description:
      'Defines a custom ASN.1 X.400 <code>GeneralName</code> using an object identifier (OID) and value. The OID must satisfy the regular expression shown below. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
  },
)

export const String253Schema = t.String({ minLength: 0, maxLength: 253 })

export const EdiPartyNameSchema = t.Object(
  {
    PartyName: t.Intersect([String256Schema, t.Unknown()]),
    NameAssigner: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
  },
  {
    description:
      'Describes an Electronic Data Interchange (EDI) entity as described in as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">Subject Alternative Name</a> in RFC 5280.',
  },
)

export const String39Schema = t.String({ minLength: 0, maxLength: 39 })

export const GeneralNameSchema = t.Object(
  {
    OtherName: t.Optional(t.Intersect([OtherNameSchema, t.Unknown()])),
    Rfc822Name: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([String253Schema, t.Unknown()])),
    DirectoryName: t.Optional(ASN1SubjectSchema),
    EdiPartyName: t.Optional(t.Intersect([EdiPartyNameSchema, t.Unknown()])),
    UniformResourceIdentifier: t.Optional(t.Intersect([String253Schema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([String39Schema, t.Unknown()])),
    RegisteredId: t.Optional(t.Intersect([CustomObjectIdentifierSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an ASN.1 X.400 <code>GeneralName</code> as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>. Only one of the following naming options should be provided. Providing more than one option results in an <code>InvalidArgsException</code> error.',
  },
)

export const AccessDescriptionSchema = t.Object(
  {
    AccessMethod: t.Intersect([AccessMethodSchema, t.Unknown()]),
    AccessLocation: t.Intersect([GeneralNameSchema, t.Unknown()]),
  },
  {
    description:
      'Provides access information used by the <code>authorityInfoAccess</code> and <code>subjectInfoAccess</code> extensions described in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>.',
  },
)

export const AccessDescriptionListSchema = t.Array(AccessDescriptionSchema)

export const CsrExtensionsSchema = t.Object(
  {
    KeyUsage: t.Optional(t.Intersect([KeyUsageSchema, t.Unknown()])),
    SubjectInformationAccess: t.Optional(t.Intersect([AccessDescriptionListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the certificate extensions to be added to the certificate signing request (CSR).',
  },
)

export const CertificateAuthorityConfigurationSchema = t.Object(
  {
    KeyAlgorithm: t.Intersect([KeyAlgorithmSchema, t.Unknown()]),
    SigningAlgorithm: t.Intersect([SigningAlgorithmSchema, t.Unknown()]),
    Subject: t.Intersect([ASN1SubjectSchema, t.Unknown()]),
    CsrExtensions: t.Optional(t.Intersect([CsrExtensionsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains configuration information for your private certificate authority (CA). This includes information about the class of public key algorithm and the key pair that your private CA creates when it issues a certificate. It also includes the signature algorithm that it uses when issuing certificates, and its X.500 distinguished name. You must specify this information when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. ',
  },
)

export const Integer1To5000Schema = t.Integer({ minimum: 1, maximum: 5000 })

export const CnameStringSchema = t.String({
  pattern: "^[-a-zA-Z0-9;/?:@&=+$,%_.!~*()']*$",
  minLength: 0,
  maxLength: 253,
})

export const S3BucketName3To255Schema = t.String({
  pattern: '^[-a-zA-Z0-9._/]+$',
  minLength: 3,
  maxLength: 255,
})

export const S3ObjectAclSchema = t.UnionEnum(['PUBLIC_READ', 'BUCKET_OWNER_FULL_CONTROL'], {
  default: undefined,
})

export const CrlConfigurationSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    ExpirationInDays: t.Optional(t.Intersect([Integer1To5000Schema, t.Unknown()])),
    CustomCname: t.Optional(t.Intersect([CnameStringSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([S3BucketName3To255Schema, t.Unknown()])),
    S3ObjectAcl: t.Optional(t.Intersect([S3ObjectAclSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains configuration information for a certificate revocation list (CRL). Your private certificate authority (CA) creates base CRLs. Delta CRLs are not supported. You can enable CRLs for your new or an existing private CA by setting the <b>Enabled</b> parameter to <code>true</code>. Your private CA writes CRLs to an S3 bucket that you specify in the <b>S3BucketName</b> parameter. You can hide the name of your bucket by specifying a value for the <b>CustomCname</b> parameter. Your private CA copies the CNAME or the S3 bucket name to the <b>CRL Distribution Points</b> extension of each certificate it issues. Your S3 bucket policy must give write permission to Amazon Web Services Private CA. </p> <p>Amazon Web Services Private CA assets that are stored in Amazon S3 can be protected with encryption. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#crl-encryption">Encrypting Your CRLs</a>.</p> <p>Your private CA uses the value in the <b>ExpirationInDays</b> parameter to calculate the <b>nextUpdate</b> field in the CRL. The CRL is refreshed prior to a certificate\'s expiration date or when a certificate is revoked. When a certificate is revoked, it appears in the CRL until the certificate expires, and then in one additional CRL after expiration, and it always appears in the audit report.</p> <p>A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason a CRL update fails, Amazon Web Services Private CA makes further attempts every 15 minutes.</p> <p>CRLs contain the following fields:</p> <ul> <li> <p> <b>Version</b>: The current version number defined in RFC 5280 is V2. The integer value is 0x1. </p> </li> <li> <p> <b>Signature Algorithm</b>: The name of the algorithm used to sign the CRL.</p> </li> <li> <p> <b>Issuer</b>: The X.500 distinguished name of your private CA that issued the CRL.</p> </li> <li> <p> <b>Last Update</b>: The issue date and time of this CRL.</p> </li> <li> <p> <b>Next Update</b>: The day and time by which the next CRL will be issued.</p> </li> <li> <p> <b>Revoked Certificates</b>: List of revoked certificates. Each list item contains the following information.</p> <ul> <li> <p> <b>Serial Number</b>: The serial number, in hexadecimal format, of the revoked certificate.</p> </li> <li> <p> <b>Revocation Date</b>: Date and time the certificate was revoked.</p> </li> <li> <p> <b>CRL Entry Extensions</b>: Optional extensions for the CRL entry.</p> <ul> <li> <p> <b>X509v3 CRL Reason Code</b>: Reason the certificate was revoked.</p> </li> </ul> </li> </ul> </li> <li> <p> <b>CRL Extensions</b>: Optional extensions for the CRL.</p> <ul> <li> <p> <b>X509v3 Authority Key Identifier</b>: Identifies the public key associated with the private key used to sign the certificate.</p> </li> <li> <p> <b>X509v3 CRL Number:</b>: Decimal sequence number for the CRL.</p> </li> </ul> </li> <li> <p> <b>Signature Algorithm</b>: Algorithm used by your private CA to sign the CRL.</p> </li> <li> <p> <b>Signature Value</b>: Signature computed over the CRL.</p> </li> </ul> <p>Certificate revocation lists created by Amazon Web Services Private CA are DER-encoded. You can use the following OpenSSL command to list a CRL.</p> <p> <code>openssl crl -inform DER -text -in <i>crl_path</i> -noout</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/crl-planning.html">Planning a certificate revocation list (CRL)</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i> </p>',
  },
)

export const OcspConfigurationSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    OcspCustomCname: t.Optional(t.Intersect([CnameStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information to enable and configure Online Certificate Status Protocol (OCSP) for validating certificate revocation status.</p> <p>When you revoke a certificate, OCSP responses may take up to 60 minutes to reflect the new status.</p>',
  },
)

export const RevocationConfigurationSchema = t.Object(
  {
    CrlConfiguration: t.Optional(t.Intersect([CrlConfigurationSchema, t.Unknown()])),
    OcspConfiguration: t.Optional(t.Intersect([OcspConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'Certificate revocation information used by the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> actions. Your private certificate authority (CA) can configure Online Certificate Status Protocol (OCSP) support and/or maintain a certificate revocation list (CRL). OCSP returns validation information about certificates as requested by clients, and a CRL contains an updated list of certificates revoked by your CA. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> and <a href="https://docs.aws.amazon.com/privateca/latest/userguide/revocation-setup.html">Setting up a certificate revocation method</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i>.',
  },
)

export const CertificateAuthorityTypeSchema = t.UnionEnum(['ROOT', 'SUBORDINATE'], {
  default: undefined,
})

export const IdempotencyTokenSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 36,
})

export const KeyStorageSecurityStandardSchema = t.UnionEnum(
  ['FIPS_140_2_LEVEL_2_OR_HIGHER', 'FIPS_140_2_LEVEL_3_OR_HIGHER'],
  { default: undefined },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'Tags are labels that you can use to identify and organize your private CAs. Each tag consists of a key and an optional value. You can associate up to 50 tags with a private CA. To add one or more tags to a private CA, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_TagCertificateAuthority.html">TagCertificateAuthority</a> action. To remove a tag, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UntagCertificateAuthority.html">UntagCertificateAuthority</a> action. ',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const CertificateAuthorityUsageModeSchema = t.UnionEnum(
  ['GENERAL_PURPOSE', 'SHORT_LIVED_CERTIFICATE'],
  { default: undefined },
)

export const CreateCertificateAuthorityRequestSchema = t.Object(
  {
    CertificateAuthorityConfiguration: t.Intersect([
      CertificateAuthorityConfigurationSchema,
      t.Unknown(),
    ]),
    RevocationConfiguration: t.Optional(t.Intersect([RevocationConfigurationSchema, t.Unknown()])),
    CertificateAuthorityType: t.Intersect([CertificateAuthorityTypeSchema, t.Unknown()]),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    KeyStorageSecurityStandard: t.Optional(
      t.Intersect([KeyStorageSecurityStandardSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    UsageMode: t.Optional(t.Intersect([CertificateAuthorityUsageModeSchema, t.Unknown()])),
  },
  { title: 'CreateCertificateAuthorityRequest' },
)

export const InvalidArgsExceptionSchema = t.Unknown()

export const InvalidPolicyExceptionSchema = t.Unknown()

export const InvalidTagExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const AuditReportIdSchema = t.String({
  pattern: '[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
  minLength: 36,
  maxLength: 36,
})

export const S3KeySchema = t.String({ maxLength: 1024 })

export const CreateCertificateAuthorityAuditReportResponseSchema = t.Object({
  AuditReportId: t.Optional(t.Intersect([AuditReportIdSchema, t.Unknown()])),
  S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
})

export const S3BucketNameSchema = t.String({ minLength: 3, maxLength: 63 })

export const AuditReportResponseFormatSchema = t.UnionEnum(['JSON', 'CSV'], { default: undefined })

export const CreateCertificateAuthorityAuditReportRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    S3BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    AuditReportResponseFormat: t.Intersect([AuditReportResponseFormatSchema, t.Unknown()]),
  },
  { title: 'CreateCertificateAuthorityAuditReportRequest' },
)

export const RequestInProgressExceptionSchema = t.Unknown()

export const RequestFailedExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidArnExceptionSchema = t.Unknown()

export const InvalidStateExceptionSchema = t.Unknown()

export const PrincipalSchema = t.String({ pattern: '^[^*]+$', minLength: 0, maxLength: 128 })

export const AccountIdSchema = t.String({ pattern: '[0-9]+', minLength: 12, maxLength: 12 })

export const ActionTypeSchema = t.UnionEnum(
  ['IssueCertificate', 'GetCertificate', 'ListPermissions'],
  { default: undefined },
)

export const ActionListSchema = t.Array(ActionTypeSchema, { minItems: 1, maxItems: 3 })

export const CreatePermissionRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    Principal: t.Intersect([PrincipalSchema, t.Unknown()]),
    SourceAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Actions: t.Intersect([ActionListSchema, t.Unknown()]),
  },
  { title: 'CreatePermissionRequest' },
)

export const PermissionAlreadyExistsExceptionSchema = t.Unknown()

export const PermanentDeletionTimeInDaysSchema = t.Integer({ minimum: 7, maximum: 30 })

export const DeleteCertificateAuthorityRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    PermanentDeletionTimeInDays: t.Optional(
      t.Intersect([PermanentDeletionTimeInDaysSchema, t.Unknown()]),
    ),
  },
  { title: 'DeleteCertificateAuthorityRequest' },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const DeletePermissionRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    Principal: t.Intersect([PrincipalSchema, t.Unknown()]),
    SourceAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { title: 'DeletePermissionRequest' },
)

export const DeletePolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeletePolicyRequest' },
)

export const LockoutPreventedExceptionSchema = t.Unknown()

export const TStampSchema = t.Date()

export const StringSchema = t.String()

export const CertificateAuthorityStatusSchema = t.UnionEnum(
  ['CREATING', 'PENDING_CERTIFICATE', 'ACTIVE', 'DELETED', 'DISABLED', 'EXPIRED', 'FAILED'],
  { default: undefined },
)

export const FailureReasonSchema = t.UnionEnum(
  ['REQUEST_TIMED_OUT', 'UNSUPPORTED_ALGORITHM', 'OTHER'],
  { default: undefined },
)

export const CertificateAuthoritySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    OwnerAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    LastStateChangeAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([CertificateAuthorityTypeSchema, t.Unknown()])),
    Serial: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CertificateAuthorityStatusSchema, t.Unknown()])),
    NotBefore: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    NotAfter: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    CertificateAuthorityConfiguration: t.Optional(
      t.Intersect([CertificateAuthorityConfigurationSchema, t.Unknown()]),
    ),
    RevocationConfiguration: t.Optional(t.Intersect([RevocationConfigurationSchema, t.Unknown()])),
    RestorableUntil: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    KeyStorageSecurityStandard: t.Optional(
      t.Intersect([KeyStorageSecurityStandardSchema, t.Unknown()]),
    ),
    UsageMode: t.Optional(t.Intersect([CertificateAuthorityUsageModeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about your private certificate authority (CA). Your private CA can issue and revoke X.509 digital certificates. Digital certificates verify that the entity named in the certificate <b>Subject</b> field owns or controls the public key contained in the <b>Subject Public Key Info</b> field. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action to create your private CA. You must then call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificateAuthorityCertificate.html">GetCertificateAuthorityCertificate</a> action to retrieve a private CA certificate signing request (CSR). Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA certificate. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ImportCertificateAuthorityCertificate.html">ImportCertificateAuthorityCertificate</a> action to import the signed certificate into Certificate Manager (ACM). ',
  },
)

export const DescribeCertificateAuthorityResponseSchema = t.Object({
  CertificateAuthority: t.Optional(t.Intersect([CertificateAuthoritySchema, t.Unknown()])),
})

export const DescribeCertificateAuthorityRequestSchema = t.Object(
  { CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeCertificateAuthorityRequest' },
)

export const AuditReportStatusSchema = t.UnionEnum(['CREATING', 'SUCCESS', 'FAILED'], {
  default: undefined,
})

export const DescribeCertificateAuthorityAuditReportResponseSchema = t.Object({
  AuditReportStatus: t.Optional(t.Intersect([AuditReportStatusSchema, t.Unknown()])),
  S3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
  S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
})

export const DescribeCertificateAuthorityAuditReportRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    AuditReportId: t.Intersect([AuditReportIdSchema, t.Unknown()]),
  },
  { title: 'DescribeCertificateAuthorityAuditReportRequest' },
)

export const CertificateBodySchema = t.String()

export const CertificateChainSchema = t.String()

export const GetCertificateResponseSchema = t.Object({
  Certificate: t.Optional(t.Intersect([CertificateBodySchema, t.Unknown()])),
  CertificateChain: t.Optional(t.Intersect([CertificateChainSchema, t.Unknown()])),
})

export const GetCertificateRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    CertificateArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'GetCertificateRequest' },
)

export const GetCertificateAuthorityCertificateResponseSchema = t.Object({
  Certificate: t.Optional(t.Intersect([CertificateBodySchema, t.Unknown()])),
  CertificateChain: t.Optional(t.Intersect([CertificateChainSchema, t.Unknown()])),
})

export const GetCertificateAuthorityCertificateRequestSchema = t.Object(
  { CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetCertificateAuthorityCertificateRequest' },
)

export const CsrBodySchema = t.String()

export const GetCertificateAuthorityCsrResponseSchema = t.Object({
  Csr: t.Optional(t.Intersect([CsrBodySchema, t.Unknown()])),
})

export const GetCertificateAuthorityCsrRequestSchema = t.Object(
  { CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetCertificateAuthorityCsrRequest' },
)

export const AWSPolicySchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 20480,
})

export const GetPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([AWSPolicySchema, t.Unknown()])),
})

export const GetPolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetPolicyRequest' },
)

export const CertificateBodyBlobSchema = t.String({ minLength: 1, maxLength: 32768 })

export const CertificateChainBlobSchema = t.String({ minLength: 0, maxLength: 2097152 })

export const ImportCertificateAuthorityCertificateRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    Certificate: t.Intersect([CertificateBodyBlobSchema, t.Unknown()]),
    CertificateChain: t.Optional(t.Intersect([CertificateChainBlobSchema, t.Unknown()])),
  },
  { title: 'ImportCertificateAuthorityCertificateRequest' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const MalformedCertificateExceptionSchema = t.Unknown()

export const CertificateMismatchExceptionSchema = t.Unknown()

export const IssueCertificateResponseSchema = t.Object({
  CertificateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const PolicyQualifierIdSchema = t.Literal('CPS')

export const QualifierSchema = t.Object(
  { CpsUri: t.Intersect([String256Schema, t.Unknown()]) },
  {
    description:
      'Defines a <code>PolicyInformation</code> qualifier. Amazon Web Services Private CA supports the <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.4">certification practice statement (CPS) qualifier</a> defined in RFC 5280. ',
  },
)

export const PolicyQualifierInfoSchema = t.Object(
  {
    PolicyQualifierId: t.Intersect([PolicyQualifierIdSchema, t.Unknown()]),
    Qualifier: t.Intersect([QualifierSchema, t.Unknown()]),
  },
  {
    description:
      'Modifies the <code>CertPolicyId</code> of a <code>PolicyInformation</code> object with a qualifier. Amazon Web Services Private CA supports the certification practice statement (CPS) qualifier.',
  },
)

export const PolicyQualifierInfoListSchema = t.Array(PolicyQualifierInfoSchema, {
  minItems: 1,
  maxItems: 20,
})

export const PolicyInformationSchema = t.Object(
  {
    CertPolicyId: t.Intersect([CustomObjectIdentifierSchema, t.Unknown()]),
    PolicyQualifiers: t.Optional(t.Intersect([PolicyQualifierInfoListSchema, t.Unknown()])),
  },
  { description: 'Defines the X.509 <code>CertificatePolicies</code> extension.' },
)

export const CertificatePolicyListSchema = t.Array(PolicyInformationSchema, {
  minItems: 1,
  maxItems: 20,
})

export const ExtendedKeyUsageTypeSchema = t.UnionEnum(
  [
    'SERVER_AUTH',
    'CLIENT_AUTH',
    'CODE_SIGNING',
    'EMAIL_PROTECTION',
    'TIME_STAMPING',
    'OCSP_SIGNING',
    'SMART_CARD_LOGIN',
    'DOCUMENT_SIGNING',
    'CERTIFICATE_TRANSPARENCY',
  ],
  { default: undefined },
)

export const ExtendedKeyUsageSchema = t.Object(
  {
    ExtendedKeyUsageType: t.Optional(t.Intersect([ExtendedKeyUsageTypeSchema, t.Unknown()])),
    ExtendedKeyUsageObjectIdentifier: t.Optional(
      t.Intersect([CustomObjectIdentifierSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the <code>KeyUsage</code> extension.',
  },
)

export const ExtendedKeyUsageListSchema = t.Array(ExtendedKeyUsageSchema, {
  minItems: 1,
  maxItems: 20,
})

export const GeneralNameListSchema = t.Array(GeneralNameSchema, { minItems: 1, maxItems: 20 })

export const Base64String1To4096Schema = t.String({
  pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
  minLength: 1,
  maxLength: 4096,
})

export const CustomExtensionSchema = t.Object(
  {
    ObjectIdentifier: t.Intersect([CustomObjectIdentifierSchema, t.Unknown()]),
    Value: t.Intersect([Base64String1To4096Schema, t.Unknown()]),
    Critical: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p/> <p>Specifies the X.509 extension information for a certificate.</p> <p>Extensions present in <code>CustomExtensions</code> follow the <code>ApiPassthrough</code> <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">template rules</a>. </p>',
  },
)

export const CustomExtensionListSchema = t.Array(CustomExtensionSchema, {
  minItems: 1,
  maxItems: 20,
})

export const ExtensionsSchema = t.Object(
  {
    CertificatePolicies: t.Optional(t.Intersect([CertificatePolicyListSchema, t.Unknown()])),
    ExtendedKeyUsage: t.Optional(t.Intersect([ExtendedKeyUsageListSchema, t.Unknown()])),
    KeyUsage: t.Optional(KeyUsageSchema),
    SubjectAlternativeNames: t.Optional(t.Intersect([GeneralNameListSchema, t.Unknown()])),
    CustomExtensions: t.Optional(t.Intersect([CustomExtensionListSchema, t.Unknown()])),
  },
  { description: 'Contains X.509 extension information for a certificate.' },
)

export const ApiPassthroughSchema = t.Object(
  {
    Extensions: t.Optional(t.Intersect([ExtensionsSchema, t.Unknown()])),
    Subject: t.Optional(ASN1SubjectSchema),
  },
  {
    description:
      '<p>Contains X.509 certificate information to be placed in an issued certificate. An <code>APIPassthrough</code> or <code>APICSRPassthrough</code> template variant must be selected, or else this parameter is ignored. </p> <p>If conflicting or duplicate certificate information is supplied from other sources, Amazon Web Services Private CA applies <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">order of operation rules</a> to determine what information is used.</p>',
  },
)

export const CsrBlobSchema = t.String({ minLength: 1, maxLength: 32768 })

export const PositiveLongSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ValidityPeriodTypeSchema = t.UnionEnum(
  ['END_DATE', 'ABSOLUTE', 'DAYS', 'MONTHS', 'YEARS'],
  { default: undefined },
)

export const ValiditySchema = t.Object(
  {
    Value: t.Intersect([PositiveLongSchema, t.Unknown()]),
    Type: t.Intersect([ValidityPeriodTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Validity specifies the period of time during which a certificate is valid. Validity can be expressed as an explicit date and time when the validity of a certificate starts or expires, or as a span of time after issuance, stated in days, months, or years. For more information, see <a href="https://tools.ietf.org/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280.</p> <p>Amazon Web Services Private CA API consumes the <code>Validity</code> data type differently in two distinct parameters of the <code>IssueCertificate</code> action. The required parameter <code>IssueCertificate</code>:<code>Validity</code> specifies the end of a certificate\'s validity period. The optional parameter <code>IssueCertificate</code>:<code>ValidityNotBefore</code> specifies a customized starting time for the validity period.</p>',
  },
)

export const IssueCertificateRequestSchema = t.Object(
  {
    ApiPassthrough: t.Optional(t.Intersect([ApiPassthroughSchema, t.Unknown()])),
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    Csr: t.Intersect([CsrBlobSchema, t.Unknown()]),
    SigningAlgorithm: t.Intersect([SigningAlgorithmSchema, t.Unknown()]),
    TemplateArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Validity: t.Intersect([ValiditySchema, t.Unknown()]),
    ValidityNotBefore: t.Optional(t.Intersect([ValiditySchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'IssueCertificateRequest' },
)

export const MalformedCSRExceptionSchema = t.Unknown()

export const CertificateAuthoritiesSchema = t.Array(CertificateAuthoritySchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 500 })

export const ListCertificateAuthoritiesResponseSchema = t.Object({
  CertificateAuthorities: t.Optional(t.Intersect([CertificateAuthoritiesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ResourceOwnerSchema = t.UnionEnum(['SELF', 'OTHER_ACCOUNTS'], { default: undefined })

export const ListCertificateAuthoritiesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    ResourceOwner: t.Optional(t.Intersect([ResourceOwnerSchema, t.Unknown()])),
  },
  { title: 'ListCertificateAuthoritiesRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const PermissionSchema = t.Object(
  {
    CertificateAuthorityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Principal: t.Optional(t.Intersect([PrincipalSchema, t.Unknown()])),
    SourceAccount: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([AWSPolicySchema, t.Unknown()])),
  },
  {
    description:
      'Permissions designate which private CA actions can be performed by an Amazon Web Services service or entity. In order for ACM to automatically renew private certificates, you must give the ACM service principal all available permissions (<code>IssueCertificate</code>, <code>GetCertificate</code>, and <code>ListPermissions</code>). Permissions can be assigned with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreatePermission.html">CreatePermission</a> action, removed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeletePermission.html">DeletePermission</a> action, and listed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListPermissions.html">ListPermissions</a> action.',
  },
)

export const PermissionListSchema = t.Array(PermissionSchema, { minItems: 0 })

export const ListPermissionsResponseSchema = t.Object({
  Permissions: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListPermissionsRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPermissionsRequest' },
)

export const ListTagsResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTagsRequest' },
)

export const PutPolicyRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Policy: t.Intersect([AWSPolicySchema, t.Unknown()]),
  },
  { title: 'PutPolicyRequest' },
)

export const RestoreCertificateAuthorityRequestSchema = t.Object(
  { CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'RestoreCertificateAuthorityRequest' },
)

export const RevocationReasonSchema = t.UnionEnum(
  [
    'UNSPECIFIED',
    'KEY_COMPROMISE',
    'CERTIFICATE_AUTHORITY_COMPROMISE',
    'AFFILIATION_CHANGED',
    'SUPERSEDED',
    'CESSATION_OF_OPERATION',
    'PRIVILEGE_WITHDRAWN',
    'A_A_COMPROMISE',
  ],
  { default: undefined },
)

export const RevokeCertificateRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    CertificateSerial: t.Intersect([String128Schema, t.Unknown()]),
    RevocationReason: t.Intersect([RevocationReasonSchema, t.Unknown()]),
  },
  { title: 'RevokeCertificateRequest' },
)

export const RequestAlreadyProcessedExceptionSchema = t.Unknown()

export const TagCertificateAuthorityRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagCertificateAuthorityRequest' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const UntagCertificateAuthorityRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'UntagCertificateAuthorityRequest' },
)

export const UpdateCertificateAuthorityRequestSchema = t.Object(
  {
    CertificateAuthorityArn: t.Intersect([ArnSchema, t.Unknown()]),
    RevocationConfiguration: t.Optional(t.Intersect([RevocationConfigurationSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CertificateAuthorityStatusSchema, t.Unknown()])),
  },
  { title: 'UpdateCertificateAuthorityRequest' },
)
