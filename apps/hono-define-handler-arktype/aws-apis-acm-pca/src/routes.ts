import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArnSchema = type('string')
  .and(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]*:[\w+=,.@-]+(\/[\w+=,.@-]+)*/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type Arn = typeof ArnSchema.infer

export const CreateCertificateAuthorityResponseSchema = type({
  'CertificateAuthorityArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>If successful, the Amazon Resource Name (ARN) of the certificate authority (CA). This is of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
    ),
  ),
})

export type CreateCertificateAuthorityResponse =
  typeof CreateCertificateAuthorityResponseSchema.infer

export const KeyAlgorithmSchema = type("'RSA_2048' | 'RSA_4096' | 'EC_prime256v1' | 'EC_secp384r1'")

export type KeyAlgorithm = typeof KeyAlgorithmSchema.infer

export const SigningAlgorithmSchema = type(
  "'SHA256WITHECDSA' | 'SHA384WITHECDSA' | 'SHA512WITHECDSA' | 'SHA256WITHRSA' | 'SHA384WITHRSA' | 'SHA512WITHRSA'",
)

export type SigningAlgorithm = typeof SigningAlgorithmSchema.infer

export const CountryCodeStringSchema = type('string')
  .and(/[A-Za-z]{2}/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))

export type CountryCodeString = typeof CountryCodeStringSchema.infer

export const String64Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type String64 = typeof String64Schema.infer

export const ASN1PrintableString64Schema = type('string')
  .and(/[a-zA-Z0-9'()+-.?:\/= ]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ASN1PrintableString64 = typeof ASN1PrintableString64Schema.infer

export const String128Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type String128 = typeof String128Schema.infer

export const String40Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type String40 = typeof String40Schema.infer

export const String16Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type String16 = typeof String16Schema.infer

export const String5Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type String5 = typeof String5Schema.infer

export const String3Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))

export type String3 = typeof String3Schema.infer

export const CustomObjectIdentifierSchema = type('string')
  .and(/^([0-2])\.([0-9]|([0-3][0-9]))((\.([0-9]+)){0,126})$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CustomObjectIdentifier = typeof CustomObjectIdentifierSchema.infer

export const String1To256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type String1To256 = typeof String1To256Schema.infer

export const CustomAttributeSchema = type({
  ObjectIdentifier: type(CustomObjectIdentifierSchema).and(
    type('unknown').describe(
      'Specifies the object identifier (OID) of the attribute type of the relative distinguished name (RDN).',
    ),
  ),
  Value: type(String1To256Schema).and(
    type('unknown').describe(
      '<p/> <p>Specifies the attribute value of relative distinguished name (RDN).</p>',
    ),
  ),
}).describe('Defines the X.500 relative distinguished name (RDN).')

export type CustomAttribute = typeof CustomAttributeSchema.infer

export const CustomAttributeListSchema = type(type(CustomAttributeSchema).array()).and(
  type('1 <= unknown[] <= 30'),
)

export type CustomAttributeList = typeof CustomAttributeListSchema.infer

export const ASN1SubjectSchema = type({
  'Country?': type(CountryCodeStringSchema).and(
    type('unknown').describe(
      'Two-digit code that specifies the country in which the certificate subject located.',
    ),
  ),
  'Organization?': type(String64Schema).and(
    type('unknown').describe(
      'Legal name of the organization with which the certificate subject is affiliated. ',
    ),
  ),
  'OrganizationalUnit?': type(String64Schema).and(
    type('unknown').describe(
      'A subdivision or unit of the organization (such as sales or finance) with which the certificate subject is affiliated.',
    ),
  ),
  'DistinguishedNameQualifier?': type(ASN1PrintableString64Schema).and(
    type('unknown').describe('Disambiguating information for the certificate subject.'),
  ),
  'State?': type(String128Schema).and(
    type('unknown').describe('State in which the subject of the certificate is located.'),
  ),
  'CommonName?': type(String64Schema).and(
    type('unknown').describe(
      '<p>For CA and end-entity certificates in a private PKI, the common name (CN) can be any string within the length limit. </p> <p>Note: In publicly trusted certificates, the common name must be a fully qualified domain name (FQDN) associated with the certificate subject.</p>',
    ),
  ),
  'SerialNumber?': type(ASN1PrintableString64Schema).and(
    type('unknown').describe('The certificate serial number.'),
  ),
  'Locality?': type(String128Schema).and(
    type('unknown').describe(
      'The locality (such as a city or town) in which the certificate subject is located.',
    ),
  ),
  'Title?': type(String64Schema).and(
    type('unknown').describe(
      'A title such as Mr. or Ms., which is pre-pended to the name to refer formally to the certificate subject.',
    ),
  ),
  'Surname?': type(String40Schema).and(
    type('unknown').describe(
      'Family name. In the US and the UK, for example, the surname of an individual is ordered last. In Asian cultures the surname is typically ordered first.',
    ),
  ),
  'GivenName?': type(String16Schema).and(type('unknown').describe('First name.')),
  'Initials?': type(String5Schema).and(
    type('unknown').describe(
      'Concatenation that typically contains the first letter of the <b>GivenName</b>, the first letter of the middle name if one exists, and the first letter of the <b>Surname</b>.',
    ),
  ),
  'Pseudonym?': type(String128Schema).and(
    type('unknown').describe(
      'Typically a shortened version of a longer <b>GivenName</b>. For example, Jonathan is often shortened to John. Elizabeth is often shortened to Beth, Liz, or Eliza.',
    ),
  ),
  'GenerationQualifier?': type(String3Schema).and(
    type('unknown').describe(
      'Typically a qualifier appended to the name of an individual. Examples include Jr. for junior, Sr. for senior, and III for third.',
    ),
  ),
  'CustomAttributes?': type(CustomAttributeListSchema).and(
    type('unknown').describe(
      '<p/> <p>Contains a sequence of one or more X.500 relative distinguished names (RDNs), each of which consists of an object identifier (OID) and a value. For more information, see NIST’s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.</p> <note> <p>Custom attributes cannot be used in combination with standard attributes.</p> </note>',
    ),
  ),
}).describe(
  'Contains information about the certificate subject. The <code>Subject</code> field in the certificate identifies the entity that owns or controls the public key in the certificate. The entity can be a user, computer, device, or service. The <code>Subject </code>must contain an X.500 distinguished name (DN). A DN is a sequence of relative distinguished names (RDNs). The RDNs are separated by commas in the certificate.',
)

export type ASN1Subject = typeof ASN1SubjectSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const KeyUsageSchema = type({
  'DigitalSignature?': type(BooleanSchema).and(
    type('unknown').describe(' Key can be used for digital signing.'),
  ),
  'NonRepudiation?': type(BooleanSchema).and(
    type('unknown').describe('Key can be used for non-repudiation.'),
  ),
  'KeyEncipherment?': type(BooleanSchema).and(
    type('unknown').describe('Key can be used to encipher data.'),
  ),
  'DataEncipherment?': type(BooleanSchema).and(
    type('unknown').describe('Key can be used to decipher data.'),
  ),
  'KeyAgreement?': type(BooleanSchema).and(
    type('unknown').describe('Key can be used in a key-agreement protocol.'),
  ),
  'KeyCertSign?': type(BooleanSchema).and(
    type('unknown').describe('Key can be used to sign certificates.'),
  ),
  'CRLSign?': type(BooleanSchema).and(type('unknown').describe('Key can be used to sign CRLs.')),
  'EncipherOnly?': type(BooleanSchema).and(
    type('unknown').describe('Key can be used only to encipher data.'),
  ),
  'DecipherOnly?': type(BooleanSchema).and(
    type('unknown').describe('Key can be used only to decipher data.'),
  ),
}).describe(
  'Defines one or more purposes for which the key contained in the certificate can be used. Default value for each option is false.',
)

export type KeyUsage = typeof KeyUsageSchema.infer

export const AccessMethodTypeSchema = type(
  "'CA_REPOSITORY' | 'RESOURCE_PKI_MANIFEST' | 'RESOURCE_PKI_NOTIFY'",
)

export type AccessMethodType = typeof AccessMethodTypeSchema.infer

export const AccessMethodSchema = type({
  'CustomObjectIdentifier?': type(CustomObjectIdentifierSchema).and(
    type('unknown').describe(
      'An object identifier (OID) specifying the <code>AccessMethod</code>. The OID must satisfy the regular expression shown below. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
    ),
  ),
  'AccessMethodType?': type(AccessMethodTypeSchema).and(
    type('unknown').describe('Specifies the <code>AccessMethod</code>.'),
  ),
}).describe(
  'Describes the type and format of extension access. Only one of <code>CustomObjectIdentifier</code> or <code>AccessMethodType</code> may be provided. Providing both results in <code>InvalidArgsException</code>.',
)

export type AccessMethod = typeof AccessMethodSchema.infer

export const String256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type String256 = typeof String256Schema.infer

export const OtherNameSchema = type({
  TypeId: type(CustomObjectIdentifierSchema).and(type('unknown').describe('Specifies an OID. ')),
  Value: type(String256Schema).and(type('unknown').describe('Specifies an OID value.')),
}).describe(
  'Defines a custom ASN.1 X.400 <code>GeneralName</code> using an object identifier (OID) and value. The OID must satisfy the regular expression shown below. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
)

export type OtherName = typeof OtherNameSchema.infer

export const String253Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type String253 = typeof String253Schema.infer

export const EdiPartyNameSchema = type({
  PartyName: type(String256Schema).and(type('unknown').describe('Specifies the party name.')),
  'NameAssigner?': type(String256Schema).and(
    type('unknown').describe('Specifies the name assigner.'),
  ),
}).describe(
  'Describes an Electronic Data Interchange (EDI) entity as described in as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">Subject Alternative Name</a> in RFC 5280.',
)

export type EdiPartyName = typeof EdiPartyNameSchema.infer

export const String39Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 39 || ctx.mustBe('at most 39 characters'))

export type String39 = typeof String39Schema.infer

export const GeneralNameSchema = type({
  'OtherName?': type(OtherNameSchema).and(
    type('unknown').describe(
      'Represents <code>GeneralName</code> using an <code>OtherName</code> object.',
    ),
  ),
  'Rfc822Name?': type(String256Schema).and(
    type('unknown').describe(
      'Represents <code>GeneralName</code> as an <a href="https://datatracker.ietf.org/doc/html/rfc822">RFC 822</a> email address.',
    ),
  ),
  'DnsName?': type(String253Schema).and(
    type('unknown').describe('Represents <code>GeneralName</code> as a DNS name.'),
  ),
  'DirectoryName?': ASN1SubjectSchema,
  'EdiPartyName?': type(EdiPartyNameSchema).and(
    type('unknown').describe(
      'Represents <code>GeneralName</code> as an <code>EdiPartyName</code> object.',
    ),
  ),
  'UniformResourceIdentifier?': type(String253Schema).and(
    type('unknown').describe('Represents <code>GeneralName</code> as a URI.'),
  ),
  'IpAddress?': type(String39Schema).and(
    type('unknown').describe('Represents <code>GeneralName</code> as an IPv4 or IPv6 address.'),
  ),
  'RegisteredId?': type(CustomObjectIdentifierSchema).and(
    type('unknown').describe(' Represents <code>GeneralName</code> as an object identifier (OID).'),
  ),
}).describe(
  'Describes an ASN.1 X.400 <code>GeneralName</code> as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>. Only one of the following naming options should be provided. Providing more than one option results in an <code>InvalidArgsException</code> error.',
)

export type GeneralName = typeof GeneralNameSchema.infer

export const AccessDescriptionSchema = type({
  AccessMethod: type(AccessMethodSchema).and(
    type('unknown').describe('The type and format of <code>AccessDescription</code> information.'),
  ),
  AccessLocation: type(GeneralNameSchema).and(
    type('unknown').describe('The location of <code>AccessDescription</code> information.'),
  ),
}).describe(
  'Provides access information used by the <code>authorityInfoAccess</code> and <code>subjectInfoAccess</code> extensions described in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>.',
)

export type AccessDescription = typeof AccessDescriptionSchema.infer

export const AccessDescriptionListSchema = type(AccessDescriptionSchema).array()

export type AccessDescriptionList = typeof AccessDescriptionListSchema.infer

export const CsrExtensionsSchema = type({
  'KeyUsage?': type(KeyUsageSchema).and(
    type('unknown').describe(
      'Indicates the purpose of the certificate and of the key contained in the certificate.',
    ),
  ),
  'SubjectInformationAccess?': type(AccessDescriptionListSchema).and(
    type('unknown').describe(
      'For CA certificates, provides a path to additional information pertaining to the CA, such as revocation and policy. For more information, see <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.2.2">Subject Information Access</a> in RFC 5280.',
    ),
  ),
}).describe(
  'Describes the certificate extensions to be added to the certificate signing request (CSR).',
)

export type CsrExtensions = typeof CsrExtensionsSchema.infer

export const CertificateAuthorityConfigurationSchema = type({
  KeyAlgorithm: type(KeyAlgorithmSchema).and(
    type('unknown').describe(
      'Type of the public key algorithm and size, in bits, of the key pair that your CA creates when it issues a certificate. When you create a subordinate CA, you must use a key algorithm supported by the parent CA.',
    ),
  ),
  SigningAlgorithm: type(SigningAlgorithmSchema).and(
    type('unknown').describe(
      '<p>Name of the algorithm your private CA uses to sign certificate requests.</p> <p>This parameter should not be confused with the <code>SigningAlgorithm</code> parameter used to sign certificates when they are issued.</p>',
    ),
  ),
  Subject: type(ASN1SubjectSchema).and(
    type('unknown').describe(
      'Structure that contains X.500 distinguished name information for your private CA.',
    ),
  ),
  'CsrExtensions?': type(CsrExtensionsSchema).and(
    type('unknown').describe(
      'Specifies information to be added to the extension section of the certificate signing request (CSR).',
    ),
  ),
}).describe(
  'Contains configuration information for your private certificate authority (CA). This includes information about the class of public key algorithm and the key pair that your private CA creates when it issues a certificate. It also includes the signature algorithm that it uses when issuing certificates, and its X.500 distinguished name. You must specify this information when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. ',
)

export type CertificateAuthorityConfiguration = typeof CertificateAuthorityConfigurationSchema.infer

export const Integer1To5000Schema = type('number.integer >= 1 & number.integer <= 5000')

export type Integer1To5000 = typeof Integer1To5000Schema.infer

export const CnameStringSchema = type('string')
  .and(/^[-a-zA-Z0-9;\/?:@&=+$,%_.!~*()']*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type CnameString = typeof CnameStringSchema.infer

export const S3BucketName3To255Schema = type('string')
  .and(/^[-a-zA-Z0-9._\/]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type S3BucketName3To255 = typeof S3BucketName3To255Schema.infer

export const S3ObjectAclSchema = type("'PUBLIC_READ' | 'BUCKET_OWNER_FULL_CONTROL'")

export type S3ObjectAcl = typeof S3ObjectAclSchema.infer

export const CrlConfigurationSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Boolean value that specifies whether certificate revocation lists (CRLs) are enabled. You can use this value to enable certificate revocation for a new CA when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action or for an existing CA when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> action. ',
    ),
  ),
  'ExpirationInDays?': type(Integer1To5000Schema).and(
    type('unknown').describe('Validity period of the CRL in days.'),
  ),
  'CustomCname?': type(CnameStringSchema).and(
    type('unknown').describe(
      '<p>Name inserted into the certificate <b>CRL Distribution Points</b> extension that enables the use of an alias for the CRL distribution point. Use this value if you don\'t want the name of your S3 bucket to be public.</p> <note> <p>The content of a Canonical Name (CNAME) record must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in URIs. Additionally, the value of the CNAME must not include a protocol prefix such as "http://" or "https://".</p> </note>',
    ),
  ),
  'S3BucketName?': type(S3BucketName3To255Schema).and(
    type('unknown').describe(
      '<p>Name of the S3 bucket that contains the CRL. If you do not provide a value for the <b>CustomCname</b> argument, the name of your S3 bucket is placed into the <b>CRL Distribution Points</b> extension of the issued certificate. You can change the name of your bucket by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> operation. You must specify a <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#s3-policies">bucket policy</a> that allows Amazon Web Services Private CA to write the CRL to your bucket.</p> <note> <p>The <code>S3BucketName</code> parameter must conform to the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">S3 bucket naming rules</a>.</p> </note>',
    ),
  ),
  'S3ObjectAcl?': type(S3ObjectAclSchema).and(
    type('unknown').describe(
      '<p>Determines whether the CRL will be publicly readable or privately held in the CRL Amazon S3 bucket. If you choose PUBLIC_READ, the CRL will be accessible over the public internet. If you choose BUCKET_OWNER_FULL_CONTROL, only the owner of the CRL S3 bucket can access the CRL, and your PKI clients may need an alternative method of access. </p> <p>If no value is specified, the default is <code>PUBLIC_READ</code>.</p> <p> <i>Note:</i> This default can cause CA creation to fail in some circumstances. If you have have enabled the Block Public Access (BPA) feature in your S3 account, then you must specify the value of this parameter as <code>BUCKET_OWNER_FULL_CONTROL</code>, and not doing so results in an error. If you have disabled BPA in S3, then you can specify either <code>BUCKET_OWNER_FULL_CONTROL</code> or <code>PUBLIC_READ</code> as the value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#s3-bpa">Blocking public access to the S3 bucket</a>.</p>',
    ),
  ),
}).describe(
  '<p>Contains configuration information for a certificate revocation list (CRL). Your private certificate authority (CA) creates base CRLs. Delta CRLs are not supported. You can enable CRLs for your new or an existing private CA by setting the <b>Enabled</b> parameter to <code>true</code>. Your private CA writes CRLs to an S3 bucket that you specify in the <b>S3BucketName</b> parameter. You can hide the name of your bucket by specifying a value for the <b>CustomCname</b> parameter. Your private CA copies the CNAME or the S3 bucket name to the <b>CRL Distribution Points</b> extension of each certificate it issues. Your S3 bucket policy must give write permission to Amazon Web Services Private CA. </p> <p>Amazon Web Services Private CA assets that are stored in Amazon S3 can be protected with encryption. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#crl-encryption">Encrypting Your CRLs</a>.</p> <p>Your private CA uses the value in the <b>ExpirationInDays</b> parameter to calculate the <b>nextUpdate</b> field in the CRL. The CRL is refreshed prior to a certificate\'s expiration date or when a certificate is revoked. When a certificate is revoked, it appears in the CRL until the certificate expires, and then in one additional CRL after expiration, and it always appears in the audit report.</p> <p>A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason a CRL update fails, Amazon Web Services Private CA makes further attempts every 15 minutes.</p> <p>CRLs contain the following fields:</p> <ul> <li> <p> <b>Version</b>: The current version number defined in RFC 5280 is V2. The integer value is 0x1. </p> </li> <li> <p> <b>Signature Algorithm</b>: The name of the algorithm used to sign the CRL.</p> </li> <li> <p> <b>Issuer</b>: The X.500 distinguished name of your private CA that issued the CRL.</p> </li> <li> <p> <b>Last Update</b>: The issue date and time of this CRL.</p> </li> <li> <p> <b>Next Update</b>: The day and time by which the next CRL will be issued.</p> </li> <li> <p> <b>Revoked Certificates</b>: List of revoked certificates. Each list item contains the following information.</p> <ul> <li> <p> <b>Serial Number</b>: The serial number, in hexadecimal format, of the revoked certificate.</p> </li> <li> <p> <b>Revocation Date</b>: Date and time the certificate was revoked.</p> </li> <li> <p> <b>CRL Entry Extensions</b>: Optional extensions for the CRL entry.</p> <ul> <li> <p> <b>X509v3 CRL Reason Code</b>: Reason the certificate was revoked.</p> </li> </ul> </li> </ul> </li> <li> <p> <b>CRL Extensions</b>: Optional extensions for the CRL.</p> <ul> <li> <p> <b>X509v3 Authority Key Identifier</b>: Identifies the public key associated with the private key used to sign the certificate.</p> </li> <li> <p> <b>X509v3 CRL Number:</b>: Decimal sequence number for the CRL.</p> </li> </ul> </li> <li> <p> <b>Signature Algorithm</b>: Algorithm used by your private CA to sign the CRL.</p> </li> <li> <p> <b>Signature Value</b>: Signature computed over the CRL.</p> </li> </ul> <p>Certificate revocation lists created by Amazon Web Services Private CA are DER-encoded. You can use the following OpenSSL command to list a CRL.</p> <p> <code>openssl crl -inform DER -text -in <i>crl_path</i> -noout</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/crl-planning.html">Planning a certificate revocation list (CRL)</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i> </p>',
)

export type CrlConfiguration = typeof CrlConfigurationSchema.infer

export const OcspConfigurationSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Flag enabling use of the Online Certificate Status Protocol (OCSP) for validating certificate revocation status.',
    ),
  ),
  'OcspCustomCname?': type(CnameStringSchema).and(
    type('unknown').describe(
      '<p>By default, Amazon Web Services Private CA injects an Amazon Web Services domain into certificates being validated by the Online Certificate Status Protocol (OCSP). A customer can alternatively use this object to define a CNAME specifying a customized OCSP domain.</p> <note> <p>The content of a Canonical Name (CNAME) record must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in URIs. Additionally, the value of the CNAME must not include a protocol prefix such as "http://" or "https://".</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/ocsp-customize.html">Customizing Online Certificate Status Protocol (OCSP) </a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>Contains information to enable and configure Online Certificate Status Protocol (OCSP) for validating certificate revocation status.</p> <p>When you revoke a certificate, OCSP responses may take up to 60 minutes to reflect the new status.</p>',
)

export type OcspConfiguration = typeof OcspConfigurationSchema.infer

export const RevocationConfigurationSchema = type({
  'CrlConfiguration?': type(CrlConfigurationSchema).and(
    type('unknown').describe(
      'Configuration of the certificate revocation list (CRL), if any, maintained by your private CA. A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason a CRL update fails, Amazon Web Services Private CA makes further attempts every 15 minutes.',
    ),
  ),
  'OcspConfiguration?': type(OcspConfigurationSchema).and(
    type('unknown').describe(
      'Configuration of Online Certificate Status Protocol (OCSP) support, if any, maintained by your private CA. When you revoke a certificate, OCSP responses may take up to 60 minutes to reflect the new status.',
    ),
  ),
}).describe(
  'Certificate revocation information used by the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> actions. Your private certificate authority (CA) can configure Online Certificate Status Protocol (OCSP) support and/or maintain a certificate revocation list (CRL). OCSP returns validation information about certificates as requested by clients, and a CRL contains an updated list of certificates revoked by your CA. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> and <a href="https://docs.aws.amazon.com/privateca/latest/userguide/revocation-setup.html">Setting up a certificate revocation method</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i>.',
)

export type RevocationConfiguration = typeof RevocationConfigurationSchema.infer

export const CertificateAuthorityTypeSchema = type("'ROOT' | 'SUBORDINATE'")

export type CertificateAuthorityType = typeof CertificateAuthorityTypeSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

export const KeyStorageSecurityStandardSchema = type(
  "'FIPS_140_2_LEVEL_2_OR_HIGHER' | 'FIPS_140_2_LEVEL_3_OR_HIGHER'",
)

export type KeyStorageSecurityStandard = typeof KeyStorageSecurityStandardSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('Key (name) of the tag.')),
  'Value?': type(TagValueSchema).and(type('unknown').describe('Value of the tag.')),
}).describe(
  'Tags are labels that you can use to identify and organize your private CAs. Each tag consists of a key and an optional value. You can associate up to 50 tags with a private CA. To add one or more tags to a private CA, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_TagCertificateAuthority.html">TagCertificateAuthority</a> action. To remove a tag, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UntagCertificateAuthority.html">UntagCertificateAuthority</a> action. ',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagList = typeof TagListSchema.infer

export const CertificateAuthorityUsageModeSchema = type(
  "'GENERAL_PURPOSE' | 'SHORT_LIVED_CERTIFICATE'",
)

export type CertificateAuthorityUsageMode = typeof CertificateAuthorityUsageModeSchema.infer

export const CreateCertificateAuthorityRequestSchema = type({
  CertificateAuthorityConfiguration: type(CertificateAuthorityConfigurationSchema).and(
    type('unknown').describe(
      'Name and bit size of the private key algorithm, the name of the signing algorithm, and X.500 certificate subject information.',
    ),
  ),
  'RevocationConfiguration?': type(RevocationConfigurationSchema).and(
    type('unknown').describe(
      '<p>Contains information to enable Online Certificate Status Protocol (OCSP) support, to enable a certificate revocation list (CRL), to enable both, or to enable neither. The default is for both certificate validation mechanisms to be disabled. </p> <note> <p>The following requirements apply to revocation configurations.</p> <ul> <li> <p>A configuration disabling CRLs or OCSP must contain only the <code>Enabled=False</code> parameter, and will fail if other parameters such as <code>CustomCname</code> or <code>ExpirationInDays</code> are included.</p> </li> <li> <p>In a CRL configuration, the <code>S3BucketName</code> parameter must conform to <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">Amazon S3 bucket naming rules</a>.</p> </li> <li> <p>A configuration containing a custom Canonical Name (CNAME) parameter for CRLs or OCSP must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in a CNAME. </p> </li> <li> <p>In a CRL or OCSP configuration, the value of a CNAME parameter must not include a protocol prefix such as "http://" or "https://".</p> </li> </ul> </note> <p> For more information, see the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_OcspConfiguration.html">OcspConfiguration</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CrlConfiguration.html">CrlConfiguration</a> types.</p>',
    ),
  ),
  CertificateAuthorityType: type(CertificateAuthorityTypeSchema).and(
    type('unknown').describe('The type of the certificate authority.'),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Custom string that can be used to distinguish between calls to the <b>CreateCertificateAuthority</b> action. Idempotency tokens for <b>CreateCertificateAuthority</b> time out after five minutes. Therefore, if you call <b>CreateCertificateAuthority</b> multiple times with the same idempotency token within five minutes, Amazon Web Services Private CA recognizes that you are requesting only certificate authority and will issue only one. If you change the idempotency token for each call, Amazon Web Services Private CA recognizes that you are requesting multiple certificate authorities.',
    ),
  ),
  'KeyStorageSecurityStandard?': type(KeyStorageSecurityStandardSchema).and(
    type('unknown').describe(
      '<p>Specifies a cryptographic key management compliance standard used for handling CA keys.</p> <p>Default: FIPS_140_2_LEVEL_3_OR_HIGHER</p> <p> <i>Note:</i> <code>FIPS_140_2_LEVEL_3_OR_HIGHER</code> is not supported in the following Regions:</p> <ul> <li> <p>ap-northeast-3</p> </li> <li> <p>ap-southeast-3</p> </li> </ul> <p>When creating a CA in these Regions, you must provide <code>FIPS_140_2_LEVEL_2_OR_HIGHER</code> as the argument for <code>KeyStorageSecurityStandard</code>. Failure to do this results in an <code>InvalidArgsException</code> with the message, "A certificate authority cannot be created in this region with the specified security standard."</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Key-value pairs that will be attached to the new private CA. You can associate up to 50 tags with a private CA. For information using tags with IAM to manage permissions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.',
    ),
  ),
  'UsageMode?': type(CertificateAuthorityUsageModeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the CA issues general-purpose certificates that typically require a revocation mechanism, or short-lived certificates that may optionally omit revocation because they expire quickly. Short-lived certificate validity is limited to seven days.</p> <p>The default value is GENERAL_PURPOSE.</p>',
    ),
  ),
})

export type CreateCertificateAuthorityRequest = typeof CreateCertificateAuthorityRequestSchema.infer

export const InvalidArgsExceptionSchema = type('unknown')

export type InvalidArgsException = typeof InvalidArgsExceptionSchema.infer

export const InvalidPolicyExceptionSchema = type('unknown')

export type InvalidPolicyException = typeof InvalidPolicyExceptionSchema.infer

export const InvalidTagExceptionSchema = type('unknown')

export type InvalidTagException = typeof InvalidTagExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const AuditReportIdSchema = type('string')
  .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type AuditReportId = typeof AuditReportIdSchema.infer

export const S3KeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type S3Key = typeof S3KeySchema.infer

export const CreateCertificateAuthorityAuditReportResponseSchema = type({
  'AuditReportId?': type(AuditReportIdSchema).and(
    type('unknown').describe('An alphanumeric string that contains a report identifier.'),
  ),
  'S3Key?': type(S3KeySchema).and(
    type('unknown').describe(
      'The <b>key</b> that uniquely identifies the report file in your S3 bucket.',
    ),
  ),
})

export type CreateCertificateAuthorityAuditReportResponse =
  typeof CreateCertificateAuthorityAuditReportResponseSchema.infer

export const S3BucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const AuditReportResponseFormatSchema = type("'JSON' | 'CSV'")

export type AuditReportResponseFormat = typeof AuditReportResponseFormatSchema.infer

export const CreateCertificateAuthorityAuditReportRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the CA to be audited. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>.</p>',
    ),
  ),
  S3BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket that will contain the audit report.'),
  ),
  AuditReportResponseFormat: type(AuditReportResponseFormatSchema).and(
    type('unknown').describe(
      'The format in which to create the report. This can be either <b>JSON</b> or <b>CSV</b>.',
    ),
  ),
})

export type CreateCertificateAuthorityAuditReportRequest =
  typeof CreateCertificateAuthorityAuditReportRequestSchema.infer

export const RequestInProgressExceptionSchema = type('unknown')

export type RequestInProgressException = typeof RequestInProgressExceptionSchema.infer

export const RequestFailedExceptionSchema = type('unknown')

export type RequestFailedException = typeof RequestFailedExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidArnExceptionSchema = type('unknown')

export type InvalidArnException = typeof InvalidArnExceptionSchema.infer

export const InvalidStateExceptionSchema = type('unknown')

export type InvalidStateException = typeof InvalidStateExceptionSchema.infer

export const PrincipalSchema = type('string')
  .and(/^[^*]+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Principal = typeof PrincipalSchema.infer

export const AccountIdSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const ActionTypeSchema = type("'IssueCertificate' | 'GetCertificate' | 'ListPermissions'")

export type ActionType = typeof ActionTypeSchema.infer

export const ActionListSchema = type(type(ActionTypeSchema).array()).and(
  type('1 <= unknown[] <= 3'),
)

export type ActionList = typeof ActionListSchema.infer

export const CreatePermissionRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the CA that grants the permissions. You can find the ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
    ),
  ),
  Principal: type(PrincipalSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service or identity that receives the permission. At this time, the only valid principal is <code>acm.amazonaws.com</code>.',
    ),
  ),
  'SourceAccount?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the calling account.'),
  ),
  Actions: type(ActionListSchema).and(
    type('unknown').describe(
      'The actions that the specified Amazon Web Services service principal can use. These include <code>IssueCertificate</code>, <code>GetCertificate</code>, and <code>ListPermissions</code>.',
    ),
  ),
})

export type CreatePermissionRequest = typeof CreatePermissionRequestSchema.infer

export const PermissionAlreadyExistsExceptionSchema = type('unknown')

export type PermissionAlreadyExistsException = typeof PermissionAlreadyExistsExceptionSchema.infer

export const PermanentDeletionTimeInDaysSchema = type('number.integer >= 7 & number.integer <= 30')

export type PermanentDeletionTimeInDays = typeof PermanentDeletionTimeInDaysSchema.infer

export const DeleteCertificateAuthorityRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
    ),
  ),
  'PermanentDeletionTimeInDays?': type(PermanentDeletionTimeInDaysSchema).and(
    type('unknown').describe(
      'The number of days to make a CA restorable after it has been deleted. This can be anywhere from 7 to 30 days, with 30 being the default.',
    ),
  ),
})

export type DeleteCertificateAuthorityRequest = typeof DeleteCertificateAuthorityRequestSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const DeletePermissionRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Number (ARN) of the private CA that issued the permissions. You can find the CA\'s ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
    ),
  ),
  Principal: type(PrincipalSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service or identity that will have its CA permissions revoked. At this time, the only valid service principal is <code>acm.amazonaws.com</code> ',
    ),
  ),
  'SourceAccount?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account that calls this action.'),
  ),
})

export type DeletePermissionRequest = typeof DeletePermissionRequestSchema.infer

export const DeletePolicyRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the private CA that will have its policy deleted. You can find the CA\'s ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. The ARN value must have the form <code>arn:aws:acm-pca:region:account:certificate-authority/01234567-89ab-cdef-0123-0123456789ab</code>. ',
    ),
  ),
})

export type DeletePolicyRequest = typeof DeletePolicyRequestSchema.infer

export const LockoutPreventedExceptionSchema = type('unknown')

export type LockoutPreventedException = typeof LockoutPreventedExceptionSchema.infer

export const TStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TStamp = typeof TStampSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const CertificateAuthorityStatusSchema = type(
  "'CREATING' | 'PENDING_CERTIFICATE' | 'ACTIVE' | 'DELETED' | 'DISABLED' | 'EXPIRED' | 'FAILED'",
)

export type CertificateAuthorityStatus = typeof CertificateAuthorityStatusSchema.infer

export const FailureReasonSchema = type("'REQUEST_TIMED_OUT' | 'UNSUPPORTED_ALGORITHM' | 'OTHER'")

export type FailureReason = typeof FailureReasonSchema.infer

export const CertificateAuthoritySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) for your private certificate authority (CA). The format is <code> <i>12345678-1234-1234-1234-123456789012</i> </code>.',
    ),
  ),
  'OwnerAccount?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID that owns the certificate authority.',
    ),
  ),
  'CreatedAt?': type(TStampSchema).and(
    type('unknown').describe('Date and time at which your private CA was created.'),
  ),
  'LastStateChangeAt?': type(TStampSchema).and(
    type('unknown').describe('Date and time at which your private CA was last updated.'),
  ),
  'Type?': type(CertificateAuthorityTypeSchema).and(
    type('unknown').describe('Type of your private CA.'),
  ),
  'Serial?': type(StringSchema).and(type('unknown').describe('Serial number of your private CA.')),
  'Status?': type(CertificateAuthorityStatusSchema).and(
    type('unknown').describe('Status of your private CA.'),
  ),
  'NotBefore?': type(TStampSchema).and(
    type('unknown').describe(
      'Date and time before which your private CA certificate is not valid.',
    ),
  ),
  'NotAfter?': type(TStampSchema).and(
    type('unknown').describe('Date and time after which your private CA certificate is not valid.'),
  ),
  'FailureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('Reason the request to create your private CA failed.'),
  ),
  'CertificateAuthorityConfiguration?': type(CertificateAuthorityConfigurationSchema).and(
    type('unknown').describe('Your private CA configuration.'),
  ),
  'RevocationConfiguration?': type(RevocationConfigurationSchema).and(
    type('unknown').describe(
      'Information about the Online Certificate Status Protocol (OCSP) configuration or certificate revocation list (CRL) created and maintained by your private CA. ',
    ),
  ),
  'RestorableUntil?': type(TStampSchema).and(
    type('unknown').describe(
      'The period during which a deleted CA can be restored. For more information, see the <code>PermanentDeletionTimeInDays</code> parameter of the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeleteCertificateAuthorityRequest.html">DeleteCertificateAuthorityRequest</a> action. ',
    ),
  ),
  'KeyStorageSecurityStandard?': type(KeyStorageSecurityStandardSchema).and(
    type('unknown').describe(
      '<p>Defines a cryptographic key management compliance standard used for handling CA keys. </p> <p>Default: FIPS_140_2_LEVEL_3_OR_HIGHER</p> <p>Note: Amazon Web Services Region ap-northeast-3 supports only FIPS_140_2_LEVEL_2_OR_HIGHER. You must explicitly specify this parameter and value when creating a CA in that Region. Specifying a different value (or no value) results in an <code>InvalidArgsException</code> with the message "A certificate authority cannot be created in this region with the specified security standard."</p>',
    ),
  ),
  'UsageMode?': type(CertificateAuthorityUsageModeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the CA issues general-purpose certificates that typically require a revocation mechanism, or short-lived certificates that may optionally omit revocation because they expire quickly. Short-lived certificate validity is limited to seven days.</p> <p>The default value is GENERAL_PURPOSE.</p>',
    ),
  ),
}).describe(
  'Contains information about your private certificate authority (CA). Your private CA can issue and revoke X.509 digital certificates. Digital certificates verify that the entity named in the certificate <b>Subject</b> field owns or controls the public key contained in the <b>Subject Public Key Info</b> field. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action to create your private CA. You must then call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificateAuthorityCertificate.html">GetCertificateAuthorityCertificate</a> action to retrieve a private CA certificate signing request (CSR). Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA certificate. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ImportCertificateAuthorityCertificate.html">ImportCertificateAuthorityCertificate</a> action to import the signed certificate into Certificate Manager (ACM). ',
)

export type CertificateAuthority = typeof CertificateAuthoritySchema.infer

export const DescribeCertificateAuthorityResponseSchema = type({
  'CertificateAuthority?': type(CertificateAuthoritySchema).and(
    type('unknown').describe(
      'A <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CertificateAuthority.html">CertificateAuthority</a> structure that contains information about your private CA.',
    ),
  ),
})

export type DescribeCertificateAuthorityResponse =
  typeof DescribeCertificateAuthorityResponseSchema.infer

export const DescribeCertificateAuthorityRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
    ),
  ),
})

export type DescribeCertificateAuthorityRequest =
  typeof DescribeCertificateAuthorityRequestSchema.infer

export const AuditReportStatusSchema = type("'CREATING' | 'SUCCESS' | 'FAILED'")

export type AuditReportStatus = typeof AuditReportStatusSchema.infer

export const DescribeCertificateAuthorityAuditReportResponseSchema = type({
  'AuditReportStatus?': type(AuditReportStatusSchema).and(
    type('unknown').describe(
      'Specifies whether report creation is in progress, has succeeded, or has failed.',
    ),
  ),
  'S3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('Name of the S3 bucket that contains the report.'),
  ),
  'S3Key?': type(S3KeySchema).and(
    type('unknown').describe(
      'S3 <b>key</b> that uniquely identifies the report file in your S3 bucket.',
    ),
  ),
  'CreatedAt?': type(TStampSchema).and(
    type('unknown').describe('The date and time at which the report was created.'),
  ),
})

export type DescribeCertificateAuthorityAuditReportResponse =
  typeof DescribeCertificateAuthorityAuditReportResponseSchema.infer

export const DescribeCertificateAuthorityAuditReportRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the private CA. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
    ),
  ),
  AuditReportId: type(AuditReportIdSchema).and(
    type('unknown').describe(
      'The report ID returned by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthorityAuditReport.html">CreateCertificateAuthorityAuditReport</a> action.',
    ),
  ),
})

export type DescribeCertificateAuthorityAuditReportRequest =
  typeof DescribeCertificateAuthorityAuditReportRequestSchema.infer

export const CertificateBodySchema = type('string')

export type CertificateBody = typeof CertificateBodySchema.infer

export const CertificateChainSchema = type('string')

export type CertificateChain = typeof CertificateChainSchema.infer

export const GetCertificateResponseSchema = type({
  'Certificate?': type(CertificateBodySchema).and(
    type('unknown').describe(
      'The base64 PEM-encoded certificate specified by the <code>CertificateArn</code> parameter.',
    ),
  ),
  'CertificateChain?': type(CertificateChainSchema).and(
    type('unknown').describe(
      'The base64 PEM-encoded certificate chain that chains up to the root CA certificate that you used to sign your private CA certificate. ',
    ),
  ),
})

export type GetCertificateResponse = typeof GetCertificateResponseSchema.infer

export const GetCertificateRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
    ),
  ),
  CertificateArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the issued certificate. The ARN contains the certificate serial number and must be in the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i>/certificate/<i>286535153982981100925020015808220737245</i> </code> </p>',
    ),
  ),
})

export type GetCertificateRequest = typeof GetCertificateRequestSchema.infer

export const GetCertificateAuthorityCertificateResponseSchema = type({
  'Certificate?': type(CertificateBodySchema).and(
    type('unknown').describe('Base64-encoded certificate authority (CA) certificate.'),
  ),
  'CertificateChain?': type(CertificateChainSchema).and(
    type('unknown').describe(
      'Base64-encoded certificate chain that includes any intermediate certificates and chains up to root certificate that you used to sign your private CA certificate. The chain does not include your private CA certificate. If this is a root CA, the value will be null.',
    ),
  ),
})

export type GetCertificateAuthorityCertificateResponse =
  typeof GetCertificateAuthorityCertificateResponseSchema.infer

export const GetCertificateAuthorityCertificateRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of your private CA. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
    ),
  ),
})

export type GetCertificateAuthorityCertificateRequest =
  typeof GetCertificateAuthorityCertificateRequestSchema.infer

export const CsrBodySchema = type('string')

export type CsrBody = typeof CsrBodySchema.infer

export const GetCertificateAuthorityCsrResponseSchema = type({
  'Csr?': type(CsrBodySchema).and(
    type('unknown').describe(
      'The base64 PEM-encoded certificate signing request (CSR) for your private CA certificate.',
    ),
  ),
})

export type GetCertificateAuthorityCsrResponse =
  typeof GetCertificateAuthorityCsrResponseSchema.infer

export const GetCertificateAuthorityCsrRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
})

export type GetCertificateAuthorityCsrRequest = typeof GetCertificateAuthorityCsrRequestSchema.infer

export const AWSPolicySchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20480 || ctx.mustBe('at most 20480 characters'))

export type AWSPolicy = typeof AWSPolicySchema.infer

export const GetPolicyResponseSchema = type({
  'Policy?': type(AWSPolicySchema).and(
    type('unknown').describe('The policy attached to the private CA as a JSON document.'),
  ),
})

export type GetPolicyResponse = typeof GetPolicyResponseSchema.infer

export const GetPolicyRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Number (ARN) of the private CA that will have its policy retrieved. You can find the CA's ARN by calling the ListCertificateAuthorities action. ",
    ),
  ),
})

export type GetPolicyRequest = typeof GetPolicyRequestSchema.infer

export const CertificateBodyBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type CertificateBodyBlob = typeof CertificateBodyBlobSchema.infer

export const CertificateChainBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))

export type CertificateChainBlob = typeof CertificateChainBlobSchema.infer

export const ImportCertificateAuthorityCertificateRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
  Certificate: type(CertificateBodyBlobSchema).and(
    type('unknown').describe(
      'The PEM-encoded certificate for a private CA. This may be a self-signed certificate in the case of a root CA, or it may be signed by another CA that you control.',
    ),
  ),
  'CertificateChain?': type(CertificateChainBlobSchema).and(
    type('unknown').describe(
      "<p>A PEM-encoded file that contains all of your certificates, other than the certificate you're importing, chaining up to your root CA. Your Amazon Web Services Private CA-hosted or on-premises root certificate is the last in the chain, and each certificate in the chain signs the one preceding. </p> <p>This parameter must be supplied when you import a subordinate CA. When you import a root CA, there is no chain.</p>",
    ),
  ),
})

export type ImportCertificateAuthorityCertificateRequest =
  typeof ImportCertificateAuthorityCertificateRequestSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const MalformedCertificateExceptionSchema = type('unknown')

export type MalformedCertificateException = typeof MalformedCertificateExceptionSchema.infer

export const CertificateMismatchExceptionSchema = type('unknown')

export type CertificateMismatchException = typeof CertificateMismatchExceptionSchema.infer

export const IssueCertificateResponseSchema = type({
  'CertificateArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the issued certificate and the certificate serial number. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i>/certificate/<i>286535153982981100925020015808220737245</i> </code> </p>',
    ),
  ),
})

export type IssueCertificateResponse = typeof IssueCertificateResponseSchema.infer

export const PolicyQualifierIdSchema = type("'CPS'")

export type PolicyQualifierId = typeof PolicyQualifierIdSchema.infer

export const QualifierSchema = type({
  CpsUri: type(String256Schema).and(
    type('unknown').describe(
      'Contains a pointer to a certification practice statement (CPS) published by the CA.',
    ),
  ),
}).describe(
  'Defines a <code>PolicyInformation</code> qualifier. Amazon Web Services Private CA supports the <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.4">certification practice statement (CPS) qualifier</a> defined in RFC 5280. ',
)

export type Qualifier = typeof QualifierSchema.infer

export const PolicyQualifierInfoSchema = type({
  PolicyQualifierId: type(PolicyQualifierIdSchema).and(
    type('unknown').describe('Identifies the qualifier modifying a <code>CertPolicyId</code>.'),
  ),
  Qualifier: type(QualifierSchema).and(
    type('unknown').describe(
      'Defines the qualifier type. Amazon Web Services Private CA supports the use of a URI for a CPS qualifier in this field.',
    ),
  ),
}).describe(
  'Modifies the <code>CertPolicyId</code> of a <code>PolicyInformation</code> object with a qualifier. Amazon Web Services Private CA supports the certification practice statement (CPS) qualifier.',
)

export type PolicyQualifierInfo = typeof PolicyQualifierInfoSchema.infer

export const PolicyQualifierInfoListSchema = type(type(PolicyQualifierInfoSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type PolicyQualifierInfoList = typeof PolicyQualifierInfoListSchema.infer

export const PolicyInformationSchema = type({
  CertPolicyId: type(CustomObjectIdentifierSchema).and(
    type('unknown').describe(
      'Specifies the object identifier (OID) of the certificate policy under which the certificate was issued. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
    ),
  ),
  'PolicyQualifiers?': type(PolicyQualifierInfoListSchema).and(
    type('unknown').describe(
      'Modifies the given <code>CertPolicyId</code> with a qualifier. Amazon Web Services Private CA supports the certification practice statement (CPS) qualifier.',
    ),
  ),
}).describe('Defines the X.509 <code>CertificatePolicies</code> extension.')

export type PolicyInformation = typeof PolicyInformationSchema.infer

export const CertificatePolicyListSchema = type(type(PolicyInformationSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type CertificatePolicyList = typeof CertificatePolicyListSchema.infer

export const ExtendedKeyUsageTypeSchema = type(
  "'SERVER_AUTH' | 'CLIENT_AUTH' | 'CODE_SIGNING' | 'EMAIL_PROTECTION' | 'TIME_STAMPING' | 'OCSP_SIGNING' | 'SMART_CARD_LOGIN' | 'DOCUMENT_SIGNING' | 'CERTIFICATE_TRANSPARENCY'",
)

export type ExtendedKeyUsageType = typeof ExtendedKeyUsageTypeSchema.infer

export const ExtendedKeyUsageSchema = type({
  'ExtendedKeyUsageType?': type(ExtendedKeyUsageTypeSchema).and(
    type('unknown').describe(
      'Specifies a standard <code>ExtendedKeyUsage</code> as defined as in <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.12">RFC 5280</a>.',
    ),
  ),
  'ExtendedKeyUsageObjectIdentifier?': type(CustomObjectIdentifierSchema).and(
    type('unknown').describe(
      'Specifies a custom <code>ExtendedKeyUsage</code> with an object identifier (OID).',
    ),
  ),
}).describe(
  'Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the <code>KeyUsage</code> extension.',
)

export type ExtendedKeyUsage = typeof ExtendedKeyUsageSchema.infer

export const ExtendedKeyUsageListSchema = type(type(ExtendedKeyUsageSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type ExtendedKeyUsageList = typeof ExtendedKeyUsageListSchema.infer

export const GeneralNameListSchema = type(type(GeneralNameSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type GeneralNameList = typeof GeneralNameListSchema.infer

export const Base64String1To4096Schema = type('string')
  .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type Base64String1To4096 = typeof Base64String1To4096Schema.infer

export const CustomExtensionSchema = type({
  ObjectIdentifier: type(CustomObjectIdentifierSchema).and(
    type('unknown').describe(
      '<p/> <p>Specifies the object identifier (OID) of the X.509 extension. For more information, see the <a href="https://oidref.com/2.5.29">Global OID reference database.</a> </p>',
    ),
  ),
  Value: type(Base64String1To4096Schema).and(
    type('unknown').describe(
      '<p/> <p>Specifies the base64-encoded value of the X.509 extension.</p>',
    ),
  ),
  'Critical?': type(BooleanSchema).and(
    type('unknown').describe('<p/> <p>Specifies the critical flag of the X.509 extension.</p>'),
  ),
}).describe(
  '<p/> <p>Specifies the X.509 extension information for a certificate.</p> <p>Extensions present in <code>CustomExtensions</code> follow the <code>ApiPassthrough</code> <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">template rules</a>. </p>',
)

export type CustomExtension = typeof CustomExtensionSchema.infer

export const CustomExtensionListSchema = type(type(CustomExtensionSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type CustomExtensionList = typeof CustomExtensionListSchema.infer

export const ExtensionsSchema = type({
  'CertificatePolicies?': type(CertificatePolicyListSchema).and(
    type('unknown').describe(
      '<p>Contains a sequence of one or more policy information terms, each of which consists of an object identifier (OID) and optional qualifiers. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.</p> <p>In an end-entity certificate, these terms indicate the policy under which the certificate was issued and the purposes for which it may be used. In a CA certificate, these terms limit the set of policies for certification paths that include this certificate.</p>',
    ),
  ),
  'ExtendedKeyUsage?': type(ExtendedKeyUsageListSchema).and(
    type('unknown').describe(
      'Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the <code>KeyUsage</code> extension.',
    ),
  ),
  'KeyUsage?': KeyUsageSchema,
  'SubjectAlternativeNames?': type(GeneralNameListSchema).and(
    type('unknown').describe(
      'The subject alternative name extension allows identities to be bound to the subject of the certificate. These identities may be included in addition to or in place of the identity in the subject field of the certificate.',
    ),
  ),
  'CustomExtensions?': type(CustomExtensionListSchema).and(
    type('unknown').describe(
      '<p/> <p>Contains a sequence of one or more X.509 extensions, each of which consists of an object identifier (OID), a base64-encoded value, and the critical flag. For more information, see the <a href="https://oidref.com/2.5.29">Global OID reference database.</a> </p>',
    ),
  ),
}).describe('Contains X.509 extension information for a certificate.')

export type Extensions = typeof ExtensionsSchema.infer

export const ApiPassthroughSchema = type({
  'Extensions?': type(ExtensionsSchema).and(
    type('unknown').describe('Specifies X.509 extension information for a certificate.'),
  ),
  'Subject?': ASN1SubjectSchema,
}).describe(
  '<p>Contains X.509 certificate information to be placed in an issued certificate. An <code>APIPassthrough</code> or <code>APICSRPassthrough</code> template variant must be selected, or else this parameter is ignored. </p> <p>If conflicting or duplicate certificate information is supplied from other sources, Amazon Web Services Private CA applies <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">order of operation rules</a> to determine what information is used.</p>',
)

export type ApiPassthrough = typeof ApiPassthroughSchema.infer

export const CsrBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type CsrBlob = typeof CsrBlobSchema.infer

export const PositiveLongSchema = type('number.integer >= 1')

export type PositiveLong = typeof PositiveLongSchema.infer

export const ValidityPeriodTypeSchema = type(
  "'END_DATE' | 'ABSOLUTE' | 'DAYS' | 'MONTHS' | 'YEARS'",
)

export type ValidityPeriodType = typeof ValidityPeriodTypeSchema.infer

export const ValiditySchema = type({
  Value: type(PositiveLongSchema).and(
    type('unknown').describe(
      'A long integer interpreted according to the value of <code>Type</code>, below.',
    ),
  ),
  Type: type(ValidityPeriodTypeSchema).and(
    type('unknown').describe(
      '<p>Determines how <i>Amazon Web Services Private CA</i> interprets the <code>Value</code> parameter, an integer. Supported validity types include those listed below. Type definitions with values include a sample input value and the resulting output. </p> <p> <code>END_DATE</code>: The specific date and time when the certificate will expire, expressed using UTCTime (YYMMDDHHMMSS) or GeneralizedTime (YYYYMMDDHHMMSS) format. When UTCTime is used, if the year field (YY) is greater than or equal to 50, the year is interpreted as 19YY. If the year field is less than 50, the year is interpreted as 20YY.</p> <ul> <li> <p>Sample input value: 491231235959 (UTCTime format)</p> </li> <li> <p>Output expiration date/time: 12/31/2049 23:59:59</p> </li> </ul> <p> <code>ABSOLUTE</code>: The specific date and time when the validity of a certificate will start or expire, expressed in seconds since the Unix Epoch. </p> <ul> <li> <p>Sample input value: 2524608000</p> </li> <li> <p>Output expiration date/time: 01/01/2050 00:00:00</p> </li> </ul> <p> <code>DAYS</code>, <code>MONTHS</code>, <code>YEARS</code>: The relative time from the moment of issuance until the certificate will expire, expressed in days, months, or years. </p> <p>Example if <code>DAYS</code>, issued on 10/12/2020 at 12:34:54 UTC:</p> <ul> <li> <p>Sample input value: 90</p> </li> <li> <p>Output expiration date: 01/10/2020 12:34:54 UTC</p> </li> </ul> <p>The minimum validity duration for a certificate using relative time (<code>DAYS</code>) is one day. The minimum validity for a certificate using absolute time (<code>ABSOLUTE</code> or <code>END_DATE</code>) is one second.</p>',
    ),
  ),
}).describe(
  '<p>Validity specifies the period of time during which a certificate is valid. Validity can be expressed as an explicit date and time when the validity of a certificate starts or expires, or as a span of time after issuance, stated in days, months, or years. For more information, see <a href="https://tools.ietf.org/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280.</p> <p>Amazon Web Services Private CA API consumes the <code>Validity</code> data type differently in two distinct parameters of the <code>IssueCertificate</code> action. The required parameter <code>IssueCertificate</code>:<code>Validity</code> specifies the end of a certificate\'s validity period. The optional parameter <code>IssueCertificate</code>:<code>ValidityNotBefore</code> specifies a customized starting time for the validity period.</p>',
)

export type Validity = typeof ValiditySchema.infer

export const IssueCertificateRequestSchema = type({
  'ApiPassthrough?': type(ApiPassthroughSchema).and(
    type('unknown').describe(
      '<p>Specifies X.509 certificate information to be included in the issued certificate. An <code>APIPassthrough</code> or <code>APICSRPassthrough</code> template variant must be selected, or else this parameter is ignored. For more information about using these templates, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html">Understanding Certificate Templates</a>.</p> <p>If conflicting or duplicate certificate information is supplied during certificate issuance, Amazon Web Services Private CA applies <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">order of operation rules</a> to determine what information is used.</p>',
    ),
  ),
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
  Csr: type(CsrBlobSchema).and(
    type('unknown').describe(
      '<p>The certificate signing request (CSR) for the certificate you want to issue. As an example, you can use the following OpenSSL command to create the CSR and a 2048 bit RSA private key. </p> <p> <code>openssl req -new -newkey rsa:2048 -days 365 -keyout private/test_cert_priv_key.pem -out csr/test_cert_.csr</code> </p> <p>If you have a configuration file, you can then use the following OpenSSL command. The <code>usr_cert</code> block in the configuration file contains your X509 version 3 extensions. </p> <p> <code>openssl req -new -config openssl_rsa.cnf -extensions usr_cert -newkey rsa:2048 -days 365 -keyout private/test_cert_priv_key.pem -out csr/test_cert_.csr</code> </p> <p>Note: A CSR must provide either a <i>subject name</i> or a <i>subject alternative name</i> or the request will be rejected. </p>',
    ),
  ),
  SigningAlgorithm: type(SigningAlgorithmSchema).and(
    type('unknown').describe(
      "<p>The name of the algorithm that will be used to sign the certificate to be issued. </p> <p>This parameter should not be confused with the <code>SigningAlgorithm</code> parameter used to sign a CSR in the <code>CreateCertificateAuthority</code> action.</p> <note> <p>The specified signing algorithm family (RSA or ECDSA) much match the algorithm family of the CA's secret key.</p> </note>",
    ),
  ),
  'TemplateArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>Specifies a custom configuration template to use when issuing a certificate. If this parameter is not provided, Amazon Web Services Private CA defaults to the <code>EndEntityCertificate/V1</code> template. For CA certificates, you should choose the shortest path length that meets your needs. The path length is indicated by the PathLen<i>N</i> portion of the ARN, where <i>N</i> is the <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaTerms.html#terms-cadepth">CA depth</a>.</p> <p>Note: The CA depth configured on a subordinate CA certificate must not exceed the limit set by its parents in the CA hierarchy.</p> <p>For a list of <code>TemplateArn</code> values supported by Amazon Web Services Private CA, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html">Understanding Certificate Templates</a>.</p>',
    ),
  ),
  Validity: type(ValiditySchema).and(
    type('unknown').describe(
      '<p>Information describing the end of the validity period of the certificate. This parameter sets the “Not After” date for the certificate.</p> <p>Certificate validity is the period of time during which a certificate is valid. Validity can be expressed as an explicit date and time when the certificate expires, or as a span of time after issuance, stated in days, months, or years. For more information, see <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280. </p> <p>This value is unaffected when <code>ValidityNotBefore</code> is also specified. For example, if <code>Validity</code> is set to 20 days in the future, the certificate will expire 20 days from issuance time regardless of the <code>ValidityNotBefore</code> value.</p> <p>The end of the validity period configured on a certificate must not exceed the limit set on its parents in the CA hierarchy.</p>',
    ),
  ),
  'ValidityNotBefore?': type(ValiditySchema).and(
    type('unknown').describe(
      '<p>Information describing the start of the validity period of the certificate. This parameter sets the “Not Before" date for the certificate.</p> <p>By default, when issuing a certificate, Amazon Web Services Private CA sets the "Not Before" date to the issuance time minus 60 minutes. This compensates for clock inconsistencies across computer systems. The <code>ValidityNotBefore</code> parameter can be used to customize the “Not Before” value. </p> <p>Unlike the <code>Validity</code> parameter, the <code>ValidityNotBefore</code> parameter is optional.</p> <p>The <code>ValidityNotBefore</code> value is expressed as an explicit date and time, using the <code>Validity</code> type value <code>ABSOLUTE</code>. For more information, see <a href="https://docs.aws.amazon.com/acm-pca/latest/APIReference/API_Validity.html">Validity</a> in this API reference and <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280.</p>',
    ),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Alphanumeric string that can be used to distinguish between calls to the <b>IssueCertificate</b> action. Idempotency tokens for <b>IssueCertificate</b> time out after one minute. Therefore, if you call <b>IssueCertificate</b> multiple times with the same idempotency token within one minute, Amazon Web Services Private CA recognizes that you are requesting only one certificate and will issue only one. If you change the idempotency token for each call, Amazon Web Services Private CA recognizes that you are requesting multiple certificates.',
    ),
  ),
})

export type IssueCertificateRequest = typeof IssueCertificateRequestSchema.infer

export const MalformedCSRExceptionSchema = type('unknown')

export type MalformedCSRException = typeof MalformedCSRExceptionSchema.infer

export const CertificateAuthoritiesSchema = type(CertificateAuthoritySchema).array()

export type CertificateAuthorities = typeof CertificateAuthoritiesSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListCertificateAuthoritiesResponseSchema = type({
  'CertificateAuthorities?': type(CertificateAuthoritiesSchema).and(
    type('unknown').describe(
      'Summary information about each certificate authority you have created.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When the list is truncated, this value is present and should be used for the <code>NextToken</code> parameter in a subsequent pagination request.',
    ),
  ),
})

export type ListCertificateAuthoritiesResponse =
  typeof ListCertificateAuthoritiesResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResults = typeof MaxResultsSchema.infer

export const ResourceOwnerSchema = type("'SELF' | 'OTHER_ACCOUNTS'")

export type ResourceOwner = typeof ResourceOwnerSchema.infer

export const ListCertificateAuthoritiesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Use this parameter when paginating results in a subsequent request after you receive a response with truncated results. Set it to the value of the <code>NextToken</code> parameter from the response you just received.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Use this parameter when paginating results to specify the maximum number of items to return in the response on each page. If additional items exist beyond the number you specify, the <code>NextToken</code> element is sent in the response. Use this <code>NextToken</code> value in a subsequent request to retrieve additional items.',
    ),
  ),
  'ResourceOwner?': type(ResourceOwnerSchema).and(
    type('unknown').describe(
      'Use this parameter to filter the returned set of certificate authorities based on their owner. The default is SELF.',
    ),
  ),
})

export type ListCertificateAuthoritiesRequest = typeof ListCertificateAuthoritiesRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const PermissionSchema = type({
  'CertificateAuthorityArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the private CA from which the permission was issued.',
    ),
  ),
  'CreatedAt?': type(TStampSchema).and(
    type('unknown').describe('The time at which the permission was created.'),
  ),
  'Principal?': type(PrincipalSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service or entity that holds the permission. At this time, the only valid principal is <code>acm.amazonaws.com</code>.',
    ),
  ),
  'SourceAccount?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the account that assigned the permission.'),
  ),
  'Actions?': type(ActionListSchema).and(
    type('unknown').describe(
      'The private CA actions that can be performed by the designated Amazon Web Services service.',
    ),
  ),
  'Policy?': type(AWSPolicySchema).and(
    type('unknown').describe('The name of the policy that is associated with the permission.'),
  ),
}).describe(
  'Permissions designate which private CA actions can be performed by an Amazon Web Services service or entity. In order for ACM to automatically renew private certificates, you must give the ACM service principal all available permissions (<code>IssueCertificate</code>, <code>GetCertificate</code>, and <code>ListPermissions</code>). Permissions can be assigned with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreatePermission.html">CreatePermission</a> action, removed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeletePermission.html">DeletePermission</a> action, and listed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListPermissions.html">ListPermissions</a> action.',
)

export type Permission = typeof PermissionSchema.infer

export const PermissionListSchema = type(type(PermissionSchema).array()).and(type('unknown[] >= 0'))

export type PermissionList = typeof PermissionListSchema.infer

export const ListPermissionsResponseSchema = type({
  'Permissions?': type(PermissionListSchema).and(
    type('unknown').describe(
      'Summary information about each permission assigned by the specified private CA, including the action enabled, the policy provided, and the time of creation.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When the list is truncated, this value is present and should be used for the <b>NextToken</b> parameter in a subsequent pagination request. ',
    ),
  ),
})

export type ListPermissionsResponse = typeof ListPermissionsResponseSchema.infer

export const ListPermissionsRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of the private CA to inspect. You can find the ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must be of the form: <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> You can get a private CA\'s ARN by running the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When paginating results, use this parameter in a subsequent request after you receive a response with truncated results. Set it to the value of <b>NextToken</b> from the response you just received.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'When paginating results, use this parameter to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <b>NextToken</b> element is sent in the response. Use this <b>NextToken</b> value in a subsequent request to retrieve additional items.',
    ),
  ),
})

export type ListPermissionsRequest = typeof ListPermissionsRequestSchema.infer

export const ListTagsResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with your private CA.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When the list is truncated, this value is present and should be used for the <b>NextToken</b> parameter in a subsequent pagination request. ',
    ),
  ),
})

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ListTagsRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Use this parameter when paginating results in a subsequent request after you receive a response with truncated results. Set it to the value of <b>NextToken</b> from the response you just received.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Use this parameter when paginating results to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <b>NextToken</b> element is sent in the response. Use this <b>NextToken</b> value in a subsequent request to retrieve additional items.',
    ),
  ),
})

export type ListTagsRequest = typeof ListTagsRequestSchema.infer

export const PutPolicyRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Number (ARN) of the private CA to associate with the policy. The ARN of the CA can be found by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action.</p> <p/>',
    ),
  ),
  Policy: type(AWSPolicySchema).and(
    type('unknown').describe(
      'The path and file name of a JSON-formatted IAM policy to attach to the specified private CA resource. If this policy does not contain all required statements or if it includes any statement that is not allowed, the <code>PutPolicy</code> action returns an <code>InvalidPolicyException</code>. For information about IAM policy and statement structure, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policies-json">Overview of JSON Policies</a>.',
    ),
  ),
})

export type PutPolicyRequest = typeof PutPolicyRequestSchema.infer

export const RestoreCertificateAuthorityRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
})

export type RestoreCertificateAuthorityRequest =
  typeof RestoreCertificateAuthorityRequestSchema.infer

export const RevocationReasonSchema = type(
  "'UNSPECIFIED' | 'KEY_COMPROMISE' | 'CERTIFICATE_AUTHORITY_COMPROMISE' | 'AFFILIATION_CHANGED' | 'SUPERSEDED' | 'CESSATION_OF_OPERATION' | 'PRIVILEGE_WITHDRAWN' | 'A_A_COMPROMISE'",
)

export type RevocationReason = typeof RevocationReasonSchema.infer

export const RevokeCertificateRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>Amazon Resource Name (ARN) of the private CA that issued the certificate to be revoked. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
  CertificateSerial: type(String128Schema).and(
    type('unknown').describe(
      '<p>Serial number of the certificate to be revoked. This must be in hexadecimal format. You can retrieve the serial number by calling <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificate.html">GetCertificate</a> with the Amazon Resource Name (ARN) of the certificate you want and the ARN of your private CA. The <b>GetCertificate</b> action retrieves the certificate in the PEM format. You can use the following OpenSSL command to list the certificate in text format and copy the hexadecimal serial number. </p> <p> <code>openssl x509 -in <i>file_path</i> -text -noout</code> </p> <p>You can also copy the serial number from the console or use the <a href="https://docs.aws.amazon.com/acm/latest/APIReference/API_DescribeCertificate.html">DescribeCertificate</a> action in the <i>Certificate Manager API Reference</i>. </p>',
    ),
  ),
  RevocationReason: type(RevocationReasonSchema).and(
    type('unknown').describe('Specifies why you revoked the certificate.'),
  ),
})

export type RevokeCertificateRequest = typeof RevokeCertificateRequestSchema.infer

export const RequestAlreadyProcessedExceptionSchema = type('unknown')

export type RequestAlreadyProcessedException = typeof RequestAlreadyProcessedExceptionSchema.infer

export const TagCertificateAuthorityRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('List of tags to be associated with the CA.'),
  ),
})

export type TagCertificateAuthorityRequest = typeof TagCertificateAuthorityRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const UntagCertificateAuthorityRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('List of tags to be removed from the CA.'),
  ),
})

export type UntagCertificateAuthorityRequest = typeof UntagCertificateAuthorityRequestSchema.infer

export const UpdateCertificateAuthorityRequestSchema = type({
  CertificateAuthorityArn: type(ArnSchema).and(
    type('unknown').describe(
      '<p>Amazon Resource Name (ARN) of the private CA that issued the certificate to be revoked. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
    ),
  ),
  'RevocationConfiguration?': type(RevocationConfigurationSchema).and(
    type('unknown').describe(
      '<p>Contains information to enable Online Certificate Status Protocol (OCSP) support, to enable a certificate revocation list (CRL), to enable both, or to enable neither. If this parameter is not supplied, existing capibilites remain unchanged. For more information, see the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_OcspConfiguration.html">OcspConfiguration</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CrlConfiguration.html">CrlConfiguration</a> types.</p> <note> <p>The following requirements apply to revocation configurations.</p> <ul> <li> <p>A configuration disabling CRLs or OCSP must contain only the <code>Enabled=False</code> parameter, and will fail if other parameters such as <code>CustomCname</code> or <code>ExpirationInDays</code> are included.</p> </li> <li> <p>In a CRL configuration, the <code>S3BucketName</code> parameter must conform to <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">Amazon S3 bucket naming rules</a>.</p> </li> <li> <p>A configuration containing a custom Canonical Name (CNAME) parameter for CRLs or OCSP must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in a CNAME. </p> </li> <li> <p>In a CRL or OCSP configuration, the value of a CNAME parameter must not include a protocol prefix such as "http://" or "https://".</p> </li> </ul> </note>',
    ),
  ),
  'Status?': type(CertificateAuthorityStatusSchema).and(
    type('unknown').describe('Status of your private CA.'),
  ),
})

export type UpdateCertificateAuthorityRequest = typeof UpdateCertificateAuthorityRequestSchema.infer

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

export const postXAmzTargetACMPrivateCACreateCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.CreateCertificateAuthority'",
    })['~standard'],
  },
  json: { '~standard': CreateCertificateAuthorityRequestSchema['~standard'] },
  response: { '~standard': CreateCertificateAuthorityResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ACMPrivateCA.CreateCertificateAuthorityAuditReport'",
      })['~standard'],
    },
    json: { '~standard': CreateCertificateAuthorityAuditReportRequestSchema['~standard'] },
    response: { '~standard': CreateCertificateAuthorityAuditReportResponseSchema['~standard'] },
  },
)

export const postXAmzTargetACMPrivateCACreatePermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.CreatePermission'",
    })['~standard'],
  },
  json: { '~standard': CreatePermissionRequestSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCADeleteCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.DeleteCertificateAuthority'",
    })['~standard'],
  },
  json: { '~standard': DeleteCertificateAuthorityRequestSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCADeletePermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.DeletePermission'",
    })['~standard'],
  },
  json: { '~standard': DeletePermissionRequestSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCADeletePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.DeletePolicy'",
    })['~standard'],
  },
  json: { '~standard': DeletePolicyRequestSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCADescribeCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.DescribeCertificateAuthority'",
    })['~standard'],
  },
  json: { '~standard': DescribeCertificateAuthorityRequestSchema['~standard'] },
  response: { '~standard': DescribeCertificateAuthorityResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ACMPrivateCA.DescribeCertificateAuthorityAuditReport'",
      })['~standard'],
    },
    json: { '~standard': DescribeCertificateAuthorityAuditReportRequestSchema['~standard'] },
    response: { '~standard': DescribeCertificateAuthorityAuditReportResponseSchema['~standard'] },
  })

export const postXAmzTargetACMPrivateCAGetCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.GetCertificate'",
    })['~standard'],
  },
  json: { '~standard': GetCertificateRequestSchema['~standard'] },
  response: { '~standard': GetCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.GetCertificateAuthorityCertificate'",
    })['~standard'],
  },
  json: { '~standard': GetCertificateAuthorityCertificateRequestSchema['~standard'] },
  response: { '~standard': GetCertificateAuthorityCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAGetCertificateAuthorityCsrHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.GetCertificateAuthorityCsr'",
    })['~standard'],
  },
  json: { '~standard': GetCertificateAuthorityCsrRequestSchema['~standard'] },
  response: { '~standard': GetCertificateAuthorityCsrResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAGetPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.GetPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetPolicyRequestSchema['~standard'] },
  response: { '~standard': GetPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'ACMPrivateCA.ImportCertificateAuthorityCertificate'",
      })['~standard'],
    },
    json: { '~standard': ImportCertificateAuthorityCertificateRequestSchema['~standard'] },
  },
)

export const postXAmzTargetACMPrivateCAIssueCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.IssueCertificate'",
    })['~standard'],
  },
  json: { '~standard': IssueCertificateRequestSchema['~standard'] },
  response: { '~standard': IssueCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAListCertificateAuthoritiesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.ListCertificateAuthorities'",
    })['~standard'],
  },
  json: { '~standard': ListCertificateAuthoritiesRequestSchema['~standard'] },
  response: { '~standard': ListCertificateAuthoritiesResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAListPermissionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.ListPermissions'",
    })['~standard'],
  },
  json: { '~standard': ListPermissionsRequestSchema['~standard'] },
  response: { '~standard': ListPermissionsResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAListTagsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.ListTags'",
    })['~standard'],
  },
  json: { '~standard': ListTagsRequestSchema['~standard'] },
  response: { '~standard': ListTagsResponseSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAPutPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.PutPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutPolicyRequestSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCARestoreCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.RestoreCertificateAuthority'",
    })['~standard'],
  },
  json: { '~standard': RestoreCertificateAuthorityRequestSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCARevokeCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.RevokeCertificate'",
    })['~standard'],
  },
  json: { '~standard': RevokeCertificateRequestSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCATagCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.TagCertificateAuthority'",
    })['~standard'],
  },
  json: { '~standard': TagCertificateAuthorityRequestSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAUntagCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.UntagCertificateAuthority'",
    })['~standard'],
  },
  json: { '~standard': UntagCertificateAuthorityRequestSchema['~standard'] },
})

export const postXAmzTargetACMPrivateCAUpdateCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.UpdateCertificateAuthority'",
    })['~standard'],
  },
  json: { '~standard': UpdateCertificateAuthorityRequestSchema['~standard'] },
})
