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
  pattern: 'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(/[\\w+=,.@-]+)*',
  minLength: 5,
  maxLength: 200,
})

export type Arn = Static<typeof ArnSchema>

export const CreateCertificateAuthorityResponseSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>If successful, the Amazon Resource Name (ARN) of the certificate authority (CA). This is of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateCertificateAuthorityResponse' },
)

export type CreateCertificateAuthorityResponse = Static<
  typeof CreateCertificateAuthorityResponseSchema
>

export const KeyAlgorithmSchema = Type.Union(
  [
    Type.Literal('RSA_2048'),
    Type.Literal('RSA_4096'),
    Type.Literal('EC_prime256v1'),
    Type.Literal('EC_secp384r1'),
  ],
  { ref: 'KeyAlgorithm' },
)

export type KeyAlgorithm = Static<typeof KeyAlgorithmSchema>

export const SigningAlgorithmSchema = Type.Union(
  [
    Type.Literal('SHA256WITHECDSA'),
    Type.Literal('SHA384WITHECDSA'),
    Type.Literal('SHA512WITHECDSA'),
    Type.Literal('SHA256WITHRSA'),
    Type.Literal('SHA384WITHRSA'),
    Type.Literal('SHA512WITHRSA'),
  ],
  { ref: 'SigningAlgorithm' },
)

export type SigningAlgorithm = Static<typeof SigningAlgorithmSchema>

export const CountryCodeStringSchema = Type.String({
  ref: 'CountryCodeString',
  pattern: '[A-Za-z]{2}',
  minLength: 2,
  maxLength: 2,
})

export type CountryCodeString = Static<typeof CountryCodeStringSchema>

export const String64Schema = Type.String({ ref: 'String64', minLength: 0, maxLength: 64 })

export type String64 = Static<typeof String64Schema>

export const ASN1PrintableString64Schema = Type.String({
  ref: 'ASN1PrintableString64',
  pattern: "[a-zA-Z0-9'()+-.?:/= ]*",
  minLength: 0,
  maxLength: 64,
})

export type ASN1PrintableString64 = Static<typeof ASN1PrintableString64Schema>

export const String128Schema = Type.String({ ref: 'String128', minLength: 0, maxLength: 128 })

export type String128 = Static<typeof String128Schema>

export const String40Schema = Type.String({ ref: 'String40', minLength: 0, maxLength: 40 })

export type String40 = Static<typeof String40Schema>

export const String16Schema = Type.String({ ref: 'String16', minLength: 0, maxLength: 16 })

export type String16 = Static<typeof String16Schema>

export const String5Schema = Type.String({ ref: 'String5', minLength: 0, maxLength: 5 })

export type String5 = Static<typeof String5Schema>

export const String3Schema = Type.String({ ref: 'String3', minLength: 0, maxLength: 3 })

export type String3 = Static<typeof String3Schema>

export const CustomObjectIdentifierSchema = Type.String({
  ref: 'CustomObjectIdentifier',
  pattern: '^([0-2])\\.([0-9]|([0-3][0-9]))((\\.([0-9]+)){0,126})$',
  minLength: 0,
  maxLength: 64,
})

export type CustomObjectIdentifier = Static<typeof CustomObjectIdentifierSchema>

export const String1To256Schema = Type.String({ ref: 'String1To256', minLength: 1, maxLength: 256 })

export type String1To256 = Static<typeof String1To256Schema>

export const CustomAttributeSchema = Type.Object(
  {
    ObjectIdentifier: Type.Intersect([
      CustomObjectIdentifierSchema,
      Type.Any({
        description:
          'Specifies the object identifier (OID) of the attribute type of the relative distinguished name (RDN).',
      }),
    ]),
    Value: Type.Intersect([
      String1To256Schema,
      Type.Any({
        description:
          '<p/> <p>Specifies the attribute value of relative distinguished name (RDN).</p>',
      }),
    ]),
  },
  { ref: 'CustomAttribute', description: 'Defines the X.500 relative distinguished name (RDN).' },
)

export type CustomAttribute = Static<typeof CustomAttributeSchema>

export const CustomAttributeListSchema = Type.Array(CustomAttributeSchema, {
  ref: 'CustomAttributeList',
  minItems: 1,
  maxItems: 30,
})

export type CustomAttributeList = Static<typeof CustomAttributeListSchema>

export const ASN1SubjectSchema = Type.Object(
  {
    Country: Type.Optional(
      Type.Intersect([
        CountryCodeStringSchema,
        Type.Any({
          description:
            'Two-digit code that specifies the country in which the certificate subject located.',
        }),
      ]),
    ),
    Organization: Type.Optional(
      Type.Intersect([
        String64Schema,
        Type.Any({
          description:
            'Legal name of the organization with which the certificate subject is affiliated. ',
        }),
      ]),
    ),
    OrganizationalUnit: Type.Optional(
      Type.Intersect([
        String64Schema,
        Type.Any({
          description:
            'A subdivision or unit of the organization (such as sales or finance) with which the certificate subject is affiliated.',
        }),
      ]),
    ),
    DistinguishedNameQualifier: Type.Optional(
      Type.Intersect([
        ASN1PrintableString64Schema,
        Type.Any({ description: 'Disambiguating information for the certificate subject.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        String128Schema,
        Type.Any({ description: 'State in which the subject of the certificate is located.' }),
      ]),
    ),
    CommonName: Type.Optional(
      Type.Intersect([
        String64Schema,
        Type.Any({
          description:
            '<p>For CA and end-entity certificates in a private PKI, the common name (CN) can be any string within the length limit. </p> <p>Note: In publicly trusted certificates, the common name must be a fully qualified domain name (FQDN) associated with the certificate subject.</p>',
        }),
      ]),
    ),
    SerialNumber: Type.Optional(
      Type.Intersect([
        ASN1PrintableString64Schema,
        Type.Any({ description: 'The certificate serial number.' }),
      ]),
    ),
    Locality: Type.Optional(
      Type.Intersect([
        String128Schema,
        Type.Any({
          description:
            'The locality (such as a city or town) in which the certificate subject is located.',
        }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([
        String64Schema,
        Type.Any({
          description:
            'A title such as Mr. or Ms., which is pre-pended to the name to refer formally to the certificate subject.',
        }),
      ]),
    ),
    Surname: Type.Optional(
      Type.Intersect([
        String40Schema,
        Type.Any({
          description:
            'Family name. In the US and the UK, for example, the surname of an individual is ordered last. In Asian cultures the surname is typically ordered first.',
        }),
      ]),
    ),
    GivenName: Type.Optional(
      Type.Intersect([String16Schema, Type.Any({ description: 'First name.' })]),
    ),
    Initials: Type.Optional(
      Type.Intersect([
        String5Schema,
        Type.Any({
          description:
            'Concatenation that typically contains the first letter of the <b>GivenName</b>, the first letter of the middle name if one exists, and the first letter of the <b>Surname</b>.',
        }),
      ]),
    ),
    Pseudonym: Type.Optional(
      Type.Intersect([
        String128Schema,
        Type.Any({
          description:
            'Typically a shortened version of a longer <b>GivenName</b>. For example, Jonathan is often shortened to John. Elizabeth is often shortened to Beth, Liz, or Eliza.',
        }),
      ]),
    ),
    GenerationQualifier: Type.Optional(
      Type.Intersect([
        String3Schema,
        Type.Any({
          description:
            'Typically a qualifier appended to the name of an individual. Examples include Jr. for junior, Sr. for senior, and III for third.',
        }),
      ]),
    ),
    CustomAttributes: Type.Optional(
      Type.Intersect([
        CustomAttributeListSchema,
        Type.Any({
          description:
            '<p/> <p>Contains a sequence of one or more X.500 relative distinguished names (RDNs), each of which consists of an object identifier (OID) and a value. For more information, see NIST’s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.</p> <note> <p>Custom attributes cannot be used in combination with standard attributes.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'ASN1Subject',
    description:
      'Contains information about the certificate subject. The <code>Subject</code> field in the certificate identifies the entity that owns or controls the public key in the certificate. The entity can be a user, computer, device, or service. The <code>Subject </code>must contain an X.500 distinguished name (DN). A DN is a sequence of relative distinguished names (RDNs). The RDNs are separated by commas in the certificate.',
  },
)

export type ASN1Subject = Static<typeof ASN1SubjectSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const KeyUsageSchema = Type.Object(
  {
    DigitalSignature: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: ' Key can be used for digital signing.' }),
      ]),
    ),
    NonRepudiation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Key can be used for non-repudiation.' }),
      ]),
    ),
    KeyEncipherment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Key can be used to encipher data.' }),
      ]),
    ),
    DataEncipherment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Key can be used to decipher data.' }),
      ]),
    ),
    KeyAgreement: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Key can be used in a key-agreement protocol.' }),
      ]),
    ),
    KeyCertSign: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Key can be used to sign certificates.' }),
      ]),
    ),
    CRLSign: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Key can be used to sign CRLs.' })]),
    ),
    EncipherOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Key can be used only to encipher data.' }),
      ]),
    ),
    DecipherOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Key can be used only to decipher data.' }),
      ]),
    ),
  },
  {
    ref: 'KeyUsage',
    description:
      'Defines one or more purposes for which the key contained in the certificate can be used. Default value for each option is false.',
  },
)

export type KeyUsage = Static<typeof KeyUsageSchema>

export const AccessMethodTypeSchema = Type.Union(
  [
    Type.Literal('CA_REPOSITORY'),
    Type.Literal('RESOURCE_PKI_MANIFEST'),
    Type.Literal('RESOURCE_PKI_NOTIFY'),
  ],
  { ref: 'AccessMethodType' },
)

export type AccessMethodType = Static<typeof AccessMethodTypeSchema>

export const AccessMethodSchema = Type.Object(
  {
    CustomObjectIdentifier: Type.Optional(
      Type.Intersect([
        CustomObjectIdentifierSchema,
        Type.Any({
          description:
            'An object identifier (OID) specifying the <code>AccessMethod</code>. The OID must satisfy the regular expression shown below. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
        }),
      ]),
    ),
    AccessMethodType: Type.Optional(
      Type.Intersect([
        AccessMethodTypeSchema,
        Type.Any({ description: 'Specifies the <code>AccessMethod</code>.' }),
      ]),
    ),
  },
  {
    ref: 'AccessMethod',
    description:
      'Describes the type and format of extension access. Only one of <code>CustomObjectIdentifier</code> or <code>AccessMethodType</code> may be provided. Providing both results in <code>InvalidArgsException</code>.',
  },
)

export type AccessMethod = Static<typeof AccessMethodSchema>

export const String256Schema = Type.String({ ref: 'String256', minLength: 0, maxLength: 256 })

export type String256 = Static<typeof String256Schema>

export const OtherNameSchema = Type.Object(
  {
    TypeId: Type.Intersect([
      CustomObjectIdentifierSchema,
      Type.Any({ description: 'Specifies an OID. ' }),
    ]),
    Value: Type.Intersect([String256Schema, Type.Any({ description: 'Specifies an OID value.' })]),
  },
  {
    ref: 'OtherName',
    description:
      'Defines a custom ASN.1 X.400 <code>GeneralName</code> using an object identifier (OID) and value. The OID must satisfy the regular expression shown below. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
  },
)

export type OtherName = Static<typeof OtherNameSchema>

export const String253Schema = Type.String({ ref: 'String253', minLength: 0, maxLength: 253 })

export type String253 = Static<typeof String253Schema>

export const EdiPartyNameSchema = Type.Object(
  {
    PartyName: Type.Intersect([
      String256Schema,
      Type.Any({ description: 'Specifies the party name.' }),
    ]),
    NameAssigner: Type.Optional(
      Type.Intersect([String256Schema, Type.Any({ description: 'Specifies the name assigner.' })]),
    ),
  },
  {
    ref: 'EdiPartyName',
    description:
      'Describes an Electronic Data Interchange (EDI) entity as described in as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">Subject Alternative Name</a> in RFC 5280.',
  },
)

export type EdiPartyName = Static<typeof EdiPartyNameSchema>

export const String39Schema = Type.String({ ref: 'String39', minLength: 0, maxLength: 39 })

export type String39 = Static<typeof String39Schema>

export const GeneralNameSchema = Type.Object(
  {
    OtherName: Type.Optional(
      Type.Intersect([
        OtherNameSchema,
        Type.Any({
          description:
            'Represents <code>GeneralName</code> using an <code>OtherName</code> object.',
        }),
      ]),
    ),
    Rfc822Name: Type.Optional(
      Type.Intersect([
        String256Schema,
        Type.Any({
          description:
            'Represents <code>GeneralName</code> as an <a href="https://datatracker.ietf.org/doc/html/rfc822">RFC 822</a> email address.',
        }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        String253Schema,
        Type.Any({ description: 'Represents <code>GeneralName</code> as a DNS name.' }),
      ]),
    ),
    DirectoryName: Type.Optional(ASN1SubjectSchema),
    EdiPartyName: Type.Optional(
      Type.Intersect([
        EdiPartyNameSchema,
        Type.Any({
          description:
            'Represents <code>GeneralName</code> as an <code>EdiPartyName</code> object.',
        }),
      ]),
    ),
    UniformResourceIdentifier: Type.Optional(
      Type.Intersect([
        String253Schema,
        Type.Any({ description: 'Represents <code>GeneralName</code> as a URI.' }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        String39Schema,
        Type.Any({
          description: 'Represents <code>GeneralName</code> as an IPv4 or IPv6 address.',
        }),
      ]),
    ),
    RegisteredId: Type.Optional(
      Type.Intersect([
        CustomObjectIdentifierSchema,
        Type.Any({
          description: ' Represents <code>GeneralName</code> as an object identifier (OID).',
        }),
      ]),
    ),
  },
  {
    ref: 'GeneralName',
    description:
      'Describes an ASN.1 X.400 <code>GeneralName</code> as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>. Only one of the following naming options should be provided. Providing more than one option results in an <code>InvalidArgsException</code> error.',
  },
)

export type GeneralName = Static<typeof GeneralNameSchema>

export const AccessDescriptionSchema = Type.Object(
  {
    AccessMethod: Type.Intersect([
      AccessMethodSchema,
      Type.Any({
        description: 'The type and format of <code>AccessDescription</code> information.',
      }),
    ]),
    AccessLocation: Type.Intersect([
      GeneralNameSchema,
      Type.Any({ description: 'The location of <code>AccessDescription</code> information.' }),
    ]),
  },
  {
    ref: 'AccessDescription',
    description:
      'Provides access information used by the <code>authorityInfoAccess</code> and <code>subjectInfoAccess</code> extensions described in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>.',
  },
)

export type AccessDescription = Static<typeof AccessDescriptionSchema>

export const AccessDescriptionListSchema = Type.Array(AccessDescriptionSchema, {
  ref: 'AccessDescriptionList',
})

export type AccessDescriptionList = Static<typeof AccessDescriptionListSchema>

export const CsrExtensionsSchema = Type.Object(
  {
    KeyUsage: Type.Optional(
      Type.Intersect([
        KeyUsageSchema,
        Type.Any({
          description:
            'Indicates the purpose of the certificate and of the key contained in the certificate.',
        }),
      ]),
    ),
    SubjectInformationAccess: Type.Optional(
      Type.Intersect([
        AccessDescriptionListSchema,
        Type.Any({
          description:
            'For CA certificates, provides a path to additional information pertaining to the CA, such as revocation and policy. For more information, see <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.2.2">Subject Information Access</a> in RFC 5280.',
        }),
      ]),
    ),
  },
  {
    ref: 'CsrExtensions',
    description:
      'Describes the certificate extensions to be added to the certificate signing request (CSR).',
  },
)

export type CsrExtensions = Static<typeof CsrExtensionsSchema>

export const CertificateAuthorityConfigurationSchema = Type.Object(
  {
    KeyAlgorithm: Type.Intersect([
      KeyAlgorithmSchema,
      Type.Any({
        description:
          'Type of the public key algorithm and size, in bits, of the key pair that your CA creates when it issues a certificate. When you create a subordinate CA, you must use a key algorithm supported by the parent CA.',
      }),
    ]),
    SigningAlgorithm: Type.Intersect([
      SigningAlgorithmSchema,
      Type.Any({
        description:
          '<p>Name of the algorithm your private CA uses to sign certificate requests.</p> <p>This parameter should not be confused with the <code>SigningAlgorithm</code> parameter used to sign certificates when they are issued.</p>',
      }),
    ]),
    Subject: Type.Intersect([
      ASN1SubjectSchema,
      Type.Any({
        description:
          'Structure that contains X.500 distinguished name information for your private CA.',
      }),
    ]),
    CsrExtensions: Type.Optional(
      Type.Intersect([
        CsrExtensionsSchema,
        Type.Any({
          description:
            'Specifies information to be added to the extension section of the certificate signing request (CSR).',
        }),
      ]),
    ),
  },
  {
    ref: 'CertificateAuthorityConfiguration',
    description:
      'Contains configuration information for your private certificate authority (CA). This includes information about the class of public key algorithm and the key pair that your private CA creates when it issues a certificate. It also includes the signature algorithm that it uses when issuing certificates, and its X.500 distinguished name. You must specify this information when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. ',
  },
)

export type CertificateAuthorityConfiguration = Static<
  typeof CertificateAuthorityConfigurationSchema
>

export const Integer1To5000Schema = Type.Integer({
  ref: 'Integer1To5000',
  minimum: 1,
  maximum: 5000,
})

export type Integer1To5000 = Static<typeof Integer1To5000Schema>

export const CnameStringSchema = Type.String({
  ref: 'CnameString',
  pattern: "^[-a-zA-Z0-9;/?:@&=+$,%_.!~*()']*$",
  minLength: 0,
  maxLength: 253,
})

export type CnameString = Static<typeof CnameStringSchema>

export const S3BucketName3To255Schema = Type.String({
  ref: 'S3BucketName3To255',
  pattern: '^[-a-zA-Z0-9._/]+$',
  minLength: 3,
  maxLength: 255,
})

export type S3BucketName3To255 = Static<typeof S3BucketName3To255Schema>

export const S3ObjectAclSchema = Type.Union(
  [Type.Literal('PUBLIC_READ'), Type.Literal('BUCKET_OWNER_FULL_CONTROL')],
  { ref: 'S3ObjectAcl' },
)

export type S3ObjectAcl = Static<typeof S3ObjectAclSchema>

export const CrlConfigurationSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Boolean value that specifies whether certificate revocation lists (CRLs) are enabled. You can use this value to enable certificate revocation for a new CA when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action or for an existing CA when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> action. ',
      }),
    ]),
    ExpirationInDays: Type.Optional(
      Type.Intersect([
        Integer1To5000Schema,
        Type.Any({ description: 'Validity period of the CRL in days.' }),
      ]),
    ),
    CustomCname: Type.Optional(
      Type.Intersect([
        CnameStringSchema,
        Type.Any({
          description:
            '<p>Name inserted into the certificate <b>CRL Distribution Points</b> extension that enables the use of an alias for the CRL distribution point. Use this value if you don\'t want the name of your S3 bucket to be public.</p> <note> <p>The content of a Canonical Name (CNAME) record must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in URIs. Additionally, the value of the CNAME must not include a protocol prefix such as "http://" or "https://".</p> </note>',
        }),
      ]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketName3To255Schema,
        Type.Any({
          description:
            '<p>Name of the S3 bucket that contains the CRL. If you do not provide a value for the <b>CustomCname</b> argument, the name of your S3 bucket is placed into the <b>CRL Distribution Points</b> extension of the issued certificate. You can change the name of your bucket by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> operation. You must specify a <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#s3-policies">bucket policy</a> that allows Amazon Web Services Private CA to write the CRL to your bucket.</p> <note> <p>The <code>S3BucketName</code> parameter must conform to the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">S3 bucket naming rules</a>.</p> </note>',
        }),
      ]),
    ),
    S3ObjectAcl: Type.Optional(
      Type.Intersect([
        S3ObjectAclSchema,
        Type.Any({
          description:
            '<p>Determines whether the CRL will be publicly readable or privately held in the CRL Amazon S3 bucket. If you choose PUBLIC_READ, the CRL will be accessible over the public internet. If you choose BUCKET_OWNER_FULL_CONTROL, only the owner of the CRL S3 bucket can access the CRL, and your PKI clients may need an alternative method of access. </p> <p>If no value is specified, the default is <code>PUBLIC_READ</code>.</p> <p> <i>Note:</i> This default can cause CA creation to fail in some circumstances. If you have have enabled the Block Public Access (BPA) feature in your S3 account, then you must specify the value of this parameter as <code>BUCKET_OWNER_FULL_CONTROL</code>, and not doing so results in an error. If you have disabled BPA in S3, then you can specify either <code>BUCKET_OWNER_FULL_CONTROL</code> or <code>PUBLIC_READ</code> as the value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#s3-bpa">Blocking public access to the S3 bucket</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CrlConfiguration',
    description:
      '<p>Contains configuration information for a certificate revocation list (CRL). Your private certificate authority (CA) creates base CRLs. Delta CRLs are not supported. You can enable CRLs for your new or an existing private CA by setting the <b>Enabled</b> parameter to <code>true</code>. Your private CA writes CRLs to an S3 bucket that you specify in the <b>S3BucketName</b> parameter. You can hide the name of your bucket by specifying a value for the <b>CustomCname</b> parameter. Your private CA copies the CNAME or the S3 bucket name to the <b>CRL Distribution Points</b> extension of each certificate it issues. Your S3 bucket policy must give write permission to Amazon Web Services Private CA. </p> <p>Amazon Web Services Private CA assets that are stored in Amazon S3 can be protected with encryption. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#crl-encryption">Encrypting Your CRLs</a>.</p> <p>Your private CA uses the value in the <b>ExpirationInDays</b> parameter to calculate the <b>nextUpdate</b> field in the CRL. The CRL is refreshed prior to a certificate\'s expiration date or when a certificate is revoked. When a certificate is revoked, it appears in the CRL until the certificate expires, and then in one additional CRL after expiration, and it always appears in the audit report.</p> <p>A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason a CRL update fails, Amazon Web Services Private CA makes further attempts every 15 minutes.</p> <p>CRLs contain the following fields:</p> <ul> <li> <p> <b>Version</b>: The current version number defined in RFC 5280 is V2. The integer value is 0x1. </p> </li> <li> <p> <b>Signature Algorithm</b>: The name of the algorithm used to sign the CRL.</p> </li> <li> <p> <b>Issuer</b>: The X.500 distinguished name of your private CA that issued the CRL.</p> </li> <li> <p> <b>Last Update</b>: The issue date and time of this CRL.</p> </li> <li> <p> <b>Next Update</b>: The day and time by which the next CRL will be issued.</p> </li> <li> <p> <b>Revoked Certificates</b>: List of revoked certificates. Each list item contains the following information.</p> <ul> <li> <p> <b>Serial Number</b>: The serial number, in hexadecimal format, of the revoked certificate.</p> </li> <li> <p> <b>Revocation Date</b>: Date and time the certificate was revoked.</p> </li> <li> <p> <b>CRL Entry Extensions</b>: Optional extensions for the CRL entry.</p> <ul> <li> <p> <b>X509v3 CRL Reason Code</b>: Reason the certificate was revoked.</p> </li> </ul> </li> </ul> </li> <li> <p> <b>CRL Extensions</b>: Optional extensions for the CRL.</p> <ul> <li> <p> <b>X509v3 Authority Key Identifier</b>: Identifies the public key associated with the private key used to sign the certificate.</p> </li> <li> <p> <b>X509v3 CRL Number:</b>: Decimal sequence number for the CRL.</p> </li> </ul> </li> <li> <p> <b>Signature Algorithm</b>: Algorithm used by your private CA to sign the CRL.</p> </li> <li> <p> <b>Signature Value</b>: Signature computed over the CRL.</p> </li> </ul> <p>Certificate revocation lists created by Amazon Web Services Private CA are DER-encoded. You can use the following OpenSSL command to list a CRL.</p> <p> <code>openssl crl -inform DER -text -in <i>crl_path</i> -noout</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/crl-planning.html">Planning a certificate revocation list (CRL)</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i> </p>',
  },
)

export type CrlConfiguration = Static<typeof CrlConfigurationSchema>

export const OcspConfigurationSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Flag enabling use of the Online Certificate Status Protocol (OCSP) for validating certificate revocation status.',
      }),
    ]),
    OcspCustomCname: Type.Optional(
      Type.Intersect([
        CnameStringSchema,
        Type.Any({
          description:
            '<p>By default, Amazon Web Services Private CA injects an Amazon Web Services domain into certificates being validated by the Online Certificate Status Protocol (OCSP). A customer can alternatively use this object to define a CNAME specifying a customized OCSP domain.</p> <note> <p>The content of a Canonical Name (CNAME) record must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in URIs. Additionally, the value of the CNAME must not include a protocol prefix such as "http://" or "https://".</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/ocsp-customize.html">Customizing Online Certificate Status Protocol (OCSP) </a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'OcspConfiguration',
    description:
      '<p>Contains information to enable and configure Online Certificate Status Protocol (OCSP) for validating certificate revocation status.</p> <p>When you revoke a certificate, OCSP responses may take up to 60 minutes to reflect the new status.</p>',
  },
)

export type OcspConfiguration = Static<typeof OcspConfigurationSchema>

export const RevocationConfigurationSchema = Type.Object(
  {
    CrlConfiguration: Type.Optional(
      Type.Intersect([
        CrlConfigurationSchema,
        Type.Any({
          description:
            'Configuration of the certificate revocation list (CRL), if any, maintained by your private CA. A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason a CRL update fails, Amazon Web Services Private CA makes further attempts every 15 minutes.',
        }),
      ]),
    ),
    OcspConfiguration: Type.Optional(
      Type.Intersect([
        OcspConfigurationSchema,
        Type.Any({
          description:
            'Configuration of Online Certificate Status Protocol (OCSP) support, if any, maintained by your private CA. When you revoke a certificate, OCSP responses may take up to 60 minutes to reflect the new status.',
        }),
      ]),
    ),
  },
  {
    ref: 'RevocationConfiguration',
    description:
      'Certificate revocation information used by the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> actions. Your private certificate authority (CA) can configure Online Certificate Status Protocol (OCSP) support and/or maintain a certificate revocation list (CRL). OCSP returns validation information about certificates as requested by clients, and a CRL contains an updated list of certificates revoked by your CA. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> and <a href="https://docs.aws.amazon.com/privateca/latest/userguide/revocation-setup.html">Setting up a certificate revocation method</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i>.',
  },
)

export type RevocationConfiguration = Static<typeof RevocationConfigurationSchema>

export const CertificateAuthorityTypeSchema = Type.Union(
  [Type.Literal('ROOT'), Type.Literal('SUBORDINATE')],
  { ref: 'CertificateAuthorityType' },
)

export type CertificateAuthorityType = Static<typeof CertificateAuthorityTypeSchema>

export const IdempotencyTokenSchema = Type.String({
  ref: 'IdempotencyToken',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 36,
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const KeyStorageSecurityStandardSchema = Type.Union(
  [Type.Literal('FIPS_140_2_LEVEL_2_OR_HIGHER'), Type.Literal('FIPS_140_2_LEVEL_3_OR_HIGHER')],
  { ref: 'KeyStorageSecurityStandard' },
)

export type KeyStorageSecurityStandard = Static<typeof KeyStorageSecurityStandardSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'Key (name) of the tag.' })]),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'Value of the tag.' })]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'Tags are labels that you can use to identify and organize your private CAs. Each tag consists of a key and an optional value. You can associate up to 50 tags with a private CA. To add one or more tags to a private CA, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_TagCertificateAuthority.html">TagCertificateAuthority</a> action. To remove a tag, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UntagCertificateAuthority.html">UntagCertificateAuthority</a> action. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const CertificateAuthorityUsageModeSchema = Type.Union(
  [Type.Literal('GENERAL_PURPOSE'), Type.Literal('SHORT_LIVED_CERTIFICATE')],
  { ref: 'CertificateAuthorityUsageMode' },
)

export type CertificateAuthorityUsageMode = Static<typeof CertificateAuthorityUsageModeSchema>

export const CreateCertificateAuthorityRequestSchema = Type.Object(
  {
    CertificateAuthorityConfiguration: Type.Intersect([
      CertificateAuthorityConfigurationSchema,
      Type.Any({
        description:
          'Name and bit size of the private key algorithm, the name of the signing algorithm, and X.500 certificate subject information.',
      }),
    ]),
    RevocationConfiguration: Type.Optional(
      Type.Intersect([
        RevocationConfigurationSchema,
        Type.Any({
          description:
            '<p>Contains information to enable Online Certificate Status Protocol (OCSP) support, to enable a certificate revocation list (CRL), to enable both, or to enable neither. The default is for both certificate validation mechanisms to be disabled. </p> <note> <p>The following requirements apply to revocation configurations.</p> <ul> <li> <p>A configuration disabling CRLs or OCSP must contain only the <code>Enabled=False</code> parameter, and will fail if other parameters such as <code>CustomCname</code> or <code>ExpirationInDays</code> are included.</p> </li> <li> <p>In a CRL configuration, the <code>S3BucketName</code> parameter must conform to <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">Amazon S3 bucket naming rules</a>.</p> </li> <li> <p>A configuration containing a custom Canonical Name (CNAME) parameter for CRLs or OCSP must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in a CNAME. </p> </li> <li> <p>In a CRL or OCSP configuration, the value of a CNAME parameter must not include a protocol prefix such as "http://" or "https://".</p> </li> </ul> </note> <p> For more information, see the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_OcspConfiguration.html">OcspConfiguration</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CrlConfiguration.html">CrlConfiguration</a> types.</p>',
        }),
      ]),
    ),
    CertificateAuthorityType: Type.Intersect([
      CertificateAuthorityTypeSchema,
      Type.Any({ description: 'The type of the certificate authority.' }),
    ]),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Custom string that can be used to distinguish between calls to the <b>CreateCertificateAuthority</b> action. Idempotency tokens for <b>CreateCertificateAuthority</b> time out after five minutes. Therefore, if you call <b>CreateCertificateAuthority</b> multiple times with the same idempotency token within five minutes, Amazon Web Services Private CA recognizes that you are requesting only certificate authority and will issue only one. If you change the idempotency token for each call, Amazon Web Services Private CA recognizes that you are requesting multiple certificate authorities.',
        }),
      ]),
    ),
    KeyStorageSecurityStandard: Type.Optional(
      Type.Intersect([
        KeyStorageSecurityStandardSchema,
        Type.Any({
          description:
            '<p>Specifies a cryptographic key management compliance standard used for handling CA keys.</p> <p>Default: FIPS_140_2_LEVEL_3_OR_HIGHER</p> <p> <i>Note:</i> <code>FIPS_140_2_LEVEL_3_OR_HIGHER</code> is not supported in the following Regions:</p> <ul> <li> <p>ap-northeast-3</p> </li> <li> <p>ap-southeast-3</p> </li> </ul> <p>When creating a CA in these Regions, you must provide <code>FIPS_140_2_LEVEL_2_OR_HIGHER</code> as the argument for <code>KeyStorageSecurityStandard</code>. Failure to do this results in an <code>InvalidArgsException</code> with the message, "A certificate authority cannot be created in this region with the specified security standard."</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Key-value pairs that will be attached to the new private CA. You can associate up to 50 tags with a private CA. For information using tags with IAM to manage permissions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.',
        }),
      ]),
    ),
    UsageMode: Type.Optional(
      Type.Intersect([
        CertificateAuthorityUsageModeSchema,
        Type.Any({
          description:
            '<p>Specifies whether the CA issues general-purpose certificates that typically require a revocation mechanism, or short-lived certificates that may optionally omit revocation because they expire quickly. Short-lived certificate validity is limited to seven days.</p> <p>The default value is GENERAL_PURPOSE.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateCertificateAuthorityRequest' },
)

export type CreateCertificateAuthorityRequest = Static<
  typeof CreateCertificateAuthorityRequestSchema
>

export const InvalidArgsExceptionSchema = Type.Any({ ref: 'InvalidArgsException' })

export type InvalidArgsException = Static<typeof InvalidArgsExceptionSchema>

export const InvalidPolicyExceptionSchema = Type.Any({ ref: 'InvalidPolicyException' })

export type InvalidPolicyException = Static<typeof InvalidPolicyExceptionSchema>

export const InvalidTagExceptionSchema = Type.Any({ ref: 'InvalidTagException' })

export type InvalidTagException = Static<typeof InvalidTagExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const AuditReportIdSchema = Type.String({
  ref: 'AuditReportId',
  pattern: '[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
  minLength: 36,
  maxLength: 36,
})

export type AuditReportId = Static<typeof AuditReportIdSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key', maxLength: 1024 })

export type S3Key = Static<typeof S3KeySchema>

export const CreateCertificateAuthorityAuditReportResponseSchema = Type.Object(
  {
    AuditReportId: Type.Optional(
      Type.Intersect([
        AuditReportIdSchema,
        Type.Any({ description: 'An alphanumeric string that contains a report identifier.' }),
      ]),
    ),
    S3Key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({
          description: 'The <b>key</b> that uniquely identifies the report file in your S3 bucket.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCertificateAuthorityAuditReportResponse' },
)

export type CreateCertificateAuthorityAuditReportResponse = Static<
  typeof CreateCertificateAuthorityAuditReportResponseSchema
>

export const S3BucketNameSchema = Type.String({ ref: 'S3BucketName', minLength: 3, maxLength: 63 })

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const AuditReportResponseFormatSchema = Type.Union(
  [Type.Literal('JSON'), Type.Literal('CSV')],
  { ref: 'AuditReportResponseFormat' },
)

export type AuditReportResponseFormat = Static<typeof AuditReportResponseFormatSchema>

export const CreateCertificateAuthorityAuditReportRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the CA to be audited. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>.</p>',
      }),
    ]),
    S3BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The name of the S3 bucket that will contain the audit report.' }),
    ]),
    AuditReportResponseFormat: Type.Intersect([
      AuditReportResponseFormatSchema,
      Type.Any({
        description:
          'The format in which to create the report. This can be either <b>JSON</b> or <b>CSV</b>.',
      }),
    ]),
  },
  { ref: 'CreateCertificateAuthorityAuditReportRequest' },
)

export type CreateCertificateAuthorityAuditReportRequest = Static<
  typeof CreateCertificateAuthorityAuditReportRequestSchema
>

export const RequestInProgressExceptionSchema = Type.Any({ ref: 'RequestInProgressException' })

export type RequestInProgressException = Static<typeof RequestInProgressExceptionSchema>

export const RequestFailedExceptionSchema = Type.Any({ ref: 'RequestFailedException' })

export type RequestFailedException = Static<typeof RequestFailedExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidArnExceptionSchema = Type.Any({ ref: 'InvalidArnException' })

export type InvalidArnException = Static<typeof InvalidArnExceptionSchema>

export const InvalidStateExceptionSchema = Type.Any({ ref: 'InvalidStateException' })

export type InvalidStateException = Static<typeof InvalidStateExceptionSchema>

export const PrincipalSchema = Type.String({
  ref: 'Principal',
  pattern: '^[^*]+$',
  minLength: 0,
  maxLength: 128,
})

export type Principal = Static<typeof PrincipalSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '[0-9]+',
  minLength: 12,
  maxLength: 12,
})

export type AccountId = Static<typeof AccountIdSchema>

export const ActionTypeSchema = Type.Union(
  [
    Type.Literal('IssueCertificate'),
    Type.Literal('GetCertificate'),
    Type.Literal('ListPermissions'),
  ],
  { ref: 'ActionType' },
)

export type ActionType = Static<typeof ActionTypeSchema>

export const ActionListSchema = Type.Array(ActionTypeSchema, {
  ref: 'ActionList',
  minItems: 1,
  maxItems: 3,
})

export type ActionList = Static<typeof ActionListSchema>

export const CreatePermissionRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the CA that grants the permissions. You can find the ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
    ]),
    Principal: Type.Intersect([
      PrincipalSchema,
      Type.Any({
        description:
          'The Amazon Web Services service or identity that receives the permission. At this time, the only valid principal is <code>acm.amazonaws.com</code>.',
      }),
    ]),
    SourceAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The ID of the calling account.' }),
      ]),
    ),
    Actions: Type.Intersect([
      ActionListSchema,
      Type.Any({
        description:
          'The actions that the specified Amazon Web Services service principal can use. These include <code>IssueCertificate</code>, <code>GetCertificate</code>, and <code>ListPermissions</code>.',
      }),
    ]),
  },
  { ref: 'CreatePermissionRequest' },
)

export type CreatePermissionRequest = Static<typeof CreatePermissionRequestSchema>

export const PermissionAlreadyExistsExceptionSchema = Type.Any({
  ref: 'PermissionAlreadyExistsException',
})

export type PermissionAlreadyExistsException = Static<typeof PermissionAlreadyExistsExceptionSchema>

export const PermanentDeletionTimeInDaysSchema = Type.Integer({
  ref: 'PermanentDeletionTimeInDays',
  minimum: 7,
  maximum: 30,
})

export type PermanentDeletionTimeInDays = Static<typeof PermanentDeletionTimeInDaysSchema>

export const DeleteCertificateAuthorityRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
    ]),
    PermanentDeletionTimeInDays: Type.Optional(
      Type.Intersect([
        PermanentDeletionTimeInDaysSchema,
        Type.Any({
          description:
            'The number of days to make a CA restorable after it has been deleted. This can be anywhere from 7 to 30 days, with 30 being the default.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteCertificateAuthorityRequest' },
)

export type DeleteCertificateAuthorityRequest = Static<
  typeof DeleteCertificateAuthorityRequestSchema
>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const DeletePermissionRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Number (ARN) of the private CA that issued the permissions. You can find the CA\'s ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
    ]),
    Principal: Type.Intersect([
      PrincipalSchema,
      Type.Any({
        description:
          'The Amazon Web Services service or identity that will have its CA permissions revoked. At this time, the only valid service principal is <code>acm.amazonaws.com</code> ',
      }),
    ]),
    SourceAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account that calls this action.' }),
      ]),
    ),
  },
  { ref: 'DeletePermissionRequest' },
)

export type DeletePermissionRequest = Static<typeof DeletePermissionRequestSchema>

export const DeletePolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Number (ARN) of the private CA that will have its policy deleted. You can find the CA\'s ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. The ARN value must have the form <code>arn:aws:acm-pca:region:account:certificate-authority/01234567-89ab-cdef-0123-0123456789ab</code>. ',
      }),
    ]),
  },
  { ref: 'DeletePolicyRequest' },
)

export type DeletePolicyRequest = Static<typeof DeletePolicyRequestSchema>

export const LockoutPreventedExceptionSchema = Type.Any({ ref: 'LockoutPreventedException' })

export type LockoutPreventedException = Static<typeof LockoutPreventedExceptionSchema>

export const TStampSchema = Type.String({ ref: 'TStamp', format: 'date-time' })

export type TStamp = Static<typeof TStampSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const CertificateAuthorityStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('PENDING_CERTIFICATE'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETED'),
    Type.Literal('DISABLED'),
    Type.Literal('EXPIRED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'CertificateAuthorityStatus' },
)

export type CertificateAuthorityStatus = Static<typeof CertificateAuthorityStatusSchema>

export const FailureReasonSchema = Type.Union(
  [Type.Literal('REQUEST_TIMED_OUT'), Type.Literal('UNSUPPORTED_ALGORITHM'), Type.Literal('OTHER')],
  { ref: 'FailureReason' },
)

export type FailureReason = Static<typeof FailureReasonSchema>

export const CertificateAuthoritySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) for your private certificate authority (CA). The format is <code> <i>12345678-1234-1234-1234-123456789012</i> </code>.',
        }),
      ]),
    ),
    OwnerAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID that owns the certificate authority.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'Date and time at which your private CA was created.' }),
      ]),
    ),
    LastStateChangeAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'Date and time at which your private CA was last updated.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CertificateAuthorityTypeSchema,
        Type.Any({ description: 'Type of your private CA.' }),
      ]),
    ),
    Serial: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Serial number of your private CA.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CertificateAuthorityStatusSchema,
        Type.Any({ description: 'Status of your private CA.' }),
      ]),
    ),
    NotBefore: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description: 'Date and time before which your private CA certificate is not valid.',
        }),
      ]),
    ),
    NotAfter: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description: 'Date and time after which your private CA certificate is not valid.',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'Reason the request to create your private CA failed.' }),
      ]),
    ),
    CertificateAuthorityConfiguration: Type.Optional(
      Type.Intersect([
        CertificateAuthorityConfigurationSchema,
        Type.Any({ description: 'Your private CA configuration.' }),
      ]),
    ),
    RevocationConfiguration: Type.Optional(
      Type.Intersect([
        RevocationConfigurationSchema,
        Type.Any({
          description:
            'Information about the Online Certificate Status Protocol (OCSP) configuration or certificate revocation list (CRL) created and maintained by your private CA. ',
        }),
      ]),
    ),
    RestorableUntil: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The period during which a deleted CA can be restored. For more information, see the <code>PermanentDeletionTimeInDays</code> parameter of the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeleteCertificateAuthorityRequest.html">DeleteCertificateAuthorityRequest</a> action. ',
        }),
      ]),
    ),
    KeyStorageSecurityStandard: Type.Optional(
      Type.Intersect([
        KeyStorageSecurityStandardSchema,
        Type.Any({
          description:
            '<p>Defines a cryptographic key management compliance standard used for handling CA keys. </p> <p>Default: FIPS_140_2_LEVEL_3_OR_HIGHER</p> <p>Note: Amazon Web Services Region ap-northeast-3 supports only FIPS_140_2_LEVEL_2_OR_HIGHER. You must explicitly specify this parameter and value when creating a CA in that Region. Specifying a different value (or no value) results in an <code>InvalidArgsException</code> with the message "A certificate authority cannot be created in this region with the specified security standard."</p>',
        }),
      ]),
    ),
    UsageMode: Type.Optional(
      Type.Intersect([
        CertificateAuthorityUsageModeSchema,
        Type.Any({
          description:
            '<p>Specifies whether the CA issues general-purpose certificates that typically require a revocation mechanism, or short-lived certificates that may optionally omit revocation because they expire quickly. Short-lived certificate validity is limited to seven days.</p> <p>The default value is GENERAL_PURPOSE.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CertificateAuthority',
    description:
      'Contains information about your private certificate authority (CA). Your private CA can issue and revoke X.509 digital certificates. Digital certificates verify that the entity named in the certificate <b>Subject</b> field owns or controls the public key contained in the <b>Subject Public Key Info</b> field. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action to create your private CA. You must then call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificateAuthorityCertificate.html">GetCertificateAuthorityCertificate</a> action to retrieve a private CA certificate signing request (CSR). Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA certificate. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ImportCertificateAuthorityCertificate.html">ImportCertificateAuthorityCertificate</a> action to import the signed certificate into Certificate Manager (ACM). ',
  },
)

export type CertificateAuthority = Static<typeof CertificateAuthoritySchema>

export const DescribeCertificateAuthorityResponseSchema = Type.Object(
  {
    CertificateAuthority: Type.Optional(
      Type.Intersect([
        CertificateAuthoritySchema,
        Type.Any({
          description:
            'A <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CertificateAuthority.html">CertificateAuthority</a> structure that contains information about your private CA.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCertificateAuthorityResponse' },
)

export type DescribeCertificateAuthorityResponse = Static<
  typeof DescribeCertificateAuthorityResponseSchema
>

export const DescribeCertificateAuthorityRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
    ]),
  },
  { ref: 'DescribeCertificateAuthorityRequest' },
)

export type DescribeCertificateAuthorityRequest = Static<
  typeof DescribeCertificateAuthorityRequestSchema
>

export const AuditReportStatusSchema = Type.Union(
  [Type.Literal('CREATING'), Type.Literal('SUCCESS'), Type.Literal('FAILED')],
  { ref: 'AuditReportStatus' },
)

export type AuditReportStatus = Static<typeof AuditReportStatusSchema>

export const DescribeCertificateAuthorityAuditReportResponseSchema = Type.Object(
  {
    AuditReportStatus: Type.Optional(
      Type.Intersect([
        AuditReportStatusSchema,
        Type.Any({
          description:
            'Specifies whether report creation is in progress, has succeeded, or has failed.',
        }),
      ]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({ description: 'Name of the S3 bucket that contains the report.' }),
      ]),
    ),
    S3Key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({
          description: 'S3 <b>key</b> that uniquely identifies the report file in your S3 bucket.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date and time at which the report was created.' }),
      ]),
    ),
  },
  { ref: 'DescribeCertificateAuthorityAuditReportResponse' },
)

export type DescribeCertificateAuthorityAuditReportResponse = Static<
  typeof DescribeCertificateAuthorityAuditReportResponseSchema
>

export const DescribeCertificateAuthorityAuditReportRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the private CA. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
    ]),
    AuditReportId: Type.Intersect([
      AuditReportIdSchema,
      Type.Any({
        description:
          'The report ID returned by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthorityAuditReport.html">CreateCertificateAuthorityAuditReport</a> action.',
      }),
    ]),
  },
  { ref: 'DescribeCertificateAuthorityAuditReportRequest' },
)

export type DescribeCertificateAuthorityAuditReportRequest = Static<
  typeof DescribeCertificateAuthorityAuditReportRequestSchema
>

export const CertificateBodySchema = Type.String({ ref: 'CertificateBody' })

export type CertificateBody = Static<typeof CertificateBodySchema>

export const CertificateChainSchema = Type.String({ ref: 'CertificateChain' })

export type CertificateChain = Static<typeof CertificateChainSchema>

export const GetCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateBodySchema,
        Type.Any({
          description:
            'The base64 PEM-encoded certificate specified by the <code>CertificateArn</code> parameter.',
        }),
      ]),
    ),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainSchema,
        Type.Any({
          description:
            'The base64 PEM-encoded certificate chain that chains up to the root CA certificate that you used to sign your private CA certificate. ',
        }),
      ]),
    ),
  },
  { ref: 'GetCertificateResponse' },
)

export type GetCertificateResponse = Static<typeof GetCertificateResponseSchema>

export const GetCertificateRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
    ]),
    CertificateArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The ARN of the issued certificate. The ARN contains the certificate serial number and must be in the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i>/certificate/<i>286535153982981100925020015808220737245</i> </code> </p>',
      }),
    ]),
  },
  { ref: 'GetCertificateRequest' },
)

export type GetCertificateRequest = Static<typeof GetCertificateRequestSchema>

export const GetCertificateAuthorityCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateBodySchema,
        Type.Any({ description: 'Base64-encoded certificate authority (CA) certificate.' }),
      ]),
    ),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainSchema,
        Type.Any({
          description:
            'Base64-encoded certificate chain that includes any intermediate certificates and chains up to root certificate that you used to sign your private CA certificate. The chain does not include your private CA certificate. If this is a root CA, the value will be null.',
        }),
      ]),
    ),
  },
  { ref: 'GetCertificateAuthorityCertificateResponse' },
)

export type GetCertificateAuthorityCertificateResponse = Static<
  typeof GetCertificateAuthorityCertificateResponseSchema
>

export const GetCertificateAuthorityCertificateRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of your private CA. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
    ]),
  },
  { ref: 'GetCertificateAuthorityCertificateRequest' },
)

export type GetCertificateAuthorityCertificateRequest = Static<
  typeof GetCertificateAuthorityCertificateRequestSchema
>

export const CsrBodySchema = Type.String({ ref: 'CsrBody' })

export type CsrBody = Static<typeof CsrBodySchema>

export const GetCertificateAuthorityCsrResponseSchema = Type.Object(
  {
    Csr: Type.Optional(
      Type.Intersect([
        CsrBodySchema,
        Type.Any({
          description:
            'The base64 PEM-encoded certificate signing request (CSR) for your private CA certificate.',
        }),
      ]),
    ),
  },
  { ref: 'GetCertificateAuthorityCsrResponse' },
)

export type GetCertificateAuthorityCsrResponse = Static<
  typeof GetCertificateAuthorityCsrResponseSchema
>

export const GetCertificateAuthorityCsrRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
  },
  { ref: 'GetCertificateAuthorityCsrRequest' },
)

export type GetCertificateAuthorityCsrRequest = Static<
  typeof GetCertificateAuthorityCsrRequestSchema
>

export const AWSPolicySchema = Type.String({
  ref: 'AWSPolicy',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 20480,
})

export type AWSPolicy = Static<typeof AWSPolicySchema>

export const GetPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        AWSPolicySchema,
        Type.Any({ description: 'The policy attached to the private CA as a JSON document.' }),
      ]),
    ),
  },
  { ref: 'GetPolicyResponse' },
)

export type GetPolicyResponse = Static<typeof GetPolicyResponseSchema>

export const GetPolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          "The Amazon Resource Number (ARN) of the private CA that will have its policy retrieved. You can find the CA's ARN by calling the ListCertificateAuthorities action. ",
      }),
    ]),
  },
  { ref: 'GetPolicyRequest' },
)

export type GetPolicyRequest = Static<typeof GetPolicyRequestSchema>

export const CertificateBodyBlobSchema = Type.String({
  ref: 'CertificateBodyBlob',
  minLength: 1,
  maxLength: 32768,
})

export type CertificateBodyBlob = Static<typeof CertificateBodyBlobSchema>

export const CertificateChainBlobSchema = Type.String({
  ref: 'CertificateChainBlob',
  minLength: 0,
  maxLength: 2097152,
})

export type CertificateChainBlob = Static<typeof CertificateChainBlobSchema>

export const ImportCertificateAuthorityCertificateRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
    Certificate: Type.Intersect([
      CertificateBodyBlobSchema,
      Type.Any({
        description:
          'The PEM-encoded certificate for a private CA. This may be a self-signed certificate in the case of a root CA, or it may be signed by another CA that you control.',
      }),
    ]),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainBlobSchema,
        Type.Any({
          description:
            "<p>A PEM-encoded file that contains all of your certificates, other than the certificate you're importing, chaining up to your root CA. Your Amazon Web Services Private CA-hosted or on-premises root certificate is the last in the chain, and each certificate in the chain signs the one preceding. </p> <p>This parameter must be supplied when you import a subordinate CA. When you import a root CA, there is no chain.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ImportCertificateAuthorityCertificateRequest' },
)

export type ImportCertificateAuthorityCertificateRequest = Static<
  typeof ImportCertificateAuthorityCertificateRequestSchema
>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const MalformedCertificateExceptionSchema = Type.Any({
  ref: 'MalformedCertificateException',
})

export type MalformedCertificateException = Static<typeof MalformedCertificateExceptionSchema>

export const CertificateMismatchExceptionSchema = Type.Any({ ref: 'CertificateMismatchException' })

export type CertificateMismatchException = Static<typeof CertificateMismatchExceptionSchema>

export const IssueCertificateResponseSchema = Type.Object(
  {
    CertificateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the issued certificate and the certificate serial number. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i>/certificate/<i>286535153982981100925020015808220737245</i> </code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'IssueCertificateResponse' },
)

export type IssueCertificateResponse = Static<typeof IssueCertificateResponseSchema>

export const PolicyQualifierIdSchema = Type.Literal('CPS', { ref: 'PolicyQualifierId' })

export type PolicyQualifierId = Static<typeof PolicyQualifierIdSchema>

export const QualifierSchema = Type.Object(
  {
    CpsUri: Type.Intersect([
      String256Schema,
      Type.Any({
        description:
          'Contains a pointer to a certification practice statement (CPS) published by the CA.',
      }),
    ]),
  },
  {
    ref: 'Qualifier',
    description:
      'Defines a <code>PolicyInformation</code> qualifier. Amazon Web Services Private CA supports the <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.4">certification practice statement (CPS) qualifier</a> defined in RFC 5280. ',
  },
)

export type Qualifier = Static<typeof QualifierSchema>

export const PolicyQualifierInfoSchema = Type.Object(
  {
    PolicyQualifierId: Type.Intersect([
      PolicyQualifierIdSchema,
      Type.Any({ description: 'Identifies the qualifier modifying a <code>CertPolicyId</code>.' }),
    ]),
    Qualifier: Type.Intersect([
      QualifierSchema,
      Type.Any({
        description:
          'Defines the qualifier type. Amazon Web Services Private CA supports the use of a URI for a CPS qualifier in this field.',
      }),
    ]),
  },
  {
    ref: 'PolicyQualifierInfo',
    description:
      'Modifies the <code>CertPolicyId</code> of a <code>PolicyInformation</code> object with a qualifier. Amazon Web Services Private CA supports the certification practice statement (CPS) qualifier.',
  },
)

export type PolicyQualifierInfo = Static<typeof PolicyQualifierInfoSchema>

export const PolicyQualifierInfoListSchema = Type.Array(PolicyQualifierInfoSchema, {
  ref: 'PolicyQualifierInfoList',
  minItems: 1,
  maxItems: 20,
})

export type PolicyQualifierInfoList = Static<typeof PolicyQualifierInfoListSchema>

export const PolicyInformationSchema = Type.Object(
  {
    CertPolicyId: Type.Intersect([
      CustomObjectIdentifierSchema,
      Type.Any({
        description:
          'Specifies the object identifier (OID) of the certificate policy under which the certificate was issued. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
      }),
    ]),
    PolicyQualifiers: Type.Optional(
      Type.Intersect([
        PolicyQualifierInfoListSchema,
        Type.Any({
          description:
            'Modifies the given <code>CertPolicyId</code> with a qualifier. Amazon Web Services Private CA supports the certification practice statement (CPS) qualifier.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyInformation',
    description: 'Defines the X.509 <code>CertificatePolicies</code> extension.',
  },
)

export type PolicyInformation = Static<typeof PolicyInformationSchema>

export const CertificatePolicyListSchema = Type.Array(PolicyInformationSchema, {
  ref: 'CertificatePolicyList',
  minItems: 1,
  maxItems: 20,
})

export type CertificatePolicyList = Static<typeof CertificatePolicyListSchema>

export const ExtendedKeyUsageTypeSchema = Type.Union(
  [
    Type.Literal('SERVER_AUTH'),
    Type.Literal('CLIENT_AUTH'),
    Type.Literal('CODE_SIGNING'),
    Type.Literal('EMAIL_PROTECTION'),
    Type.Literal('TIME_STAMPING'),
    Type.Literal('OCSP_SIGNING'),
    Type.Literal('SMART_CARD_LOGIN'),
    Type.Literal('DOCUMENT_SIGNING'),
    Type.Literal('CERTIFICATE_TRANSPARENCY'),
  ],
  { ref: 'ExtendedKeyUsageType' },
)

export type ExtendedKeyUsageType = Static<typeof ExtendedKeyUsageTypeSchema>

export const ExtendedKeyUsageSchema = Type.Object(
  {
    ExtendedKeyUsageType: Type.Optional(
      Type.Intersect([
        ExtendedKeyUsageTypeSchema,
        Type.Any({
          description:
            'Specifies a standard <code>ExtendedKeyUsage</code> as defined as in <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.12">RFC 5280</a>.',
        }),
      ]),
    ),
    ExtendedKeyUsageObjectIdentifier: Type.Optional(
      Type.Intersect([
        CustomObjectIdentifierSchema,
        Type.Any({
          description:
            'Specifies a custom <code>ExtendedKeyUsage</code> with an object identifier (OID).',
        }),
      ]),
    ),
  },
  {
    ref: 'ExtendedKeyUsage',
    description:
      'Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the <code>KeyUsage</code> extension.',
  },
)

export type ExtendedKeyUsage = Static<typeof ExtendedKeyUsageSchema>

export const ExtendedKeyUsageListSchema = Type.Array(ExtendedKeyUsageSchema, {
  ref: 'ExtendedKeyUsageList',
  minItems: 1,
  maxItems: 20,
})

export type ExtendedKeyUsageList = Static<typeof ExtendedKeyUsageListSchema>

export const GeneralNameListSchema = Type.Array(GeneralNameSchema, {
  ref: 'GeneralNameList',
  minItems: 1,
  maxItems: 20,
})

export type GeneralNameList = Static<typeof GeneralNameListSchema>

export const Base64String1To4096Schema = Type.String({
  ref: 'Base64String1To4096',
  pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
  minLength: 1,
  maxLength: 4096,
})

export type Base64String1To4096 = Static<typeof Base64String1To4096Schema>

export const CustomExtensionSchema = Type.Object(
  {
    ObjectIdentifier: Type.Intersect([
      CustomObjectIdentifierSchema,
      Type.Any({
        description:
          '<p/> <p>Specifies the object identifier (OID) of the X.509 extension. For more information, see the <a href="https://oidref.com/2.5.29">Global OID reference database.</a> </p>',
      }),
    ]),
    Value: Type.Intersect([
      Base64String1To4096Schema,
      Type.Any({
        description: '<p/> <p>Specifies the base64-encoded value of the X.509 extension.</p>',
      }),
    ]),
    Critical: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: '<p/> <p>Specifies the critical flag of the X.509 extension.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomExtension',
    description:
      '<p/> <p>Specifies the X.509 extension information for a certificate.</p> <p>Extensions present in <code>CustomExtensions</code> follow the <code>ApiPassthrough</code> <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">template rules</a>. </p>',
  },
)

export type CustomExtension = Static<typeof CustomExtensionSchema>

export const CustomExtensionListSchema = Type.Array(CustomExtensionSchema, {
  ref: 'CustomExtensionList',
  minItems: 1,
  maxItems: 20,
})

export type CustomExtensionList = Static<typeof CustomExtensionListSchema>

export const ExtensionsSchema = Type.Object(
  {
    CertificatePolicies: Type.Optional(
      Type.Intersect([
        CertificatePolicyListSchema,
        Type.Any({
          description:
            '<p>Contains a sequence of one or more policy information terms, each of which consists of an object identifier (OID) and optional qualifiers. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.</p> <p>In an end-entity certificate, these terms indicate the policy under which the certificate was issued and the purposes for which it may be used. In a CA certificate, these terms limit the set of policies for certification paths that include this certificate.</p>',
        }),
      ]),
    ),
    ExtendedKeyUsage: Type.Optional(
      Type.Intersect([
        ExtendedKeyUsageListSchema,
        Type.Any({
          description:
            'Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the <code>KeyUsage</code> extension.',
        }),
      ]),
    ),
    KeyUsage: Type.Optional(KeyUsageSchema),
    SubjectAlternativeNames: Type.Optional(
      Type.Intersect([
        GeneralNameListSchema,
        Type.Any({
          description:
            'The subject alternative name extension allows identities to be bound to the subject of the certificate. These identities may be included in addition to or in place of the identity in the subject field of the certificate.',
        }),
      ]),
    ),
    CustomExtensions: Type.Optional(
      Type.Intersect([
        CustomExtensionListSchema,
        Type.Any({
          description:
            '<p/> <p>Contains a sequence of one or more X.509 extensions, each of which consists of an object identifier (OID), a base64-encoded value, and the critical flag. For more information, see the <a href="https://oidref.com/2.5.29">Global OID reference database.</a> </p>',
        }),
      ]),
    ),
  },
  { ref: 'Extensions', description: 'Contains X.509 extension information for a certificate.' },
)

export type Extensions = Static<typeof ExtensionsSchema>

export const ApiPassthroughSchema = Type.Object(
  {
    Extensions: Type.Optional(
      Type.Intersect([
        ExtensionsSchema,
        Type.Any({ description: 'Specifies X.509 extension information for a certificate.' }),
      ]),
    ),
    Subject: Type.Optional(ASN1SubjectSchema),
  },
  {
    ref: 'ApiPassthrough',
    description:
      '<p>Contains X.509 certificate information to be placed in an issued certificate. An <code>APIPassthrough</code> or <code>APICSRPassthrough</code> template variant must be selected, or else this parameter is ignored. </p> <p>If conflicting or duplicate certificate information is supplied from other sources, Amazon Web Services Private CA applies <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">order of operation rules</a> to determine what information is used.</p>',
  },
)

export type ApiPassthrough = Static<typeof ApiPassthroughSchema>

export const CsrBlobSchema = Type.String({ ref: 'CsrBlob', minLength: 1, maxLength: 32768 })

export type CsrBlob = Static<typeof CsrBlobSchema>

export const PositiveLongSchema = Type.Integer({ ref: 'PositiveLong', minimum: 1 })

export type PositiveLong = Static<typeof PositiveLongSchema>

export const ValidityPeriodTypeSchema = Type.Union(
  [
    Type.Literal('END_DATE'),
    Type.Literal('ABSOLUTE'),
    Type.Literal('DAYS'),
    Type.Literal('MONTHS'),
    Type.Literal('YEARS'),
  ],
  { ref: 'ValidityPeriodType' },
)

export type ValidityPeriodType = Static<typeof ValidityPeriodTypeSchema>

export const ValiditySchema = Type.Object(
  {
    Value: Type.Intersect([
      PositiveLongSchema,
      Type.Any({
        description:
          'A long integer interpreted according to the value of <code>Type</code>, below.',
      }),
    ]),
    Type: Type.Intersect([
      ValidityPeriodTypeSchema,
      Type.Any({
        description:
          '<p>Determines how <i>Amazon Web Services Private CA</i> interprets the <code>Value</code> parameter, an integer. Supported validity types include those listed below. Type definitions with values include a sample input value and the resulting output. </p> <p> <code>END_DATE</code>: The specific date and time when the certificate will expire, expressed using UTCTime (YYMMDDHHMMSS) or GeneralizedTime (YYYYMMDDHHMMSS) format. When UTCTime is used, if the year field (YY) is greater than or equal to 50, the year is interpreted as 19YY. If the year field is less than 50, the year is interpreted as 20YY.</p> <ul> <li> <p>Sample input value: 491231235959 (UTCTime format)</p> </li> <li> <p>Output expiration date/time: 12/31/2049 23:59:59</p> </li> </ul> <p> <code>ABSOLUTE</code>: The specific date and time when the validity of a certificate will start or expire, expressed in seconds since the Unix Epoch. </p> <ul> <li> <p>Sample input value: 2524608000</p> </li> <li> <p>Output expiration date/time: 01/01/2050 00:00:00</p> </li> </ul> <p> <code>DAYS</code>, <code>MONTHS</code>, <code>YEARS</code>: The relative time from the moment of issuance until the certificate will expire, expressed in days, months, or years. </p> <p>Example if <code>DAYS</code>, issued on 10/12/2020 at 12:34:54 UTC:</p> <ul> <li> <p>Sample input value: 90</p> </li> <li> <p>Output expiration date: 01/10/2020 12:34:54 UTC</p> </li> </ul> <p>The minimum validity duration for a certificate using relative time (<code>DAYS</code>) is one day. The minimum validity for a certificate using absolute time (<code>ABSOLUTE</code> or <code>END_DATE</code>) is one second.</p>',
      }),
    ]),
  },
  {
    ref: 'Validity',
    description:
      '<p>Validity specifies the period of time during which a certificate is valid. Validity can be expressed as an explicit date and time when the validity of a certificate starts or expires, or as a span of time after issuance, stated in days, months, or years. For more information, see <a href="https://tools.ietf.org/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280.</p> <p>Amazon Web Services Private CA API consumes the <code>Validity</code> data type differently in two distinct parameters of the <code>IssueCertificate</code> action. The required parameter <code>IssueCertificate</code>:<code>Validity</code> specifies the end of a certificate\'s validity period. The optional parameter <code>IssueCertificate</code>:<code>ValidityNotBefore</code> specifies a customized starting time for the validity period.</p>',
  },
)

export type Validity = Static<typeof ValiditySchema>

export const IssueCertificateRequestSchema = Type.Object(
  {
    ApiPassthrough: Type.Optional(
      Type.Intersect([
        ApiPassthroughSchema,
        Type.Any({
          description:
            '<p>Specifies X.509 certificate information to be included in the issued certificate. An <code>APIPassthrough</code> or <code>APICSRPassthrough</code> template variant must be selected, or else this parameter is ignored. For more information about using these templates, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html">Understanding Certificate Templates</a>.</p> <p>If conflicting or duplicate certificate information is supplied during certificate issuance, Amazon Web Services Private CA applies <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">order of operation rules</a> to determine what information is used.</p>',
        }),
      ]),
    ),
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
    Csr: Type.Intersect([
      CsrBlobSchema,
      Type.Any({
        description:
          '<p>The certificate signing request (CSR) for the certificate you want to issue. As an example, you can use the following OpenSSL command to create the CSR and a 2048 bit RSA private key. </p> <p> <code>openssl req -new -newkey rsa:2048 -days 365 -keyout private/test_cert_priv_key.pem -out csr/test_cert_.csr</code> </p> <p>If you have a configuration file, you can then use the following OpenSSL command. The <code>usr_cert</code> block in the configuration file contains your X509 version 3 extensions. </p> <p> <code>openssl req -new -config openssl_rsa.cnf -extensions usr_cert -newkey rsa:2048 -days 365 -keyout private/test_cert_priv_key.pem -out csr/test_cert_.csr</code> </p> <p>Note: A CSR must provide either a <i>subject name</i> or a <i>subject alternative name</i> or the request will be rejected. </p>',
      }),
    ]),
    SigningAlgorithm: Type.Intersect([
      SigningAlgorithmSchema,
      Type.Any({
        description:
          "<p>The name of the algorithm that will be used to sign the certificate to be issued. </p> <p>This parameter should not be confused with the <code>SigningAlgorithm</code> parameter used to sign a CSR in the <code>CreateCertificateAuthority</code> action.</p> <note> <p>The specified signing algorithm family (RSA or ECDSA) much match the algorithm family of the CA's secret key.</p> </note>",
      }),
    ]),
    TemplateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>Specifies a custom configuration template to use when issuing a certificate. If this parameter is not provided, Amazon Web Services Private CA defaults to the <code>EndEntityCertificate/V1</code> template. For CA certificates, you should choose the shortest path length that meets your needs. The path length is indicated by the PathLen<i>N</i> portion of the ARN, where <i>N</i> is the <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaTerms.html#terms-cadepth">CA depth</a>.</p> <p>Note: The CA depth configured on a subordinate CA certificate must not exceed the limit set by its parents in the CA hierarchy.</p> <p>For a list of <code>TemplateArn</code> values supported by Amazon Web Services Private CA, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html">Understanding Certificate Templates</a>.</p>',
        }),
      ]),
    ),
    Validity: Type.Intersect([
      ValiditySchema,
      Type.Any({
        description:
          '<p>Information describing the end of the validity period of the certificate. This parameter sets the “Not After” date for the certificate.</p> <p>Certificate validity is the period of time during which a certificate is valid. Validity can be expressed as an explicit date and time when the certificate expires, or as a span of time after issuance, stated in days, months, or years. For more information, see <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280. </p> <p>This value is unaffected when <code>ValidityNotBefore</code> is also specified. For example, if <code>Validity</code> is set to 20 days in the future, the certificate will expire 20 days from issuance time regardless of the <code>ValidityNotBefore</code> value.</p> <p>The end of the validity period configured on a certificate must not exceed the limit set on its parents in the CA hierarchy.</p>',
      }),
    ]),
    ValidityNotBefore: Type.Optional(
      Type.Intersect([
        ValiditySchema,
        Type.Any({
          description:
            '<p>Information describing the start of the validity period of the certificate. This parameter sets the “Not Before" date for the certificate.</p> <p>By default, when issuing a certificate, Amazon Web Services Private CA sets the "Not Before" date to the issuance time minus 60 minutes. This compensates for clock inconsistencies across computer systems. The <code>ValidityNotBefore</code> parameter can be used to customize the “Not Before” value. </p> <p>Unlike the <code>Validity</code> parameter, the <code>ValidityNotBefore</code> parameter is optional.</p> <p>The <code>ValidityNotBefore</code> value is expressed as an explicit date and time, using the <code>Validity</code> type value <code>ABSOLUTE</code>. For more information, see <a href="https://docs.aws.amazon.com/acm-pca/latest/APIReference/API_Validity.html">Validity</a> in this API reference and <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280.</p>',
        }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Alphanumeric string that can be used to distinguish between calls to the <b>IssueCertificate</b> action. Idempotency tokens for <b>IssueCertificate</b> time out after one minute. Therefore, if you call <b>IssueCertificate</b> multiple times with the same idempotency token within one minute, Amazon Web Services Private CA recognizes that you are requesting only one certificate and will issue only one. If you change the idempotency token for each call, Amazon Web Services Private CA recognizes that you are requesting multiple certificates.',
        }),
      ]),
    ),
  },
  { ref: 'IssueCertificateRequest' },
)

export type IssueCertificateRequest = Static<typeof IssueCertificateRequestSchema>

export const MalformedCSRExceptionSchema = Type.Any({ ref: 'MalformedCSRException' })

export type MalformedCSRException = Static<typeof MalformedCSRExceptionSchema>

export const CertificateAuthoritiesSchema = Type.Array(CertificateAuthoritySchema, {
  ref: 'CertificateAuthorities',
})

export type CertificateAuthorities = Static<typeof CertificateAuthoritiesSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 500 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListCertificateAuthoritiesResponseSchema = Type.Object(
  {
    CertificateAuthorities: Type.Optional(
      Type.Intersect([
        CertificateAuthoritiesSchema,
        Type.Any({
          description: 'Summary information about each certificate authority you have created.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When the list is truncated, this value is present and should be used for the <code>NextToken</code> parameter in a subsequent pagination request.',
        }),
      ]),
    ),
  },
  { ref: 'ListCertificateAuthoritiesResponse' },
)

export type ListCertificateAuthoritiesResponse = Static<
  typeof ListCertificateAuthoritiesResponseSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ResourceOwnerSchema = Type.Union(
  [Type.Literal('SELF'), Type.Literal('OTHER_ACCOUNTS')],
  { ref: 'ResourceOwner' },
)

export type ResourceOwner = Static<typeof ResourceOwnerSchema>

export const ListCertificateAuthoritiesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Use this parameter when paginating results in a subsequent request after you receive a response with truncated results. Set it to the value of the <code>NextToken</code> parameter from the response you just received.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Use this parameter when paginating results to specify the maximum number of items to return in the response on each page. If additional items exist beyond the number you specify, the <code>NextToken</code> element is sent in the response. Use this <code>NextToken</code> value in a subsequent request to retrieve additional items.',
        }),
      ]),
    ),
    ResourceOwner: Type.Optional(
      Type.Intersect([
        ResourceOwnerSchema,
        Type.Any({
          description:
            'Use this parameter to filter the returned set of certificate authorities based on their owner. The default is SELF.',
        }),
      ]),
    ),
  },
  { ref: 'ListCertificateAuthoritiesRequest' },
)

export type ListCertificateAuthoritiesRequest = Static<
  typeof ListCertificateAuthoritiesRequestSchema
>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const PermissionSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Number (ARN) of the private CA from which the permission was issued.',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The time at which the permission was created.' }),
      ]),
    ),
    Principal: Type.Optional(
      Type.Intersect([
        PrincipalSchema,
        Type.Any({
          description:
            'The Amazon Web Services service or entity that holds the permission. At this time, the only valid principal is <code>acm.amazonaws.com</code>.',
        }),
      ]),
    ),
    SourceAccount: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The ID of the account that assigned the permission.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ActionListSchema,
        Type.Any({
          description:
            'The private CA actions that can be performed by the designated Amazon Web Services service.',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        AWSPolicySchema,
        Type.Any({ description: 'The name of the policy that is associated with the permission.' }),
      ]),
    ),
  },
  {
    ref: 'Permission',
    description:
      'Permissions designate which private CA actions can be performed by an Amazon Web Services service or entity. In order for ACM to automatically renew private certificates, you must give the ACM service principal all available permissions (<code>IssueCertificate</code>, <code>GetCertificate</code>, and <code>ListPermissions</code>). Permissions can be assigned with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreatePermission.html">CreatePermission</a> action, removed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeletePermission.html">DeletePermission</a> action, and listed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListPermissions.html">ListPermissions</a> action.',
  },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionListSchema = Type.Array(PermissionSchema, {
  ref: 'PermissionList',
  minItems: 0,
})

export type PermissionList = Static<typeof PermissionListSchema>

export const ListPermissionsResponseSchema = Type.Object(
  {
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionListSchema,
        Type.Any({
          description:
            'Summary information about each permission assigned by the specified private CA, including the action enabled, the policy provided, and the time of creation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When the list is truncated, this value is present and should be used for the <b>NextToken</b> parameter in a subsequent pagination request. ',
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionsResponse' },
)

export type ListPermissionsResponse = Static<typeof ListPermissionsResponseSchema>

export const ListPermissionsRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Number (ARN) of the private CA to inspect. You can find the ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must be of the form: <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> You can get a private CA\'s ARN by running the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When paginating results, use this parameter in a subsequent request after you receive a response with truncated results. Set it to the value of <b>NextToken</b> from the response you just received.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'When paginating results, use this parameter to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <b>NextToken</b> element is sent in the response. Use this <b>NextToken</b> value in a subsequent request to retrieve additional items.',
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionsRequest' },
)

export type ListPermissionsRequest = Static<typeof ListPermissionsRequestSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with your private CA.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When the list is truncated, this value is present and should be used for the <b>NextToken</b> parameter in a subsequent pagination request. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsResponse' },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Use this parameter when paginating results in a subsequent request after you receive a response with truncated results. Set it to the value of <b>NextToken</b> from the response you just received.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Use this parameter when paginating results to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <b>NextToken</b> element is sent in the response. Use this <b>NextToken</b> value in a subsequent request to retrieve additional items.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsRequest' },
)

export type ListTagsRequest = Static<typeof ListTagsRequestSchema>

export const PutPolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Number (ARN) of the private CA to associate with the policy. The ARN of the CA can be found by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action.</p> <p/>',
      }),
    ]),
    Policy: Type.Intersect([
      AWSPolicySchema,
      Type.Any({
        description:
          'The path and file name of a JSON-formatted IAM policy to attach to the specified private CA resource. If this policy does not contain all required statements or if it includes any statement that is not allowed, the <code>PutPolicy</code> action returns an <code>InvalidPolicyException</code>. For information about IAM policy and statement structure, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policies-json">Overview of JSON Policies</a>.',
      }),
    ]),
  },
  { ref: 'PutPolicyRequest' },
)

export type PutPolicyRequest = Static<typeof PutPolicyRequestSchema>

export const RestoreCertificateAuthorityRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
  },
  { ref: 'RestoreCertificateAuthorityRequest' },
)

export type RestoreCertificateAuthorityRequest = Static<
  typeof RestoreCertificateAuthorityRequestSchema
>

export const RevocationReasonSchema = Type.Union(
  [
    Type.Literal('UNSPECIFIED'),
    Type.Literal('KEY_COMPROMISE'),
    Type.Literal('CERTIFICATE_AUTHORITY_COMPROMISE'),
    Type.Literal('AFFILIATION_CHANGED'),
    Type.Literal('SUPERSEDED'),
    Type.Literal('CESSATION_OF_OPERATION'),
    Type.Literal('PRIVILEGE_WITHDRAWN'),
    Type.Literal('A_A_COMPROMISE'),
  ],
  { ref: 'RevocationReason' },
)

export type RevocationReason = Static<typeof RevocationReasonSchema>

export const RevokeCertificateRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>Amazon Resource Name (ARN) of the private CA that issued the certificate to be revoked. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
    CertificateSerial: Type.Intersect([
      String128Schema,
      Type.Any({
        description:
          '<p>Serial number of the certificate to be revoked. This must be in hexadecimal format. You can retrieve the serial number by calling <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificate.html">GetCertificate</a> with the Amazon Resource Name (ARN) of the certificate you want and the ARN of your private CA. The <b>GetCertificate</b> action retrieves the certificate in the PEM format. You can use the following OpenSSL command to list the certificate in text format and copy the hexadecimal serial number. </p> <p> <code>openssl x509 -in <i>file_path</i> -text -noout</code> </p> <p>You can also copy the serial number from the console or use the <a href="https://docs.aws.amazon.com/acm/latest/APIReference/API_DescribeCertificate.html">DescribeCertificate</a> action in the <i>Certificate Manager API Reference</i>. </p>',
      }),
    ]),
    RevocationReason: Type.Intersect([
      RevocationReasonSchema,
      Type.Any({ description: 'Specifies why you revoked the certificate.' }),
    ]),
  },
  { ref: 'RevokeCertificateRequest' },
)

export type RevokeCertificateRequest = Static<typeof RevokeCertificateRequestSchema>

export const RequestAlreadyProcessedExceptionSchema = Type.Any({
  ref: 'RequestAlreadyProcessedException',
})

export type RequestAlreadyProcessedException = Static<typeof RequestAlreadyProcessedExceptionSchema>

export const TagCertificateAuthorityRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'List of tags to be associated with the CA.' }),
    ]),
  },
  { ref: 'TagCertificateAuthorityRequest' },
)

export type TagCertificateAuthorityRequest = Static<typeof TagCertificateAuthorityRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const UntagCertificateAuthorityRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'List of tags to be removed from the CA.' }),
    ]),
  },
  { ref: 'UntagCertificateAuthorityRequest' },
)

export type UntagCertificateAuthorityRequest = Static<typeof UntagCertificateAuthorityRequestSchema>

export const UpdateCertificateAuthorityRequestSchema = Type.Object(
  {
    CertificateAuthorityArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>Amazon Resource Name (ARN) of the private CA that issued the certificate to be revoked. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
    ]),
    RevocationConfiguration: Type.Optional(
      Type.Intersect([
        RevocationConfigurationSchema,
        Type.Any({
          description:
            '<p>Contains information to enable Online Certificate Status Protocol (OCSP) support, to enable a certificate revocation list (CRL), to enable both, or to enable neither. If this parameter is not supplied, existing capibilites remain unchanged. For more information, see the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_OcspConfiguration.html">OcspConfiguration</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CrlConfiguration.html">CrlConfiguration</a> types.</p> <note> <p>The following requirements apply to revocation configurations.</p> <ul> <li> <p>A configuration disabling CRLs or OCSP must contain only the <code>Enabled=False</code> parameter, and will fail if other parameters such as <code>CustomCname</code> or <code>ExpirationInDays</code> are included.</p> </li> <li> <p>In a CRL configuration, the <code>S3BucketName</code> parameter must conform to <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">Amazon S3 bucket naming rules</a>.</p> </li> <li> <p>A configuration containing a custom Canonical Name (CNAME) parameter for CRLs or OCSP must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in a CNAME. </p> </li> <li> <p>In a CRL or OCSP configuration, the value of a CNAME parameter must not include a protocol prefix such as "http://" or "https://".</p> </li> </ul> </note>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CertificateAuthorityStatusSchema,
        Type.Any({ description: 'Status of your private CA.' }),
      ]),
    ),
  },
  { ref: 'UpdateCertificateAuthorityRequest' },
)

export type UpdateCertificateAuthorityRequest = Static<
  typeof UpdateCertificateAuthorityRequestSchema
>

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
