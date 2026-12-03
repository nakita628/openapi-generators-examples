import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]*:[\w+=,.@-]+(\/[\w+=,.@-]+)*/),
  v.minCodePoints(5),
  v.maxCodePoints(200),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const CreateCertificateAuthorityResponseSchema = v.partial(
  v.object({
    CertificateAuthorityArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If successful, the Amazon Resource Name (ARN) of the certificate authority (CA). This is of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
        ),
      ),
    ]),
  }),
)

export type CreateCertificateAuthorityResponse = v.InferOutput<
  typeof CreateCertificateAuthorityResponseSchema
>

export const KeyAlgorithmSchema = v.picklist([
  'RSA_2048',
  'RSA_4096',
  'EC_prime256v1',
  'EC_secp384r1',
])

export type KeyAlgorithm = v.InferOutput<typeof KeyAlgorithmSchema>

export const SigningAlgorithmSchema = v.picklist([
  'SHA256WITHECDSA',
  'SHA384WITHECDSA',
  'SHA512WITHECDSA',
  'SHA256WITHRSA',
  'SHA384WITHRSA',
  'SHA512WITHRSA',
])

export type SigningAlgorithm = v.InferOutput<typeof SigningAlgorithmSchema>

export const CountryCodeStringSchema = v.pipe(v.string(), v.regex(/[A-Za-z]{2}/), v.codePoints(2))

export type CountryCodeString = v.InferOutput<typeof CountryCodeStringSchema>

export const String64Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))

export type String64 = v.InferOutput<typeof String64Schema>

export const ASN1PrintableString64Schema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9'()+-.?:\/= ]*/),
  v.minCodePoints(0),
  v.maxCodePoints(64),
)

export type ASN1PrintableString64 = v.InferOutput<typeof ASN1PrintableString64Schema>

export const String128Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))

export type String128 = v.InferOutput<typeof String128Schema>

export const String40Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40))

export type String40 = v.InferOutput<typeof String40Schema>

export const String16Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16))

export type String16 = v.InferOutput<typeof String16Schema>

export const String5Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(5))

export type String5 = v.InferOutput<typeof String5Schema>

export const String3Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(3))

export type String3 = v.InferOutput<typeof String3Schema>

export const CustomObjectIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^([0-2])\.([0-9]|([0-3][0-9]))((\.([0-9]+)){0,126})$/),
  v.minCodePoints(0),
  v.maxCodePoints(64),
)

export type CustomObjectIdentifier = v.InferOutput<typeof CustomObjectIdentifierSchema>

export const String1To256Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type String1To256 = v.InferOutput<typeof String1To256Schema>

export const CustomAttributeSchema = v.pipe(
  v.object({
    ObjectIdentifier: v.intersect([
      CustomObjectIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the object identifier (OID) of the attribute type of the relative distinguished name (RDN).',
        ),
      ),
    ]),
    Value: v.intersect([
      String1To256Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p/> <p>Specifies the attribute value of relative distinguished name (RDN).</p>',
        ),
      ),
    ]),
  }),
  v.description('Defines the X.500 relative distinguished name (RDN).'),
)

export type CustomAttribute = v.InferOutput<typeof CustomAttributeSchema>

export const CustomAttributeListSchema = v.pipe(
  v.array(CustomAttributeSchema),
  v.minLength(1),
  v.maxLength(30),
)

export type CustomAttributeList = v.InferOutput<typeof CustomAttributeListSchema>

export const ASN1SubjectSchema = v.pipe(
  v.partial(
    v.object({
      Country: v.intersect([
        CountryCodeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Two-digit code that specifies the country in which the certificate subject located.',
          ),
        ),
      ]),
      Organization: v.intersect([
        String64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Legal name of the organization with which the certificate subject is affiliated. ',
          ),
        ),
      ]),
      OrganizationalUnit: v.intersect([
        String64Schema,
        v.pipe(
          v.any(),
          v.description(
            'A subdivision or unit of the organization (such as sales or finance) with which the certificate subject is affiliated.',
          ),
        ),
      ]),
      DistinguishedNameQualifier: v.intersect([
        ASN1PrintableString64Schema,
        v.pipe(v.any(), v.description('Disambiguating information for the certificate subject.')),
      ]),
      State: v.intersect([
        String128Schema,
        v.pipe(v.any(), v.description('State in which the subject of the certificate is located.')),
      ]),
      CommonName: v.intersect([
        String64Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For CA and end-entity certificates in a private PKI, the common name (CN) can be any string within the length limit. </p> <p>Note: In publicly trusted certificates, the common name must be a fully qualified domain name (FQDN) associated with the certificate subject.</p>',
          ),
        ),
      ]),
      SerialNumber: v.intersect([
        ASN1PrintableString64Schema,
        v.pipe(v.any(), v.description('The certificate serial number.')),
      ]),
      Locality: v.intersect([
        String128Schema,
        v.pipe(
          v.any(),
          v.description(
            'The locality (such as a city or town) in which the certificate subject is located.',
          ),
        ),
      ]),
      Title: v.intersect([
        String64Schema,
        v.pipe(
          v.any(),
          v.description(
            'A title such as Mr. or Ms., which is pre-pended to the name to refer formally to the certificate subject.',
          ),
        ),
      ]),
      Surname: v.intersect([
        String40Schema,
        v.pipe(
          v.any(),
          v.description(
            'Family name. In the US and the UK, for example, the surname of an individual is ordered last. In Asian cultures the surname is typically ordered first.',
          ),
        ),
      ]),
      GivenName: v.intersect([String16Schema, v.pipe(v.any(), v.description('First name.'))]),
      Initials: v.intersect([
        String5Schema,
        v.pipe(
          v.any(),
          v.description(
            'Concatenation that typically contains the first letter of the <b>GivenName</b>, the first letter of the middle name if one exists, and the first letter of the <b>Surname</b>.',
          ),
        ),
      ]),
      Pseudonym: v.intersect([
        String128Schema,
        v.pipe(
          v.any(),
          v.description(
            'Typically a shortened version of a longer <b>GivenName</b>. For example, Jonathan is often shortened to John. Elizabeth is often shortened to Beth, Liz, or Eliza.',
          ),
        ),
      ]),
      GenerationQualifier: v.intersect([
        String3Schema,
        v.pipe(
          v.any(),
          v.description(
            'Typically a qualifier appended to the name of an individual. Examples include Jr. for junior, Sr. for senior, and III for third.',
          ),
        ),
      ]),
      CustomAttributes: v.intersect([
        CustomAttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p/> <p>Contains a sequence of one or more X.500 relative distinguished names (RDNs), each of which consists of an object identifier (OID) and a value. For more information, see NIST’s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.</p> <note> <p>Custom attributes cannot be used in combination with standard attributes.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the certificate subject. The <code>Subject</code> field in the certificate identifies the entity that owns or controls the public key in the certificate. The entity can be a user, computer, device, or service. The <code>Subject </code>must contain an X.500 distinguished name (DN). A DN is a sequence of relative distinguished names (RDNs). The RDNs are separated by commas in the certificate.',
  ),
)

export type ASN1Subject = v.InferOutput<typeof ASN1SubjectSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const KeyUsageSchema = v.pipe(
  v.partial(
    v.object({
      DigitalSignature: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description(' Key can be used for digital signing.')),
      ]),
      NonRepudiation: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Key can be used for non-repudiation.')),
      ]),
      KeyEncipherment: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Key can be used to encipher data.')),
      ]),
      DataEncipherment: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Key can be used to decipher data.')),
      ]),
      KeyAgreement: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Key can be used in a key-agreement protocol.')),
      ]),
      KeyCertSign: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Key can be used to sign certificates.')),
      ]),
      CRLSign: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Key can be used to sign CRLs.')),
      ]),
      EncipherOnly: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Key can be used only to encipher data.')),
      ]),
      DecipherOnly: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Key can be used only to decipher data.')),
      ]),
    }),
  ),
  v.description(
    'Defines one or more purposes for which the key contained in the certificate can be used. Default value for each option is false.',
  ),
)

export type KeyUsage = v.InferOutput<typeof KeyUsageSchema>

export const AccessMethodTypeSchema = v.picklist([
  'CA_REPOSITORY',
  'RESOURCE_PKI_MANIFEST',
  'RESOURCE_PKI_NOTIFY',
])

export type AccessMethodType = v.InferOutput<typeof AccessMethodTypeSchema>

export const AccessMethodSchema = v.pipe(
  v.partial(
    v.object({
      CustomObjectIdentifier: v.intersect([
        CustomObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object identifier (OID) specifying the <code>AccessMethod</code>. The OID must satisfy the regular expression shown below. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
          ),
        ),
      ]),
      AccessMethodType: v.intersect([
        AccessMethodTypeSchema,
        v.pipe(v.any(), v.description('Specifies the <code>AccessMethod</code>.')),
      ]),
    }),
  ),
  v.description(
    'Describes the type and format of extension access. Only one of <code>CustomObjectIdentifier</code> or <code>AccessMethodType</code> may be provided. Providing both results in <code>InvalidArgsException</code>.',
  ),
)

export type AccessMethod = v.InferOutput<typeof AccessMethodSchema>

export const String256Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type String256 = v.InferOutput<typeof String256Schema>

export const OtherNameSchema = v.pipe(
  v.object({
    TypeId: v.intersect([
      CustomObjectIdentifierSchema,
      v.pipe(v.any(), v.description('Specifies an OID. ')),
    ]),
    Value: v.intersect([
      String256Schema,
      v.pipe(v.any(), v.description('Specifies an OID value.')),
    ]),
  }),
  v.description(
    'Defines a custom ASN.1 X.400 <code>GeneralName</code> using an object identifier (OID) and value. The OID must satisfy the regular expression shown below. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
  ),
)

export type OtherName = v.InferOutput<typeof OtherNameSchema>

export const String253Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(253))

export type String253 = v.InferOutput<typeof String253Schema>

export const EdiPartyNameSchema = v.pipe(
  v.object({
    PartyName: v.intersect([
      String256Schema,
      v.pipe(v.any(), v.description('Specifies the party name.')),
    ]),
    NameAssigner: v.optional(
      v.intersect([
        String256Schema,
        v.pipe(v.any(), v.description('Specifies the name assigner.')),
      ]),
    ),
  }),
  v.description(
    'Describes an Electronic Data Interchange (EDI) entity as described in as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">Subject Alternative Name</a> in RFC 5280.',
  ),
)

export type EdiPartyName = v.InferOutput<typeof EdiPartyNameSchema>

export const String39Schema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(39))

export type String39 = v.InferOutput<typeof String39Schema>

export const GeneralNameSchema = v.pipe(
  v.partial(
    v.object({
      OtherName: v.intersect([
        OtherNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents <code>GeneralName</code> using an <code>OtherName</code> object.',
          ),
        ),
      ]),
      Rfc822Name: v.intersect([
        String256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Represents <code>GeneralName</code> as an <a href="https://datatracker.ietf.org/doc/html/rfc822">RFC 822</a> email address.',
          ),
        ),
      ]),
      DnsName: v.intersect([
        String253Schema,
        v.pipe(v.any(), v.description('Represents <code>GeneralName</code> as a DNS name.')),
      ]),
      DirectoryName: ASN1SubjectSchema,
      EdiPartyName: v.intersect([
        EdiPartyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents <code>GeneralName</code> as an <code>EdiPartyName</code> object.',
          ),
        ),
      ]),
      UniformResourceIdentifier: v.intersect([
        String253Schema,
        v.pipe(v.any(), v.description('Represents <code>GeneralName</code> as a URI.')),
      ]),
      IpAddress: v.intersect([
        String39Schema,
        v.pipe(
          v.any(),
          v.description('Represents <code>GeneralName</code> as an IPv4 or IPv6 address.'),
        ),
      ]),
      RegisteredId: v.intersect([
        CustomObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(' Represents <code>GeneralName</code> as an object identifier (OID).'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an ASN.1 X.400 <code>GeneralName</code> as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>. Only one of the following naming options should be provided. Providing more than one option results in an <code>InvalidArgsException</code> error.',
  ),
)

export type GeneralName = v.InferOutput<typeof GeneralNameSchema>

export const AccessDescriptionSchema = v.pipe(
  v.object({
    AccessMethod: v.intersect([
      AccessMethodSchema,
      v.pipe(
        v.any(),
        v.description('The type and format of <code>AccessDescription</code> information.'),
      ),
    ]),
    AccessLocation: v.intersect([
      GeneralNameSchema,
      v.pipe(v.any(), v.description('The location of <code>AccessDescription</code> information.')),
    ]),
  }),
  v.description(
    'Provides access information used by the <code>authorityInfoAccess</code> and <code>subjectInfoAccess</code> extensions described in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>.',
  ),
)

export type AccessDescription = v.InferOutput<typeof AccessDescriptionSchema>

export const AccessDescriptionListSchema = v.array(AccessDescriptionSchema)

export type AccessDescriptionList = v.InferOutput<typeof AccessDescriptionListSchema>

export const CsrExtensionsSchema = v.pipe(
  v.partial(
    v.object({
      KeyUsage: v.intersect([
        KeyUsageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the purpose of the certificate and of the key contained in the certificate.',
          ),
        ),
      ]),
      SubjectInformationAccess: v.intersect([
        AccessDescriptionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For CA certificates, provides a path to additional information pertaining to the CA, such as revocation and policy. For more information, see <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.2.2">Subject Information Access</a> in RFC 5280.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the certificate extensions to be added to the certificate signing request (CSR).',
  ),
)

export type CsrExtensions = v.InferOutput<typeof CsrExtensionsSchema>

export const CertificateAuthorityConfigurationSchema = v.pipe(
  v.object({
    KeyAlgorithm: v.intersect([
      KeyAlgorithmSchema,
      v.pipe(
        v.any(),
        v.description(
          'Type of the public key algorithm and size, in bits, of the key pair that your CA creates when it issues a certificate. When you create a subordinate CA, you must use a key algorithm supported by the parent CA.',
        ),
      ),
    ]),
    SigningAlgorithm: v.intersect([
      SigningAlgorithmSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Name of the algorithm your private CA uses to sign certificate requests.</p> <p>This parameter should not be confused with the <code>SigningAlgorithm</code> parameter used to sign certificates when they are issued.</p>',
        ),
      ),
    ]),
    Subject: v.intersect([
      ASN1SubjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'Structure that contains X.500 distinguished name information for your private CA.',
        ),
      ),
    ]),
    CsrExtensions: v.optional(
      v.intersect([
        CsrExtensionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies information to be added to the extension section of the certificate signing request (CSR).',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains configuration information for your private certificate authority (CA). This includes information about the class of public key algorithm and the key pair that your private CA creates when it issues a certificate. It also includes the signature algorithm that it uses when issuing certificates, and its X.500 distinguished name. You must specify this information when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. ',
  ),
)

export type CertificateAuthorityConfiguration = v.InferOutput<
  typeof CertificateAuthorityConfigurationSchema
>

export const Integer1To5000Schema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000))

export type Integer1To5000 = v.InferOutput<typeof Integer1To5000Schema>

export const CnameStringSchema = v.pipe(
  v.string(),
  v.regex(/^[-a-zA-Z0-9;\/?:@&=+$,%_.!~*()']*$/),
  v.minCodePoints(0),
  v.maxCodePoints(253),
)

export type CnameString = v.InferOutput<typeof CnameStringSchema>

export const S3BucketName3To255Schema = v.pipe(
  v.string(),
  v.regex(/^[-a-zA-Z0-9._\/]+$/),
  v.minCodePoints(3),
  v.maxCodePoints(255),
)

export type S3BucketName3To255 = v.InferOutput<typeof S3BucketName3To255Schema>

export const S3ObjectAclSchema = v.picklist(['PUBLIC_READ', 'BUCKET_OWNER_FULL_CONTROL'])

export type S3ObjectAcl = v.InferOutput<typeof S3ObjectAclSchema>

export const CrlConfigurationSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Boolean value that specifies whether certificate revocation lists (CRLs) are enabled. You can use this value to enable certificate revocation for a new CA when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action or for an existing CA when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> action. ',
        ),
      ),
    ]),
    ExpirationInDays: v.optional(
      v.intersect([
        Integer1To5000Schema,
        v.pipe(v.any(), v.description('Validity period of the CRL in days.')),
      ]),
    ),
    CustomCname: v.optional(
      v.intersect([
        CnameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Name inserted into the certificate <b>CRL Distribution Points</b> extension that enables the use of an alias for the CRL distribution point. Use this value if you don\'t want the name of your S3 bucket to be public.</p> <note> <p>The content of a Canonical Name (CNAME) record must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in URIs. Additionally, the value of the CNAME must not include a protocol prefix such as "http://" or "https://".</p> </note>',
          ),
        ),
      ]),
    ),
    S3BucketName: v.optional(
      v.intersect([
        S3BucketName3To255Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Name of the S3 bucket that contains the CRL. If you do not provide a value for the <b>CustomCname</b> argument, the name of your S3 bucket is placed into the <b>CRL Distribution Points</b> extension of the issued certificate. You can change the name of your bucket by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> operation. You must specify a <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#s3-policies">bucket policy</a> that allows Amazon Web Services Private CA to write the CRL to your bucket.</p> <note> <p>The <code>S3BucketName</code> parameter must conform to the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">S3 bucket naming rules</a>.</p> </note>',
          ),
        ),
      ]),
    ),
    S3ObjectAcl: v.optional(
      v.intersect([
        S3ObjectAclSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether the CRL will be publicly readable or privately held in the CRL Amazon S3 bucket. If you choose PUBLIC_READ, the CRL will be accessible over the public internet. If you choose BUCKET_OWNER_FULL_CONTROL, only the owner of the CRL S3 bucket can access the CRL, and your PKI clients may need an alternative method of access. </p> <p>If no value is specified, the default is <code>PUBLIC_READ</code>.</p> <p> <i>Note:</i> This default can cause CA creation to fail in some circumstances. If you have have enabled the Block Public Access (BPA) feature in your S3 account, then you must specify the value of this parameter as <code>BUCKET_OWNER_FULL_CONTROL</code>, and not doing so results in an error. If you have disabled BPA in S3, then you can specify either <code>BUCKET_OWNER_FULL_CONTROL</code> or <code>PUBLIC_READ</code> as the value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#s3-bpa">Blocking public access to the S3 bucket</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains configuration information for a certificate revocation list (CRL). Your private certificate authority (CA) creates base CRLs. Delta CRLs are not supported. You can enable CRLs for your new or an existing private CA by setting the <b>Enabled</b> parameter to <code>true</code>. Your private CA writes CRLs to an S3 bucket that you specify in the <b>S3BucketName</b> parameter. You can hide the name of your bucket by specifying a value for the <b>CustomCname</b> parameter. Your private CA copies the CNAME or the S3 bucket name to the <b>CRL Distribution Points</b> extension of each certificate it issues. Your S3 bucket policy must give write permission to Amazon Web Services Private CA. </p> <p>Amazon Web Services Private CA assets that are stored in Amazon S3 can be protected with encryption. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#crl-encryption">Encrypting Your CRLs</a>.</p> <p>Your private CA uses the value in the <b>ExpirationInDays</b> parameter to calculate the <b>nextUpdate</b> field in the CRL. The CRL is refreshed prior to a certificate\'s expiration date or when a certificate is revoked. When a certificate is revoked, it appears in the CRL until the certificate expires, and then in one additional CRL after expiration, and it always appears in the audit report.</p> <p>A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason a CRL update fails, Amazon Web Services Private CA makes further attempts every 15 minutes.</p> <p>CRLs contain the following fields:</p> <ul> <li> <p> <b>Version</b>: The current version number defined in RFC 5280 is V2. The integer value is 0x1. </p> </li> <li> <p> <b>Signature Algorithm</b>: The name of the algorithm used to sign the CRL.</p> </li> <li> <p> <b>Issuer</b>: The X.500 distinguished name of your private CA that issued the CRL.</p> </li> <li> <p> <b>Last Update</b>: The issue date and time of this CRL.</p> </li> <li> <p> <b>Next Update</b>: The day and time by which the next CRL will be issued.</p> </li> <li> <p> <b>Revoked Certificates</b>: List of revoked certificates. Each list item contains the following information.</p> <ul> <li> <p> <b>Serial Number</b>: The serial number, in hexadecimal format, of the revoked certificate.</p> </li> <li> <p> <b>Revocation Date</b>: Date and time the certificate was revoked.</p> </li> <li> <p> <b>CRL Entry Extensions</b>: Optional extensions for the CRL entry.</p> <ul> <li> <p> <b>X509v3 CRL Reason Code</b>: Reason the certificate was revoked.</p> </li> </ul> </li> </ul> </li> <li> <p> <b>CRL Extensions</b>: Optional extensions for the CRL.</p> <ul> <li> <p> <b>X509v3 Authority Key Identifier</b>: Identifies the public key associated with the private key used to sign the certificate.</p> </li> <li> <p> <b>X509v3 CRL Number:</b>: Decimal sequence number for the CRL.</p> </li> </ul> </li> <li> <p> <b>Signature Algorithm</b>: Algorithm used by your private CA to sign the CRL.</p> </li> <li> <p> <b>Signature Value</b>: Signature computed over the CRL.</p> </li> </ul> <p>Certificate revocation lists created by Amazon Web Services Private CA are DER-encoded. You can use the following OpenSSL command to list a CRL.</p> <p> <code>openssl crl -inform DER -text -in <i>crl_path</i> -noout</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/crl-planning.html">Planning a certificate revocation list (CRL)</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i> </p>',
  ),
)

export type CrlConfiguration = v.InferOutput<typeof CrlConfigurationSchema>

export const OcspConfigurationSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Flag enabling use of the Online Certificate Status Protocol (OCSP) for validating certificate revocation status.',
        ),
      ),
    ]),
    OcspCustomCname: v.optional(
      v.intersect([
        CnameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>By default, Amazon Web Services Private CA injects an Amazon Web Services domain into certificates being validated by the Online Certificate Status Protocol (OCSP). A customer can alternatively use this object to define a CNAME specifying a customized OCSP domain.</p> <note> <p>The content of a Canonical Name (CNAME) record must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in URIs. Additionally, the value of the CNAME must not include a protocol prefix such as "http://" or "https://".</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/ocsp-customize.html">Customizing Online Certificate Status Protocol (OCSP) </a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information to enable and configure Online Certificate Status Protocol (OCSP) for validating certificate revocation status.</p> <p>When you revoke a certificate, OCSP responses may take up to 60 minutes to reflect the new status.</p>',
  ),
)

export type OcspConfiguration = v.InferOutput<typeof OcspConfigurationSchema>

export const RevocationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CrlConfiguration: v.intersect([
        CrlConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration of the certificate revocation list (CRL), if any, maintained by your private CA. A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason a CRL update fails, Amazon Web Services Private CA makes further attempts every 15 minutes.',
          ),
        ),
      ]),
      OcspConfiguration: v.intersect([
        OcspConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration of Online Certificate Status Protocol (OCSP) support, if any, maintained by your private CA. When you revoke a certificate, OCSP responses may take up to 60 minutes to reflect the new status.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Certificate revocation information used by the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> actions. Your private certificate authority (CA) can configure Online Certificate Status Protocol (OCSP) support and/or maintain a certificate revocation list (CRL). OCSP returns validation information about certificates as requested by clients, and a CRL contains an updated list of certificates revoked by your CA. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> and <a href="https://docs.aws.amazon.com/privateca/latest/userguide/revocation-setup.html">Setting up a certificate revocation method</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i>.',
  ),
)

export type RevocationConfiguration = v.InferOutput<typeof RevocationConfigurationSchema>

export const CertificateAuthorityTypeSchema = v.picklist(['ROOT', 'SUBORDINATE'])

export type CertificateAuthorityType = v.InferOutput<typeof CertificateAuthorityTypeSchema>

export const IdempotencyTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const KeyStorageSecurityStandardSchema = v.picklist([
  'FIPS_140_2_LEVEL_2_OR_HIGHER',
  'FIPS_140_2_LEVEL_3_OR_HIGHER',
])

export type KeyStorageSecurityStandard = v.InferOutput<typeof KeyStorageSecurityStandardSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('Key (name) of the tag.'))]),
    Value: v.optional(
      v.intersect([TagValueSchema, v.pipe(v.any(), v.description('Value of the tag.'))]),
    ),
  }),
  v.description(
    'Tags are labels that you can use to identify and organize your private CAs. Each tag consists of a key and an optional value. You can associate up to 50 tags with a private CA. To add one or more tags to a private CA, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_TagCertificateAuthority.html">TagCertificateAuthority</a> action. To remove a tag, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UntagCertificateAuthority.html">UntagCertificateAuthority</a> action. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CertificateAuthorityUsageModeSchema = v.picklist([
  'GENERAL_PURPOSE',
  'SHORT_LIVED_CERTIFICATE',
])

export type CertificateAuthorityUsageMode = v.InferOutput<
  typeof CertificateAuthorityUsageModeSchema
>

export const CreateCertificateAuthorityRequestSchema = v.object({
  CertificateAuthorityConfiguration: v.intersect([
    CertificateAuthorityConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Name and bit size of the private key algorithm, the name of the signing algorithm, and X.500 certificate subject information.',
      ),
    ),
  ]),
  RevocationConfiguration: v.optional(
    v.intersect([
      RevocationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains information to enable Online Certificate Status Protocol (OCSP) support, to enable a certificate revocation list (CRL), to enable both, or to enable neither. The default is for both certificate validation mechanisms to be disabled. </p> <note> <p>The following requirements apply to revocation configurations.</p> <ul> <li> <p>A configuration disabling CRLs or OCSP must contain only the <code>Enabled=False</code> parameter, and will fail if other parameters such as <code>CustomCname</code> or <code>ExpirationInDays</code> are included.</p> </li> <li> <p>In a CRL configuration, the <code>S3BucketName</code> parameter must conform to <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">Amazon S3 bucket naming rules</a>.</p> </li> <li> <p>A configuration containing a custom Canonical Name (CNAME) parameter for CRLs or OCSP must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in a CNAME. </p> </li> <li> <p>In a CRL or OCSP configuration, the value of a CNAME parameter must not include a protocol prefix such as "http://" or "https://".</p> </li> </ul> </note> <p> For more information, see the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_OcspConfiguration.html">OcspConfiguration</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CrlConfiguration.html">CrlConfiguration</a> types.</p>',
        ),
      ),
    ]),
  ),
  CertificateAuthorityType: v.intersect([
    CertificateAuthorityTypeSchema,
    v.pipe(v.any(), v.description('The type of the certificate authority.')),
  ]),
  IdempotencyToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Custom string that can be used to distinguish between calls to the <b>CreateCertificateAuthority</b> action. Idempotency tokens for <b>CreateCertificateAuthority</b> time out after five minutes. Therefore, if you call <b>CreateCertificateAuthority</b> multiple times with the same idempotency token within five minutes, Amazon Web Services Private CA recognizes that you are requesting only certificate authority and will issue only one. If you change the idempotency token for each call, Amazon Web Services Private CA recognizes that you are requesting multiple certificate authorities.',
        ),
      ),
    ]),
  ),
  KeyStorageSecurityStandard: v.optional(
    v.intersect([
      KeyStorageSecurityStandardSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a cryptographic key management compliance standard used for handling CA keys.</p> <p>Default: FIPS_140_2_LEVEL_3_OR_HIGHER</p> <p> <i>Note:</i> <code>FIPS_140_2_LEVEL_3_OR_HIGHER</code> is not supported in the following Regions:</p> <ul> <li> <p>ap-northeast-3</p> </li> <li> <p>ap-southeast-3</p> </li> </ul> <p>When creating a CA in these Regions, you must provide <code>FIPS_140_2_LEVEL_2_OR_HIGHER</code> as the argument for <code>KeyStorageSecurityStandard</code>. Failure to do this results in an <code>InvalidArgsException</code> with the message, "A certificate authority cannot be created in this region with the specified security standard."</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Key-value pairs that will be attached to the new private CA. You can associate up to 50 tags with a private CA. For information using tags with IAM to manage permissions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.',
        ),
      ),
    ]),
  ),
  UsageMode: v.optional(
    v.intersect([
      CertificateAuthorityUsageModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether the CA issues general-purpose certificates that typically require a revocation mechanism, or short-lived certificates that may optionally omit revocation because they expire quickly. Short-lived certificate validity is limited to seven days.</p> <p>The default value is GENERAL_PURPOSE.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateCertificateAuthorityRequest = v.InferOutput<
  typeof CreateCertificateAuthorityRequestSchema
>

export const InvalidArgsExceptionSchema = v.any()

export type InvalidArgsException = v.InferOutput<typeof InvalidArgsExceptionSchema>

export const InvalidPolicyExceptionSchema = v.any()

export type InvalidPolicyException = v.InferOutput<typeof InvalidPolicyExceptionSchema>

export const InvalidTagExceptionSchema = v.any()

export type InvalidTagException = v.InferOutput<typeof InvalidTagExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AuditReportIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
  v.codePoints(36),
)

export type AuditReportId = v.InferOutput<typeof AuditReportIdSchema>

export const S3KeySchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const CreateCertificateAuthorityAuditReportResponseSchema = v.partial(
  v.object({
    AuditReportId: v.intersect([
      AuditReportIdSchema,
      v.pipe(v.any(), v.description('An alphanumeric string that contains a report identifier.')),
    ]),
    S3Key: v.intersect([
      S3KeySchema,
      v.pipe(
        v.any(),
        v.description('The <b>key</b> that uniquely identifies the report file in your S3 bucket.'),
      ),
    ]),
  }),
)

export type CreateCertificateAuthorityAuditReportResponse = v.InferOutput<
  typeof CreateCertificateAuthorityAuditReportResponseSchema
>

export const S3BucketNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63))

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const AuditReportResponseFormatSchema = v.picklist(['JSON', 'CSV'])

export type AuditReportResponseFormat = v.InferOutput<typeof AuditReportResponseFormatSchema>

export const CreateCertificateAuthorityAuditReportRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the CA to be audited. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>.</p>',
      ),
    ),
  ]),
  S3BucketName: v.intersect([
    S3BucketNameSchema,
    v.pipe(v.any(), v.description('The name of the S3 bucket that will contain the audit report.')),
  ]),
  AuditReportResponseFormat: v.intersect([
    AuditReportResponseFormatSchema,
    v.pipe(
      v.any(),
      v.description(
        'The format in which to create the report. This can be either <b>JSON</b> or <b>CSV</b>.',
      ),
    ),
  ]),
})

export type CreateCertificateAuthorityAuditReportRequest = v.InferOutput<
  typeof CreateCertificateAuthorityAuditReportRequestSchema
>

export const RequestInProgressExceptionSchema = v.any()

export type RequestInProgressException = v.InferOutput<typeof RequestInProgressExceptionSchema>

export const RequestFailedExceptionSchema = v.any()

export type RequestFailedException = v.InferOutput<typeof RequestFailedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidArnExceptionSchema = v.any()

export type InvalidArnException = v.InferOutput<typeof InvalidArnExceptionSchema>

export const InvalidStateExceptionSchema = v.any()

export type InvalidStateException = v.InferOutput<typeof InvalidStateExceptionSchema>

export const PrincipalSchema = v.pipe(
  v.string(),
  v.regex(/^[^*]+$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/[0-9]+/), v.codePoints(12))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const ActionTypeSchema = v.picklist([
  'IssueCertificate',
  'GetCertificate',
  'ListPermissions',
])

export type ActionType = v.InferOutput<typeof ActionTypeSchema>

export const ActionListSchema = v.pipe(v.array(ActionTypeSchema), v.minLength(1), v.maxLength(3))

export type ActionList = v.InferOutput<typeof ActionListSchema>

export const CreatePermissionRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the CA that grants the permissions. You can find the ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      ),
    ),
  ]),
  Principal: v.intersect([
    PrincipalSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services service or identity that receives the permission. At this time, the only valid principal is <code>acm.amazonaws.com</code>.',
      ),
    ),
  ]),
  SourceAccount: v.optional(
    v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The ID of the calling account.')),
    ]),
  ),
  Actions: v.intersect([
    ActionListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The actions that the specified Amazon Web Services service principal can use. These include <code>IssueCertificate</code>, <code>GetCertificate</code>, and <code>ListPermissions</code>.',
      ),
    ),
  ]),
})

export type CreatePermissionRequest = v.InferOutput<typeof CreatePermissionRequestSchema>

export const PermissionAlreadyExistsExceptionSchema = v.any()

export type PermissionAlreadyExistsException = v.InferOutput<
  typeof PermissionAlreadyExistsExceptionSchema
>

export const PermanentDeletionTimeInDaysSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(7),
  v.maxValue(30),
)

export type PermanentDeletionTimeInDays = v.InferOutput<typeof PermanentDeletionTimeInDaysSchema>

export const DeleteCertificateAuthorityRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      ),
    ),
  ]),
  PermanentDeletionTimeInDays: v.optional(
    v.intersect([
      PermanentDeletionTimeInDaysSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of days to make a CA restorable after it has been deleted. This can be anywhere from 7 to 30 days, with 30 being the default.',
        ),
      ),
    ]),
  ),
})

export type DeleteCertificateAuthorityRequest = v.InferOutput<
  typeof DeleteCertificateAuthorityRequestSchema
>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const DeletePermissionRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Number (ARN) of the private CA that issued the permissions. You can find the CA\'s ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      ),
    ),
  ]),
  Principal: v.intersect([
    PrincipalSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services service or identity that will have its CA permissions revoked. At this time, the only valid service principal is <code>acm.amazonaws.com</code> ',
      ),
    ),
  ]),
  SourceAccount: v.optional(
    v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services account that calls this action.')),
    ]),
  ),
})

export type DeletePermissionRequest = v.InferOutput<typeof DeletePermissionRequestSchema>

export const DeletePolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Number (ARN) of the private CA that will have its policy deleted. You can find the CA\'s ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. The ARN value must have the form <code>arn:aws:acm-pca:region:account:certificate-authority/01234567-89ab-cdef-0123-0123456789ab</code>. ',
      ),
    ),
  ]),
})

export type DeletePolicyRequest = v.InferOutput<typeof DeletePolicyRequestSchema>

export const LockoutPreventedExceptionSchema = v.any()

export type LockoutPreventedException = v.InferOutput<typeof LockoutPreventedExceptionSchema>

export const TStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TStamp = v.InferOutput<typeof TStampSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const CertificateAuthorityStatusSchema = v.picklist([
  'CREATING',
  'PENDING_CERTIFICATE',
  'ACTIVE',
  'DELETED',
  'DISABLED',
  'EXPIRED',
  'FAILED',
])

export type CertificateAuthorityStatus = v.InferOutput<typeof CertificateAuthorityStatusSchema>

export const FailureReasonSchema = v.picklist([
  'REQUEST_TIMED_OUT',
  'UNSUPPORTED_ALGORITHM',
  'OTHER',
])

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const CertificateAuthoritySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) for your private certificate authority (CA). The format is <code> <i>12345678-1234-1234-1234-123456789012</i> </code>.',
          ),
        ),
      ]),
      OwnerAccount: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account ID that owns the certificate authority.'),
        ),
      ]),
      CreatedAt: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('Date and time at which your private CA was created.')),
      ]),
      LastStateChangeAt: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('Date and time at which your private CA was last updated.')),
      ]),
      Type: v.intersect([
        CertificateAuthorityTypeSchema,
        v.pipe(v.any(), v.description('Type of your private CA.')),
      ]),
      Serial: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Serial number of your private CA.')),
      ]),
      Status: v.intersect([
        CertificateAuthorityStatusSchema,
        v.pipe(v.any(), v.description('Status of your private CA.')),
      ]),
      NotBefore: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('Date and time before which your private CA certificate is not valid.'),
        ),
      ]),
      NotAfter: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('Date and time after which your private CA certificate is not valid.'),
        ),
      ]),
      FailureReason: v.intersect([
        FailureReasonSchema,
        v.pipe(v.any(), v.description('Reason the request to create your private CA failed.')),
      ]),
      CertificateAuthorityConfiguration: v.intersect([
        CertificateAuthorityConfigurationSchema,
        v.pipe(v.any(), v.description('Your private CA configuration.')),
      ]),
      RevocationConfiguration: v.intersect([
        RevocationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the Online Certificate Status Protocol (OCSP) configuration or certificate revocation list (CRL) created and maintained by your private CA. ',
          ),
        ),
      ]),
      RestorableUntil: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The period during which a deleted CA can be restored. For more information, see the <code>PermanentDeletionTimeInDays</code> parameter of the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeleteCertificateAuthorityRequest.html">DeleteCertificateAuthorityRequest</a> action. ',
          ),
        ),
      ]),
      KeyStorageSecurityStandard: v.intersect([
        KeyStorageSecurityStandardSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Defines a cryptographic key management compliance standard used for handling CA keys. </p> <p>Default: FIPS_140_2_LEVEL_3_OR_HIGHER</p> <p>Note: Amazon Web Services Region ap-northeast-3 supports only FIPS_140_2_LEVEL_2_OR_HIGHER. You must explicitly specify this parameter and value when creating a CA in that Region. Specifying a different value (or no value) results in an <code>InvalidArgsException</code> with the message "A certificate authority cannot be created in this region with the specified security standard."</p>',
          ),
        ),
      ]),
      UsageMode: v.intersect([
        CertificateAuthorityUsageModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the CA issues general-purpose certificates that typically require a revocation mechanism, or short-lived certificates that may optionally omit revocation because they expire quickly. Short-lived certificate validity is limited to seven days.</p> <p>The default value is GENERAL_PURPOSE.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about your private certificate authority (CA). Your private CA can issue and revoke X.509 digital certificates. Digital certificates verify that the entity named in the certificate <b>Subject</b> field owns or controls the public key contained in the <b>Subject Public Key Info</b> field. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action to create your private CA. You must then call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificateAuthorityCertificate.html">GetCertificateAuthorityCertificate</a> action to retrieve a private CA certificate signing request (CSR). Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA certificate. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ImportCertificateAuthorityCertificate.html">ImportCertificateAuthorityCertificate</a> action to import the signed certificate into Certificate Manager (ACM). ',
  ),
)

export type CertificateAuthority = v.InferOutput<typeof CertificateAuthoritySchema>

export const DescribeCertificateAuthorityResponseSchema = v.partial(
  v.object({
    CertificateAuthority: v.intersect([
      CertificateAuthoritySchema,
      v.pipe(
        v.any(),
        v.description(
          'A <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CertificateAuthority.html">CertificateAuthority</a> structure that contains information about your private CA.',
        ),
      ),
    ]),
  }),
)

export type DescribeCertificateAuthorityResponse = v.InferOutput<
  typeof DescribeCertificateAuthorityResponseSchema
>

export const DescribeCertificateAuthorityRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      ),
    ),
  ]),
})

export type DescribeCertificateAuthorityRequest = v.InferOutput<
  typeof DescribeCertificateAuthorityRequestSchema
>

export const AuditReportStatusSchema = v.picklist(['CREATING', 'SUCCESS', 'FAILED'])

export type AuditReportStatus = v.InferOutput<typeof AuditReportStatusSchema>

export const DescribeCertificateAuthorityAuditReportResponseSchema = v.partial(
  v.object({
    AuditReportStatus: v.intersect([
      AuditReportStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether report creation is in progress, has succeeded, or has failed.',
        ),
      ),
    ]),
    S3BucketName: v.intersect([
      S3BucketNameSchema,
      v.pipe(v.any(), v.description('Name of the S3 bucket that contains the report.')),
    ]),
    S3Key: v.intersect([
      S3KeySchema,
      v.pipe(
        v.any(),
        v.description('S3 <b>key</b> that uniquely identifies the report file in your S3 bucket.'),
      ),
    ]),
    CreatedAt: v.intersect([
      TStampSchema,
      v.pipe(v.any(), v.description('The date and time at which the report was created.')),
    ]),
  }),
)

export type DescribeCertificateAuthorityAuditReportResponse = v.InferOutput<
  typeof DescribeCertificateAuthorityAuditReportResponseSchema
>

export const DescribeCertificateAuthorityAuditReportRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the private CA. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      ),
    ),
  ]),
  AuditReportId: v.intersect([
    AuditReportIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The report ID returned by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthorityAuditReport.html">CreateCertificateAuthorityAuditReport</a> action.',
      ),
    ),
  ]),
})

export type DescribeCertificateAuthorityAuditReportRequest = v.InferOutput<
  typeof DescribeCertificateAuthorityAuditReportRequestSchema
>

export const CertificateBodySchema = v.string()

export type CertificateBody = v.InferOutput<typeof CertificateBodySchema>

export const CertificateChainSchema = v.string()

export type CertificateChain = v.InferOutput<typeof CertificateChainSchema>

export const GetCertificateResponseSchema = v.partial(
  v.object({
    Certificate: v.intersect([
      CertificateBodySchema,
      v.pipe(
        v.any(),
        v.description(
          'The base64 PEM-encoded certificate specified by the <code>CertificateArn</code> parameter.',
        ),
      ),
    ]),
    CertificateChain: v.intersect([
      CertificateChainSchema,
      v.pipe(
        v.any(),
        v.description(
          'The base64 PEM-encoded certificate chain that chains up to the root CA certificate that you used to sign your private CA certificate. ',
        ),
      ),
    ]),
  }),
)

export type GetCertificateResponse = v.InferOutput<typeof GetCertificateResponseSchema>

export const GetCertificateRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      ),
    ),
  ]),
  CertificateArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the issued certificate. The ARN contains the certificate serial number and must be in the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i>/certificate/<i>286535153982981100925020015808220737245</i> </code> </p>',
      ),
    ),
  ]),
})

export type GetCertificateRequest = v.InferOutput<typeof GetCertificateRequestSchema>

export const GetCertificateAuthorityCertificateResponseSchema = v.partial(
  v.object({
    Certificate: v.intersect([
      CertificateBodySchema,
      v.pipe(v.any(), v.description('Base64-encoded certificate authority (CA) certificate.')),
    ]),
    CertificateChain: v.intersect([
      CertificateChainSchema,
      v.pipe(
        v.any(),
        v.description(
          'Base64-encoded certificate chain that includes any intermediate certificates and chains up to root certificate that you used to sign your private CA certificate. The chain does not include your private CA certificate. If this is a root CA, the value will be null.',
        ),
      ),
    ]),
  }),
)

export type GetCertificateAuthorityCertificateResponse = v.InferOutput<
  typeof GetCertificateAuthorityCertificateResponseSchema
>

export const GetCertificateAuthorityCertificateRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of your private CA. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      ),
    ),
  ]),
})

export type GetCertificateAuthorityCertificateRequest = v.InferOutput<
  typeof GetCertificateAuthorityCertificateRequestSchema
>

export const CsrBodySchema = v.string()

export type CsrBody = v.InferOutput<typeof CsrBodySchema>

export const GetCertificateAuthorityCsrResponseSchema = v.partial(
  v.object({
    Csr: v.intersect([
      CsrBodySchema,
      v.pipe(
        v.any(),
        v.description(
          'The base64 PEM-encoded certificate signing request (CSR) for your private CA certificate.',
        ),
      ),
    ]),
  }),
)

export type GetCertificateAuthorityCsrResponse = v.InferOutput<
  typeof GetCertificateAuthorityCsrResponseSchema
>

export const GetCertificateAuthorityCsrRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
})

export type GetCertificateAuthorityCsrRequest = v.InferOutput<
  typeof GetCertificateAuthorityCsrRequestSchema
>

export const AWSPolicySchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(20480),
)

export type AWSPolicy = v.InferOutput<typeof AWSPolicySchema>

export const GetPolicyResponseSchema = v.partial(
  v.object({
    Policy: v.intersect([
      AWSPolicySchema,
      v.pipe(v.any(), v.description('The policy attached to the private CA as a JSON document.')),
    ]),
  }),
)

export type GetPolicyResponse = v.InferOutput<typeof GetPolicyResponseSchema>

export const GetPolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "The Amazon Resource Number (ARN) of the private CA that will have its policy retrieved. You can find the CA's ARN by calling the ListCertificateAuthorities action. ",
      ),
    ),
  ]),
})

export type GetPolicyRequest = v.InferOutput<typeof GetPolicyRequestSchema>

export const CertificateBodyBlobSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(32768),
)

export type CertificateBodyBlob = v.InferOutput<typeof CertificateBodyBlobSchema>

export const CertificateChainBlobSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(2097152),
)

export type CertificateChainBlob = v.InferOutput<typeof CertificateChainBlobSchema>

export const ImportCertificateAuthorityCertificateRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
  Certificate: v.intersect([
    CertificateBodyBlobSchema,
    v.pipe(
      v.any(),
      v.description(
        'The PEM-encoded certificate for a private CA. This may be a self-signed certificate in the case of a root CA, or it may be signed by another CA that you control.',
      ),
    ),
  ]),
  CertificateChain: v.optional(
    v.intersect([
      CertificateChainBlobSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A PEM-encoded file that contains all of your certificates, other than the certificate you're importing, chaining up to your root CA. Your Amazon Web Services Private CA-hosted or on-premises root certificate is the last in the chain, and each certificate in the chain signs the one preceding. </p> <p>This parameter must be supplied when you import a subordinate CA. When you import a root CA, there is no chain.</p>",
        ),
      ),
    ]),
  ),
})

export type ImportCertificateAuthorityCertificateRequest = v.InferOutput<
  typeof ImportCertificateAuthorityCertificateRequestSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const MalformedCertificateExceptionSchema = v.any()

export type MalformedCertificateException = v.InferOutput<
  typeof MalformedCertificateExceptionSchema
>

export const CertificateMismatchExceptionSchema = v.any()

export type CertificateMismatchException = v.InferOutput<typeof CertificateMismatchExceptionSchema>

export const IssueCertificateResponseSchema = v.partial(
  v.object({
    CertificateArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the issued certificate and the certificate serial number. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i>/certificate/<i>286535153982981100925020015808220737245</i> </code> </p>',
        ),
      ),
    ]),
  }),
)

export type IssueCertificateResponse = v.InferOutput<typeof IssueCertificateResponseSchema>

export const PolicyQualifierIdSchema = v.literal('CPS')

export type PolicyQualifierId = v.InferOutput<typeof PolicyQualifierIdSchema>

export const QualifierSchema = v.pipe(
  v.object({
    CpsUri: v.intersect([
      String256Schema,
      v.pipe(
        v.any(),
        v.description(
          'Contains a pointer to a certification practice statement (CPS) published by the CA.',
        ),
      ),
    ]),
  }),
  v.description(
    'Defines a <code>PolicyInformation</code> qualifier. Amazon Web Services Private CA supports the <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.4">certification practice statement (CPS) qualifier</a> defined in RFC 5280. ',
  ),
)

export type Qualifier = v.InferOutput<typeof QualifierSchema>

export const PolicyQualifierInfoSchema = v.pipe(
  v.object({
    PolicyQualifierId: v.intersect([
      PolicyQualifierIdSchema,
      v.pipe(
        v.any(),
        v.description('Identifies the qualifier modifying a <code>CertPolicyId</code>.'),
      ),
    ]),
    Qualifier: v.intersect([
      QualifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines the qualifier type. Amazon Web Services Private CA supports the use of a URI for a CPS qualifier in this field.',
        ),
      ),
    ]),
  }),
  v.description(
    'Modifies the <code>CertPolicyId</code> of a <code>PolicyInformation</code> object with a qualifier. Amazon Web Services Private CA supports the certification practice statement (CPS) qualifier.',
  ),
)

export type PolicyQualifierInfo = v.InferOutput<typeof PolicyQualifierInfoSchema>

export const PolicyQualifierInfoListSchema = v.pipe(
  v.array(PolicyQualifierInfoSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type PolicyQualifierInfoList = v.InferOutput<typeof PolicyQualifierInfoListSchema>

export const PolicyInformationSchema = v.pipe(
  v.object({
    CertPolicyId: v.intersect([
      CustomObjectIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the object identifier (OID) of the certificate policy under which the certificate was issued. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
        ),
      ),
    ]),
    PolicyQualifiers: v.optional(
      v.intersect([
        PolicyQualifierInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Modifies the given <code>CertPolicyId</code> with a qualifier. Amazon Web Services Private CA supports the certification practice statement (CPS) qualifier.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Defines the X.509 <code>CertificatePolicies</code> extension.'),
)

export type PolicyInformation = v.InferOutput<typeof PolicyInformationSchema>

export const CertificatePolicyListSchema = v.pipe(
  v.array(PolicyInformationSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type CertificatePolicyList = v.InferOutput<typeof CertificatePolicyListSchema>

export const ExtendedKeyUsageTypeSchema = v.picklist([
  'SERVER_AUTH',
  'CLIENT_AUTH',
  'CODE_SIGNING',
  'EMAIL_PROTECTION',
  'TIME_STAMPING',
  'OCSP_SIGNING',
  'SMART_CARD_LOGIN',
  'DOCUMENT_SIGNING',
  'CERTIFICATE_TRANSPARENCY',
])

export type ExtendedKeyUsageType = v.InferOutput<typeof ExtendedKeyUsageTypeSchema>

export const ExtendedKeyUsageSchema = v.pipe(
  v.partial(
    v.object({
      ExtendedKeyUsageType: v.intersect([
        ExtendedKeyUsageTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a standard <code>ExtendedKeyUsage</code> as defined as in <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.12">RFC 5280</a>.',
          ),
        ),
      ]),
      ExtendedKeyUsageObjectIdentifier: v.intersect([
        CustomObjectIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a custom <code>ExtendedKeyUsage</code> with an object identifier (OID).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the <code>KeyUsage</code> extension.',
  ),
)

export type ExtendedKeyUsage = v.InferOutput<typeof ExtendedKeyUsageSchema>

export const ExtendedKeyUsageListSchema = v.pipe(
  v.array(ExtendedKeyUsageSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type ExtendedKeyUsageList = v.InferOutput<typeof ExtendedKeyUsageListSchema>

export const GeneralNameListSchema = v.pipe(
  v.array(GeneralNameSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type GeneralNameList = v.InferOutput<typeof GeneralNameListSchema>

export const Base64String1To4096Schema = v.pipe(
  v.string(),
  v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type Base64String1To4096 = v.InferOutput<typeof Base64String1To4096Schema>

export const CustomExtensionSchema = v.pipe(
  v.object({
    ObjectIdentifier: v.intersect([
      CustomObjectIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p/> <p>Specifies the object identifier (OID) of the X.509 extension. For more information, see the <a href="https://oidref.com/2.5.29">Global OID reference database.</a> </p>',
        ),
      ),
    ]),
    Value: v.intersect([
      Base64String1To4096Schema,
      v.pipe(
        v.any(),
        v.description('<p/> <p>Specifies the base64-encoded value of the X.509 extension.</p>'),
      ),
    ]),
    Critical: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('<p/> <p>Specifies the critical flag of the X.509 extension.</p>'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p/> <p>Specifies the X.509 extension information for a certificate.</p> <p>Extensions present in <code>CustomExtensions</code> follow the <code>ApiPassthrough</code> <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">template rules</a>. </p>',
  ),
)

export type CustomExtension = v.InferOutput<typeof CustomExtensionSchema>

export const CustomExtensionListSchema = v.pipe(
  v.array(CustomExtensionSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type CustomExtensionList = v.InferOutput<typeof CustomExtensionListSchema>

export const ExtensionsSchema = v.pipe(
  v.partial(
    v.object({
      CertificatePolicies: v.intersect([
        CertificatePolicyListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains a sequence of one or more policy information terms, each of which consists of an object identifier (OID) and optional qualifiers. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.</p> <p>In an end-entity certificate, these terms indicate the policy under which the certificate was issued and the purposes for which it may be used. In a CA certificate, these terms limit the set of policies for certification paths that include this certificate.</p>',
          ),
        ),
      ]),
      ExtendedKeyUsage: v.intersect([
        ExtendedKeyUsageListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the <code>KeyUsage</code> extension.',
          ),
        ),
      ]),
      KeyUsage: KeyUsageSchema,
      SubjectAlternativeNames: v.intersect([
        GeneralNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subject alternative name extension allows identities to be bound to the subject of the certificate. These identities may be included in addition to or in place of the identity in the subject field of the certificate.',
          ),
        ),
      ]),
      CustomExtensions: v.intersect([
        CustomExtensionListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p/> <p>Contains a sequence of one or more X.509 extensions, each of which consists of an object identifier (OID), a base64-encoded value, and the critical flag. For more information, see the <a href="https://oidref.com/2.5.29">Global OID reference database.</a> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains X.509 extension information for a certificate.'),
)

export type Extensions = v.InferOutput<typeof ExtensionsSchema>

export const ApiPassthroughSchema = v.pipe(
  v.partial(
    v.object({
      Extensions: v.intersect([
        ExtensionsSchema,
        v.pipe(v.any(), v.description('Specifies X.509 extension information for a certificate.')),
      ]),
      Subject: ASN1SubjectSchema,
    }),
  ),
  v.description(
    '<p>Contains X.509 certificate information to be placed in an issued certificate. An <code>APIPassthrough</code> or <code>APICSRPassthrough</code> template variant must be selected, or else this parameter is ignored. </p> <p>If conflicting or duplicate certificate information is supplied from other sources, Amazon Web Services Private CA applies <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">order of operation rules</a> to determine what information is used.</p>',
  ),
)

export type ApiPassthrough = v.InferOutput<typeof ApiPassthroughSchema>

export const CsrBlobSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768))

export type CsrBlob = v.InferOutput<typeof CsrBlobSchema>

export const PositiveLongSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveLong = v.InferOutput<typeof PositiveLongSchema>

export const ValidityPeriodTypeSchema = v.picklist([
  'END_DATE',
  'ABSOLUTE',
  'DAYS',
  'MONTHS',
  'YEARS',
])

export type ValidityPeriodType = v.InferOutput<typeof ValidityPeriodTypeSchema>

export const ValiditySchema = v.pipe(
  v.object({
    Value: v.intersect([
      PositiveLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'A long integer interpreted according to the value of <code>Type</code>, below.',
        ),
      ),
    ]),
    Type: v.intersect([
      ValidityPeriodTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Determines how <i>Amazon Web Services Private CA</i> interprets the <code>Value</code> parameter, an integer. Supported validity types include those listed below. Type definitions with values include a sample input value and the resulting output. </p> <p> <code>END_DATE</code>: The specific date and time when the certificate will expire, expressed using UTCTime (YYMMDDHHMMSS) or GeneralizedTime (YYYYMMDDHHMMSS) format. When UTCTime is used, if the year field (YY) is greater than or equal to 50, the year is interpreted as 19YY. If the year field is less than 50, the year is interpreted as 20YY.</p> <ul> <li> <p>Sample input value: 491231235959 (UTCTime format)</p> </li> <li> <p>Output expiration date/time: 12/31/2049 23:59:59</p> </li> </ul> <p> <code>ABSOLUTE</code>: The specific date and time when the validity of a certificate will start or expire, expressed in seconds since the Unix Epoch. </p> <ul> <li> <p>Sample input value: 2524608000</p> </li> <li> <p>Output expiration date/time: 01/01/2050 00:00:00</p> </li> </ul> <p> <code>DAYS</code>, <code>MONTHS</code>, <code>YEARS</code>: The relative time from the moment of issuance until the certificate will expire, expressed in days, months, or years. </p> <p>Example if <code>DAYS</code>, issued on 10/12/2020 at 12:34:54 UTC:</p> <ul> <li> <p>Sample input value: 90</p> </li> <li> <p>Output expiration date: 01/10/2020 12:34:54 UTC</p> </li> </ul> <p>The minimum validity duration for a certificate using relative time (<code>DAYS</code>) is one day. The minimum validity for a certificate using absolute time (<code>ABSOLUTE</code> or <code>END_DATE</code>) is one second.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Validity specifies the period of time during which a certificate is valid. Validity can be expressed as an explicit date and time when the validity of a certificate starts or expires, or as a span of time after issuance, stated in days, months, or years. For more information, see <a href="https://tools.ietf.org/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280.</p> <p>Amazon Web Services Private CA API consumes the <code>Validity</code> data type differently in two distinct parameters of the <code>IssueCertificate</code> action. The required parameter <code>IssueCertificate</code>:<code>Validity</code> specifies the end of a certificate\'s validity period. The optional parameter <code>IssueCertificate</code>:<code>ValidityNotBefore</code> specifies a customized starting time for the validity period.</p>',
  ),
)

export type Validity = v.InferOutput<typeof ValiditySchema>

export const IssueCertificateRequestSchema = v.object({
  ApiPassthrough: v.optional(
    v.intersect([
      ApiPassthroughSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies X.509 certificate information to be included in the issued certificate. An <code>APIPassthrough</code> or <code>APICSRPassthrough</code> template variant must be selected, or else this parameter is ignored. For more information about using these templates, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html">Understanding Certificate Templates</a>.</p> <p>If conflicting or duplicate certificate information is supplied during certificate issuance, Amazon Web Services Private CA applies <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">order of operation rules</a> to determine what information is used.</p>',
        ),
      ),
    ]),
  ),
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
  Csr: v.intersect([
    CsrBlobSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The certificate signing request (CSR) for the certificate you want to issue. As an example, you can use the following OpenSSL command to create the CSR and a 2048 bit RSA private key. </p> <p> <code>openssl req -new -newkey rsa:2048 -days 365 -keyout private/test_cert_priv_key.pem -out csr/test_cert_.csr</code> </p> <p>If you have a configuration file, you can then use the following OpenSSL command. The <code>usr_cert</code> block in the configuration file contains your X509 version 3 extensions. </p> <p> <code>openssl req -new -config openssl_rsa.cnf -extensions usr_cert -newkey rsa:2048 -days 365 -keyout private/test_cert_priv_key.pem -out csr/test_cert_.csr</code> </p> <p>Note: A CSR must provide either a <i>subject name</i> or a <i>subject alternative name</i> or the request will be rejected. </p>',
      ),
    ),
  ]),
  SigningAlgorithm: v.intersect([
    SigningAlgorithmSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the algorithm that will be used to sign the certificate to be issued. </p> <p>This parameter should not be confused with the <code>SigningAlgorithm</code> parameter used to sign a CSR in the <code>CreateCertificateAuthority</code> action.</p> <note> <p>The specified signing algorithm family (RSA or ECDSA) much match the algorithm family of the CA's secret key.</p> </note>",
      ),
    ),
  ]),
  TemplateArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a custom configuration template to use when issuing a certificate. If this parameter is not provided, Amazon Web Services Private CA defaults to the <code>EndEntityCertificate/V1</code> template. For CA certificates, you should choose the shortest path length that meets your needs. The path length is indicated by the PathLen<i>N</i> portion of the ARN, where <i>N</i> is the <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaTerms.html#terms-cadepth">CA depth</a>.</p> <p>Note: The CA depth configured on a subordinate CA certificate must not exceed the limit set by its parents in the CA hierarchy.</p> <p>For a list of <code>TemplateArn</code> values supported by Amazon Web Services Private CA, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html">Understanding Certificate Templates</a>.</p>',
        ),
      ),
    ]),
  ),
  Validity: v.intersect([
    ValiditySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Information describing the end of the validity period of the certificate. This parameter sets the “Not After” date for the certificate.</p> <p>Certificate validity is the period of time during which a certificate is valid. Validity can be expressed as an explicit date and time when the certificate expires, or as a span of time after issuance, stated in days, months, or years. For more information, see <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280. </p> <p>This value is unaffected when <code>ValidityNotBefore</code> is also specified. For example, if <code>Validity</code> is set to 20 days in the future, the certificate will expire 20 days from issuance time regardless of the <code>ValidityNotBefore</code> value.</p> <p>The end of the validity period configured on a certificate must not exceed the limit set on its parents in the CA hierarchy.</p>',
      ),
    ),
  ]),
  ValidityNotBefore: v.optional(
    v.intersect([
      ValiditySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Information describing the start of the validity period of the certificate. This parameter sets the “Not Before" date for the certificate.</p> <p>By default, when issuing a certificate, Amazon Web Services Private CA sets the "Not Before" date to the issuance time minus 60 minutes. This compensates for clock inconsistencies across computer systems. The <code>ValidityNotBefore</code> parameter can be used to customize the “Not Before” value. </p> <p>Unlike the <code>Validity</code> parameter, the <code>ValidityNotBefore</code> parameter is optional.</p> <p>The <code>ValidityNotBefore</code> value is expressed as an explicit date and time, using the <code>Validity</code> type value <code>ABSOLUTE</code>. For more information, see <a href="https://docs.aws.amazon.com/acm-pca/latest/APIReference/API_Validity.html">Validity</a> in this API reference and <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280.</p>',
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
          'Alphanumeric string that can be used to distinguish between calls to the <b>IssueCertificate</b> action. Idempotency tokens for <b>IssueCertificate</b> time out after one minute. Therefore, if you call <b>IssueCertificate</b> multiple times with the same idempotency token within one minute, Amazon Web Services Private CA recognizes that you are requesting only one certificate and will issue only one. If you change the idempotency token for each call, Amazon Web Services Private CA recognizes that you are requesting multiple certificates.',
        ),
      ),
    ]),
  ),
})

export type IssueCertificateRequest = v.InferOutput<typeof IssueCertificateRequestSchema>

export const MalformedCSRExceptionSchema = v.any()

export type MalformedCSRException = v.InferOutput<typeof MalformedCSRExceptionSchema>

export const CertificateAuthoritiesSchema = v.array(CertificateAuthoritySchema)

export type CertificateAuthorities = v.InferOutput<typeof CertificateAuthoritiesSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListCertificateAuthoritiesResponseSchema = v.partial(
  v.object({
    CertificateAuthorities: v.intersect([
      CertificateAuthoritiesSchema,
      v.pipe(
        v.any(),
        v.description('Summary information about each certificate authority you have created.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the list is truncated, this value is present and should be used for the <code>NextToken</code> parameter in a subsequent pagination request.',
        ),
      ),
    ]),
  }),
)

export type ListCertificateAuthoritiesResponse = v.InferOutput<
  typeof ListCertificateAuthoritiesResponseSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ResourceOwnerSchema = v.picklist(['SELF', 'OTHER_ACCOUNTS'])

export type ResourceOwner = v.InferOutput<typeof ResourceOwnerSchema>

export const ListCertificateAuthoritiesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter when paginating results in a subsequent request after you receive a response with truncated results. Set it to the value of the <code>NextToken</code> parameter from the response you just received.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter when paginating results to specify the maximum number of items to return in the response on each page. If additional items exist beyond the number you specify, the <code>NextToken</code> element is sent in the response. Use this <code>NextToken</code> value in a subsequent request to retrieve additional items.',
        ),
      ),
    ]),
    ResourceOwner: v.intersect([
      ResourceOwnerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter to filter the returned set of certificate authorities based on their owner. The default is SELF.',
        ),
      ),
    ]),
  }),
)

export type ListCertificateAuthoritiesRequest = v.InferOutput<
  typeof ListCertificateAuthoritiesRequestSchema
>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const PermissionSchema = v.pipe(
  v.partial(
    v.object({
      CertificateAuthorityArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Number (ARN) of the private CA from which the permission was issued.',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time at which the permission was created.')),
      ]),
      Principal: v.intersect([
        PrincipalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services service or entity that holds the permission. At this time, the only valid principal is <code>acm.amazonaws.com</code>.',
          ),
        ),
      ]),
      SourceAccount: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the account that assigned the permission.')),
      ]),
      Actions: v.intersect([
        ActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The private CA actions that can be performed by the designated Amazon Web Services service.',
          ),
        ),
      ]),
      Policy: v.intersect([
        AWSPolicySchema,
        v.pipe(
          v.any(),
          v.description('The name of the policy that is associated with the permission.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Permissions designate which private CA actions can be performed by an Amazon Web Services service or entity. In order for ACM to automatically renew private certificates, you must give the ACM service principal all available permissions (<code>IssueCertificate</code>, <code>GetCertificate</code>, and <code>ListPermissions</code>). Permissions can be assigned with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreatePermission.html">CreatePermission</a> action, removed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeletePermission.html">DeletePermission</a> action, and listed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListPermissions.html">ListPermissions</a> action.',
  ),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionListSchema = v.pipe(v.array(PermissionSchema), v.minLength(0))

export type PermissionList = v.InferOutput<typeof PermissionListSchema>

export const ListPermissionsResponseSchema = v.partial(
  v.object({
    Permissions: v.intersect([
      PermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Summary information about each permission assigned by the specified private CA, including the action enabled, the policy provided, and the time of creation.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the list is truncated, this value is present and should be used for the <b>NextToken</b> parameter in a subsequent pagination request. ',
        ),
      ),
    ]),
  }),
)

export type ListPermissionsResponse = v.InferOutput<typeof ListPermissionsResponseSchema>

export const ListPermissionsRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Number (ARN) of the private CA to inspect. You can find the ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must be of the form: <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> You can get a private CA\'s ARN by running the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When paginating results, use this parameter in a subsequent request after you receive a response with truncated results. Set it to the value of <b>NextToken</b> from the response you just received.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'When paginating results, use this parameter to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <b>NextToken</b> element is sent in the response. Use this <b>NextToken</b> value in a subsequent request to retrieve additional items.',
        ),
      ),
    ]),
  ),
})

export type ListPermissionsRequest = v.InferOutput<typeof ListPermissionsRequestSchema>

export const ListTagsResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with your private CA.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When the list is truncated, this value is present and should be used for the <b>NextToken</b> parameter in a subsequent pagination request. ',
        ),
      ),
    ]),
  }),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter when paginating results in a subsequent request after you receive a response with truncated results. Set it to the value of <b>NextToken</b> from the response you just received.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter when paginating results to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <b>NextToken</b> element is sent in the response. Use this <b>NextToken</b> value in a subsequent request to retrieve additional items.',
        ),
      ),
    ]),
  ),
})

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const PutPolicyRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Number (ARN) of the private CA to associate with the policy. The ARN of the CA can be found by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action.</p> <p/>',
      ),
    ),
  ]),
  Policy: v.intersect([
    AWSPolicySchema,
    v.pipe(
      v.any(),
      v.description(
        'The path and file name of a JSON-formatted IAM policy to attach to the specified private CA resource. If this policy does not contain all required statements or if it includes any statement that is not allowed, the <code>PutPolicy</code> action returns an <code>InvalidPolicyException</code>. For information about IAM policy and statement structure, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policies-json">Overview of JSON Policies</a>.',
      ),
    ),
  ]),
})

export type PutPolicyRequest = v.InferOutput<typeof PutPolicyRequestSchema>

export const RestoreCertificateAuthorityRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
})

export type RestoreCertificateAuthorityRequest = v.InferOutput<
  typeof RestoreCertificateAuthorityRequestSchema
>

export const RevocationReasonSchema = v.picklist([
  'UNSPECIFIED',
  'KEY_COMPROMISE',
  'CERTIFICATE_AUTHORITY_COMPROMISE',
  'AFFILIATION_CHANGED',
  'SUPERSEDED',
  'CESSATION_OF_OPERATION',
  'PRIVILEGE_WITHDRAWN',
  'A_A_COMPROMISE',
])

export type RevocationReason = v.InferOutput<typeof RevocationReasonSchema>

export const RevokeCertificateRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Amazon Resource Name (ARN) of the private CA that issued the certificate to be revoked. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
  CertificateSerial: v.intersect([
    String128Schema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Serial number of the certificate to be revoked. This must be in hexadecimal format. You can retrieve the serial number by calling <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificate.html">GetCertificate</a> with the Amazon Resource Name (ARN) of the certificate you want and the ARN of your private CA. The <b>GetCertificate</b> action retrieves the certificate in the PEM format. You can use the following OpenSSL command to list the certificate in text format and copy the hexadecimal serial number. </p> <p> <code>openssl x509 -in <i>file_path</i> -text -noout</code> </p> <p>You can also copy the serial number from the console or use the <a href="https://docs.aws.amazon.com/acm/latest/APIReference/API_DescribeCertificate.html">DescribeCertificate</a> action in the <i>Certificate Manager API Reference</i>. </p>',
      ),
    ),
  ]),
  RevocationReason: v.intersect([
    RevocationReasonSchema,
    v.pipe(v.any(), v.description('Specifies why you revoked the certificate.')),
  ]),
})

export type RevokeCertificateRequest = v.InferOutput<typeof RevokeCertificateRequestSchema>

export const RequestAlreadyProcessedExceptionSchema = v.any()

export type RequestAlreadyProcessedException = v.InferOutput<
  typeof RequestAlreadyProcessedExceptionSchema
>

export const TagCertificateAuthorityRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('List of tags to be associated with the CA.')),
  ]),
})

export type TagCertificateAuthorityRequest = v.InferOutput<
  typeof TagCertificateAuthorityRequestSchema
>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const UntagCertificateAuthorityRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('List of tags to be removed from the CA.')),
  ]),
})

export type UntagCertificateAuthorityRequest = v.InferOutput<
  typeof UntagCertificateAuthorityRequestSchema
>

export const UpdateCertificateAuthorityRequestSchema = v.object({
  CertificateAuthorityArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Amazon Resource Name (ARN) of the private CA that issued the certificate to be revoked. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      ),
    ),
  ]),
  RevocationConfiguration: v.optional(
    v.intersect([
      RevocationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains information to enable Online Certificate Status Protocol (OCSP) support, to enable a certificate revocation list (CRL), to enable both, or to enable neither. If this parameter is not supplied, existing capibilites remain unchanged. For more information, see the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_OcspConfiguration.html">OcspConfiguration</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CrlConfiguration.html">CrlConfiguration</a> types.</p> <note> <p>The following requirements apply to revocation configurations.</p> <ul> <li> <p>A configuration disabling CRLs or OCSP must contain only the <code>Enabled=False</code> parameter, and will fail if other parameters such as <code>CustomCname</code> or <code>ExpirationInDays</code> are included.</p> </li> <li> <p>In a CRL configuration, the <code>S3BucketName</code> parameter must conform to <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">Amazon S3 bucket naming rules</a>.</p> </li> <li> <p>A configuration containing a custom Canonical Name (CNAME) parameter for CRLs or OCSP must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in a CNAME. </p> </li> <li> <p>In a CRL or OCSP configuration, the value of a CNAME parameter must not include a protocol prefix such as "http://" or "https://".</p> </li> </ul> </note>',
        ),
      ),
    ]),
  ),
  Status: v.optional(
    v.intersect([
      CertificateAuthorityStatusSchema,
      v.pipe(v.any(), v.description('Status of your private CA.')),
    ]),
  ),
})

export type UpdateCertificateAuthorityRequest = v.InferOutput<
  typeof UpdateCertificateAuthorityRequestSchema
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

export const postXAmzTargetACMPrivateCACreateCertificateAuthorityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.CreateCertificateAuthority'),
  }),
  json: CreateCertificateAuthorityRequestSchema,
  response: CreateCertificateAuthorityResponseSchema,
})

export const postXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ACMPrivateCA.CreateCertificateAuthorityAuditReport'),
    }),
    json: CreateCertificateAuthorityAuditReportRequestSchema,
    response: CreateCertificateAuthorityAuditReportResponseSchema,
  },
)

export const postXAmzTargetACMPrivateCACreatePermissionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.CreatePermission'),
  }),
  json: CreatePermissionRequestSchema,
})

export const postXAmzTargetACMPrivateCADeleteCertificateAuthorityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.DeleteCertificateAuthority'),
  }),
  json: DeleteCertificateAuthorityRequestSchema,
})

export const postXAmzTargetACMPrivateCADeletePermissionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.DeletePermission'),
  }),
  json: DeletePermissionRequestSchema,
})

export const postXAmzTargetACMPrivateCADeletePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.DeletePolicy'),
  }),
  json: DeletePolicyRequestSchema,
})

export const postXAmzTargetACMPrivateCADescribeCertificateAuthorityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.DescribeCertificateAuthority'),
  }),
  json: DescribeCertificateAuthorityRequestSchema,
  response: DescribeCertificateAuthorityResponseSchema,
})

export const postXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ACMPrivateCA.DescribeCertificateAuthorityAuditReport'),
    }),
    json: DescribeCertificateAuthorityAuditReportRequestSchema,
    response: DescribeCertificateAuthorityAuditReportResponseSchema,
  })

export const postXAmzTargetACMPrivateCAGetCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.GetCertificate'),
  }),
  json: GetCertificateRequestSchema,
  response: GetCertificateResponseSchema,
})

export const postXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.GetCertificateAuthorityCertificate'),
  }),
  json: GetCertificateAuthorityCertificateRequestSchema,
  response: GetCertificateAuthorityCertificateResponseSchema,
})

export const postXAmzTargetACMPrivateCAGetCertificateAuthorityCsrHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.GetCertificateAuthorityCsr'),
  }),
  json: GetCertificateAuthorityCsrRequestSchema,
  response: GetCertificateAuthorityCsrResponseSchema,
})

export const postXAmzTargetACMPrivateCAGetPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.GetPolicy'),
  }),
  json: GetPolicyRequestSchema,
  response: GetPolicyResponseSchema,
})

export const postXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ACMPrivateCA.ImportCertificateAuthorityCertificate'),
    }),
    json: ImportCertificateAuthorityCertificateRequestSchema,
  },
)

export const postXAmzTargetACMPrivateCAIssueCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.IssueCertificate'),
  }),
  json: IssueCertificateRequestSchema,
  response: IssueCertificateResponseSchema,
})

export const postXAmzTargetACMPrivateCAListCertificateAuthoritiesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.ListCertificateAuthorities'),
  }),
  json: ListCertificateAuthoritiesRequestSchema,
  response: ListCertificateAuthoritiesResponseSchema,
})

export const postXAmzTargetACMPrivateCAListPermissionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.ListPermissions'),
  }),
  json: ListPermissionsRequestSchema,
  response: ListPermissionsResponseSchema,
})

export const postXAmzTargetACMPrivateCAListTagsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.ListTags'),
  }),
  json: ListTagsRequestSchema,
  response: ListTagsResponseSchema,
})

export const postXAmzTargetACMPrivateCAPutPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.PutPolicy'),
  }),
  json: PutPolicyRequestSchema,
})

export const postXAmzTargetACMPrivateCARestoreCertificateAuthorityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.RestoreCertificateAuthority'),
  }),
  json: RestoreCertificateAuthorityRequestSchema,
})

export const postXAmzTargetACMPrivateCARevokeCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.RevokeCertificate'),
  }),
  json: RevokeCertificateRequestSchema,
})

export const postXAmzTargetACMPrivateCATagCertificateAuthorityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.TagCertificateAuthority'),
  }),
  json: TagCertificateAuthorityRequestSchema,
})

export const postXAmzTargetACMPrivateCAUntagCertificateAuthorityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.UntagCertificateAuthority'),
  }),
  json: UntagCertificateAuthorityRequestSchema,
})

export const postXAmzTargetACMPrivateCAUpdateCertificateAuthorityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('ACMPrivateCA.UpdateCertificateAuthority'),
  }),
  json: UpdateCertificateAuthorityRequestSchema,
})
