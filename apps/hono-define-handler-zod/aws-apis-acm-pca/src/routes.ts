import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArnSchema = z
  .string()
  .regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]*:[\w+=,.@-]+(\/[\w+=,.@-]+)*/)
  .min(5)
  .max(200)

export type Arn = z.infer<typeof ArnSchema>

export const CreateCertificateAuthorityResponseSchema = z.object({
  CertificateAuthorityArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>If successful, the Amazon Resource Name (ARN) of the certificate authority (CA). This is of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
        }),
    )
    .exactOptional(),
})

export type CreateCertificateAuthorityResponse = z.infer<
  typeof CreateCertificateAuthorityResponseSchema
>

export const KeyAlgorithmSchema = z.enum(['RSA_2048', 'RSA_4096', 'EC_prime256v1', 'EC_secp384r1'])

export type KeyAlgorithm = z.infer<typeof KeyAlgorithmSchema>

export const SigningAlgorithmSchema = z.enum([
  'SHA256WITHECDSA',
  'SHA384WITHECDSA',
  'SHA512WITHECDSA',
  'SHA256WITHRSA',
  'SHA384WITHRSA',
  'SHA512WITHRSA',
])

export type SigningAlgorithm = z.infer<typeof SigningAlgorithmSchema>

export const CountryCodeStringSchema = z
  .string()
  .regex(/[A-Za-z]{2}/)
  .length(2)

export type CountryCodeString = z.infer<typeof CountryCodeStringSchema>

export const String64Schema = z.string().min(0).max(64)

export type String64 = z.infer<typeof String64Schema>

export const ASN1PrintableString64Schema = z
  .string()
  .regex(/[a-zA-Z0-9'()+-.?:\/= ]*/)
  .min(0)
  .max(64)

export type ASN1PrintableString64 = z.infer<typeof ASN1PrintableString64Schema>

export const String128Schema = z.string().min(0).max(128)

export type String128 = z.infer<typeof String128Schema>

export const String40Schema = z.string().min(0).max(40)

export type String40 = z.infer<typeof String40Schema>

export const String16Schema = z.string().min(0).max(16)

export type String16 = z.infer<typeof String16Schema>

export const String5Schema = z.string().min(0).max(5)

export type String5 = z.infer<typeof String5Schema>

export const String3Schema = z.string().min(0).max(3)

export type String3 = z.infer<typeof String3Schema>

export const CustomObjectIdentifierSchema = z
  .string()
  .regex(/^([0-2])\.([0-9]|([0-3][0-9]))((\.([0-9]+)){0,126})$/)
  .min(0)
  .max(64)

export type CustomObjectIdentifier = z.infer<typeof CustomObjectIdentifierSchema>

export const String1To256Schema = z.string().min(1).max(256)

export type String1To256 = z.infer<typeof String1To256Schema>

export const CustomAttributeSchema = z
  .object({
    ObjectIdentifier: z.intersection(
      CustomObjectIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the object identifier (OID) of the attribute type of the relative distinguished name (RDN).',
        }),
    ),
    Value: z.intersection(
      String1To256Schema,
      z
        .any()
        .meta({
          description:
            '<p/> <p>Specifies the attribute value of relative distinguished name (RDN).</p>',
        }),
    ),
  })
  .meta({ description: 'Defines the X.500 relative distinguished name (RDN).' })

export type CustomAttribute = z.infer<typeof CustomAttributeSchema>

export const CustomAttributeListSchema = z.array(CustomAttributeSchema).min(1).max(30)

export type CustomAttributeList = z.infer<typeof CustomAttributeListSchema>

export const ASN1SubjectSchema = z
  .object({
    Country: z
      .intersection(
        CountryCodeStringSchema,
        z
          .any()
          .meta({
            description:
              'Two-digit code that specifies the country in which the certificate subject located.',
          }),
      )
      .exactOptional(),
    Organization: z
      .intersection(
        String64Schema,
        z
          .any()
          .meta({
            description:
              'Legal name of the organization with which the certificate subject is affiliated. ',
          }),
      )
      .exactOptional(),
    OrganizationalUnit: z
      .intersection(
        String64Schema,
        z
          .any()
          .meta({
            description:
              'A subdivision or unit of the organization (such as sales or finance) with which the certificate subject is affiliated.',
          }),
      )
      .exactOptional(),
    DistinguishedNameQualifier: z
      .intersection(
        ASN1PrintableString64Schema,
        z.any().meta({ description: 'Disambiguating information for the certificate subject.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        String128Schema,
        z.any().meta({ description: 'State in which the subject of the certificate is located.' }),
      )
      .exactOptional(),
    CommonName: z
      .intersection(
        String64Schema,
        z
          .any()
          .meta({
            description:
              '<p>For CA and end-entity certificates in a private PKI, the common name (CN) can be any string within the length limit. </p> <p>Note: In publicly trusted certificates, the common name must be a fully qualified domain name (FQDN) associated with the certificate subject.</p>',
          }),
      )
      .exactOptional(),
    SerialNumber: z
      .intersection(
        ASN1PrintableString64Schema,
        z.any().meta({ description: 'The certificate serial number.' }),
      )
      .exactOptional(),
    Locality: z
      .intersection(
        String128Schema,
        z
          .any()
          .meta({
            description:
              'The locality (such as a city or town) in which the certificate subject is located.',
          }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        String64Schema,
        z
          .any()
          .meta({
            description:
              'A title such as Mr. or Ms., which is pre-pended to the name to refer formally to the certificate subject.',
          }),
      )
      .exactOptional(),
    Surname: z
      .intersection(
        String40Schema,
        z
          .any()
          .meta({
            description:
              'Family name. In the US and the UK, for example, the surname of an individual is ordered last. In Asian cultures the surname is typically ordered first.',
          }),
      )
      .exactOptional(),
    GivenName: z
      .intersection(String16Schema, z.any().meta({ description: 'First name.' }))
      .exactOptional(),
    Initials: z
      .intersection(
        String5Schema,
        z
          .any()
          .meta({
            description:
              'Concatenation that typically contains the first letter of the <b>GivenName</b>, the first letter of the middle name if one exists, and the first letter of the <b>Surname</b>.',
          }),
      )
      .exactOptional(),
    Pseudonym: z
      .intersection(
        String128Schema,
        z
          .any()
          .meta({
            description:
              'Typically a shortened version of a longer <b>GivenName</b>. For example, Jonathan is often shortened to John. Elizabeth is often shortened to Beth, Liz, or Eliza.',
          }),
      )
      .exactOptional(),
    GenerationQualifier: z
      .intersection(
        String3Schema,
        z
          .any()
          .meta({
            description:
              'Typically a qualifier appended to the name of an individual. Examples include Jr. for junior, Sr. for senior, and III for third.',
          }),
      )
      .exactOptional(),
    CustomAttributes: z
      .intersection(
        CustomAttributeListSchema,
        z
          .any()
          .meta({
            description:
              '<p/> <p>Contains a sequence of one or more X.500 relative distinguished names (RDNs), each of which consists of an object identifier (OID) and a value. For more information, see NIST’s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.</p> <note> <p>Custom attributes cannot be used in combination with standard attributes.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the certificate subject. The <code>Subject</code> field in the certificate identifies the entity that owns or controls the public key in the certificate. The entity can be a user, computer, device, or service. The <code>Subject </code>must contain an X.500 distinguished name (DN). A DN is a sequence of relative distinguished names (RDNs). The RDNs are separated by commas in the certificate.',
  })

export type ASN1Subject = z.infer<typeof ASN1SubjectSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const KeyUsageSchema = z
  .object({
    DigitalSignature: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: ' Key can be used for digital signing.' }),
      )
      .exactOptional(),
    NonRepudiation: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Key can be used for non-repudiation.' }),
      )
      .exactOptional(),
    KeyEncipherment: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Key can be used to encipher data.' }),
      )
      .exactOptional(),
    DataEncipherment: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Key can be used to decipher data.' }),
      )
      .exactOptional(),
    KeyAgreement: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Key can be used in a key-agreement protocol.' }),
      )
      .exactOptional(),
    KeyCertSign: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Key can be used to sign certificates.' }),
      )
      .exactOptional(),
    CRLSign: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Key can be used to sign CRLs.' }))
      .exactOptional(),
    EncipherOnly: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Key can be used only to encipher data.' }),
      )
      .exactOptional(),
    DecipherOnly: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Key can be used only to decipher data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines one or more purposes for which the key contained in the certificate can be used. Default value for each option is false.',
  })

export type KeyUsage = z.infer<typeof KeyUsageSchema>

export const AccessMethodTypeSchema = z.enum([
  'CA_REPOSITORY',
  'RESOURCE_PKI_MANIFEST',
  'RESOURCE_PKI_NOTIFY',
])

export type AccessMethodType = z.infer<typeof AccessMethodTypeSchema>

export const AccessMethodSchema = z
  .object({
    CustomObjectIdentifier: z
      .intersection(
        CustomObjectIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'An object identifier (OID) specifying the <code>AccessMethod</code>. The OID must satisfy the regular expression shown below. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
          }),
      )
      .exactOptional(),
    AccessMethodType: z
      .intersection(
        AccessMethodTypeSchema,
        z.any().meta({ description: 'Specifies the <code>AccessMethod</code>.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the type and format of extension access. Only one of <code>CustomObjectIdentifier</code> or <code>AccessMethodType</code> may be provided. Providing both results in <code>InvalidArgsException</code>.',
  })

export type AccessMethod = z.infer<typeof AccessMethodSchema>

export const String256Schema = z.string().min(0).max(256)

export type String256 = z.infer<typeof String256Schema>

export const OtherNameSchema = z
  .object({
    TypeId: z.intersection(
      CustomObjectIdentifierSchema,
      z.any().meta({ description: 'Specifies an OID. ' }),
    ),
    Value: z.intersection(
      String256Schema,
      z.any().meta({ description: 'Specifies an OID value.' }),
    ),
  })
  .meta({
    description:
      'Defines a custom ASN.1 X.400 <code>GeneralName</code> using an object identifier (OID) and value. The OID must satisfy the regular expression shown below. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
  })

export type OtherName = z.infer<typeof OtherNameSchema>

export const String253Schema = z.string().min(0).max(253)

export type String253 = z.infer<typeof String253Schema>

export const EdiPartyNameSchema = z
  .object({
    PartyName: z.intersection(
      String256Schema,
      z.any().meta({ description: 'Specifies the party name.' }),
    ),
    NameAssigner: z
      .intersection(String256Schema, z.any().meta({ description: 'Specifies the name assigner.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an Electronic Data Interchange (EDI) entity as described in as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">Subject Alternative Name</a> in RFC 5280.',
  })

export type EdiPartyName = z.infer<typeof EdiPartyNameSchema>

export const String39Schema = z.string().min(0).max(39)

export type String39 = z.infer<typeof String39Schema>

export const GeneralNameSchema = z
  .object({
    OtherName: z
      .intersection(
        OtherNameSchema,
        z
          .any()
          .meta({
            description:
              'Represents <code>GeneralName</code> using an <code>OtherName</code> object.',
          }),
      )
      .exactOptional(),
    Rfc822Name: z
      .intersection(
        String256Schema,
        z
          .any()
          .meta({
            description:
              'Represents <code>GeneralName</code> as an <a href="https://datatracker.ietf.org/doc/html/rfc822">RFC 822</a> email address.',
          }),
      )
      .exactOptional(),
    DnsName: z
      .intersection(
        String253Schema,
        z.any().meta({ description: 'Represents <code>GeneralName</code> as a DNS name.' }),
      )
      .exactOptional(),
    DirectoryName: ASN1SubjectSchema.exactOptional(),
    EdiPartyName: z
      .intersection(
        EdiPartyNameSchema,
        z
          .any()
          .meta({
            description:
              'Represents <code>GeneralName</code> as an <code>EdiPartyName</code> object.',
          }),
      )
      .exactOptional(),
    UniformResourceIdentifier: z
      .intersection(
        String253Schema,
        z.any().meta({ description: 'Represents <code>GeneralName</code> as a URI.' }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        String39Schema,
        z
          .any()
          .meta({ description: 'Represents <code>GeneralName</code> as an IPv4 or IPv6 address.' }),
      )
      .exactOptional(),
    RegisteredId: z
      .intersection(
        CustomObjectIdentifierSchema,
        z
          .any()
          .meta({
            description: ' Represents <code>GeneralName</code> as an object identifier (OID).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an ASN.1 X.400 <code>GeneralName</code> as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>. Only one of the following naming options should be provided. Providing more than one option results in an <code>InvalidArgsException</code> error.',
  })

export type GeneralName = z.infer<typeof GeneralNameSchema>

export const AccessDescriptionSchema = z
  .object({
    AccessMethod: z.intersection(
      AccessMethodSchema,
      z
        .any()
        .meta({
          description: 'The type and format of <code>AccessDescription</code> information.',
        }),
    ),
    AccessLocation: z.intersection(
      GeneralNameSchema,
      z.any().meta({ description: 'The location of <code>AccessDescription</code> information.' }),
    ),
  })
  .meta({
    description:
      'Provides access information used by the <code>authorityInfoAccess</code> and <code>subjectInfoAccess</code> extensions described in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>.',
  })

export type AccessDescription = z.infer<typeof AccessDescriptionSchema>

export const AccessDescriptionListSchema = z.array(AccessDescriptionSchema)

export type AccessDescriptionList = z.infer<typeof AccessDescriptionListSchema>

export const CsrExtensionsSchema = z
  .object({
    KeyUsage: z
      .intersection(
        KeyUsageSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the purpose of the certificate and of the key contained in the certificate.',
          }),
      )
      .exactOptional(),
    SubjectInformationAccess: z
      .intersection(
        AccessDescriptionListSchema,
        z
          .any()
          .meta({
            description:
              'For CA certificates, provides a path to additional information pertaining to the CA, such as revocation and policy. For more information, see <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.2.2">Subject Information Access</a> in RFC 5280.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the certificate extensions to be added to the certificate signing request (CSR).',
  })

export type CsrExtensions = z.infer<typeof CsrExtensionsSchema>

export const CertificateAuthorityConfigurationSchema = z
  .object({
    KeyAlgorithm: z.intersection(
      KeyAlgorithmSchema,
      z
        .any()
        .meta({
          description:
            'Type of the public key algorithm and size, in bits, of the key pair that your CA creates when it issues a certificate. When you create a subordinate CA, you must use a key algorithm supported by the parent CA.',
        }),
    ),
    SigningAlgorithm: z.intersection(
      SigningAlgorithmSchema,
      z
        .any()
        .meta({
          description:
            '<p>Name of the algorithm your private CA uses to sign certificate requests.</p> <p>This parameter should not be confused with the <code>SigningAlgorithm</code> parameter used to sign certificates when they are issued.</p>',
        }),
    ),
    Subject: z.intersection(
      ASN1SubjectSchema,
      z
        .any()
        .meta({
          description:
            'Structure that contains X.500 distinguished name information for your private CA.',
        }),
    ),
    CsrExtensions: z
      .intersection(
        CsrExtensionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies information to be added to the extension section of the certificate signing request (CSR).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains configuration information for your private certificate authority (CA). This includes information about the class of public key algorithm and the key pair that your private CA creates when it issues a certificate. It also includes the signature algorithm that it uses when issuing certificates, and its X.500 distinguished name. You must specify this information when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. ',
  })

export type CertificateAuthorityConfiguration = z.infer<
  typeof CertificateAuthorityConfigurationSchema
>

export const Integer1To5000Schema = z.int().min(1).max(5000)

export type Integer1To5000 = z.infer<typeof Integer1To5000Schema>

export const CnameStringSchema = z
  .string()
  .regex(/^[-a-zA-Z0-9;\/?:@&=+$,%_.!~*()']*$/)
  .min(0)
  .max(253)

export type CnameString = z.infer<typeof CnameStringSchema>

export const S3BucketName3To255Schema = z
  .string()
  .regex(/^[-a-zA-Z0-9._\/]+$/)
  .min(3)
  .max(255)

export type S3BucketName3To255 = z.infer<typeof S3BucketName3To255Schema>

export const S3ObjectAclSchema = z.enum(['PUBLIC_READ', 'BUCKET_OWNER_FULL_CONTROL'])

export type S3ObjectAcl = z.infer<typeof S3ObjectAclSchema>

export const CrlConfigurationSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Boolean value that specifies whether certificate revocation lists (CRLs) are enabled. You can use this value to enable certificate revocation for a new CA when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action or for an existing CA when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> action. ',
        }),
    ),
    ExpirationInDays: z
      .intersection(
        Integer1To5000Schema,
        z.any().meta({ description: 'Validity period of the CRL in days.' }),
      )
      .exactOptional(),
    CustomCname: z
      .intersection(
        CnameStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Name inserted into the certificate <b>CRL Distribution Points</b> extension that enables the use of an alias for the CRL distribution point. Use this value if you don\'t want the name of your S3 bucket to be public.</p> <note> <p>The content of a Canonical Name (CNAME) record must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in URIs. Additionally, the value of the CNAME must not include a protocol prefix such as "http://" or "https://".</p> </note>',
          }),
      )
      .exactOptional(),
    S3BucketName: z
      .intersection(
        S3BucketName3To255Schema,
        z
          .any()
          .meta({
            description:
              '<p>Name of the S3 bucket that contains the CRL. If you do not provide a value for the <b>CustomCname</b> argument, the name of your S3 bucket is placed into the <b>CRL Distribution Points</b> extension of the issued certificate. You can change the name of your bucket by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> operation. You must specify a <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#s3-policies">bucket policy</a> that allows Amazon Web Services Private CA to write the CRL to your bucket.</p> <note> <p>The <code>S3BucketName</code> parameter must conform to the <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">S3 bucket naming rules</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    S3ObjectAcl: z
      .intersection(
        S3ObjectAclSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether the CRL will be publicly readable or privately held in the CRL Amazon S3 bucket. If you choose PUBLIC_READ, the CRL will be accessible over the public internet. If you choose BUCKET_OWNER_FULL_CONTROL, only the owner of the CRL S3 bucket can access the CRL, and your PKI clients may need an alternative method of access. </p> <p>If no value is specified, the default is <code>PUBLIC_READ</code>.</p> <p> <i>Note:</i> This default can cause CA creation to fail in some circumstances. If you have have enabled the Block Public Access (BPA) feature in your S3 account, then you must specify the value of this parameter as <code>BUCKET_OWNER_FULL_CONTROL</code>, and not doing so results in an error. If you have disabled BPA in S3, then you can specify either <code>BUCKET_OWNER_FULL_CONTROL</code> or <code>PUBLIC_READ</code> as the value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#s3-bpa">Blocking public access to the S3 bucket</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains configuration information for a certificate revocation list (CRL). Your private certificate authority (CA) creates base CRLs. Delta CRLs are not supported. You can enable CRLs for your new or an existing private CA by setting the <b>Enabled</b> parameter to <code>true</code>. Your private CA writes CRLs to an S3 bucket that you specify in the <b>S3BucketName</b> parameter. You can hide the name of your bucket by specifying a value for the <b>CustomCname</b> parameter. Your private CA copies the CNAME or the S3 bucket name to the <b>CRL Distribution Points</b> extension of each certificate it issues. Your S3 bucket policy must give write permission to Amazon Web Services Private CA. </p> <p>Amazon Web Services Private CA assets that are stored in Amazon S3 can be protected with encryption. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaCreateCa.html#crl-encryption">Encrypting Your CRLs</a>.</p> <p>Your private CA uses the value in the <b>ExpirationInDays</b> parameter to calculate the <b>nextUpdate</b> field in the CRL. The CRL is refreshed prior to a certificate\'s expiration date or when a certificate is revoked. When a certificate is revoked, it appears in the CRL until the certificate expires, and then in one additional CRL after expiration, and it always appears in the audit report.</p> <p>A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason a CRL update fails, Amazon Web Services Private CA makes further attempts every 15 minutes.</p> <p>CRLs contain the following fields:</p> <ul> <li> <p> <b>Version</b>: The current version number defined in RFC 5280 is V2. The integer value is 0x1. </p> </li> <li> <p> <b>Signature Algorithm</b>: The name of the algorithm used to sign the CRL.</p> </li> <li> <p> <b>Issuer</b>: The X.500 distinguished name of your private CA that issued the CRL.</p> </li> <li> <p> <b>Last Update</b>: The issue date and time of this CRL.</p> </li> <li> <p> <b>Next Update</b>: The day and time by which the next CRL will be issued.</p> </li> <li> <p> <b>Revoked Certificates</b>: List of revoked certificates. Each list item contains the following information.</p> <ul> <li> <p> <b>Serial Number</b>: The serial number, in hexadecimal format, of the revoked certificate.</p> </li> <li> <p> <b>Revocation Date</b>: Date and time the certificate was revoked.</p> </li> <li> <p> <b>CRL Entry Extensions</b>: Optional extensions for the CRL entry.</p> <ul> <li> <p> <b>X509v3 CRL Reason Code</b>: Reason the certificate was revoked.</p> </li> </ul> </li> </ul> </li> <li> <p> <b>CRL Extensions</b>: Optional extensions for the CRL.</p> <ul> <li> <p> <b>X509v3 Authority Key Identifier</b>: Identifies the public key associated with the private key used to sign the certificate.</p> </li> <li> <p> <b>X509v3 CRL Number:</b>: Decimal sequence number for the CRL.</p> </li> </ul> </li> <li> <p> <b>Signature Algorithm</b>: Algorithm used by your private CA to sign the CRL.</p> </li> <li> <p> <b>Signature Value</b>: Signature computed over the CRL.</p> </li> </ul> <p>Certificate revocation lists created by Amazon Web Services Private CA are DER-encoded. You can use the following OpenSSL command to list a CRL.</p> <p> <code>openssl crl -inform DER -text -in <i>crl_path</i> -noout</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/crl-planning.html">Planning a certificate revocation list (CRL)</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i> </p>',
  })

export type CrlConfiguration = z.infer<typeof CrlConfigurationSchema>

export const OcspConfigurationSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Flag enabling use of the Online Certificate Status Protocol (OCSP) for validating certificate revocation status.',
        }),
    ),
    OcspCustomCname: z
      .intersection(
        CnameStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>By default, Amazon Web Services Private CA injects an Amazon Web Services domain into certificates being validated by the Online Certificate Status Protocol (OCSP). A customer can alternatively use this object to define a CNAME specifying a customized OCSP domain.</p> <note> <p>The content of a Canonical Name (CNAME) record must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in URIs. Additionally, the value of the CNAME must not include a protocol prefix such as "http://" or "https://".</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/ocsp-customize.html">Customizing Online Certificate Status Protocol (OCSP) </a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information to enable and configure Online Certificate Status Protocol (OCSP) for validating certificate revocation status.</p> <p>When you revoke a certificate, OCSP responses may take up to 60 minutes to reflect the new status.</p>',
  })

export type OcspConfiguration = z.infer<typeof OcspConfigurationSchema>

export const RevocationConfigurationSchema = z
  .object({
    CrlConfiguration: z
      .intersection(
        CrlConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of the certificate revocation list (CRL), if any, maintained by your private CA. A CRL is typically updated approximately 30 minutes after a certificate is revoked. If for any reason a CRL update fails, Amazon Web Services Private CA makes further attempts every 15 minutes.',
          }),
      )
      .exactOptional(),
    OcspConfiguration: z
      .intersection(
        OcspConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of Online Certificate Status Protocol (OCSP) support, if any, maintained by your private CA. When you revoke a certificate, OCSP responses may take up to 60 minutes to reflect the new status.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Certificate revocation information used by the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UpdateCertificateAuthority.html">UpdateCertificateAuthority</a> actions. Your private certificate authority (CA) can configure Online Certificate Status Protocol (OCSP) support and/or maintain a certificate revocation list (CRL). OCSP returns validation information about certificates as requested by clients, and a CRL contains an updated list of certificates revoked by your CA. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> and <a href="https://docs.aws.amazon.com/privateca/latest/userguide/revocation-setup.html">Setting up a certificate revocation method</a> in the <i>Amazon Web Services Private Certificate Authority User Guide</i>.',
  })

export type RevocationConfiguration = z.infer<typeof RevocationConfigurationSchema>

export const CertificateAuthorityTypeSchema = z.enum(['ROOT', 'SUBORDINATE'])

export type CertificateAuthorityType = z.infer<typeof CertificateAuthorityTypeSchema>

export const IdempotencyTokenSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .min(1)
  .max(36)

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const KeyStorageSecurityStandardSchema = z.enum([
  'FIPS_140_2_LEVEL_2_OR_HIGHER',
  'FIPS_140_2_LEVEL_3_OR_HIGHER',
])

export type KeyStorageSecurityStandard = z.infer<typeof KeyStorageSecurityStandardSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'Key (name) of the tag.' })),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'Value of the tag.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Tags are labels that you can use to identify and organize your private CAs. Each tag consists of a key and an optional value. You can associate up to 50 tags with a private CA. To add one or more tags to a private CA, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_TagCertificateAuthority.html">TagCertificateAuthority</a> action. To remove a tag, call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UntagCertificateAuthority.html">UntagCertificateAuthority</a> action. ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const CertificateAuthorityUsageModeSchema = z.enum([
  'GENERAL_PURPOSE',
  'SHORT_LIVED_CERTIFICATE',
])

export type CertificateAuthorityUsageMode = z.infer<typeof CertificateAuthorityUsageModeSchema>

export const CreateCertificateAuthorityRequestSchema = z.object({
  CertificateAuthorityConfiguration: z.intersection(
    CertificateAuthorityConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Name and bit size of the private key algorithm, the name of the signing algorithm, and X.500 certificate subject information.',
      }),
  ),
  RevocationConfiguration: z
    .intersection(
      RevocationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains information to enable Online Certificate Status Protocol (OCSP) support, to enable a certificate revocation list (CRL), to enable both, or to enable neither. The default is for both certificate validation mechanisms to be disabled. </p> <note> <p>The following requirements apply to revocation configurations.</p> <ul> <li> <p>A configuration disabling CRLs or OCSP must contain only the <code>Enabled=False</code> parameter, and will fail if other parameters such as <code>CustomCname</code> or <code>ExpirationInDays</code> are included.</p> </li> <li> <p>In a CRL configuration, the <code>S3BucketName</code> parameter must conform to <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">Amazon S3 bucket naming rules</a>.</p> </li> <li> <p>A configuration containing a custom Canonical Name (CNAME) parameter for CRLs or OCSP must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in a CNAME. </p> </li> <li> <p>In a CRL or OCSP configuration, the value of a CNAME parameter must not include a protocol prefix such as "http://" or "https://".</p> </li> </ul> </note> <p> For more information, see the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_OcspConfiguration.html">OcspConfiguration</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CrlConfiguration.html">CrlConfiguration</a> types.</p>',
        }),
    )
    .exactOptional(),
  CertificateAuthorityType: z.intersection(
    CertificateAuthorityTypeSchema,
    z.any().meta({ description: 'The type of the certificate authority.' }),
  ),
  IdempotencyToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'Custom string that can be used to distinguish between calls to the <b>CreateCertificateAuthority</b> action. Idempotency tokens for <b>CreateCertificateAuthority</b> time out after five minutes. Therefore, if you call <b>CreateCertificateAuthority</b> multiple times with the same idempotency token within five minutes, Amazon Web Services Private CA recognizes that you are requesting only certificate authority and will issue only one. If you change the idempotency token for each call, Amazon Web Services Private CA recognizes that you are requesting multiple certificate authorities.',
        }),
    )
    .exactOptional(),
  KeyStorageSecurityStandard: z
    .intersection(
      KeyStorageSecurityStandardSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a cryptographic key management compliance standard used for handling CA keys.</p> <p>Default: FIPS_140_2_LEVEL_3_OR_HIGHER</p> <p> <i>Note:</i> <code>FIPS_140_2_LEVEL_3_OR_HIGHER</code> is not supported in the following Regions:</p> <ul> <li> <p>ap-northeast-3</p> </li> <li> <p>ap-southeast-3</p> </li> </ul> <p>When creating a CA in these Regions, you must provide <code>FIPS_140_2_LEVEL_2_OR_HIGHER</code> as the argument for <code>KeyStorageSecurityStandard</code>. Failure to do this results in an <code>InvalidArgsException</code> with the message, "A certificate authority cannot be created in this region with the specified security standard."</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Key-value pairs that will be attached to the new private CA. You can associate up to 50 tags with a private CA. For information using tags with IAM to manage permissions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.',
        }),
    )
    .exactOptional(),
  UsageMode: z
    .intersection(
      CertificateAuthorityUsageModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether the CA issues general-purpose certificates that typically require a revocation mechanism, or short-lived certificates that may optionally omit revocation because they expire quickly. Short-lived certificate validity is limited to seven days.</p> <p>The default value is GENERAL_PURPOSE.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateCertificateAuthorityRequest = z.infer<
  typeof CreateCertificateAuthorityRequestSchema
>

export const InvalidArgsExceptionSchema = z.any()

export type InvalidArgsException = z.infer<typeof InvalidArgsExceptionSchema>

export const InvalidPolicyExceptionSchema = z.any()

export type InvalidPolicyException = z.infer<typeof InvalidPolicyExceptionSchema>

export const InvalidTagExceptionSchema = z.any()

export type InvalidTagException = z.infer<typeof InvalidTagExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AuditReportIdSchema = z
  .string()
  .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
  .length(36)

export type AuditReportId = z.infer<typeof AuditReportIdSchema>

export const S3KeySchema = z.string().max(1024)

export type S3Key = z.infer<typeof S3KeySchema>

export const CreateCertificateAuthorityAuditReportResponseSchema = z.object({
  AuditReportId: z
    .intersection(
      AuditReportIdSchema,
      z.any().meta({ description: 'An alphanumeric string that contains a report identifier.' }),
    )
    .exactOptional(),
  S3Key: z
    .intersection(
      S3KeySchema,
      z
        .any()
        .meta({
          description: 'The <b>key</b> that uniquely identifies the report file in your S3 bucket.',
        }),
    )
    .exactOptional(),
})

export type CreateCertificateAuthorityAuditReportResponse = z.infer<
  typeof CreateCertificateAuthorityAuditReportResponseSchema
>

export const S3BucketNameSchema = z.string().min(3).max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const AuditReportResponseFormatSchema = z.enum(['JSON', 'CSV'])

export type AuditReportResponseFormat = z.infer<typeof AuditReportResponseFormatSchema>

export const CreateCertificateAuthorityAuditReportRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the CA to be audited. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>.</p>',
      }),
  ),
  S3BucketName: z.intersection(
    S3BucketNameSchema,
    z.any().meta({ description: 'The name of the S3 bucket that will contain the audit report.' }),
  ),
  AuditReportResponseFormat: z.intersection(
    AuditReportResponseFormatSchema,
    z
      .any()
      .meta({
        description:
          'The format in which to create the report. This can be either <b>JSON</b> or <b>CSV</b>.',
      }),
  ),
})

export type CreateCertificateAuthorityAuditReportRequest = z.infer<
  typeof CreateCertificateAuthorityAuditReportRequestSchema
>

export const RequestInProgressExceptionSchema = z.any()

export type RequestInProgressException = z.infer<typeof RequestInProgressExceptionSchema>

export const RequestFailedExceptionSchema = z.any()

export type RequestFailedException = z.infer<typeof RequestFailedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidArnExceptionSchema = z.any()

export type InvalidArnException = z.infer<typeof InvalidArnExceptionSchema>

export const InvalidStateExceptionSchema = z.any()

export type InvalidStateException = z.infer<typeof InvalidStateExceptionSchema>

export const PrincipalSchema = z
  .string()
  .regex(/^[^*]+$/)
  .min(0)
  .max(128)

export type Principal = z.infer<typeof PrincipalSchema>

export const AccountIdSchema = z
  .string()
  .regex(/[0-9]+/)
  .length(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const ActionTypeSchema = z.enum(['IssueCertificate', 'GetCertificate', 'ListPermissions'])

export type ActionType = z.infer<typeof ActionTypeSchema>

export const ActionListSchema = z.array(ActionTypeSchema).min(1).max(3)

export type ActionList = z.infer<typeof ActionListSchema>

export const CreatePermissionRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the CA that grants the permissions. You can find the ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
  ),
  Principal: z.intersection(
    PrincipalSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services service or identity that receives the permission. At this time, the only valid principal is <code>acm.amazonaws.com</code>.',
      }),
  ),
  SourceAccount: z
    .intersection(AccountIdSchema, z.any().meta({ description: 'The ID of the calling account.' }))
    .exactOptional(),
  Actions: z.intersection(
    ActionListSchema,
    z
      .any()
      .meta({
        description:
          'The actions that the specified Amazon Web Services service principal can use. These include <code>IssueCertificate</code>, <code>GetCertificate</code>, and <code>ListPermissions</code>.',
      }),
  ),
})

export type CreatePermissionRequest = z.infer<typeof CreatePermissionRequestSchema>

export const PermissionAlreadyExistsExceptionSchema = z.any()

export type PermissionAlreadyExistsException = z.infer<
  typeof PermissionAlreadyExistsExceptionSchema
>

export const PermanentDeletionTimeInDaysSchema = z.int().min(7).max(30)

export type PermanentDeletionTimeInDays = z.infer<typeof PermanentDeletionTimeInDaysSchema>

export const DeleteCertificateAuthorityRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
  ),
  PermanentDeletionTimeInDays: z
    .intersection(
      PermanentDeletionTimeInDaysSchema,
      z
        .any()
        .meta({
          description:
            'The number of days to make a CA restorable after it has been deleted. This can be anywhere from 7 to 30 days, with 30 being the default.',
        }),
    )
    .exactOptional(),
})

export type DeleteCertificateAuthorityRequest = z.infer<
  typeof DeleteCertificateAuthorityRequestSchema
>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const DeletePermissionRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Number (ARN) of the private CA that issued the permissions. You can find the CA\'s ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must have the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
  ),
  Principal: z.intersection(
    PrincipalSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services service or identity that will have its CA permissions revoked. At this time, the only valid service principal is <code>acm.amazonaws.com</code> ',
      }),
  ),
  SourceAccount: z
    .intersection(
      AccountIdSchema,
      z.any().meta({ description: 'The Amazon Web Services account that calls this action.' }),
    )
    .exactOptional(),
})

export type DeletePermissionRequest = z.infer<typeof DeletePermissionRequestSchema>

export const DeletePolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Number (ARN) of the private CA that will have its policy deleted. You can find the CA\'s ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. The ARN value must have the form <code>arn:aws:acm-pca:region:account:certificate-authority/01234567-89ab-cdef-0123-0123456789ab</code>. ',
      }),
  ),
})

export type DeletePolicyRequest = z.infer<typeof DeletePolicyRequestSchema>

export const LockoutPreventedExceptionSchema = z.any()

export type LockoutPreventedException = z.infer<typeof LockoutPreventedExceptionSchema>

export const TStampSchema = z.iso.datetime({ offset: true })

export type TStamp = z.infer<typeof TStampSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const CertificateAuthorityStatusSchema = z.enum([
  'CREATING',
  'PENDING_CERTIFICATE',
  'ACTIVE',
  'DELETED',
  'DISABLED',
  'EXPIRED',
  'FAILED',
])

export type CertificateAuthorityStatus = z.infer<typeof CertificateAuthorityStatusSchema>

export const FailureReasonSchema = z.enum(['REQUEST_TIMED_OUT', 'UNSUPPORTED_ALGORITHM', 'OTHER'])

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const CertificateAuthoritySchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) for your private certificate authority (CA). The format is <code> <i>12345678-1234-1234-1234-123456789012</i> </code>.',
          }),
      )
      .exactOptional(),
    OwnerAccount: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services account ID that owns the certificate authority.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'Date and time at which your private CA was created.' }),
      )
      .exactOptional(),
    LastStateChangeAt: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'Date and time at which your private CA was last updated.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        CertificateAuthorityTypeSchema,
        z.any().meta({ description: 'Type of your private CA.' }),
      )
      .exactOptional(),
    Serial: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Serial number of your private CA.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CertificateAuthorityStatusSchema,
        z.any().meta({ description: 'Status of your private CA.' }),
      )
      .exactOptional(),
    NotBefore: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description: 'Date and time before which your private CA certificate is not valid.',
          }),
      )
      .exactOptional(),
    NotAfter: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description: 'Date and time after which your private CA certificate is not valid.',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'Reason the request to create your private CA failed.' }),
      )
      .exactOptional(),
    CertificateAuthorityConfiguration: z
      .intersection(
        CertificateAuthorityConfigurationSchema,
        z.any().meta({ description: 'Your private CA configuration.' }),
      )
      .exactOptional(),
    RevocationConfiguration: z
      .intersection(
        RevocationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the Online Certificate Status Protocol (OCSP) configuration or certificate revocation list (CRL) created and maintained by your private CA. ',
          }),
      )
      .exactOptional(),
    RestorableUntil: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description:
              'The period during which a deleted CA can be restored. For more information, see the <code>PermanentDeletionTimeInDays</code> parameter of the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeleteCertificateAuthorityRequest.html">DeleteCertificateAuthorityRequest</a> action. ',
          }),
      )
      .exactOptional(),
    KeyStorageSecurityStandard: z
      .intersection(
        KeyStorageSecurityStandardSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines a cryptographic key management compliance standard used for handling CA keys. </p> <p>Default: FIPS_140_2_LEVEL_3_OR_HIGHER</p> <p>Note: Amazon Web Services Region ap-northeast-3 supports only FIPS_140_2_LEVEL_2_OR_HIGHER. You must explicitly specify this parameter and value when creating a CA in that Region. Specifying a different value (or no value) results in an <code>InvalidArgsException</code> with the message "A certificate authority cannot be created in this region with the specified security standard."</p>',
          }),
      )
      .exactOptional(),
    UsageMode: z
      .intersection(
        CertificateAuthorityUsageModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the CA issues general-purpose certificates that typically require a revocation mechanism, or short-lived certificates that may optionally omit revocation because they expire quickly. Short-lived certificate validity is limited to seven days.</p> <p>The default value is GENERAL_PURPOSE.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about your private certificate authority (CA). Your private CA can issue and revoke X.509 digital certificates. Digital certificates verify that the entity named in the certificate <b>Subject</b> field owns or controls the public key contained in the <b>Subject Public Key Info</b> field. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action to create your private CA. You must then call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificateAuthorityCertificate.html">GetCertificateAuthorityCertificate</a> action to retrieve a private CA certificate signing request (CSR). Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA certificate. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ImportCertificateAuthorityCertificate.html">ImportCertificateAuthorityCertificate</a> action to import the signed certificate into Certificate Manager (ACM). ',
  })

export type CertificateAuthority = z.infer<typeof CertificateAuthoritySchema>

export const DescribeCertificateAuthorityResponseSchema = z.object({
  CertificateAuthority: z
    .intersection(
      CertificateAuthoritySchema,
      z
        .any()
        .meta({
          description:
            'A <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CertificateAuthority.html">CertificateAuthority</a> structure that contains information about your private CA.',
        }),
    )
    .exactOptional(),
})

export type DescribeCertificateAuthorityResponse = z.infer<
  typeof DescribeCertificateAuthorityResponseSchema
>

export const DescribeCertificateAuthorityRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
  ),
})

export type DescribeCertificateAuthorityRequest = z.infer<
  typeof DescribeCertificateAuthorityRequestSchema
>

export const AuditReportStatusSchema = z.enum(['CREATING', 'SUCCESS', 'FAILED'])

export type AuditReportStatus = z.infer<typeof AuditReportStatusSchema>

export const DescribeCertificateAuthorityAuditReportResponseSchema = z.object({
  AuditReportStatus: z
    .intersection(
      AuditReportStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether report creation is in progress, has succeeded, or has failed.',
        }),
    )
    .exactOptional(),
  S3BucketName: z
    .intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'Name of the S3 bucket that contains the report.' }),
    )
    .exactOptional(),
  S3Key: z
    .intersection(
      S3KeySchema,
      z
        .any()
        .meta({
          description: 'S3 <b>key</b> that uniquely identifies the report file in your S3 bucket.',
        }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TStampSchema,
      z.any().meta({ description: 'The date and time at which the report was created.' }),
    )
    .exactOptional(),
})

export type DescribeCertificateAuthorityAuditReportResponse = z.infer<
  typeof DescribeCertificateAuthorityAuditReportResponseSchema
>

export const DescribeCertificateAuthorityAuditReportRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the private CA. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
  ),
  AuditReportId: z.intersection(
    AuditReportIdSchema,
    z
      .any()
      .meta({
        description:
          'The report ID returned by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthorityAuditReport.html">CreateCertificateAuthorityAuditReport</a> action.',
      }),
  ),
})

export type DescribeCertificateAuthorityAuditReportRequest = z.infer<
  typeof DescribeCertificateAuthorityAuditReportRequestSchema
>

export const CertificateBodySchema = z.string()

export type CertificateBody = z.infer<typeof CertificateBodySchema>

export const CertificateChainSchema = z.string()

export type CertificateChain = z.infer<typeof CertificateChainSchema>

export const GetCertificateResponseSchema = z.object({
  Certificate: z
    .intersection(
      CertificateBodySchema,
      z
        .any()
        .meta({
          description:
            'The base64 PEM-encoded certificate specified by the <code>CertificateArn</code> parameter.',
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
            'The base64 PEM-encoded certificate chain that chains up to the root CA certificate that you used to sign your private CA certificate. ',
        }),
    )
    .exactOptional(),
})

export type GetCertificateResponse = z.infer<typeof GetCertificateResponseSchema>

export const GetCertificateRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
  ),
  CertificateArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the issued certificate. The ARN contains the certificate serial number and must be in the following form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i>/certificate/<i>286535153982981100925020015808220737245</i> </code> </p>',
      }),
  ),
})

export type GetCertificateRequest = z.infer<typeof GetCertificateRequestSchema>

export const GetCertificateAuthorityCertificateResponseSchema = z.object({
  Certificate: z
    .intersection(
      CertificateBodySchema,
      z.any().meta({ description: 'Base64-encoded certificate authority (CA) certificate.' }),
    )
    .exactOptional(),
  CertificateChain: z
    .intersection(
      CertificateChainSchema,
      z
        .any()
        .meta({
          description:
            'Base64-encoded certificate chain that includes any intermediate certificates and chains up to root certificate that you used to sign your private CA certificate. The chain does not include your private CA certificate. If this is a root CA, the value will be null.',
        }),
    )
    .exactOptional(),
})

export type GetCertificateAuthorityCertificateResponse = z.infer<
  typeof GetCertificateAuthorityCertificateResponseSchema
>

export const GetCertificateAuthorityCertificateRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of your private CA. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code>. </p>',
      }),
  ),
})

export type GetCertificateAuthorityCertificateRequest = z.infer<
  typeof GetCertificateAuthorityCertificateRequestSchema
>

export const CsrBodySchema = z.string()

export type CsrBody = z.infer<typeof CsrBodySchema>

export const GetCertificateAuthorityCsrResponseSchema = z.object({
  Csr: z
    .intersection(
      CsrBodySchema,
      z
        .any()
        .meta({
          description:
            'The base64 PEM-encoded certificate signing request (CSR) for your private CA certificate.',
        }),
    )
    .exactOptional(),
})

export type GetCertificateAuthorityCsrResponse = z.infer<
  typeof GetCertificateAuthorityCsrResponseSchema
>

export const GetCertificateAuthorityCsrRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
})

export type GetCertificateAuthorityCsrRequest = z.infer<
  typeof GetCertificateAuthorityCsrRequestSchema
>

export const AWSPolicySchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(20480)

export type AWSPolicy = z.infer<typeof AWSPolicySchema>

export const GetPolicyResponseSchema = z.object({
  Policy: z
    .intersection(
      AWSPolicySchema,
      z.any().meta({ description: 'The policy attached to the private CA as a JSON document.' }),
    )
    .exactOptional(),
})

export type GetPolicyResponse = z.infer<typeof GetPolicyResponseSchema>

export const GetPolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          "The Amazon Resource Number (ARN) of the private CA that will have its policy retrieved. You can find the CA's ARN by calling the ListCertificateAuthorities action. ",
      }),
  ),
})

export type GetPolicyRequest = z.infer<typeof GetPolicyRequestSchema>

export const CertificateBodyBlobSchema = z.string().min(1).max(32768)

export type CertificateBodyBlob = z.infer<typeof CertificateBodyBlobSchema>

export const CertificateChainBlobSchema = z.string().min(0).max(2097152)

export type CertificateChainBlob = z.infer<typeof CertificateChainBlobSchema>

export const ImportCertificateAuthorityCertificateRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
  Certificate: z.intersection(
    CertificateBodyBlobSchema,
    z
      .any()
      .meta({
        description:
          'The PEM-encoded certificate for a private CA. This may be a self-signed certificate in the case of a root CA, or it may be signed by another CA that you control.',
      }),
  ),
  CertificateChain: z
    .intersection(
      CertificateChainBlobSchema,
      z
        .any()
        .meta({
          description:
            "<p>A PEM-encoded file that contains all of your certificates, other than the certificate you're importing, chaining up to your root CA. Your Amazon Web Services Private CA-hosted or on-premises root certificate is the last in the chain, and each certificate in the chain signs the one preceding. </p> <p>This parameter must be supplied when you import a subordinate CA. When you import a root CA, there is no chain.</p>",
        }),
    )
    .exactOptional(),
})

export type ImportCertificateAuthorityCertificateRequest = z.infer<
  typeof ImportCertificateAuthorityCertificateRequestSchema
>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const MalformedCertificateExceptionSchema = z.any()

export type MalformedCertificateException = z.infer<typeof MalformedCertificateExceptionSchema>

export const CertificateMismatchExceptionSchema = z.any()

export type CertificateMismatchException = z.infer<typeof CertificateMismatchExceptionSchema>

export const IssueCertificateResponseSchema = z.object({
  CertificateArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the issued certificate and the certificate serial number. This is of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i>/certificate/<i>286535153982981100925020015808220737245</i> </code> </p>',
        }),
    )
    .exactOptional(),
})

export type IssueCertificateResponse = z.infer<typeof IssueCertificateResponseSchema>

export const PolicyQualifierIdSchema = z.literal('CPS')

export type PolicyQualifierId = z.infer<typeof PolicyQualifierIdSchema>

export const QualifierSchema = z
  .object({
    CpsUri: z.intersection(
      String256Schema,
      z
        .any()
        .meta({
          description:
            'Contains a pointer to a certification practice statement (CPS) published by the CA.',
        }),
    ),
  })
  .meta({
    description:
      'Defines a <code>PolicyInformation</code> qualifier. Amazon Web Services Private CA supports the <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.4">certification practice statement (CPS) qualifier</a> defined in RFC 5280. ',
  })

export type Qualifier = z.infer<typeof QualifierSchema>

export const PolicyQualifierInfoSchema = z
  .object({
    PolicyQualifierId: z.intersection(
      PolicyQualifierIdSchema,
      z
        .any()
        .meta({ description: 'Identifies the qualifier modifying a <code>CertPolicyId</code>.' }),
    ),
    Qualifier: z.intersection(
      QualifierSchema,
      z
        .any()
        .meta({
          description:
            'Defines the qualifier type. Amazon Web Services Private CA supports the use of a URI for a CPS qualifier in this field.',
        }),
    ),
  })
  .meta({
    description:
      'Modifies the <code>CertPolicyId</code> of a <code>PolicyInformation</code> object with a qualifier. Amazon Web Services Private CA supports the certification practice statement (CPS) qualifier.',
  })

export type PolicyQualifierInfo = z.infer<typeof PolicyQualifierInfoSchema>

export const PolicyQualifierInfoListSchema = z.array(PolicyQualifierInfoSchema).min(1).max(20)

export type PolicyQualifierInfoList = z.infer<typeof PolicyQualifierInfoListSchema>

export const PolicyInformationSchema = z
  .object({
    CertPolicyId: z.intersection(
      CustomObjectIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the object identifier (OID) of the certificate policy under which the certificate was issued. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.',
        }),
    ),
    PolicyQualifiers: z
      .intersection(
        PolicyQualifierInfoListSchema,
        z
          .any()
          .meta({
            description:
              'Modifies the given <code>CertPolicyId</code> with a qualifier. Amazon Web Services Private CA supports the certification practice statement (CPS) qualifier.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Defines the X.509 <code>CertificatePolicies</code> extension.' })

export type PolicyInformation = z.infer<typeof PolicyInformationSchema>

export const CertificatePolicyListSchema = z.array(PolicyInformationSchema).min(1).max(20)

export type CertificatePolicyList = z.infer<typeof CertificatePolicyListSchema>

export const ExtendedKeyUsageTypeSchema = z.enum([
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

export type ExtendedKeyUsageType = z.infer<typeof ExtendedKeyUsageTypeSchema>

export const ExtendedKeyUsageSchema = z
  .object({
    ExtendedKeyUsageType: z
      .intersection(
        ExtendedKeyUsageTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a standard <code>ExtendedKeyUsage</code> as defined as in <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.2.1.12">RFC 5280</a>.',
          }),
      )
      .exactOptional(),
    ExtendedKeyUsageObjectIdentifier: z
      .intersection(
        CustomObjectIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a custom <code>ExtendedKeyUsage</code> with an object identifier (OID).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the <code>KeyUsage</code> extension.',
  })

export type ExtendedKeyUsage = z.infer<typeof ExtendedKeyUsageSchema>

export const ExtendedKeyUsageListSchema = z.array(ExtendedKeyUsageSchema).min(1).max(20)

export type ExtendedKeyUsageList = z.infer<typeof ExtendedKeyUsageListSchema>

export const GeneralNameListSchema = z.array(GeneralNameSchema).min(1).max(20)

export type GeneralNameList = z.infer<typeof GeneralNameListSchema>

export const Base64String1To4096Schema = z
  .string()
  .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .min(1)
  .max(4096)

export type Base64String1To4096 = z.infer<typeof Base64String1To4096Schema>

export const CustomExtensionSchema = z
  .object({
    ObjectIdentifier: z.intersection(
      CustomObjectIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p/> <p>Specifies the object identifier (OID) of the X.509 extension. For more information, see the <a href="https://oidref.com/2.5.29">Global OID reference database.</a> </p>',
        }),
    ),
    Value: z.intersection(
      Base64String1To4096Schema,
      z
        .any()
        .meta({
          description: '<p/> <p>Specifies the base64-encoded value of the X.509 extension.</p>',
        }),
    ),
    Critical: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: '<p/> <p>Specifies the critical flag of the X.509 extension.</p>' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p/> <p>Specifies the X.509 extension information for a certificate.</p> <p>Extensions present in <code>CustomExtensions</code> follow the <code>ApiPassthrough</code> <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">template rules</a>. </p>',
  })

export type CustomExtension = z.infer<typeof CustomExtensionSchema>

export const CustomExtensionListSchema = z.array(CustomExtensionSchema).min(1).max(20)

export type CustomExtensionList = z.infer<typeof CustomExtensionListSchema>

export const ExtensionsSchema = z
  .object({
    CertificatePolicies: z
      .intersection(
        CertificatePolicyListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains a sequence of one or more policy information terms, each of which consists of an object identifier (OID) and optional qualifiers. For more information, see NIST\'s definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.</p> <p>In an end-entity certificate, these terms indicate the policy under which the certificate was issued and the purposes for which it may be used. In a CA certificate, these terms limit the set of policies for certification paths that include this certificate.</p>',
          }),
      )
      .exactOptional(),
    ExtendedKeyUsage: z
      .intersection(
        ExtendedKeyUsageListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies additional purposes for which the certified public key may be used other than basic purposes indicated in the <code>KeyUsage</code> extension.',
          }),
      )
      .exactOptional(),
    KeyUsage: KeyUsageSchema.exactOptional(),
    SubjectAlternativeNames: z
      .intersection(
        GeneralNameListSchema,
        z
          .any()
          .meta({
            description:
              'The subject alternative name extension allows identities to be bound to the subject of the certificate. These identities may be included in addition to or in place of the identity in the subject field of the certificate.',
          }),
      )
      .exactOptional(),
    CustomExtensions: z
      .intersection(
        CustomExtensionListSchema,
        z
          .any()
          .meta({
            description:
              '<p/> <p>Contains a sequence of one or more X.509 extensions, each of which consists of an object identifier (OID), a base64-encoded value, and the critical flag. For more information, see the <a href="https://oidref.com/2.5.29">Global OID reference database.</a> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains X.509 extension information for a certificate.' })

export type Extensions = z.infer<typeof ExtensionsSchema>

export const ApiPassthroughSchema = z
  .object({
    Extensions: z
      .intersection(
        ExtensionsSchema,
        z.any().meta({ description: 'Specifies X.509 extension information for a certificate.' }),
      )
      .exactOptional(),
    Subject: ASN1SubjectSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>Contains X.509 certificate information to be placed in an issued certificate. An <code>APIPassthrough</code> or <code>APICSRPassthrough</code> template variant must be selected, or else this parameter is ignored. </p> <p>If conflicting or duplicate certificate information is supplied from other sources, Amazon Web Services Private CA applies <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">order of operation rules</a> to determine what information is used.</p>',
  })

export type ApiPassthrough = z.infer<typeof ApiPassthroughSchema>

export const CsrBlobSchema = z.string().min(1).max(32768)

export type CsrBlob = z.infer<typeof CsrBlobSchema>

export const PositiveLongSchema = z.int().min(1)

export type PositiveLong = z.infer<typeof PositiveLongSchema>

export const ValidityPeriodTypeSchema = z.enum(['END_DATE', 'ABSOLUTE', 'DAYS', 'MONTHS', 'YEARS'])

export type ValidityPeriodType = z.infer<typeof ValidityPeriodTypeSchema>

export const ValiditySchema = z
  .object({
    Value: z.intersection(
      PositiveLongSchema,
      z
        .any()
        .meta({
          description:
            'A long integer interpreted according to the value of <code>Type</code>, below.',
        }),
    ),
    Type: z.intersection(
      ValidityPeriodTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines how <i>Amazon Web Services Private CA</i> interprets the <code>Value</code> parameter, an integer. Supported validity types include those listed below. Type definitions with values include a sample input value and the resulting output. </p> <p> <code>END_DATE</code>: The specific date and time when the certificate will expire, expressed using UTCTime (YYMMDDHHMMSS) or GeneralizedTime (YYYYMMDDHHMMSS) format. When UTCTime is used, if the year field (YY) is greater than or equal to 50, the year is interpreted as 19YY. If the year field is less than 50, the year is interpreted as 20YY.</p> <ul> <li> <p>Sample input value: 491231235959 (UTCTime format)</p> </li> <li> <p>Output expiration date/time: 12/31/2049 23:59:59</p> </li> </ul> <p> <code>ABSOLUTE</code>: The specific date and time when the validity of a certificate will start or expire, expressed in seconds since the Unix Epoch. </p> <ul> <li> <p>Sample input value: 2524608000</p> </li> <li> <p>Output expiration date/time: 01/01/2050 00:00:00</p> </li> </ul> <p> <code>DAYS</code>, <code>MONTHS</code>, <code>YEARS</code>: The relative time from the moment of issuance until the certificate will expire, expressed in days, months, or years. </p> <p>Example if <code>DAYS</code>, issued on 10/12/2020 at 12:34:54 UTC:</p> <ul> <li> <p>Sample input value: 90</p> </li> <li> <p>Output expiration date: 01/10/2020 12:34:54 UTC</p> </li> </ul> <p>The minimum validity duration for a certificate using relative time (<code>DAYS</code>) is one day. The minimum validity for a certificate using absolute time (<code>ABSOLUTE</code> or <code>END_DATE</code>) is one second.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Validity specifies the period of time during which a certificate is valid. Validity can be expressed as an explicit date and time when the validity of a certificate starts or expires, or as a span of time after issuance, stated in days, months, or years. For more information, see <a href="https://tools.ietf.org/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280.</p> <p>Amazon Web Services Private CA API consumes the <code>Validity</code> data type differently in two distinct parameters of the <code>IssueCertificate</code> action. The required parameter <code>IssueCertificate</code>:<code>Validity</code> specifies the end of a certificate\'s validity period. The optional parameter <code>IssueCertificate</code>:<code>ValidityNotBefore</code> specifies a customized starting time for the validity period.</p>',
  })

export type Validity = z.infer<typeof ValiditySchema>

export const IssueCertificateRequestSchema = z.object({
  ApiPassthrough: z
    .intersection(
      ApiPassthroughSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies X.509 certificate information to be included in the issued certificate. An <code>APIPassthrough</code> or <code>APICSRPassthrough</code> template variant must be selected, or else this parameter is ignored. For more information about using these templates, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html">Understanding Certificate Templates</a>.</p> <p>If conflicting or duplicate certificate information is supplied during certificate issuance, Amazon Web Services Private CA applies <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html#template-order-of-operations">order of operation rules</a> to determine what information is used.</p>',
        }),
    )
    .exactOptional(),
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
  Csr: z.intersection(
    CsrBlobSchema,
    z
      .any()
      .meta({
        description:
          '<p>The certificate signing request (CSR) for the certificate you want to issue. As an example, you can use the following OpenSSL command to create the CSR and a 2048 bit RSA private key. </p> <p> <code>openssl req -new -newkey rsa:2048 -days 365 -keyout private/test_cert_priv_key.pem -out csr/test_cert_.csr</code> </p> <p>If you have a configuration file, you can then use the following OpenSSL command. The <code>usr_cert</code> block in the configuration file contains your X509 version 3 extensions. </p> <p> <code>openssl req -new -config openssl_rsa.cnf -extensions usr_cert -newkey rsa:2048 -days 365 -keyout private/test_cert_priv_key.pem -out csr/test_cert_.csr</code> </p> <p>Note: A CSR must provide either a <i>subject name</i> or a <i>subject alternative name</i> or the request will be rejected. </p>',
      }),
  ),
  SigningAlgorithm: z.intersection(
    SigningAlgorithmSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the algorithm that will be used to sign the certificate to be issued. </p> <p>This parameter should not be confused with the <code>SigningAlgorithm</code> parameter used to sign a CSR in the <code>CreateCertificateAuthority</code> action.</p> <note> <p>The specified signing algorithm family (RSA or ECDSA) much match the algorithm family of the CA's secret key.</p> </note>",
      }),
  ),
  TemplateArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a custom configuration template to use when issuing a certificate. If this parameter is not provided, Amazon Web Services Private CA defaults to the <code>EndEntityCertificate/V1</code> template. For CA certificates, you should choose the shortest path length that meets your needs. The path length is indicated by the PathLen<i>N</i> portion of the ARN, where <i>N</i> is the <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaTerms.html#terms-cadepth">CA depth</a>.</p> <p>Note: The CA depth configured on a subordinate CA certificate must not exceed the limit set by its parents in the CA hierarchy.</p> <p>For a list of <code>TemplateArn</code> values supported by Amazon Web Services Private CA, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/UsingTemplates.html">Understanding Certificate Templates</a>.</p>',
        }),
    )
    .exactOptional(),
  Validity: z.intersection(
    ValiditySchema,
    z
      .any()
      .meta({
        description:
          '<p>Information describing the end of the validity period of the certificate. This parameter sets the “Not After” date for the certificate.</p> <p>Certificate validity is the period of time during which a certificate is valid. Validity can be expressed as an explicit date and time when the certificate expires, or as a span of time after issuance, stated in days, months, or years. For more information, see <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280. </p> <p>This value is unaffected when <code>ValidityNotBefore</code> is also specified. For example, if <code>Validity</code> is set to 20 days in the future, the certificate will expire 20 days from issuance time regardless of the <code>ValidityNotBefore</code> value.</p> <p>The end of the validity period configured on a certificate must not exceed the limit set on its parents in the CA hierarchy.</p>',
      }),
  ),
  ValidityNotBefore: z
    .intersection(
      ValiditySchema,
      z
        .any()
        .meta({
          description:
            '<p>Information describing the start of the validity period of the certificate. This parameter sets the “Not Before" date for the certificate.</p> <p>By default, when issuing a certificate, Amazon Web Services Private CA sets the "Not Before" date to the issuance time minus 60 minutes. This compensates for clock inconsistencies across computer systems. The <code>ValidityNotBefore</code> parameter can be used to customize the “Not Before” value. </p> <p>Unlike the <code>Validity</code> parameter, the <code>ValidityNotBefore</code> parameter is optional.</p> <p>The <code>ValidityNotBefore</code> value is expressed as an explicit date and time, using the <code>Validity</code> type value <code>ABSOLUTE</code>. For more information, see <a href="https://docs.aws.amazon.com/acm-pca/latest/APIReference/API_Validity.html">Validity</a> in this API reference and <a href="https://datatracker.ietf.org/doc/html/rfc5280#section-4.1.2.5">Validity</a> in RFC 5280.</p>',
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
            'Alphanumeric string that can be used to distinguish between calls to the <b>IssueCertificate</b> action. Idempotency tokens for <b>IssueCertificate</b> time out after one minute. Therefore, if you call <b>IssueCertificate</b> multiple times with the same idempotency token within one minute, Amazon Web Services Private CA recognizes that you are requesting only one certificate and will issue only one. If you change the idempotency token for each call, Amazon Web Services Private CA recognizes that you are requesting multiple certificates.',
        }),
    )
    .exactOptional(),
})

export type IssueCertificateRequest = z.infer<typeof IssueCertificateRequestSchema>

export const MalformedCSRExceptionSchema = z.any()

export type MalformedCSRException = z.infer<typeof MalformedCSRExceptionSchema>

export const CertificateAuthoritiesSchema = z.array(CertificateAuthoritySchema)

export type CertificateAuthorities = z.infer<typeof CertificateAuthoritiesSchema>

export const NextTokenSchema = z.string().min(1).max(500)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListCertificateAuthoritiesResponseSchema = z.object({
  CertificateAuthorities: z
    .intersection(
      CertificateAuthoritiesSchema,
      z
        .any()
        .meta({
          description: 'Summary information about each certificate authority you have created.',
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
            'When the list is truncated, this value is present and should be used for the <code>NextToken</code> parameter in a subsequent pagination request.',
        }),
    )
    .exactOptional(),
})

export type ListCertificateAuthoritiesResponse = z.infer<
  typeof ListCertificateAuthoritiesResponseSchema
>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ResourceOwnerSchema = z.enum(['SELF', 'OTHER_ACCOUNTS'])

export type ResourceOwner = z.infer<typeof ResourceOwnerSchema>

export const ListCertificateAuthoritiesRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter when paginating results in a subsequent request after you receive a response with truncated results. Set it to the value of the <code>NextToken</code> parameter from the response you just received.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter when paginating results to specify the maximum number of items to return in the response on each page. If additional items exist beyond the number you specify, the <code>NextToken</code> element is sent in the response. Use this <code>NextToken</code> value in a subsequent request to retrieve additional items.',
        }),
    )
    .exactOptional(),
  ResourceOwner: z
    .intersection(
      ResourceOwnerSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter to filter the returned set of certificate authorities based on their owner. The default is SELF.',
        }),
    )
    .exactOptional(),
})

export type ListCertificateAuthoritiesRequest = z.infer<
  typeof ListCertificateAuthoritiesRequestSchema
>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const PermissionSchema = z
  .object({
    CertificateAuthorityArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Number (ARN) of the private CA from which the permission was issued.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The time at which the permission was created.' }),
      )
      .exactOptional(),
    Principal: z
      .intersection(
        PrincipalSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services service or entity that holds the permission. At this time, the only valid principal is <code>acm.amazonaws.com</code>.',
          }),
      )
      .exactOptional(),
    SourceAccount: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The ID of the account that assigned the permission.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ActionListSchema,
        z
          .any()
          .meta({
            description:
              'The private CA actions that can be performed by the designated Amazon Web Services service.',
          }),
      )
      .exactOptional(),
    Policy: z
      .intersection(
        AWSPolicySchema,
        z
          .any()
          .meta({ description: 'The name of the policy that is associated with the permission.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Permissions designate which private CA actions can be performed by an Amazon Web Services service or entity. In order for ACM to automatically renew private certificates, you must give the ACM service principal all available permissions (<code>IssueCertificate</code>, <code>GetCertificate</code>, and <code>ListPermissions</code>). Permissions can be assigned with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreatePermission.html">CreatePermission</a> action, removed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeletePermission.html">DeletePermission</a> action, and listed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListPermissions.html">ListPermissions</a> action.',
  })

export type Permission = z.infer<typeof PermissionSchema>

export const PermissionListSchema = z.array(PermissionSchema).min(0)

export type PermissionList = z.infer<typeof PermissionListSchema>

export const ListPermissionsResponseSchema = z.object({
  Permissions: z
    .intersection(
      PermissionListSchema,
      z
        .any()
        .meta({
          description:
            'Summary information about each permission assigned by the specified private CA, including the action enabled, the policy provided, and the time of creation.',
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
            'When the list is truncated, this value is present and should be used for the <b>NextToken</b> parameter in a subsequent pagination request. ',
        }),
    )
    .exactOptional(),
})

export type ListPermissionsResponse = z.infer<typeof ListPermissionsResponseSchema>

export const ListPermissionsRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Number (ARN) of the private CA to inspect. You can find the ARN by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action. This must be of the form: <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> You can get a private CA\'s ARN by running the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When paginating results, use this parameter in a subsequent request after you receive a response with truncated results. Set it to the value of <b>NextToken</b> from the response you just received.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'When paginating results, use this parameter to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <b>NextToken</b> element is sent in the response. Use this <b>NextToken</b> value in a subsequent request to retrieve additional items.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionsRequest = z.infer<typeof ListPermissionsRequestSchema>

export const ListTagsResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with your private CA.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When the list is truncated, this value is present and should be used for the <b>NextToken</b> parameter in a subsequent pagination request. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter when paginating results in a subsequent request after you receive a response with truncated results. Set it to the value of <b>NextToken</b> from the response you just received.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter when paginating results to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <b>NextToken</b> element is sent in the response. Use this <b>NextToken</b> value in a subsequent request to retrieve additional items.',
        }),
    )
    .exactOptional(),
})

export type ListTagsRequest = z.infer<typeof ListTagsRequestSchema>

export const PutPolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Number (ARN) of the private CA to associate with the policy. The ARN of the CA can be found by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a> action.</p> <p/>',
      }),
  ),
  Policy: z.intersection(
    AWSPolicySchema,
    z
      .any()
      .meta({
        description:
          'The path and file name of a JSON-formatted IAM policy to attach to the specified private CA resource. If this policy does not contain all required statements or if it includes any statement that is not allowed, the <code>PutPolicy</code> action returns an <code>InvalidPolicyException</code>. For information about IAM policy and statement structure, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policies-json">Overview of JSON Policies</a>.',
      }),
  ),
})

export type PutPolicyRequest = z.infer<typeof PutPolicyRequestSchema>

export const RestoreCertificateAuthorityRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
})

export type RestoreCertificateAuthorityRequest = z.infer<
  typeof RestoreCertificateAuthorityRequestSchema
>

export const RevocationReasonSchema = z.enum([
  'UNSPECIFIED',
  'KEY_COMPROMISE',
  'CERTIFICATE_AUTHORITY_COMPROMISE',
  'AFFILIATION_CHANGED',
  'SUPERSEDED',
  'CESSATION_OF_OPERATION',
  'PRIVILEGE_WITHDRAWN',
  'A_A_COMPROMISE',
])

export type RevocationReason = z.infer<typeof RevocationReasonSchema>

export const RevokeCertificateRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>Amazon Resource Name (ARN) of the private CA that issued the certificate to be revoked. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
  CertificateSerial: z.intersection(
    String128Schema,
    z
      .any()
      .meta({
        description:
          '<p>Serial number of the certificate to be revoked. This must be in hexadecimal format. You can retrieve the serial number by calling <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificate.html">GetCertificate</a> with the Amazon Resource Name (ARN) of the certificate you want and the ARN of your private CA. The <b>GetCertificate</b> action retrieves the certificate in the PEM format. You can use the following OpenSSL command to list the certificate in text format and copy the hexadecimal serial number. </p> <p> <code>openssl x509 -in <i>file_path</i> -text -noout</code> </p> <p>You can also copy the serial number from the console or use the <a href="https://docs.aws.amazon.com/acm/latest/APIReference/API_DescribeCertificate.html">DescribeCertificate</a> action in the <i>Certificate Manager API Reference</i>. </p>',
      }),
  ),
  RevocationReason: z.intersection(
    RevocationReasonSchema,
    z.any().meta({ description: 'Specifies why you revoked the certificate.' }),
  ),
})

export type RevokeCertificateRequest = z.infer<typeof RevokeCertificateRequestSchema>

export const RequestAlreadyProcessedExceptionSchema = z.any()

export type RequestAlreadyProcessedException = z.infer<
  typeof RequestAlreadyProcessedExceptionSchema
>

export const TagCertificateAuthorityRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'List of tags to be associated with the CA.' }),
  ),
})

export type TagCertificateAuthorityRequest = z.infer<typeof TagCertificateAuthorityRequestSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const UntagCertificateAuthorityRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) that was returned when you called <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a>. This must be of the form: </p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'List of tags to be removed from the CA.' }),
  ),
})

export type UntagCertificateAuthorityRequest = z.infer<
  typeof UntagCertificateAuthorityRequestSchema
>

export const UpdateCertificateAuthorityRequestSchema = z.object({
  CertificateAuthorityArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>Amazon Resource Name (ARN) of the private CA that issued the certificate to be revoked. This must be of the form:</p> <p> <code>arn:aws:acm-pca:<i>region</i>:<i>account</i>:certificate-authority/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>',
      }),
  ),
  RevocationConfiguration: z
    .intersection(
      RevocationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains information to enable Online Certificate Status Protocol (OCSP) support, to enable a certificate revocation list (CRL), to enable both, or to enable neither. If this parameter is not supplied, existing capibilites remain unchanged. For more information, see the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_OcspConfiguration.html">OcspConfiguration</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CrlConfiguration.html">CrlConfiguration</a> types.</p> <note> <p>The following requirements apply to revocation configurations.</p> <ul> <li> <p>A configuration disabling CRLs or OCSP must contain only the <code>Enabled=False</code> parameter, and will fail if other parameters such as <code>CustomCname</code> or <code>ExpirationInDays</code> are included.</p> </li> <li> <p>In a CRL configuration, the <code>S3BucketName</code> parameter must conform to <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html">Amazon S3 bucket naming rules</a>.</p> </li> <li> <p>A configuration containing a custom Canonical Name (CNAME) parameter for CRLs or OCSP must conform to <a href="https://www.ietf.org/rfc/rfc2396.txt">RFC2396</a> restrictions on the use of special characters in a CNAME. </p> </li> <li> <p>In a CRL or OCSP configuration, the value of a CNAME parameter must not include a protocol prefix such as "http://" or "https://".</p> </li> </ul> </note>',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      CertificateAuthorityStatusSchema,
      z.any().meta({ description: 'Status of your private CA.' }),
    )
    .exactOptional(),
})

export type UpdateCertificateAuthorityRequest = z.infer<
  typeof UpdateCertificateAuthorityRequestSchema
>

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

export const postXAmzTargetACMPrivateCACreateCertificateAuthorityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.CreateCertificateAuthority'),
  }),
  json: CreateCertificateAuthorityRequestSchema,
  response: CreateCertificateAuthorityResponseSchema,
})

export const postXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ACMPrivateCA.CreateCertificateAuthorityAuditReport'),
    }),
    json: CreateCertificateAuthorityAuditReportRequestSchema,
    response: CreateCertificateAuthorityAuditReportResponseSchema,
  },
)

export const postXAmzTargetACMPrivateCACreatePermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.CreatePermission'),
  }),
  json: CreatePermissionRequestSchema,
})

export const postXAmzTargetACMPrivateCADeleteCertificateAuthorityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.DeleteCertificateAuthority'),
  }),
  json: DeleteCertificateAuthorityRequestSchema,
})

export const postXAmzTargetACMPrivateCADeletePermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.DeletePermission'),
  }),
  json: DeletePermissionRequestSchema,
})

export const postXAmzTargetACMPrivateCADeletePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.DeletePolicy'),
  }),
  json: DeletePolicyRequestSchema,
})

export const postXAmzTargetACMPrivateCADescribeCertificateAuthorityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.DescribeCertificateAuthority'),
  }),
  json: DescribeCertificateAuthorityRequestSchema,
  response: DescribeCertificateAuthorityResponseSchema,
})

export const postXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ACMPrivateCA.DescribeCertificateAuthorityAuditReport'),
    }),
    json: DescribeCertificateAuthorityAuditReportRequestSchema,
    response: DescribeCertificateAuthorityAuditReportResponseSchema,
  })

export const postXAmzTargetACMPrivateCAGetCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.GetCertificate'),
  }),
  json: GetCertificateRequestSchema,
  response: GetCertificateResponseSchema,
})

export const postXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.GetCertificateAuthorityCertificate'),
  }),
  json: GetCertificateAuthorityCertificateRequestSchema,
  response: GetCertificateAuthorityCertificateResponseSchema,
})

export const postXAmzTargetACMPrivateCAGetCertificateAuthorityCsrHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.GetCertificateAuthorityCsr'),
  }),
  json: GetCertificateAuthorityCsrRequestSchema,
  response: GetCertificateAuthorityCsrResponseSchema,
})

export const postXAmzTargetACMPrivateCAGetPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.GetPolicy'),
  }),
  json: GetPolicyRequestSchema,
  response: GetPolicyResponseSchema,
})

export const postXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ACMPrivateCA.ImportCertificateAuthorityCertificate'),
    }),
    json: ImportCertificateAuthorityCertificateRequestSchema,
  },
)

export const postXAmzTargetACMPrivateCAIssueCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.IssueCertificate'),
  }),
  json: IssueCertificateRequestSchema,
  response: IssueCertificateResponseSchema,
})

export const postXAmzTargetACMPrivateCAListCertificateAuthoritiesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.ListCertificateAuthorities'),
  }),
  json: ListCertificateAuthoritiesRequestSchema,
  response: ListCertificateAuthoritiesResponseSchema,
})

export const postXAmzTargetACMPrivateCAListPermissionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.ListPermissions'),
  }),
  json: ListPermissionsRequestSchema,
  response: ListPermissionsResponseSchema,
})

export const postXAmzTargetACMPrivateCAListTagsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.ListTags'),
  }),
  json: ListTagsRequestSchema,
  response: ListTagsResponseSchema,
})

export const postXAmzTargetACMPrivateCAPutPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.PutPolicy'),
  }),
  json: PutPolicyRequestSchema,
})

export const postXAmzTargetACMPrivateCARestoreCertificateAuthorityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.RestoreCertificateAuthority'),
  }),
  json: RestoreCertificateAuthorityRequestSchema,
})

export const postXAmzTargetACMPrivateCARevokeCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.RevokeCertificate'),
  }),
  json: RevokeCertificateRequestSchema,
})

export const postXAmzTargetACMPrivateCATagCertificateAuthorityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.TagCertificateAuthority'),
  }),
  json: TagCertificateAuthorityRequestSchema,
})

export const postXAmzTargetACMPrivateCAUntagCertificateAuthorityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.UntagCertificateAuthority'),
  }),
  json: UntagCertificateAuthorityRequestSchema,
})

export const postXAmzTargetACMPrivateCAUpdateCertificateAuthorityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('ACMPrivateCA.UpdateCertificateAuthority'),
  }),
  json: UpdateCertificateAuthorityRequestSchema,
})
