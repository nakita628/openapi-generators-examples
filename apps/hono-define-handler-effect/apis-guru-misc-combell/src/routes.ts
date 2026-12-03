import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The id of the account' }),
    ),
    identifier: Schema.optionalKey(
      Schema.String.annotate({ description: 'Identifier for the account' }),
    ),
    servicepack_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The servicepack id that defines the account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'identifier', 'servicepack_id'].includes(key)),
  ),
)

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AddonSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The id of the addon' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the addon' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'Addon information' })

export type Addon = Schema.Schema.Type<typeof AddonSchema>

export const ServicepackSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The id of the service pack' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the service pack' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ description: 'Servicepack information.' })

export type Servicepack = Schema.Schema.Type<typeof ServicepackSchema>

export const AccountDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    addons: Schema.optionalKey(
      Schema.Array(AddonSchema).annotate({
        description: 'A list of addons applied to the account.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The id of the account' }),
    ),
    identifier: Schema.optionalKey(
      Schema.String.annotate({ description: 'Identifier for the account' }),
    ),
    servicepack: Schema.optionalKey(ServicepackSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['addons', 'id', 'identifier', 'servicepack'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A detailed representation of an account.' })

export type AccountDetail = Schema.Schema.Type<typeof AccountDetailSchema>

export const AddHostHeaderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    domain_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Host header domain name (e.g. alias.be or alias.site.be).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain_name'].includes(key))),
)

export type AddHostHeaderRequest = Schema.Schema.Type<typeof AddHostHeaderRequestSchema>

export const AddSshKeyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    public_key: Schema.optionalKey(Schema.String.annotate({ description: 'Public key' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['public_key'].includes(key))),
)

export type AddSshKeyRequest = Schema.Schema.Type<typeof AddSshKeyRequestSchema>

export const AddSubsiteRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    domain_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Subsite domain name (e.g. alias.be or subsite.site.be).',
      }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['domain_name', 'path'].includes(key)),
  ),
)

export type AddSubsiteRequest = Schema.Schema.Type<typeof AddSubsiteRequestSchema>

export const AdditionalValidationAttributeSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional validation attribute field name.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional validation attribute field value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'value'].includes(key))),
)

export type AdditionalValidationAttribute = Schema.Schema.Type<
  typeof AdditionalValidationAttributeSchema
>

export const AliasSchema = Schema.StructWithRest(
  Schema.Struct({
    destinations: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The alias destination e-mail addresses',
      }),
    ),
    email_address: Schema.optionalKey(
      Schema.String.annotate({ description: 'The alias e-mail address' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['destinations', 'email_address'].includes(key)),
  ),
)

export type Alias = Schema.Schema.Type<typeof AliasSchema>

export const AntiSpamTypesSchema = Schema.Literals(['none', 'advanced', 'basic']).annotate({
  description: 'Types of anti-spam scanning',
})

export type AntiSpamTypes = Schema.Schema.Type<typeof AntiSpamTypesSchema>

export const AntiSpamSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_types: Schema.optionalKey(
      Schema.Array(AntiSpamTypesSchema).annotate({
        description: 'Allowed types of anti-spam scanning for this mail zone',
      }),
    ),
    type: Schema.optionalKey(AntiSpamTypesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['allowed_types', 'type'].includes(key)),
  ),
)

export type AntiSpam = Schema.Schema.Type<typeof AntiSpamSchema>

export const ApplicationPoolSchema = Schema.StructWithRest(
  Schema.Struct({
    installed_net_core_runtimes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The installed .NET Core runtimes for the hosting account.',
      }),
    ),
    pipeline_mode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The active pipeline mode for the hosting account.' }),
    ),
    runtime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The active runtime for the hosting account.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['installed_net_core_runtimes', 'pipeline_mode', 'runtime'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The application pool for the hosting account.' })

export type ApplicationPool = Schema.Schema.Type<typeof ApplicationPoolSchema>

export const AssetTypeSchema = Schema.Literals([
  'domain',
  'linux_hosting',
  'mysql',
  'dns',
  'mailbox',
  'windows_hosting',
]).annotate({ description: 'Asset types' })

export type AssetType = Schema.Schema.Type<typeof AssetTypeSchema>

export const AutoForwardSchema = Schema.StructWithRest(
  Schema.Struct({
    copy_to_myself: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Copy to myself' })),
    email_addresses: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'E-mail addresses to which e-mails are forwarded',
      }),
    ),
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['copy_to_myself', 'email_addresses', 'enabled'].includes(key),
    ),
  ),
)

export type AutoForward = Schema.Schema.Type<typeof AutoForwardSchema>

export const AutoRedirectConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type AutoRedirectConfig = Schema.Schema.Type<typeof AutoRedirectConfigSchema>

export const AutoReplySchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
    message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
    subject: Schema.optionalKey(Schema.String.annotate({ description: 'Subject' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enabled', 'message', 'subject'].includes(key)),
  ),
)

export type AutoReply = Schema.Schema.Type<typeof AutoReplySchema>

export const ValidationErrorMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    error_code: Schema.optionalKey(Schema.String),
    error_text: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['error_code', 'error_text'].includes(key)),
  ),
)

export type ValidationErrorMessage = Schema.Schema.Type<typeof ValidationErrorMessageSchema>

export const BadRequestResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    validation_errors: Schema.optionalKey(
      Schema.Array(ValidationErrorMessageSchema).annotate({
        description: 'A list of validation errors that occurred when processing the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['validation_errors'].includes(key)),
  ),
)

export type BadRequestResponse = Schema.Schema.Type<typeof BadRequestResponseSchema>

export const CatchAllSchema = Schema.StructWithRest(
  Schema.Struct({
    email_addresses: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'E-mail addresses to which all e-mails are sent to inexistent mailboxes or aliases',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email_addresses'].includes(key)),
  ),
)

export type CatchAll = Schema.Schema.Type<typeof CatchAllSchema>

export const CompletionEstimationSchema = Schema.StructWithRest(
  Schema.Struct({
    estimate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The estimated time when the job should be finished.<br />\r\nUnexpected delays can always occur.<br />\r\nThe value is subject to change during the provisioning.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['estimate'].includes(key))))

export type CompletionEstimation = Schema.Schema.Type<typeof CompletionEstimationSchema>

export const CreateAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    ftp_password: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Ftp password for the account.<br />\r\nApplies only if the servicepack contains hosting.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
    identifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An identifier for the account.<br />\r\nShould be a domain name for hosting accounts.',
      }),
    ),
    servicepack_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The servicepack id that defines the account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['ftp_password', 'identifier', 'servicepack_id'].includes(key),
    ),
  ),
)

export type CreateAccount = Schema.Schema.Type<typeof CreateAccountSchema>

export const CreateAliasRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    destinations: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The alias destination e-mail addresses',
      }),
    ),
    email_address: Schema.optionalKey(Schema.String.annotate({ description: 'The alias e-mail' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['destinations', 'email_address'].includes(key)),
  ),
)

export type CreateAliasRequest = Schema.Schema.Type<typeof CreateAliasRequestSchema>

export const CreateCatchAllRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    email_address: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['email_address'].includes(key))),
)

export type CreateCatchAllRequest = Schema.Schema.Type<typeof CreateCatchAllRequestSchema>

export const CreateMailboxRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Mail zone account id' }),
    ),
    email_address: Schema.optionalKey(Schema.String.annotate({ description: 'E-mail address' })),
    password: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The password for the mailbox.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['account_id', 'email_address', 'password'].includes(key)),
  ),
)

export type CreateMailboxRequest = Schema.Schema.Type<typeof CreateMailboxRequestSchema>

export const CreateMySqlDatabaseSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The id of the account on which to create the database.',
      }),
    ),
    database_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name for the database. This will be prefixed during provisioning.\r\nThe provided name during creation will be different from the provisioned database name.',
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['account_id', 'database_name', 'password'].includes(key)),
  ),
)

export type CreateMySqlDatabase = Schema.Schema.Type<typeof CreateMySqlDatabaseSchema>

export const CreateMySqlUserSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'password'].includes(key)),
  ),
)

export type CreateMySqlUser = Schema.Schema.Type<typeof CreateMySqlUserSchema>

export const CreateSmtpDomainRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    hostname: Schema.optionalKey(Schema.String.annotate({ description: 'The smtp domain name' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['hostname'].includes(key))))

export type CreateSmtpDomainRequest = Schema.Schema.Type<typeof CreateSmtpDomainRequestSchema>

export const SslCertificateTypeSchema = Schema.Literals([
  'standard',
  'multi_domain',
  'wildcard',
]).annotate({
  description:
    'The type of the certificate:\r\n<ul><li>Standard: Certificate for a single domain.</li><li>Multi domain: Certificate for multiple (sub)domains belonging to the same owner.</li><li>Wildcard: Certificate for all the subdomains.</li></ul>',
})

export type SslCertificateType = Schema.Schema.Type<typeof SslCertificateTypeSchema>

export const SslCertificateValidationLevelSchema = Schema.Literals([
  'domain_validated',
  'organization_validated',
  'extended_validated',
]).annotate({
  description:
    'The validation level of the certificate:\r\n<ul><li>Domain validated: Basic check of the identity of the owner of the domain name.</li><li>Organization validated: Company details are verified and integrated in the certificate.</li><li>Extended validated: A thorough verification of your domain name and company details.</li></ul>',
})

export type SslCertificateValidationLevel = Schema.Schema.Type<
  typeof SslCertificateValidationLevelSchema
>

export const CreateSslCertificateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additional_validation_attributes: Schema.optionalKey(
      Schema.Array(AdditionalValidationAttributeSchema).annotate({
        description:
          'List of additional validation attributes for the certificate when choosing organization or extended validation.\r\n<table><tr><th>Name</th><th>Info</th><th>Required</th></tr><tr><td>Firstname</td><td>Firstname of the technical contact</td><td>Yes</td></tr><tr><td>Lastname</td><td>Lastname of the technical contact</td><td>Yes</td></tr><tr><td>Phone</td><td>Phone of the technical contact</td><td>Yes</td></tr><tr><td>EmailAddress</td><td>Email address of the technical contact</td><td>Yes</td></tr><tr><td>Street</td><td>Address street of the organization</td><td>Yes</td></tr><tr><td>Number</td><td>Address house number of the organization</td><td>Yes</td></tr><tr><td>PostalCode</td><td>Address postal code of the organization</td><td>Yes</td></tr><tr><td>VatCountryCode</td><td>VAT country code of the organization, ISO 3166-1 alpha-2 country code</td><td>Yes</td></tr><tr><td>OrganizationNumber</td><td>Business number of the organization</td><td>No</td></tr></table>',
      }),
    ),
    certificate_type: Schema.optionalKey(SslCertificateTypeSchema),
    csr: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The certificate signing request data.<br />\r\nThe certificate signing request subject should contain following attributes:<br /><table><tr><th>Name</th><th>Code</th><th>Format</th></tr><tr><td>CommonName</td><td>CN</td><td>Valid domain name, for example site.be, alias.site.be or *.site.be</td></tr><tr><td>Country</td><td>C</td><td>ISO 3166-1 alpha-2 country code</td></tr><tr><td>State</td><td>ST</td><td></td></tr><tr><td>Locality</td><td>L</td><td></td></tr><tr><td>Organization</td><td>O</td><td></td></tr><tr><td>EmailAddress</td><td>E</td><td>Valid email address</td></tr></table>\r\nThe certificate signing request should also contain all the additional aliases and domains (SAN's) for the certificate.",
      }),
    ),
    validation_level: Schema.optionalKey(SslCertificateValidationLevelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['additional_validation_attributes', 'certificate_type', 'csr', 'validation_level'].includes(
        key,
      ),
    ),
  ),
)

export type CreateSslCertificateRequest = Schema.Schema.Type<
  typeof CreateSslCertificateRequestSchema
>

export const DnsRecordSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id of the record\r\nThis value is ignored for creation of new records.',
      }),
    ),
    port: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
      }),
    ),
    priority: Schema.Number.check(Schema.isInt32())
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({
        description:
          'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
      }),
    protocol: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('TCP'))).annotate({
      description:
        'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
    }),
    record_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
      }),
    ),
    service: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
      }),
    ),
    target: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
      }),
    ),
    ttl: Schema.Number.check(Schema.isInt32())
      .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
      .annotate({
        description:
          'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
      }),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).',
      }),
    ),
    weight: Schema.Number.check(Schema.isInt32())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'content',
        'id',
        'port',
        'priority',
        'protocol',
        'record_name',
        'service',
        'target',
        'ttl',
        'type',
        'weight',
      ].includes(key),
    ),
  ),
)

export type DnsRecord = Schema.Schema.Type<typeof DnsRecordSchema>

export const DomainSchema = Schema.StructWithRest(
  Schema.Struct({
    domain_name: Schema.optionalKey(Schema.String.annotate({ description: 'The domain name' })),
    expiration_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Expiration date of the domain' }),
    ),
    will_renew: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['domain_name', 'expiration_date', 'will_renew'].includes(key),
    ),
  ),
)

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const NameServerSchema = Schema.StructWithRest(
  Schema.Struct({
    ip: Schema.optionalKey(Schema.String.annotate({ description: 'Nameserver ip' })),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Nameserver name' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['ip', 'name'].includes(key))),
)

export type NameServer = Schema.Schema.Type<typeof NameServerSchema>

export const RegistrantSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      Schema.String.annotate({ description: 'Address of the registrant.' }),
    ),
    city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the registrant.' })),
    company_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
      }),
    ),
    country_code: Schema.optionalKey(
      Schema.String.annotate({
        description: "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ...",
      }),
    ),
    email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of the registrant.' })),
    enterprise_number: Schema.optionalKey(
      Schema.String.annotate({
        description: "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'",
      }),
    ),
    fax: Schema.optionalKey(
      Schema.String.annotate({ description: "Fax of the registrant.\r\nSyntax: '+32.123456789'" }),
    ),
    first_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'First name of the registrant.' }),
    ),
    language_code: Schema.optionalKey(
      Schema.String.annotate({
        description: "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Last name of the registrant.' }),
    ),
    phone: Schema.optionalKey(
      Schema.String.annotate({
        description: "Phone of the registrant.<br />\r\nSyntax: '+32.123456789'",
      }),
    ),
    postal_code: Schema.optionalKey(
      Schema.String.annotate({ description: 'Postal code of the registrant.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'city',
        'company_name',
        'country_code',
        'email',
        'enterprise_number',
        'fax',
        'first_name',
        'language_code',
        'last_name',
        'phone',
        'postal_code',
      ].includes(key),
    ),
  ),
)

export type Registrant = Schema.Schema.Type<typeof RegistrantSchema>

export const DomainDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    can_toggle_renew: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indication if the domain renew state can be changed.',
      }),
    ),
    domain_name: Schema.optionalKey(Schema.String.annotate({ description: 'The domain name' })),
    expiration_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Expiration date of the domain' }),
    ),
    name_servers: Schema.optionalKey(
      Schema.Array(NameServerSchema).annotate({ description: 'Nameservers of the domain' }),
    ),
    registrant: Schema.optionalKey(RegistrantSchema),
    will_renew: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'can_toggle_renew',
        'domain_name',
        'expiration_date',
        'name_servers',
        'registrant',
        'will_renew',
      ].includes(key),
    ),
  ),
)

export type DomainDetail = Schema.Schema.Type<typeof DomainDetailSchema>

export const EditDomainWillRenewRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    will_renew: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indication of renewal.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['will_renew'].includes(key))),
)

export type EditDomainWillRenewRequest = Schema.Schema.Type<typeof EditDomainWillRenewRequestSchema>

export const EditNameServersSchema = Schema.StructWithRest(
  Schema.Struct({
    domain_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The domain name to register.' }),
    ),
    name_servers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of name servers.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['domain_name', 'name_servers'].includes(key)),
  ),
)

export type EditNameServers = Schema.Schema.Type<typeof EditNameServersSchema>

export const ExtraFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Registrant extra field name.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'Registrant extra field value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'value'].includes(key))),
)

export type ExtraField = Schema.Schema.Type<typeof ExtraFieldSchema>

export const FtpConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enable or disable FTP.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type FtpConfiguration = Schema.Schema.Type<typeof FtpConfigurationSchema>

export const GzipConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type GzipConfig = Schema.Schema.Type<typeof GzipConfigSchema>

export const HostHeaderSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if the host header is applied on the web server.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the host header.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'A host header identifies a web domain.' })

export type HostHeader = Schema.Schema.Type<typeof HostHeaderSchema>

export const Http2ConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enable or disable HTTP/2.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type Http2Configuration = Schema.Schema.Type<typeof Http2ConfigurationSchema>

export const LetsEncryptConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type LetsEncryptConfig = Schema.Schema.Type<typeof LetsEncryptConfigSchema>

export const LinuxHostingSchema = Schema.StructWithRest(
  Schema.Struct({
    domain_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Domain name for the Linux hosting account.' }),
    ),
    servicepack_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Id of Linux hosting service package.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['domain_name', 'servicepack_id'].includes(key)),
  ),
)

export type LinuxHosting = Schema.Schema.Type<typeof LinuxHostingSchema>

export const LinuxIpTypeSchema = Schema.Literals(['dedicated', 'shared']).annotate({
  description: 'Type of the hosting IP address (dedicated or shared)',
})

export type LinuxIpType = Schema.Schema.Type<typeof LinuxIpTypeSchema>

export const LinuxSiteSchema = Schema.StructWithRest(
  Schema.Struct({
    host_headers: Schema.optionalKey(
      Schema.Array(HostHeaderSchema).annotate({ description: 'Host headers for the website.' }),
    ),
    http2_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether http/2 protocol is enabled for the website.',
      }),
    ),
    https_redirect_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether automatic https redirection is enabled for the website.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the website.' })),
    path: Schema.optionalKey(Schema.String.annotate({ description: 'The path of the website.' })),
    ssl_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates whether ssl is enabled for the website.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'host_headers',
        'http2_enabled',
        'https_redirect_enabled',
        'name',
        'path',
        'ssl_enabled',
      ].includes(key),
    ),
  ),
)

export type LinuxSite = Schema.Schema.Type<typeof LinuxSiteSchema>

export const LinuxHostingDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    actual_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Used webspace size in MB' }),
    ),
    domain_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Domain name for the Linux hosting account.' }),
    ),
    ftp_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether ftp is enabled for the hosting account.',
      }),
    ),
    ftp_username: Schema.optionalKey(Schema.String.annotate({ description: 'Ftp username' })),
    ip: Schema.optionalKey(Schema.String.annotate({ description: 'Linux hosting IP address' })),
    ip_type: Schema.optionalKey(LinuxIpTypeSchema),
    max_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Maximum webspace size in MB',
      }),
    ),
    max_webspace_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Maximum webspace size in MB<br />\r\nUse max_size instead.',
        jsonSchemaDeprecated: true,
      }),
    ),
    mysql_database_names: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of mysql databases linked to the hosting account.<br />\r\nDetails of the database can be read using the mysql database detail.',
      }),
    ),
    php_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The active php version for the hosting account.' }),
    ),
    servicepack_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Id of Linux hosting service package.',
      }),
    ),
    sites: Schema.optionalKey(
      Schema.Array(LinuxSiteSchema).annotate({
        description: 'A list of websites on the hosting account.',
      }),
    ),
    ssh_host: Schema.optionalKey(
      Schema.String.annotate({ description: 'Ssh host of the linux hosting account' }),
    ),
    ssh_username: Schema.optionalKey(Schema.String.annotate({ description: 'Ssh username' })),
    webspace_usage: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Used webspace size in MB<br />\r\nUse actual_size instead.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'actual_size',
        'domain_name',
        'ftp_enabled',
        'ftp_username',
        'ip',
        'ip_type',
        'max_size',
        'max_webspace_size',
        'mysql_database_names',
        'php_version',
        'servicepack_id',
        'sites',
        'ssh_host',
        'ssh_username',
        'webspace_usage',
      ].includes(key),
    ),
  ),
)

export type LinuxHostingDetail = Schema.Schema.Type<typeof LinuxHostingDetailSchema>

export const MailZoneAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Mail zone account id, use this value to create a mailbox',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Size of mailbox(es) in MB' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['account_id', 'size'].includes(key)),
  ),
)

export type MailZoneAccount = Schema.Schema.Type<typeof MailZoneAccountSchema>

export const SmtpDomainSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
    hostname: Schema.optionalKey(Schema.String.annotate({ description: 'The smtp domain name' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enabled', 'hostname'].includes(key)),
  ),
)

export type SmtpDomain = Schema.Schema.Type<typeof SmtpDomainSchema>

export const MailZoneSchema = Schema.StructWithRest(
  Schema.Struct({
    aliases: Schema.optionalKey(
      Schema.Array(AliasSchema).annotate({
        description:
          'List of aliases on the mail zone<br />\r\nAn alias is an e-mail address (alias) that automatically forwards received e-mails to another e-mail address (destination).',
      }),
    ),
    anti_spam: Schema.optionalKey(AntiSpamSchema),
    available_accounts: Schema.optionalKey(
      Schema.Array(MailZoneAccountSchema).annotate({
        description: 'List of mail zone accounts with their mailbox size.',
      }),
    ),
    catch_all: Schema.optionalKey(CatchAllSchema),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates whether the mail zone is enabled.' }),
    ),
    name: Schema.optionalKey(Schema.String),
    smtp_domains: Schema.optionalKey(
      Schema.Array(SmtpDomainSchema).annotate({
        description:
          'List of extra smtp domains on the mail zone<br />\r\nSMTP domain names allow you to link multiple domain names to a single e-mail address.<br />\r\nE-mails sent to an SMTP domain will be caught by the respective e-mail address on the main domain name.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'aliases',
        'anti_spam',
        'available_accounts',
        'catch_all',
        'enabled',
        'name',
        'smtp_domains',
      ].includes(key),
    ),
  ),
)

export type MailZone = Schema.Schema.Type<typeof MailZoneSchema>

export const MailboxSchema = Schema.StructWithRest(
  Schema.Struct({
    actual_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Used size in MB' }),
    ),
    max_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum size in MB' }),
    ),
    name: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['actual_size', 'max_size', 'name'].includes(key)),
  ),
)

export type Mailbox = Schema.Schema.Type<typeof MailboxSchema>

export const MailboxDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    actual_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Used size in MB' }),
    ),
    auto_forward: Schema.optionalKey(AutoForwardSchema),
    auto_reply: Schema.optionalKey(AutoReplySchema),
    login: Schema.optionalKey(
      Schema.String.annotate({ description: 'Login to connect with the mailbox' }),
    ),
    max_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum size in MB' }),
    ),
    name: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['actual_size', 'auto_forward', 'auto_reply', 'login', 'max_size', 'name'].includes(key),
    ),
  ),
)

export type MailboxDetail = Schema.Schema.Type<typeof MailboxDetailSchema>

export const MySqlDatabaseSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The account id for the database.',
      }),
    ),
    actual_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The actual size in MB for the database.',
      }),
    ),
    hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Hostname' })),
    max_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximim size in MB for the database.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Database name' })),
    user_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The number of users.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['account_id', 'actual_size', 'hostname', 'max_size', 'name', 'user_count'].includes(key),
    ),
  ),
)

export type MySqlDatabase = Schema.Schema.Type<typeof MySqlDatabaseSchema>

export const UserRightsSchema = Schema.Literals(['read_and_write', 'read_only']).annotate({
  description: 'User rights',
})

export type UserRights = Schema.Schema.Type<typeof UserRightsSchema>

export const MySqlUserSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'User status' })),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'User name' })),
    rights: Schema.optionalKey(UserRightsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enabled', 'name', 'rights'].includes(key)),
  ),
)

export type MySqlUser = Schema.Schema.Type<typeof MySqlUserSchema>

export const PhpVersionSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(Schema.String.annotate({ description: 'Php version' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['version'].includes(key))))

export type PhpVersion = Schema.Schema.Type<typeof PhpVersionSchema>

export const ProvisioningJobCompletionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the job.' })),
    resource_links: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Links to the created resource(s).' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'resource_links'].includes(key)),
  ),
)

export type ProvisioningJobCompletion = Schema.Schema.Type<typeof ProvisioningJobCompletionSchema>

export const ProvisioningJobStatusSchema = Schema.Literals([
  'ongoing',
  'cancelled',
  'failed',
  'finished',
]).annotate({ description: 'Current job status' })

export type ProvisioningJobStatus = Schema.Schema.Type<typeof ProvisioningJobStatusSchema>

export const ProvisioningJobInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    completion: Schema.optionalKey(CompletionEstimationSchema),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the job.' })),
    status: Schema.optionalKey(ProvisioningJobStatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['completion', 'id', 'status'].includes(key)),
  ),
)

export type ProvisioningJobInfo = Schema.Schema.Type<typeof ProvisioningJobInfoSchema>

export const RegistrantInputSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      Schema.String.annotate({ description: 'Address of the registrant.' }),
    ),
    city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the registrant.' })),
    company_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
      }),
    ),
    country_code: Schema.optionalKey(
      Schema.String.annotate({
        description: "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ...",
      }),
    ),
    email: Schema.optionalKey(Schema.String.annotate({ description: 'Email of the registrant.' })),
    enterprise_number: Schema.optionalKey(
      Schema.String.annotate({
        description: "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'",
      }),
    ),
    extra_fields: Schema.optionalKey(
      Schema.Array(ExtraFieldSchema).annotate({
        description:
          "List of registrant extra fields for the domain name.\r\n<table><tr><th>Extension</th><th>Registrant specifics</th><th>Required extra field(s)</th></tr><tr><td>.dk</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.fr</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.it</td><td>is an individual and has country code 'IT'</td><td>CodiceFiscal</td></tr><tr><td>.it</td><td>is an individual and has not country code 'IT'</td><td>PassportNumber</td></tr><tr><td>.nu</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.nu</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.se</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.se</td><td>is an individual</td><td>PassportNumber</td></tr></table>",
      }),
    ),
    fax: Schema.optionalKey(
      Schema.String.annotate({ description: "Fax of the registrant.\r\nSyntax: '+32.123456789'" }),
    ),
    first_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'First name of the registrant.' }),
    ),
    language_code: Schema.optionalKey(
      Schema.String.annotate({
        description: "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Last name of the registrant.' }),
    ),
    phone: Schema.optionalKey(
      Schema.String.annotate({
        description: "Phone of the registrant.<br />\r\nSyntax: '+32.123456789'",
      }),
    ),
    postal_code: Schema.optionalKey(
      Schema.String.annotate({ description: 'Postal code of the registrant.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'city',
        'company_name',
        'country_code',
        'email',
        'enterprise_number',
        'extra_fields',
        'fax',
        'first_name',
        'language_code',
        'last_name',
        'phone',
        'postal_code',
      ].includes(key),
    ),
  ),
)

export type RegistrantInput = Schema.Schema.Type<typeof RegistrantInputSchema>

export const RegisterDomainSchema = Schema.StructWithRest(
  Schema.Struct({
    domain_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The domain name to register.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
      }),
    ),
    name_servers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of name servers. When empty, the registation will be done on default name servers.',
      }),
    ),
    registrant: Schema.optionalKey(RegistrantInputSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['domain_name', 'name_servers', 'registrant'].includes(key)),
  ),
)

export type RegisterDomain = Schema.Schema.Type<typeof RegisterDomainSchema>

export const ScheduledTaskSchema = Schema.StructWithRest(
  Schema.Struct({
    cron_expression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
      }),
    ),
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled.' })),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
      }),
    ),
    script_location: Schema.optionalKey(
      Schema.String.annotate({ description: 'Absolute path from this linux hosting to execute.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cron_expression', 'enabled', 'id', 'script_location'].includes(key),
    ),
  ),
)

export type ScheduledTask = Schema.Schema.Type<typeof ScheduledTaskSchema>

export const SiteBindingSchema = Schema.StructWithRest(
  Schema.Struct({
    cert_thumbprint: Schema.optionalKey(
      Schema.String.annotate({ description: 'The certificate thumbprint of the site binding.' }),
    ),
    host_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The host name of the site binding.' }),
    ),
    ip_address: Schema.optionalKey(
      Schema.String.annotate({ description: 'The IP address of the site binding.' }),
    ),
    port: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The port of the site binding.',
      }),
    ),
    protocol: Schema.optionalKey(
      Schema.String.annotate({ description: 'The protocol of the site binding.' }),
    ),
    ssl_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Indicates whether ssl is enabled for the binding.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cert_thumbprint', 'host_name', 'ip_address', 'port', 'protocol', 'ssl_enabled'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'A site binding identifies a web domain.' })

export type SiteBinding = Schema.Schema.Type<typeof SiteBindingSchema>

export const SshConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enable or disable SSH.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type SshConfiguration = Schema.Schema.Type<typeof SshConfigurationSchema>

export const SshKeySchema = Schema.StructWithRest(
  Schema.Struct({
    fingerprint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
      }),
    ),
    public_key: Schema.optionalKey(Schema.String.annotate({ description: 'Public key' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['fingerprint', 'public_key'].includes(key)),
  ),
)

export type SshKey = Schema.Schema.Type<typeof SshKeySchema>

export const SshKeyDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    fingerprint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
      }),
    ),
    linux_hostings: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of Linux hostings where SSH key is attached',
      }),
    ),
    public_key: Schema.optionalKey(Schema.String.annotate({ description: 'Public key' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['fingerprint', 'linux_hostings', 'public_key'].includes(key),
    ),
  ),
)

export type SshKeyDetail = Schema.Schema.Type<typeof SshKeyDetailSchema>

export const SslCertificateSchema = Schema.StructWithRest(
  Schema.Struct({
    common_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The common name (e.g. domain.com) of the certificate.',
      }),
    ),
    expires_after: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The exact time the certificate will expire.' }),
    ),
    sha1_fingerprint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
      }),
    ),
    type: Schema.optionalKey(SslCertificateTypeSchema),
    validation_level: Schema.optionalKey(SslCertificateValidationLevelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['common_name', 'expires_after', 'sha1_fingerprint', 'type', 'validation_level'].includes(
        key,
      ),
    ),
  ),
)

export type SslCertificate = Schema.Schema.Type<typeof SslCertificateSchema>

export const SslSubjectAltNameTypeSchema = Schema.Literals(['dns', 'ip']).annotate({
  description: 'The type of the alt name:\r\n<ul><li>Dns</li><li>Ip</li></ul>',
})

export type SslSubjectAltNameType = Schema.Schema.Type<typeof SslSubjectAltNameTypeSchema>

export const SslSubjectAltNameSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(SslSubjectAltNameTypeSchema),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the alt name.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'value'].includes(key))),
)

export type SslSubjectAltName = Schema.Schema.Type<typeof SslSubjectAltNameSchema>

export const SslCertificateDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    common_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The common name (e.g. domain.com) of the certificate.',
      }),
    ),
    expires_after: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The exact time the certificate will expire.' }),
    ),
    sha1_fingerprint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
      }),
    ),
    subject_alt_names: Schema.optionalKey(
      Schema.Array(SslSubjectAltNameSchema).annotate({
        description: 'The list of all supported dns names in the certificate.',
      }),
    ),
    type: Schema.optionalKey(SslCertificateTypeSchema),
    validation_level: Schema.optionalKey(SslCertificateValidationLevelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'common_name',
        'expires_after',
        'sha1_fingerprint',
        'subject_alt_names',
        'type',
        'validation_level',
      ].includes(key),
    ),
  ),
)

export type SslCertificateDetail = Schema.Schema.Type<typeof SslCertificateDetailSchema>

export const SslCertificateFileFormatSchema = Schema.Literal('pfx').annotate({
  description:
    'The file format of the returned file stream:\r\n<ul><li>PFX: Also known as PKCS #12, is a single, password protected certificate archive that contains the entire certificate chain plus the matching private key.</li></ul>',
})

export type SslCertificateFileFormat = Schema.Schema.Type<typeof SslCertificateFileFormatSchema>

export const SslCertificateVendorSchema = Schema.Literal('sectigo').annotate({
  description: 'The vendor of the certificate.',
})

export type SslCertificateVendor = Schema.Schema.Type<typeof SslCertificateVendorSchema>

export const SslCertificateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    certificate_type: Schema.optionalKey(SslCertificateTypeSchema),
    common_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The common name of the certificate request.' }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The id of the certificate request.',
      }),
    ),
    order_code: Schema.optionalKey(
      Schema.String.annotate({ description: 'The order code of the certificate request.' }),
    ),
    validation_level: Schema.optionalKey(SslCertificateValidationLevelSchema),
    vendor: Schema.optionalKey(SslCertificateVendorSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'certificate_type',
        'common_name',
        'id',
        'order_code',
        'validation_level',
        'vendor',
      ].includes(key),
    ),
  ),
)

export type SslCertificateRequest = Schema.Schema.Type<typeof SslCertificateRequestSchema>

export const SslCertificateRequestValidationTypeSchema = Schema.Literals([
  'dns',
  'file',
  'email',
]).annotate({ description: 'The domain validation verification type.' })

export type SslCertificateRequestValidationType = Schema.Schema.Type<
  typeof SslCertificateRequestValidationTypeSchema
>

export const SslCertificateRequestValidationSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_validated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Returns true if no user interaction is required and the domain validation will be verified automatic.',
      }),
    ),
    cname_validation_content: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The value-part (Point To) of the CNAME-record that must be created as part of domain verification.',
      }),
    ),
    cname_validation_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The host-part (Name) of the CNAME-record that must be created as part of domain verification.',
      }),
    ),
    dns_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'A domain name of the certificate.' }),
    ),
    email_addresses: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'An array of eligible domain verification email addresses.',
      }),
    ),
    file_validation_content: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The content your verification file must contain, consisting of three lines of plain-text.',
      }),
    ),
    file_validation_url_http: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL (http format) your verification file must be uploaded to as part of domain verification.',
      }),
    ),
    file_validation_url_https: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL (https format) your verification file must be uploaded to as part of domain verification.',
      }),
    ),
    type: Schema.optionalKey(SslCertificateRequestValidationTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'auto_validated',
        'cname_validation_content',
        'cname_validation_name',
        'dns_name',
        'email_addresses',
        'file_validation_content',
        'file_validation_url_http',
        'file_validation_url_https',
        'type',
      ].includes(key),
    ),
  ),
)

export type SslCertificateRequestValidation = Schema.Schema.Type<
  typeof SslCertificateRequestValidationSchema
>

export const SslCertificateRequestDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    certificate_type: Schema.optionalKey(SslCertificateTypeSchema),
    common_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The common name of the certificate request.' }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The id of the certificate request.',
      }),
    ),
    order_code: Schema.optionalKey(
      Schema.String.annotate({ description: 'The order code of the certificate request.' }),
    ),
    subject_alt_names: Schema.optionalKey(
      Schema.Array(SslSubjectAltNameSchema).annotate({
        description: 'The list of all supported domains in the certificate.',
      }),
    ),
    validation_level: Schema.optionalKey(SslCertificateValidationLevelSchema),
    validations: Schema.optionalKey(
      Schema.Array(SslCertificateRequestValidationSchema).annotate({
        description:
          'The list of dns names to be validated with the information related to domain verification.',
      }),
    ),
    vendor: Schema.optionalKey(SslCertificateVendorSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'certificate_type',
        'common_name',
        'id',
        'order_code',
        'subject_alt_names',
        'validation_level',
        'validations',
        'vendor',
      ].includes(key),
    ),
  ),
)

export type SslCertificateRequestDetail = Schema.Schema.Type<
  typeof SslCertificateRequestDetailSchema
>

export const TransferDomainSchema = Schema.StructWithRest(
  Schema.Struct({
    auth_code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Authorization code which allows the transfer to execute.',
      }),
    ),
    domain_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The domain name to transfer.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
      }),
    ),
    name_servers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of name servers. When empty, the transfer will be done on default name servers.',
      }),
    ),
    registrant: Schema.optionalKey(RegistrantInputSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['auth_code', 'domain_name', 'name_servers', 'registrant'].includes(key),
    ),
  ),
)

export type TransferDomain = Schema.Schema.Type<typeof TransferDomainSchema>

export const UpdateAliasRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    destinations: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The alias destination e-mail addresses',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['destinations'].includes(key))),
)

export type UpdateAliasRequest = Schema.Schema.Type<typeof UpdateAliasRequestSchema>

export const UpdateAntiSpamRequestSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.optionalKey(AntiSpamTypesSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))))

export type UpdateAntiSpamRequest = Schema.Schema.Type<typeof UpdateAntiSpamRequestSchema>

export const UpdateMailboxPasswordRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['password'].includes(key))))

export type UpdateMailboxPasswordRequest = Schema.Schema.Type<
  typeof UpdateMailboxPasswordRequestSchema
>

export const UpdatePhpAPcuRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    apcu_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The APcu size.' }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enables or disables APC.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['apcu_size', 'enabled'].includes(key)),
  ),
)

export type UpdatePhpAPcuRequest = Schema.Schema.Type<typeof UpdatePhpAPcuRequestSchema>

export const UpdatePhpMemoryLimitRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    memory_limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The php memory limit' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['memory_limit'].includes(key))),
)

export type UpdatePhpMemoryLimitRequest = Schema.Schema.Type<
  typeof UpdatePhpMemoryLimitRequestSchema
>

export const UpdateSmtpDomainRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type UpdateSmtpDomainRequest = Schema.Schema.Type<typeof UpdateSmtpDomainRequestSchema>

export const UpdateUserPasswordRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['password'].includes(key))))

export type UpdateUserPasswordRequest = Schema.Schema.Type<typeof UpdateUserPasswordRequestSchema>

export const UpdateUserStatusRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))

export type UpdateUserStatusRequest = Schema.Schema.Type<typeof UpdateUserStatusRequestSchema>

export const WindowsHostingSchema = Schema.StructWithRest(
  Schema.Struct({
    domain_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Domain name for the Windows hosting account.' }),
    ),
    servicepack_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Id of Windows hosting service package.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['domain_name', 'servicepack_id'].includes(key)),
  ),
)

export type WindowsHosting = Schema.Schema.Type<typeof WindowsHostingSchema>

export const WindowsIpTypeSchema = Schema.Literals(['dedicated', 'shared']).annotate({
  description: 'Type of the hosting IP address (dedicated or shared)',
})

export type WindowsIpType = Schema.Schema.Type<typeof WindowsIpTypeSchema>

export const WindowsSiteSchema = Schema.StructWithRest(
  Schema.Struct({
    bindings: Schema.optionalKey(
      Schema.Array(SiteBindingSchema).annotate({ description: 'The bindings for the website.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the website.' })),
    path: Schema.optionalKey(Schema.String.annotate({ description: 'The path of the website.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bindings', 'name', 'path'].includes(key)),
  ),
)

export type WindowsSite = Schema.Schema.Type<typeof WindowsSiteSchema>

export const WindowsHostingDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    actual_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Used webspace size in MB' }),
    ),
    application_pool: Schema.optionalKey(ApplicationPoolSchema),
    domain_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Domain name for the Windows hosting account.' }),
    ),
    ftp_username: Schema.optionalKey(Schema.String.annotate({ description: 'Ftp username' })),
    ip: Schema.optionalKey(Schema.String.annotate({ description: 'Windows hosting IP address' })),
    ip_type: Schema.optionalKey(WindowsIpTypeSchema),
    max_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Maximum webspace size in MB',
      }),
    ),
    mssql_database_names: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of mssql databases linked to the hosting account.<br />',
      }),
    ),
    servicepack_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Id of Windows hosting service package.',
      }),
    ),
    sites: Schema.optionalKey(
      Schema.Array(WindowsSiteSchema).annotate({
        description: 'A list of websites on the hosting account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'actual_size',
        'application_pool',
        'domain_name',
        'ftp_username',
        'ip',
        'ip_type',
        'max_size',
        'mssql_database_names',
        'servicepack_id',
        'sites',
      ].includes(key),
    ),
  ),
)

export type WindowsHostingDetail = Schema.Schema.Type<typeof WindowsHostingDetailSchema>

export const getAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'The number of items to skip in the resultset.' }),
      ),
      take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          }),
      ),
      asset_type: Schema.optionalKey(AssetTypeSchema),
      identifier: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Return only accounts, matching the specified identifier.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountSchema)),
})

export const postAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAccountSchema),
})

export const getAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'The id of the account.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountDetailSchema),
})

export const getDnsDomainNameRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'The domain name.' }),
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'The number of items to skip in the resultset.' }),
      ),
      take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          }),
      ),
      type: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters records matching the type. Most other filters only apply when this filter is specified.',
        }),
      ),
      record_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
        }),
      ),
      service: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters records for the service. This filter only applies to lookups of SRV records.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DnsRecordSchema)),
})

export const postDnsDomainNameRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name.' }) }),
  ),
  json: Schema.toStandardSchemaV1(DnsRecordSchema),
})

export const getDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, recordId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'The domain name.' }),
      record_id: Schema.String.annotate({ description: 'The id of the record.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DnsRecordSchema),
})

export const putDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, recordId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'The domain name.' }),
      record_id: Schema.String.annotate({ description: 'The id of the record.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DnsRecordSchema),
})

export const deleteDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, recordId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'The domain name.' }),
      record_id: Schema.String.annotate({ description: 'The id of the record.' }),
    }),
  ),
})

export const getDomainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'The number of items to skip in the resultset.' }),
      ),
      take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DomainSchema)),
})

export const postDomainsRegistrationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterDomainSchema),
})

export const postDomainsTransfersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransferDomainSchema),
})

export const getDomainsDomainNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name' }) }),
  ),
  response: Schema.toStandardSchemaV1(DomainDetailSchema),
})

export const putDomainsDomainNameNameserversHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name' }) }),
  ),
  json: Schema.toStandardSchemaV1(EditNameServersSchema),
})

export const putDomainsDomainNameRenewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name' }) }),
  ),
  json: Schema.toStandardSchemaV1(EditDomainWillRenewRequestSchema),
})

export const getLinuxhostingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'The number of items to skip in the resultset.' }),
      ),
      take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LinuxHostingSchema)),
})

export const getLinuxhostingsDomainNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'The Linux hosting domain name.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinuxHostingDetailSchema),
})

export const putLinuxhostingsDomainNameFtpConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(FtpConfigurationSchema),
})

export const putLinuxhostingsDomainNamePhpsettingsApcuHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePhpAPcuRequestSchema),
})

export const getLinuxhostingsDomainNamePhpsettingsAvailableversionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PhpVersionSchema)),
})

export const putLinuxhostingsDomainNamePhpsettingsMemorylimitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePhpMemoryLimitRequestSchema),
})

export const putLinuxhostingsDomainNamePhpsettingsVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PhpVersionSchema),
})

export const getLinuxhostingsDomainNameScheduledtasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScheduledTaskSchema)),
})

export const postLinuxhostingsDomainNameScheduledtasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ScheduledTaskSchema),
})

export const getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, scheduledTaskId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
      scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScheduledTaskSchema),
})

export const putLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, scheduledTaskId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
      scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ScheduledTaskSchema),
})

export const deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, scheduledTaskId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
      scheduled_task_id: Schema.String.annotate({ description: 'Id of the scheduled task.' }),
    }),
  ),
})

export const putLinuxhostingsDomainNameSettingsGzipcompressionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GzipConfigSchema),
})

export const postLinuxhostingsDomainNameSitesSiteNameHostheadersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, siteName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
      site_name: Schema.String.annotate({ description: 'Name of the site on the linux hosting.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddHostHeaderRequestSchema),
})

export const putLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, siteName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
      site_name: Schema.String.annotate({
        description:
          'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Http2ConfigurationSchema),
})

export const putLinuxhostingsDomainNameSshConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SshConfigurationSchema),
})

export const getLinuxhostingsDomainNameSshKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SshKeySchema)),
})

export const postLinuxhostingsDomainNameSshKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddSshKeyRequestSchema),
})

export const deleteLinuxhostingsDomainNameSshKeysFingerprintHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fingerprint: Schema.String.annotate({ description: 'Fingerprint of public key.' }),
      domainName: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
})

export const putLinuxhostingsDomainNameSslsettingsHostnameAutoredirectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hostname: Schema.String.annotate({ description: 'Specific hostname.' }),
      domainName: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AutoRedirectConfigSchema),
})

export const putLinuxhostingsDomainNameSslsettingsHostnameLetsencryptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hostname: Schema.String.annotate({ description: 'Specific hostname.' }),
      domainName: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(LetsEncryptConfigSchema),
})

export const postLinuxhostingsDomainNameSubsitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddSubsiteRequestSchema),
})

export const deleteLinuxhostingsDomainNameSubsitesSiteNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, siteName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Linux hosting domain name.' }),
      site_name: Schema.String.annotate({ description: 'Name of the site on the linux hosting.' }),
    }),
  ),
})

export const getMailboxesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Obligated domain name for getting mailboxes.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MailboxSchema)),
})

export const postMailboxesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateMailboxRequestSchema),
})

export const getMailboxesMailboxNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
  ),
  response: Schema.toStandardSchemaV1(MailboxDetailSchema),
})

export const deleteMailboxesMailboxNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
  ),
})

export const putMailboxesMailboxNameAutoforwardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
  ),
  json: Schema.toStandardSchemaV1(AutoForwardSchema),
})

export const putMailboxesMailboxNameAutoreplyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
  ),
  json: Schema.toStandardSchemaV1(AutoReplySchema),
})

export const putMailboxesMailboxNamePasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateMailboxPasswordRequestSchema),
})

export const getMailzonesDomainNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MailZoneSchema),
})

export const postMailzonesDomainNameAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateAliasRequestSchema),
})

export const putMailzonesDomainNameAliasesEmailAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, emailAddress: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
      email_address: Schema.String.annotate({ description: 'Alias e-mail address.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAliasRequestSchema),
})

export const deleteMailzonesDomainNameAliasesEmailAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, emailAddress: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
      email_address: Schema.String.annotate({ description: 'Alias e-mail address.' }),
    }),
  ),
})

export const putMailzonesDomainNameAntispamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAntiSpamRequestSchema),
})

export const postMailzonesDomainNameCatchallHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateCatchAllRequestSchema),
})

export const deleteMailzonesDomainNameCatchallEmailAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ domainName: Schema.String, emailAddress: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
      email_address: Schema.String.annotate({
        description:
          'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
      }),
    }),
  ),
})

export const postMailzonesDomainNameSmtpdomainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateSmtpDomainRequestSchema),
})

export const putMailzonesDomainNameSmtpdomainsHostnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hostname: Schema.String.annotate({ description: 'Smtp domain name.' }),
      domainName: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSmtpDomainRequestSchema),
})

export const deleteMailzonesDomainNameSmtpdomainsHostnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hostname: Schema.String.annotate({ description: 'Smtp domain name.' }),
      domainName: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'Mail zone domain name.' }),
    }),
  ),
})

export const getMysqldatabasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'The number of items to skip in the resultset.' }),
      ),
      take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MySqlDatabaseSchema)),
})

export const postMysqldatabasesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateMySqlDatabaseSchema),
})

export const getMysqldatabasesDatabaseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ database_name: Schema.String })),
  response: Schema.toStandardSchemaV1(MySqlDatabaseSchema),
})

export const deleteMysqldatabasesDatabaseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      database_name: Schema.String.annotate({ description: 'Name of the database.' }),
    }),
  ),
})

export const getMysqldatabasesDatabaseNameUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      database_name: Schema.String.annotate({ description: 'Name of the database.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MySqlUserSchema)),
})

export const postMysqldatabasesDatabaseNameUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      database_name: Schema.String.annotate({ description: 'Name of the database.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateMySqlUserSchema),
})

export const deleteMysqldatabasesDatabaseNameUsersUserNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseName: Schema.String, userName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      database_name: Schema.String.annotate({ description: 'Name of the database.' }),
      user_name: Schema.String.annotate({ description: 'Name of the user.' }),
    }),
  ),
})

export const putMysqldatabasesDatabaseNameUsersUserNamePasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseName: Schema.String, userName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      database_name: Schema.String.annotate({ description: 'Name of the database.' }),
      user_name: Schema.String.annotate({ description: 'Name of the user.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUserPasswordRequestSchema),
})

export const putMysqldatabasesDatabaseNameUsersUserNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseName: Schema.String, userName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      database_name: Schema.String.annotate({ description: 'Name of the database.' }),
      user_name: Schema.String.annotate({ description: 'Name of the user.' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUserStatusRequestSchema),
})

export const getProvisioningjobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ProvisioningJobInfoSchema, ProvisioningJobCompletionSchema]),
  ),
})

export const getServicepacksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ServicepackSchema)),
})

export const getSshHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'The number of items to skip in the resultset.' }),
      ),
      take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SshKeyDetailSchema)),
})

export const getSslcertificaterequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'The number of items to skip in the resultset.' }),
      ),
      take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SslCertificateRequestSchema)),
})

export const postSslcertificaterequestsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSslCertificateRequestSchema),
})

export const getSslcertificaterequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'The id of the certificate request.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SslCertificateRequestDetailSchema),
})

export const putSslcertificaterequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'The id of the certificate request.' }),
    }),
  ),
})

export const getSslcertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'The number of items to skip in the resultset.' }),
      ),
      take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SslCertificateSchema)),
})

export const getSslcertificatesSha1FingerprintHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sha1Fingerprint: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sha1_fingerprint: Schema.String.annotate({
        description: 'The SHA-1 fingerprint of the certificate.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SslCertificateDetailSchema),
})

export const getSslcertificatesSha1FingerprintDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sha1Fingerprint: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sha1_fingerprint: Schema.String.annotate({
        description: 'The SHA-1 fingerprint of the certificate.',
      }),
      file_format: SslCertificateFileFormatSchema,
      password: Schema.String.annotate({
        description: 'The password used to protect the certificate file.<br />',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getWindowshostingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'The number of items to skip in the resultset.' }),
      ),
      take: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WindowsHostingSchema)),
})

export const getWindowshostingsDomainNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain_name: Schema.String.annotate({ description: 'The Windows hosting domain name.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WindowsHostingDetailSchema),
})
