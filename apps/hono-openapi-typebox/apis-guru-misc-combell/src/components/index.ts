import { Type, type Static } from 'typebox'

export const AccountSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The id of the account' })),
    identifier: Type.Optional(Type.String({ description: 'Identifier for the account' })),
    servicepack_id: Type.Optional(
      Type.Integer({ description: 'The servicepack id that defines the account.' }),
    ),
  },
  { ref: 'Account', additionalProperties: false },
)

export type Account = Static<typeof AccountSchema>

export const AddonSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The id of the addon' })),
    name: Type.Optional(Type.String({ description: 'The name of the addon' })),
  },
  { ref: 'Addon', additionalProperties: false, description: 'Addon information' },
)

export type Addon = Static<typeof AddonSchema>

export const ServicepackSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The id of the service pack' })),
    name: Type.Optional(Type.String({ description: 'The name of the service pack' })),
  },
  { ref: 'Servicepack', additionalProperties: false, description: 'Servicepack information.' },
)

export type Servicepack = Static<typeof ServicepackSchema>

export const AccountDetailSchema = Type.Object(
  {
    addons: Type.Optional(
      Type.Array(AddonSchema, { description: 'A list of addons applied to the account.' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The id of the account' })),
    identifier: Type.Optional(Type.String({ description: 'Identifier for the account' })),
    servicepack: Type.Optional(ServicepackSchema),
  },
  {
    ref: 'AccountDetail',
    additionalProperties: false,
    description: 'A detailed representation of an account.',
  },
)

export type AccountDetail = Static<typeof AccountDetailSchema>

export const AddHostHeaderRequestSchema = Type.Object(
  {
    domain_name: Type.Optional(
      Type.String({ description: 'Host header domain name (e.g. alias.be or alias.site.be).' }),
    ),
  },
  { ref: 'AddHostHeaderRequest', additionalProperties: false },
)

export type AddHostHeaderRequest = Static<typeof AddHostHeaderRequestSchema>

export const AddSshKeyRequestSchema = Type.Object(
  { public_key: Type.Optional(Type.String({ description: 'Public key' })) },
  { ref: 'AddSshKeyRequest', additionalProperties: false },
)

export type AddSshKeyRequest = Static<typeof AddSshKeyRequestSchema>

export const AddSubsiteRequestSchema = Type.Object(
  {
    domain_name: Type.Optional(
      Type.String({ description: 'Subsite domain name (e.g. alias.be or subsite.site.be).' }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
      }),
    ),
  },
  { ref: 'AddSubsiteRequest', additionalProperties: false },
)

export type AddSubsiteRequest = Static<typeof AddSubsiteRequestSchema>

export const AdditionalValidationAttributeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Additional validation attribute field name.' }),
    ),
    value: Type.Optional(
      Type.String({ description: 'Additional validation attribute field value.' }),
    ),
  },
  { ref: 'AdditionalValidationAttribute', additionalProperties: false },
)

export type AdditionalValidationAttribute = Static<typeof AdditionalValidationAttributeSchema>

export const AliasSchema = Type.Object(
  {
    destinations: Type.Optional(
      Type.Array(Type.String(), { description: 'The alias destination e-mail addresses' }),
    ),
    email_address: Type.Optional(Type.String({ description: 'The alias e-mail address' })),
  },
  { ref: 'Alias', additionalProperties: false },
)

export type Alias = Static<typeof AliasSchema>

export const AntiSpamTypesSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('advanced'), Type.Literal('basic')],
  { ref: 'AntiSpamTypes', description: 'Types of anti-spam scanning' },
)

export type AntiSpamTypes = Static<typeof AntiSpamTypesSchema>

export const AntiSpamSchema = Type.Object(
  {
    allowed_types: Type.Optional(
      Type.Array(AntiSpamTypesSchema, {
        description: 'Allowed types of anti-spam scanning for this mail zone',
      }),
    ),
    type: Type.Optional(AntiSpamTypesSchema),
  },
  { ref: 'AntiSpam', additionalProperties: false },
)

export type AntiSpam = Static<typeof AntiSpamSchema>

export const ApplicationPoolSchema = Type.Object(
  {
    installed_net_core_runtimes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The installed .NET Core runtimes for the hosting account.',
      }),
    ),
    pipeline_mode: Type.Optional(
      Type.String({ description: 'The active pipeline mode for the hosting account.' }),
    ),
    runtime: Type.Optional(
      Type.String({ description: 'The active runtime for the hosting account.' }),
    ),
  },
  {
    ref: 'ApplicationPool',
    additionalProperties: false,
    description: 'The application pool for the hosting account.',
  },
)

export type ApplicationPool = Static<typeof ApplicationPoolSchema>

export const AssetTypeSchema = Type.Union(
  [
    Type.Literal('domain'),
    Type.Literal('linux_hosting'),
    Type.Literal('mysql'),
    Type.Literal('dns'),
    Type.Literal('mailbox'),
    Type.Literal('windows_hosting'),
  ],
  { ref: 'AssetType', description: 'Asset types' },
)

export type AssetType = Static<typeof AssetTypeSchema>

export const AutoForwardSchema = Type.Object(
  {
    copy_to_myself: Type.Optional(Type.Boolean({ description: 'Copy to myself' })),
    email_addresses: Type.Optional(
      Type.Array(Type.String(), { description: 'E-mail addresses to which e-mails are forwarded' }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Enabled' })),
  },
  { ref: 'AutoForward', additionalProperties: false },
)

export type AutoForward = Static<typeof AutoForwardSchema>

export const AutoRedirectConfigSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enabled' })) },
  { ref: 'AutoRedirectConfig', additionalProperties: false },
)

export type AutoRedirectConfig = Static<typeof AutoRedirectConfigSchema>

export const AutoReplySchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Enabled' })),
    message: Type.Optional(Type.String({ description: 'Message' })),
    subject: Type.Optional(Type.String({ description: 'Subject' })),
  },
  { ref: 'AutoReply', additionalProperties: false },
)

export type AutoReply = Static<typeof AutoReplySchema>

export const ValidationErrorMessageSchema = Type.Object(
  { error_code: Type.Optional(Type.String()), error_text: Type.Optional(Type.String()) },
  { ref: 'ValidationErrorMessage', additionalProperties: false },
)

export type ValidationErrorMessage = Static<typeof ValidationErrorMessageSchema>

export const BadRequestResponseSchema = Type.Object(
  {
    validation_errors: Type.Optional(
      Type.Array(ValidationErrorMessageSchema, {
        description: 'A list of validation errors that occurred when processing the request.',
      }),
    ),
  },
  { ref: 'BadRequestResponse', additionalProperties: false },
)

export type BadRequestResponse = Static<typeof BadRequestResponseSchema>

export const CatchAllSchema = Type.Object(
  {
    email_addresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'E-mail addresses to which all e-mails are sent to inexistent mailboxes or aliases',
      }),
    ),
  },
  { ref: 'CatchAll', additionalProperties: false },
)

export type CatchAll = Static<typeof CatchAllSchema>

export const CompletionEstimationSchema = Type.Object(
  {
    estimate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The estimated time when the job should be finished.<br />\r\nUnexpected delays can always occur.<br />\r\nThe value is subject to change during the provisioning.',
      }),
    ),
  },
  { ref: 'CompletionEstimation', additionalProperties: false },
)

export type CompletionEstimation = Static<typeof CompletionEstimationSchema>

export const CreateAccountSchema = Type.Object(
  {
    ftp_password: Type.Optional(
      Type.String({
        description:
          'Ftp password for the account.<br />\r\nApplies only if the servicepack contains hosting.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
    identifier: Type.Optional(
      Type.String({
        description:
          'An identifier for the account.<br />\r\nShould be a domain name for hosting accounts.',
      }),
    ),
    servicepack_id: Type.Optional(
      Type.Integer({ description: 'The servicepack id that defines the account.' }),
    ),
  },
  { ref: 'CreateAccount', additionalProperties: false },
)

export type CreateAccount = Static<typeof CreateAccountSchema>

export const CreateAliasRequestSchema = Type.Object(
  {
    destinations: Type.Optional(
      Type.Array(Type.String(), { description: 'The alias destination e-mail addresses' }),
    ),
    email_address: Type.Optional(Type.String({ description: 'The alias e-mail' })),
  },
  { ref: 'CreateAliasRequest', additionalProperties: false },
)

export type CreateAliasRequest = Static<typeof CreateAliasRequestSchema>

export const CreateCatchAllRequestSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.String({
        description:
          'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
      }),
    ),
  },
  { ref: 'CreateCatchAllRequest', additionalProperties: false },
)

export type CreateCatchAllRequest = Static<typeof CreateCatchAllRequestSchema>

export const CreateMailboxRequestSchema = Type.Object(
  {
    account_id: Type.Optional(Type.Integer({ description: 'Mail zone account id' })),
    email_address: Type.Optional(Type.String({ description: 'E-mail address' })),
    password: Type.Optional(
      Type.String({
        description:
          'The password for the mailbox.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { ref: 'CreateMailboxRequest', additionalProperties: false },
)

export type CreateMailboxRequest = Static<typeof CreateMailboxRequestSchema>

export const CreateMySqlDatabaseSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Integer({ description: 'The id of the account on which to create the database.' }),
    ),
    database_name: Type.Optional(
      Type.String({
        description:
          'The name for the database. This will be prefixed during provisioning.\r\nThe provided name during creation will be different from the provisioned database name.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { ref: 'CreateMySqlDatabase', additionalProperties: false },
)

export type CreateMySqlDatabase = Static<typeof CreateMySqlDatabaseSchema>

export const CreateMySqlUserSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { ref: 'CreateMySqlUser', additionalProperties: false },
)

export type CreateMySqlUser = Static<typeof CreateMySqlUserSchema>

export const CreateSmtpDomainRequestSchema = Type.Object(
  { hostname: Type.Optional(Type.String({ description: 'The smtp domain name' })) },
  { ref: 'CreateSmtpDomainRequest', additionalProperties: false },
)

export type CreateSmtpDomainRequest = Static<typeof CreateSmtpDomainRequestSchema>

export const SslCertificateTypeSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('multi_domain'), Type.Literal('wildcard')],
  {
    ref: 'SslCertificateType',
    description:
      'The type of the certificate:\r\n<ul><li>Standard: Certificate for a single domain.</li><li>Multi domain: Certificate for multiple (sub)domains belonging to the same owner.</li><li>Wildcard: Certificate for all the subdomains.</li></ul>',
  },
)

export type SslCertificateType = Static<typeof SslCertificateTypeSchema>

export const SslCertificateValidationLevelSchema = Type.Union(
  [
    Type.Literal('domain_validated'),
    Type.Literal('organization_validated'),
    Type.Literal('extended_validated'),
  ],
  {
    ref: 'SslCertificateValidationLevel',
    description:
      'The validation level of the certificate:\r\n<ul><li>Domain validated: Basic check of the identity of the owner of the domain name.</li><li>Organization validated: Company details are verified and integrated in the certificate.</li><li>Extended validated: A thorough verification of your domain name and company details.</li></ul>',
  },
)

export type SslCertificateValidationLevel = Static<typeof SslCertificateValidationLevelSchema>

export const CreateSslCertificateRequestSchema = Type.Object(
  {
    additional_validation_attributes: Type.Optional(
      Type.Array(AdditionalValidationAttributeSchema, {
        description:
          'List of additional validation attributes for the certificate when choosing organization or extended validation.\r\n<table><tr><th>Name</th><th>Info</th><th>Required</th></tr><tr><td>Firstname</td><td>Firstname of the technical contact</td><td>Yes</td></tr><tr><td>Lastname</td><td>Lastname of the technical contact</td><td>Yes</td></tr><tr><td>Phone</td><td>Phone of the technical contact</td><td>Yes</td></tr><tr><td>EmailAddress</td><td>Email address of the technical contact</td><td>Yes</td></tr><tr><td>Street</td><td>Address street of the organization</td><td>Yes</td></tr><tr><td>Number</td><td>Address house number of the organization</td><td>Yes</td></tr><tr><td>PostalCode</td><td>Address postal code of the organization</td><td>Yes</td></tr><tr><td>VatCountryCode</td><td>VAT country code of the organization, ISO 3166-1 alpha-2 country code</td><td>Yes</td></tr><tr><td>OrganizationNumber</td><td>Business number of the organization</td><td>No</td></tr></table>',
      }),
    ),
    certificate_type: Type.Optional(SslCertificateTypeSchema),
    csr: Type.Optional(
      Type.String({
        description:
          "The certificate signing request data.<br />\r\nThe certificate signing request subject should contain following attributes:<br /><table><tr><th>Name</th><th>Code</th><th>Format</th></tr><tr><td>CommonName</td><td>CN</td><td>Valid domain name, for example site.be, alias.site.be or *.site.be</td></tr><tr><td>Country</td><td>C</td><td>ISO 3166-1 alpha-2 country code</td></tr><tr><td>State</td><td>ST</td><td></td></tr><tr><td>Locality</td><td>L</td><td></td></tr><tr><td>Organization</td><td>O</td><td></td></tr><tr><td>EmailAddress</td><td>E</td><td>Valid email address</td></tr></table>\r\nThe certificate signing request should also contain all the additional aliases and domains (SAN's) for the certificate.",
      }),
    ),
    validation_level: Type.Optional(SslCertificateValidationLevelSchema),
  },
  { ref: 'CreateSslCertificateRequest', additionalProperties: false },
)

export type CreateSslCertificateRequest = Static<typeof CreateSslCertificateRequestSchema>

export const DnsRecordSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The id of the record\r\nThis value is ignored for creation of new records.',
      }),
    ),
    port: Type.Optional(
      Type.Integer({
        description:
          'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
        default: 10,
      }),
    ),
    protocol: Type.Optional(
      Type.String({
        description:
          'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
        default: 'TCP',
      }),
    ),
    record_name: Type.Optional(
      Type.String({
        description:
          "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
      }),
    ),
    ttl: Type.Optional(
      Type.Integer({
        description:
          'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
        default: 3600,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).',
      }),
    ),
    weight: Type.Optional(
      Type.Integer({
        description:
          'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
        default: 0,
      }),
    ),
  },
  { ref: 'DnsRecord', additionalProperties: false },
)

export type DnsRecord = Static<typeof DnsRecordSchema>

export const DomainSchema = Type.Object(
  {
    domain_name: Type.Optional(Type.String({ description: 'The domain name' })),
    expiration_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Expiration date of the domain' }),
    ),
    will_renew: Type.Optional(
      Type.Boolean({
        description:
          'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
      }),
    ),
  },
  { ref: 'Domain', additionalProperties: false },
)

export type Domain = Static<typeof DomainSchema>

export const NameServerSchema = Type.Object(
  {
    ip: Type.Optional(Type.String({ description: 'Nameserver ip' })),
    name: Type.Optional(Type.String({ description: 'Nameserver name' })),
  },
  { ref: 'NameServer', additionalProperties: false },
)

export type NameServer = Static<typeof NameServerSchema>

export const RegistrantSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'Address of the registrant.' })),
    city: Type.Optional(Type.String({ description: 'City of the registrant.' })),
    company_name: Type.Optional(
      Type.String({
        description:
          'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
      }),
    ),
    country_code: Type.Optional(
      Type.String({
        description: "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ...",
      }),
    ),
    email: Type.Optional(Type.String({ description: 'Email of the registrant.' })),
    enterprise_number: Type.Optional(
      Type.String({
        description: "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'",
      }),
    ),
    fax: Type.Optional(
      Type.String({ description: "Fax of the registrant.\r\nSyntax: '+32.123456789'" }),
    ),
    first_name: Type.Optional(Type.String({ description: 'First name of the registrant.' })),
    language_code: Type.Optional(
      Type.String({
        description: "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
      }),
    ),
    last_name: Type.Optional(Type.String({ description: 'Last name of the registrant.' })),
    phone: Type.Optional(
      Type.String({ description: "Phone of the registrant.<br />\r\nSyntax: '+32.123456789'" }),
    ),
    postal_code: Type.Optional(Type.String({ description: 'Postal code of the registrant.' })),
  },
  { ref: 'Registrant', additionalProperties: false },
)

export type Registrant = Static<typeof RegistrantSchema>

export const DomainDetailSchema = Type.Object(
  {
    can_toggle_renew: Type.Optional(
      Type.Boolean({ description: 'Indication if the domain renew state can be changed.' }),
    ),
    domain_name: Type.Optional(Type.String({ description: 'The domain name' })),
    expiration_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Expiration date of the domain' }),
    ),
    name_servers: Type.Optional(
      Type.Array(NameServerSchema, { description: 'Nameservers of the domain' }),
    ),
    registrant: Type.Optional(RegistrantSchema),
    will_renew: Type.Optional(
      Type.Boolean({
        description:
          'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
      }),
    ),
  },
  { ref: 'DomainDetail', additionalProperties: false },
)

export type DomainDetail = Static<typeof DomainDetailSchema>

export const EditDomainWillRenewRequestSchema = Type.Object(
  { will_renew: Type.Optional(Type.Boolean({ description: 'Indication of renewal.' })) },
  { ref: 'EditDomainWillRenewRequest', additionalProperties: false },
)

export type EditDomainWillRenewRequest = Static<typeof EditDomainWillRenewRequestSchema>

export const EditNameServersSchema = Type.Object(
  {
    domain_name: Type.Optional(Type.String({ description: 'The domain name to register.' })),
    name_servers: Type.Optional(
      Type.Array(Type.String(), { description: 'List of name servers.' }),
    ),
  },
  { ref: 'EditNameServers', additionalProperties: false },
)

export type EditNameServers = Static<typeof EditNameServersSchema>

export const ExtraFieldSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Registrant extra field name.' })),
    value: Type.Optional(Type.String({ description: 'Registrant extra field value.' })),
  },
  { ref: 'ExtraField', additionalProperties: false },
)

export type ExtraField = Static<typeof ExtraFieldSchema>

export const FtpConfigurationSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enable or disable FTP.' })) },
  { ref: 'FtpConfiguration', additionalProperties: false },
)

export type FtpConfiguration = Static<typeof FtpConfigurationSchema>

export const GzipConfigSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enabled' })) },
  { ref: 'GzipConfig', additionalProperties: false },
)

export type GzipConfig = Static<typeof GzipConfigSchema>

export const HostHeaderSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates if the host header is applied on the web server.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the host header.' })),
  },
  {
    ref: 'HostHeader',
    additionalProperties: false,
    description: 'A host header identifies a web domain.',
  },
)

export type HostHeader = Static<typeof HostHeaderSchema>

export const Http2ConfigurationSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enable or disable HTTP/2.' })) },
  { ref: 'Http2Configuration', additionalProperties: false },
)

export type Http2Configuration = Static<typeof Http2ConfigurationSchema>

export const LetsEncryptConfigSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enabled' })) },
  { ref: 'LetsEncryptConfig', additionalProperties: false },
)

export type LetsEncryptConfig = Static<typeof LetsEncryptConfigSchema>

export const LinuxHostingSchema = Type.Object(
  {
    domain_name: Type.Optional(
      Type.String({ description: 'Domain name for the Linux hosting account.' }),
    ),
    servicepack_id: Type.Optional(
      Type.Integer({ description: 'Id of Linux hosting service package.' }),
    ),
  },
  { ref: 'LinuxHosting', additionalProperties: false },
)

export type LinuxHosting = Static<typeof LinuxHostingSchema>

export const LinuxIpTypeSchema = Type.Union([Type.Literal('dedicated'), Type.Literal('shared')], {
  ref: 'LinuxIpType',
  description: 'Type of the hosting IP address (dedicated or shared)',
})

export type LinuxIpType = Static<typeof LinuxIpTypeSchema>

export const LinuxSiteSchema = Type.Object(
  {
    host_headers: Type.Optional(
      Type.Array(HostHeaderSchema, { description: 'Host headers for the website.' }),
    ),
    http2_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether http/2 protocol is enabled for the website.',
      }),
    ),
    https_redirect_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether automatic https redirection is enabled for the website.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the website.' })),
    path: Type.Optional(Type.String({ description: 'The path of the website.' })),
    ssl_enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether ssl is enabled for the website.' }),
    ),
  },
  { ref: 'LinuxSite', additionalProperties: false },
)

export type LinuxSite = Static<typeof LinuxSiteSchema>

export const LinuxHostingDetailSchema = Type.Object(
  {
    actual_size: Type.Optional(Type.Integer({ description: 'Used webspace size in MB' })),
    domain_name: Type.Optional(
      Type.String({ description: 'Domain name for the Linux hosting account.' }),
    ),
    ftp_enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether ftp is enabled for the hosting account.' }),
    ),
    ftp_username: Type.Optional(Type.String({ description: 'Ftp username' })),
    ip: Type.Optional(Type.String({ description: 'Linux hosting IP address' })),
    ip_type: Type.Optional(LinuxIpTypeSchema),
    max_size: Type.Optional(Type.Integer({ description: 'Maximum webspace size in MB' })),
    max_webspace_size: Type.Optional(
      Type.Integer({
        description: 'Maximum webspace size in MB<br />\r\nUse max_size instead.',
        deprecated: true,
      }),
    ),
    mysql_database_names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of mysql databases linked to the hosting account.<br />\r\nDetails of the database can be read using the mysql database detail.',
      }),
    ),
    php_version: Type.Optional(
      Type.String({ description: 'The active php version for the hosting account.' }),
    ),
    servicepack_id: Type.Optional(
      Type.Integer({ description: 'Id of Linux hosting service package.' }),
    ),
    sites: Type.Optional(
      Type.Array(LinuxSiteSchema, { description: 'A list of websites on the hosting account.' }),
    ),
    ssh_host: Type.Optional(Type.String({ description: 'Ssh host of the linux hosting account' })),
    ssh_username: Type.Optional(Type.String({ description: 'Ssh username' })),
    webspace_usage: Type.Optional(
      Type.Integer({
        description: 'Used webspace size in MB<br />\r\nUse actual_size instead.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'LinuxHostingDetail', additionalProperties: false },
)

export type LinuxHostingDetail = Static<typeof LinuxHostingDetailSchema>

export const MailZoneAccountSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Integer({ description: 'Mail zone account id, use this value to create a mailbox' }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Size of mailbox(es) in MB' })),
  },
  { ref: 'MailZoneAccount', additionalProperties: false },
)

export type MailZoneAccount = Static<typeof MailZoneAccountSchema>

export const SmtpDomainSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Enabled' })),
    hostname: Type.Optional(Type.String({ description: 'The smtp domain name' })),
  },
  { ref: 'SmtpDomain', additionalProperties: false },
)

export type SmtpDomain = Static<typeof SmtpDomainSchema>

export const MailZoneSchema = Type.Object(
  {
    aliases: Type.Optional(
      Type.Array(AliasSchema, {
        description:
          'List of aliases on the mail zone<br />\r\nAn alias is an e-mail address (alias) that automatically forwards received e-mails to another e-mail address (destination).',
      }),
    ),
    anti_spam: Type.Optional(AntiSpamSchema),
    available_accounts: Type.Optional(
      Type.Array(MailZoneAccountSchema, {
        description: 'List of mail zone accounts with their mailbox size.',
      }),
    ),
    catch_all: Type.Optional(CatchAllSchema),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the mail zone is enabled.' }),
    ),
    name: Type.Optional(Type.String()),
    smtp_domains: Type.Optional(
      Type.Array(SmtpDomainSchema, {
        description:
          'List of extra smtp domains on the mail zone<br />\r\nSMTP domain names allow you to link multiple domain names to a single e-mail address.<br />\r\nE-mails sent to an SMTP domain will be caught by the respective e-mail address on the main domain name.',
      }),
    ),
  },
  { ref: 'MailZone', additionalProperties: false },
)

export type MailZone = Static<typeof MailZoneSchema>

export const MailboxSchema = Type.Object(
  {
    actual_size: Type.Optional(Type.Integer({ description: 'Used size in MB' })),
    max_size: Type.Optional(Type.Integer({ description: 'Maximum size in MB' })),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Mailbox', additionalProperties: false },
)

export type Mailbox = Static<typeof MailboxSchema>

export const MailboxDetailSchema = Type.Object(
  {
    actual_size: Type.Optional(Type.Integer({ description: 'Used size in MB' })),
    auto_forward: Type.Optional(AutoForwardSchema),
    auto_reply: Type.Optional(AutoReplySchema),
    login: Type.Optional(Type.String({ description: 'Login to connect with the mailbox' })),
    max_size: Type.Optional(Type.Integer({ description: 'Maximum size in MB' })),
    name: Type.Optional(Type.String()),
  },
  { ref: 'MailboxDetail', additionalProperties: false },
)

export type MailboxDetail = Static<typeof MailboxDetailSchema>

export const MySqlDatabaseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.Integer({ description: 'The account id for the database.' })),
    actual_size: Type.Optional(
      Type.Integer({ description: 'The actual size in MB for the database.' }),
    ),
    hostname: Type.Optional(Type.String({ description: 'Hostname' })),
    max_size: Type.Optional(
      Type.Integer({ description: 'The maximim size in MB for the database.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Database name' })),
    user_count: Type.Optional(Type.Integer({ description: 'The number of users.' })),
  },
  { ref: 'MySqlDatabase', additionalProperties: false },
)

export type MySqlDatabase = Static<typeof MySqlDatabaseSchema>

export const UserRightsSchema = Type.Union(
  [Type.Literal('read_and_write'), Type.Literal('read_only')],
  { ref: 'UserRights', description: 'User rights' },
)

export type UserRights = Static<typeof UserRightsSchema>

export const MySqlUserSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'User status' })),
    name: Type.Optional(Type.String({ description: 'User name' })),
    rights: Type.Optional(UserRightsSchema),
  },
  { ref: 'MySqlUser', additionalProperties: false },
)

export type MySqlUser = Static<typeof MySqlUserSchema>

export const PhpVersionSchema = Type.Object(
  { version: Type.Optional(Type.String({ description: 'Php version' })) },
  { ref: 'PhpVersion', additionalProperties: false },
)

export type PhpVersion = Static<typeof PhpVersionSchema>

export const ProvisioningJobCompletionSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The id of the job.' })),
    resource_links: Type.Optional(
      Type.Array(Type.String(), { description: 'Links to the created resource(s).' }),
    ),
  },
  { ref: 'ProvisioningJobCompletion', additionalProperties: false },
)

export type ProvisioningJobCompletion = Static<typeof ProvisioningJobCompletionSchema>

export const ProvisioningJobStatusSchema = Type.Union(
  [
    Type.Literal('ongoing'),
    Type.Literal('cancelled'),
    Type.Literal('failed'),
    Type.Literal('finished'),
  ],
  { ref: 'ProvisioningJobStatus', description: 'Current job status' },
)

export type ProvisioningJobStatus = Static<typeof ProvisioningJobStatusSchema>

export const ProvisioningJobInfoSchema = Type.Object(
  {
    completion: Type.Optional(CompletionEstimationSchema),
    id: Type.Optional(Type.String({ description: 'The id of the job.' })),
    status: Type.Optional(ProvisioningJobStatusSchema),
  },
  { ref: 'ProvisioningJobInfo', additionalProperties: false },
)

export type ProvisioningJobInfo = Static<typeof ProvisioningJobInfoSchema>

export const RegistrantInputSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'Address of the registrant.' })),
    city: Type.Optional(Type.String({ description: 'City of the registrant.' })),
    company_name: Type.Optional(
      Type.String({
        description:
          'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
      }),
    ),
    country_code: Type.Optional(
      Type.String({
        description: "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ...",
      }),
    ),
    email: Type.Optional(Type.String({ description: 'Email of the registrant.' })),
    enterprise_number: Type.Optional(
      Type.String({
        description: "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'",
      }),
    ),
    extra_fields: Type.Optional(
      Type.Array(ExtraFieldSchema, {
        description:
          "List of registrant extra fields for the domain name.\r\n<table><tr><th>Extension</th><th>Registrant specifics</th><th>Required extra field(s)</th></tr><tr><td>.dk</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.fr</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.it</td><td>is an individual and has country code 'IT'</td><td>CodiceFiscal</td></tr><tr><td>.it</td><td>is an individual and has not country code 'IT'</td><td>PassportNumber</td></tr><tr><td>.nu</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.nu</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.se</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.se</td><td>is an individual</td><td>PassportNumber</td></tr></table>",
      }),
    ),
    fax: Type.Optional(
      Type.String({ description: "Fax of the registrant.\r\nSyntax: '+32.123456789'" }),
    ),
    first_name: Type.Optional(Type.String({ description: 'First name of the registrant.' })),
    language_code: Type.Optional(
      Type.String({
        description: "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
      }),
    ),
    last_name: Type.Optional(Type.String({ description: 'Last name of the registrant.' })),
    phone: Type.Optional(
      Type.String({ description: "Phone of the registrant.<br />\r\nSyntax: '+32.123456789'" }),
    ),
    postal_code: Type.Optional(Type.String({ description: 'Postal code of the registrant.' })),
  },
  { ref: 'RegistrantInput', additionalProperties: false },
)

export type RegistrantInput = Static<typeof RegistrantInputSchema>

export const RegisterDomainSchema = Type.Object(
  {
    domain_name: Type.Optional(
      Type.String({
        description:
          'The domain name to register.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
      }),
    ),
    name_servers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of name servers. When empty, the registation will be done on default name servers.',
      }),
    ),
    registrant: Type.Optional(RegistrantInputSchema),
  },
  { ref: 'RegisterDomain', additionalProperties: false },
)

export type RegisterDomain = Static<typeof RegisterDomainSchema>

export const ScheduledTaskSchema = Type.Object(
  {
    cron_expression: Type.Optional(
      Type.String({
        description:
          'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Enabled.' })),
    id: Type.Optional(
      Type.String({
        description:
          'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
      }),
    ),
    script_location: Type.Optional(
      Type.String({ description: 'Absolute path from this linux hosting to execute.' }),
    ),
  },
  { ref: 'ScheduledTask', additionalProperties: false },
)

export type ScheduledTask = Static<typeof ScheduledTaskSchema>

export const SiteBindingSchema = Type.Object(
  {
    cert_thumbprint: Type.Optional(
      Type.String({ description: 'The certificate thumbprint of the site binding.' }),
    ),
    host_name: Type.Optional(Type.String({ description: 'The host name of the site binding.' })),
    ip_address: Type.Optional(Type.String({ description: 'The IP address of the site binding.' })),
    port: Type.Optional(Type.Integer({ description: 'The port of the site binding.' })),
    protocol: Type.Optional(Type.String({ description: 'The protocol of the site binding.' })),
    ssl_enabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether ssl is enabled for the binding.' }),
    ),
  },
  {
    ref: 'SiteBinding',
    additionalProperties: false,
    description: 'A site binding identifies a web domain.',
  },
)

export type SiteBinding = Static<typeof SiteBindingSchema>

export const SshConfigurationSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enable or disable SSH.' })) },
  { ref: 'SshConfiguration', additionalProperties: false },
)

export type SshConfiguration = Static<typeof SshConfigurationSchema>

export const SshKeySchema = Type.Object(
  {
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
      }),
    ),
    public_key: Type.Optional(Type.String({ description: 'Public key' })),
  },
  { ref: 'SshKey', additionalProperties: false },
)

export type SshKey = Static<typeof SshKeySchema>

export const SshKeyDetailSchema = Type.Object(
  {
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
      }),
    ),
    linux_hostings: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of Linux hostings where SSH key is attached',
      }),
    ),
    public_key: Type.Optional(Type.String({ description: 'Public key' })),
  },
  { ref: 'SshKeyDetail', additionalProperties: false },
)

export type SshKeyDetail = Static<typeof SshKeyDetailSchema>

export const SslCertificateSchema = Type.Object(
  {
    common_name: Type.Optional(
      Type.String({ description: 'The common name (e.g. domain.com) of the certificate.' }),
    ),
    expires_after: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The exact time the certificate will expire.',
      }),
    ),
    sha1_fingerprint: Type.Optional(
      Type.String({
        description:
          'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
      }),
    ),
    type: Type.Optional(SslCertificateTypeSchema),
    validation_level: Type.Optional(SslCertificateValidationLevelSchema),
  },
  { ref: 'SslCertificate', additionalProperties: false },
)

export type SslCertificate = Static<typeof SslCertificateSchema>

export const SslSubjectAltNameTypeSchema = Type.Union([Type.Literal('dns'), Type.Literal('ip')], {
  ref: 'SslSubjectAltNameType',
  description: 'The type of the alt name:\r\n<ul><li>Dns</li><li>Ip</li></ul>',
})

export type SslSubjectAltNameType = Static<typeof SslSubjectAltNameTypeSchema>

export const SslSubjectAltNameSchema = Type.Object(
  {
    type: Type.Optional(SslSubjectAltNameTypeSchema),
    value: Type.Optional(Type.String({ description: 'The value of the alt name.' })),
  },
  { ref: 'SslSubjectAltName', additionalProperties: false },
)

export type SslSubjectAltName = Static<typeof SslSubjectAltNameSchema>

export const SslCertificateDetailSchema = Type.Object(
  {
    common_name: Type.Optional(
      Type.String({ description: 'The common name (e.g. domain.com) of the certificate.' }),
    ),
    expires_after: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The exact time the certificate will expire.',
      }),
    ),
    sha1_fingerprint: Type.Optional(
      Type.String({
        description:
          'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
      }),
    ),
    subject_alt_names: Type.Optional(
      Type.Array(SslSubjectAltNameSchema, {
        description: 'The list of all supported dns names in the certificate.',
      }),
    ),
    type: Type.Optional(SslCertificateTypeSchema),
    validation_level: Type.Optional(SslCertificateValidationLevelSchema),
  },
  { ref: 'SslCertificateDetail', additionalProperties: false },
)

export type SslCertificateDetail = Static<typeof SslCertificateDetailSchema>

export const SslCertificateFileFormatSchema = Type.Literal('pfx', {
  ref: 'SslCertificateFileFormat',
  description:
    'The file format of the returned file stream:\r\n<ul><li>PFX: Also known as PKCS #12, is a single, password protected certificate archive that contains the entire certificate chain plus the matching private key.</li></ul>',
})

export type SslCertificateFileFormat = Static<typeof SslCertificateFileFormatSchema>

export const SslCertificateVendorSchema = Type.Literal('sectigo', {
  ref: 'SslCertificateVendor',
  description: 'The vendor of the certificate.',
})

export type SslCertificateVendor = Static<typeof SslCertificateVendorSchema>

export const SslCertificateRequestSchema = Type.Object(
  {
    certificate_type: Type.Optional(SslCertificateTypeSchema),
    common_name: Type.Optional(
      Type.String({ description: 'The common name of the certificate request.' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The id of the certificate request.' })),
    order_code: Type.Optional(
      Type.String({ description: 'The order code of the certificate request.' }),
    ),
    validation_level: Type.Optional(SslCertificateValidationLevelSchema),
    vendor: Type.Optional(SslCertificateVendorSchema),
  },
  { ref: 'SslCertificateRequest', additionalProperties: false },
)

export type SslCertificateRequest = Static<typeof SslCertificateRequestSchema>

export const SslCertificateRequestValidationTypeSchema = Type.Union(
  [Type.Literal('dns'), Type.Literal('file'), Type.Literal('email')],
  {
    ref: 'SslCertificateRequestValidationType',
    description: 'The domain validation verification type.',
  },
)

export type SslCertificateRequestValidationType = Static<
  typeof SslCertificateRequestValidationTypeSchema
>

export const SslCertificateRequestValidationSchema = Type.Object(
  {
    auto_validated: Type.Optional(
      Type.Boolean({
        description:
          'Returns true if no user interaction is required and the domain validation will be verified automatic.',
      }),
    ),
    cname_validation_content: Type.Optional(
      Type.String({
        description:
          'The value-part (Point To) of the CNAME-record that must be created as part of domain verification.',
      }),
    ),
    cname_validation_name: Type.Optional(
      Type.String({
        description:
          'The host-part (Name) of the CNAME-record that must be created as part of domain verification.',
      }),
    ),
    dns_name: Type.Optional(Type.String({ description: 'A domain name of the certificate.' })),
    email_addresses: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of eligible domain verification email addresses.',
      }),
    ),
    file_validation_content: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The content your verification file must contain, consisting of three lines of plain-text.',
      }),
    ),
    file_validation_url_http: Type.Optional(
      Type.String({
        description:
          'The URL (http format) your verification file must be uploaded to as part of domain verification.',
      }),
    ),
    file_validation_url_https: Type.Optional(
      Type.String({
        description:
          'The URL (https format) your verification file must be uploaded to as part of domain verification.',
      }),
    ),
    type: Type.Optional(SslCertificateRequestValidationTypeSchema),
  },
  { ref: 'SslCertificateRequestValidation', additionalProperties: false },
)

export type SslCertificateRequestValidation = Static<typeof SslCertificateRequestValidationSchema>

export const SslCertificateRequestDetailSchema = Type.Object(
  {
    certificate_type: Type.Optional(SslCertificateTypeSchema),
    common_name: Type.Optional(
      Type.String({ description: 'The common name of the certificate request.' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The id of the certificate request.' })),
    order_code: Type.Optional(
      Type.String({ description: 'The order code of the certificate request.' }),
    ),
    subject_alt_names: Type.Optional(
      Type.Array(SslSubjectAltNameSchema, {
        description: 'The list of all supported domains in the certificate.',
      }),
    ),
    validation_level: Type.Optional(SslCertificateValidationLevelSchema),
    validations: Type.Optional(
      Type.Array(SslCertificateRequestValidationSchema, {
        description:
          'The list of dns names to be validated with the information related to domain verification.',
      }),
    ),
    vendor: Type.Optional(SslCertificateVendorSchema),
  },
  { ref: 'SslCertificateRequestDetail', additionalProperties: false },
)

export type SslCertificateRequestDetail = Static<typeof SslCertificateRequestDetailSchema>

export const TransferDomainSchema = Type.Object(
  {
    auth_code: Type.Optional(
      Type.String({ description: 'Authorization code which allows the transfer to execute.' }),
    ),
    domain_name: Type.Optional(
      Type.String({
        description:
          'The domain name to transfer.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
      }),
    ),
    name_servers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of name servers. When empty, the transfer will be done on default name servers.',
      }),
    ),
    registrant: Type.Optional(RegistrantInputSchema),
  },
  { ref: 'TransferDomain', additionalProperties: false },
)

export type TransferDomain = Static<typeof TransferDomainSchema>

export const UpdateAliasRequestSchema = Type.Object(
  {
    destinations: Type.Optional(
      Type.Array(Type.String(), { description: 'The alias destination e-mail addresses' }),
    ),
  },
  { ref: 'UpdateAliasRequest', additionalProperties: false },
)

export type UpdateAliasRequest = Static<typeof UpdateAliasRequestSchema>

export const UpdateAntiSpamRequestSchema = Type.Object(
  { type: Type.Optional(AntiSpamTypesSchema) },
  { ref: 'UpdateAntiSpamRequest', additionalProperties: false },
)

export type UpdateAntiSpamRequest = Static<typeof UpdateAntiSpamRequestSchema>

export const UpdateMailboxPasswordRequestSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { ref: 'UpdateMailboxPasswordRequest', additionalProperties: false },
)

export type UpdateMailboxPasswordRequest = Static<typeof UpdateMailboxPasswordRequestSchema>

export const UpdatePhpAPcuRequestSchema = Type.Object(
  {
    apcu_size: Type.Optional(Type.Integer({ description: 'The APcu size.' })),
    enabled: Type.Optional(Type.Boolean({ description: 'Enables or disables APC.' })),
  },
  { ref: 'UpdatePhpAPcuRequest', additionalProperties: false },
)

export type UpdatePhpAPcuRequest = Static<typeof UpdatePhpAPcuRequestSchema>

export const UpdatePhpMemoryLimitRequestSchema = Type.Object(
  { memory_limit: Type.Optional(Type.Integer({ description: 'The php memory limit' })) },
  { ref: 'UpdatePhpMemoryLimitRequest', additionalProperties: false },
)

export type UpdatePhpMemoryLimitRequest = Static<typeof UpdatePhpMemoryLimitRequestSchema>

export const UpdateSmtpDomainRequestSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enabled' })) },
  { ref: 'UpdateSmtpDomainRequest', additionalProperties: false },
)

export type UpdateSmtpDomainRequest = Static<typeof UpdateSmtpDomainRequestSchema>

export const UpdateUserPasswordRequestSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { ref: 'UpdateUserPasswordRequest', additionalProperties: false },
)

export type UpdateUserPasswordRequest = Static<typeof UpdateUserPasswordRequestSchema>

export const UpdateUserStatusRequestSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean({ description: 'Enabled' })) },
  { ref: 'UpdateUserStatusRequest', additionalProperties: false },
)

export type UpdateUserStatusRequest = Static<typeof UpdateUserStatusRequestSchema>

export const WindowsHostingSchema = Type.Object(
  {
    domain_name: Type.Optional(
      Type.String({ description: 'Domain name for the Windows hosting account.' }),
    ),
    servicepack_id: Type.Optional(
      Type.Integer({ description: 'Id of Windows hosting service package.' }),
    ),
  },
  { ref: 'WindowsHosting', additionalProperties: false },
)

export type WindowsHosting = Static<typeof WindowsHostingSchema>

export const WindowsIpTypeSchema = Type.Union([Type.Literal('dedicated'), Type.Literal('shared')], {
  ref: 'WindowsIpType',
  description: 'Type of the hosting IP address (dedicated or shared)',
})

export type WindowsIpType = Static<typeof WindowsIpTypeSchema>

export const WindowsSiteSchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(SiteBindingSchema, { description: 'The bindings for the website.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the website.' })),
    path: Type.Optional(Type.String({ description: 'The path of the website.' })),
  },
  { ref: 'WindowsSite', additionalProperties: false },
)

export type WindowsSite = Static<typeof WindowsSiteSchema>

export const WindowsHostingDetailSchema = Type.Object(
  {
    actual_size: Type.Optional(Type.Integer({ description: 'Used webspace size in MB' })),
    application_pool: Type.Optional(ApplicationPoolSchema),
    domain_name: Type.Optional(
      Type.String({ description: 'Domain name for the Windows hosting account.' }),
    ),
    ftp_username: Type.Optional(Type.String({ description: 'Ftp username' })),
    ip: Type.Optional(Type.String({ description: 'Windows hosting IP address' })),
    ip_type: Type.Optional(WindowsIpTypeSchema),
    max_size: Type.Optional(Type.Integer({ description: 'Maximum webspace size in MB' })),
    mssql_database_names: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of mssql databases linked to the hosting account.<br />',
      }),
    ),
    servicepack_id: Type.Optional(
      Type.Integer({ description: 'Id of Windows hosting service package.' }),
    ),
    sites: Type.Optional(
      Type.Array(WindowsSiteSchema, { description: 'A list of websites on the hosting account.' }),
    ),
  },
  { ref: 'WindowsHostingDetail', additionalProperties: false },
)

export type WindowsHostingDetail = Static<typeof WindowsHostingDetailSchema>
