import { t } from 'elysia'

export const AccountSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the account',
      }),
    ),
    identifier: t.Optional(t.String({ description: 'Identifier for the account' })),
    servicepack_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The servicepack id that defines the account.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AddonSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the addon',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the addon' })),
  },
  { additionalProperties: false, description: 'Addon information' },
)

export const ServicepackSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the service pack',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the service pack' })),
  },
  { additionalProperties: false, description: 'Servicepack information.' },
)

export const AccountDetailSchema = t.Object(
  {
    addons: t.Optional(
      t.Array(AddonSchema, { description: 'A list of addons applied to the account.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the account',
      }),
    ),
    identifier: t.Optional(t.String({ description: 'Identifier for the account' })),
    servicepack: t.Optional(ServicepackSchema),
  },
  { additionalProperties: false, description: 'A detailed representation of an account.' },
)

export const AddHostHeaderRequestSchema = t.Object(
  {
    domain_name: t.Optional(
      t.String({ description: 'Host header domain name (e.g. alias.be or alias.site.be).' }),
    ),
  },
  { additionalProperties: false },
)

export const AddSshKeyRequestSchema = t.Object(
  { public_key: t.Optional(t.String({ description: 'Public key' })) },
  { additionalProperties: false },
)

export const AddSubsiteRequestSchema = t.Object(
  {
    domain_name: t.Optional(
      t.String({ description: 'Subsite domain name (e.g. alias.be or subsite.site.be).' }),
    ),
    path: t.Optional(
      t.String({
        description:
          'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalValidationAttributeSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Additional validation attribute field name.' })),
    value: t.Optional(t.String({ description: 'Additional validation attribute field value.' })),
  },
  { additionalProperties: false },
)

export const AliasSchema = t.Object(
  {
    destinations: t.Optional(
      t.Array(t.String(), { description: 'The alias destination e-mail addresses' }),
    ),
    email_address: t.Optional(t.String({ description: 'The alias e-mail address' })),
  },
  { additionalProperties: false },
)

export const AntiSpamTypesSchema = t.UnionEnum(['none', 'advanced', 'basic'], {
  description: 'Types of anti-spam scanning',
  default: undefined,
})

export const AntiSpamSchema = t.Object(
  {
    allowed_types: t.Optional(
      t.Array(AntiSpamTypesSchema, {
        description: 'Allowed types of anti-spam scanning for this mail zone',
      }),
    ),
    type: t.Optional(AntiSpamTypesSchema),
  },
  { additionalProperties: false },
)

export const ApplicationPoolSchema = t.Object(
  {
    installed_net_core_runtimes: t.Optional(
      t.Array(t.String(), {
        description: 'The installed .NET Core runtimes for the hosting account.',
      }),
    ),
    pipeline_mode: t.Optional(
      t.String({ description: 'The active pipeline mode for the hosting account.' }),
    ),
    runtime: t.Optional(t.String({ description: 'The active runtime for the hosting account.' })),
  },
  { additionalProperties: false, description: 'The application pool for the hosting account.' },
)

export const AssetTypeSchema = t.UnionEnum(
  ['domain', 'linux_hosting', 'mysql', 'dns', 'mailbox', 'windows_hosting'],
  { description: 'Asset types', default: undefined },
)

export const AutoForwardSchema = t.Object(
  {
    copy_to_myself: t.Optional(t.Boolean({ description: 'Copy to myself' })),
    email_addresses: t.Optional(
      t.Array(t.String(), { description: 'E-mail addresses to which e-mails are forwarded' }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Enabled' })),
  },
  { additionalProperties: false },
)

export const AutoRedirectConfigSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enabled' })) },
  { additionalProperties: false },
)

export const AutoReplySchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Enabled' })),
    message: t.Optional(t.String({ description: 'Message' })),
    subject: t.Optional(t.String({ description: 'Subject' })),
  },
  { additionalProperties: false },
)

export const ValidationErrorMessageSchema = t.Object(
  { error_code: t.Optional(t.String()), error_text: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const BadRequestResponseSchema = t.Object(
  {
    validation_errors: t.Optional(
      t.Array(ValidationErrorMessageSchema, {
        description: 'A list of validation errors that occurred when processing the request.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CatchAllSchema = t.Object(
  {
    email_addresses: t.Optional(
      t.Array(t.String(), {
        description:
          'E-mail addresses to which all e-mails are sent to inexistent mailboxes or aliases',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CompletionEstimationSchema = t.Object(
  {
    estimate: t.Optional(
      t.Date({
        description:
          'The estimated time when the job should be finished.<br />\r\nUnexpected delays can always occur.<br />\r\nThe value is subject to change during the provisioning.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateAccountSchema = t.Object(
  {
    ftp_password: t.Optional(
      t.String({
        description:
          'Ftp password for the account.<br />\r\nApplies only if the servicepack contains hosting.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
    identifier: t.Optional(
      t.String({
        description:
          'An identifier for the account.<br />\r\nShould be a domain name for hosting accounts.',
      }),
    ),
    servicepack_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The servicepack id that defines the account.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateAliasRequestSchema = t.Object(
  {
    destinations: t.Optional(
      t.Array(t.String(), { description: 'The alias destination e-mail addresses' }),
    ),
    email_address: t.Optional(t.String({ description: 'The alias e-mail' })),
  },
  { additionalProperties: false },
)

export const CreateCatchAllRequestSchema = t.Object(
  {
    email_address: t.Optional(
      t.String({
        description:
          'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateMailboxRequestSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Mail zone account id',
      }),
    ),
    email_address: t.Optional(t.String({ description: 'E-mail address' })),
    password: t.Optional(
      t.String({
        description:
          'The password for the mailbox.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateMySqlDatabaseSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the account on which to create the database.',
      }),
    ),
    database_name: t.Optional(
      t.String({
        description:
          'The name for the database. This will be prefixed during provisioning.\r\nThe provided name during creation will be different from the provisioned database name.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateMySqlUserSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateSmtpDomainRequestSchema = t.Object(
  { hostname: t.Optional(t.String({ description: 'The smtp domain name' })) },
  { additionalProperties: false },
)

export const SslCertificateTypeSchema = t.UnionEnum(['standard', 'multi_domain', 'wildcard'], {
  description:
    'The type of the certificate:\r\n<ul><li>Standard: Certificate for a single domain.</li><li>Multi domain: Certificate for multiple (sub)domains belonging to the same owner.</li><li>Wildcard: Certificate for all the subdomains.</li></ul>',
  default: undefined,
})

export const SslCertificateValidationLevelSchema = t.UnionEnum(
  ['domain_validated', 'organization_validated', 'extended_validated'],
  {
    description:
      'The validation level of the certificate:\r\n<ul><li>Domain validated: Basic check of the identity of the owner of the domain name.</li><li>Organization validated: Company details are verified and integrated in the certificate.</li><li>Extended validated: A thorough verification of your domain name and company details.</li></ul>',
    default: undefined,
  },
)

export const CreateSslCertificateRequestSchema = t.Object(
  {
    additional_validation_attributes: t.Optional(
      t.Array(AdditionalValidationAttributeSchema, {
        description:
          'List of additional validation attributes for the certificate when choosing organization or extended validation.\r\n<table><tr><th>Name</th><th>Info</th><th>Required</th></tr><tr><td>Firstname</td><td>Firstname of the technical contact</td><td>Yes</td></tr><tr><td>Lastname</td><td>Lastname of the technical contact</td><td>Yes</td></tr><tr><td>Phone</td><td>Phone of the technical contact</td><td>Yes</td></tr><tr><td>EmailAddress</td><td>Email address of the technical contact</td><td>Yes</td></tr><tr><td>Street</td><td>Address street of the organization</td><td>Yes</td></tr><tr><td>Number</td><td>Address house number of the organization</td><td>Yes</td></tr><tr><td>PostalCode</td><td>Address postal code of the organization</td><td>Yes</td></tr><tr><td>VatCountryCode</td><td>VAT country code of the organization, ISO 3166-1 alpha-2 country code</td><td>Yes</td></tr><tr><td>OrganizationNumber</td><td>Business number of the organization</td><td>No</td></tr></table>',
      }),
    ),
    certificate_type: t.Optional(SslCertificateTypeSchema),
    csr: t.Optional(
      t.String({
        description:
          "The certificate signing request data.<br />\r\nThe certificate signing request subject should contain following attributes:<br /><table><tr><th>Name</th><th>Code</th><th>Format</th></tr><tr><td>CommonName</td><td>CN</td><td>Valid domain name, for example site.be, alias.site.be or *.site.be</td></tr><tr><td>Country</td><td>C</td><td>ISO 3166-1 alpha-2 country code</td></tr><tr><td>State</td><td>ST</td><td></td></tr><tr><td>Locality</td><td>L</td><td></td></tr><tr><td>Organization</td><td>O</td><td></td></tr><tr><td>EmailAddress</td><td>E</td><td>Valid email address</td></tr></table>\r\nThe certificate signing request should also contain all the additional aliases and domains (SAN's) for the certificate.",
      }),
    ),
    validation_level: t.Optional(SslCertificateValidationLevelSchema),
  },
  { additionalProperties: false },
)

export const DnsRecordSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        description:
          'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'The id of the record\r\nThis value is ignored for creation of new records.',
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
        default: 10,
      }),
    ),
    protocol: t.Optional(
      t.String({
        description:
          'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
        default: 'TCP',
      }),
    ),
    record_name: t.Optional(
      t.String({
        description:
          "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
      }),
    ),
    target: t.Optional(
      t.String({
        description:
          'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
      }),
    ),
    ttl: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
        default: 3600,
      }),
    ),
    type: t.Optional(
      t.String({
        description: 'The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).',
      }),
    ),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
        default: 0,
      }),
    ),
  },
  { additionalProperties: false },
)

export const DomainSchema = t.Object(
  {
    domain_name: t.Optional(t.String({ description: 'The domain name' })),
    expiration_date: t.Optional(t.Date({ description: 'Expiration date of the domain' })),
    will_renew: t.Optional(
      t.Boolean({
        description:
          'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NameServerSchema = t.Object(
  {
    ip: t.Optional(t.String({ description: 'Nameserver ip' })),
    name: t.Optional(t.String({ description: 'Nameserver name' })),
  },
  { additionalProperties: false },
)

export const RegistrantSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'Address of the registrant.' })),
    city: t.Optional(t.String({ description: 'City of the registrant.' })),
    company_name: t.Optional(
      t.String({
        description:
          'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
      }),
    ),
    country_code: t.Optional(
      t.String({ description: "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ..." }),
    ),
    email: t.Optional(t.String({ description: 'Email of the registrant.' })),
    enterprise_number: t.Optional(
      t.String({
        description: "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'",
      }),
    ),
    fax: t.Optional(t.String({ description: "Fax of the registrant.\r\nSyntax: '+32.123456789'" })),
    first_name: t.Optional(t.String({ description: 'First name of the registrant.' })),
    language_code: t.Optional(
      t.String({
        description: "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
      }),
    ),
    last_name: t.Optional(t.String({ description: 'Last name of the registrant.' })),
    phone: t.Optional(
      t.String({ description: "Phone of the registrant.<br />\r\nSyntax: '+32.123456789'" }),
    ),
    postal_code: t.Optional(t.String({ description: 'Postal code of the registrant.' })),
  },
  { additionalProperties: false },
)

export const DomainDetailSchema = t.Object(
  {
    can_toggle_renew: t.Optional(
      t.Boolean({ description: 'Indication if the domain renew state can be changed.' }),
    ),
    domain_name: t.Optional(t.String({ description: 'The domain name' })),
    expiration_date: t.Optional(t.Date({ description: 'Expiration date of the domain' })),
    name_servers: t.Optional(
      t.Array(NameServerSchema, { description: 'Nameservers of the domain' }),
    ),
    registrant: t.Optional(RegistrantSchema),
    will_renew: t.Optional(
      t.Boolean({
        description:
          'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const EditDomainWillRenewRequestSchema = t.Object(
  { will_renew: t.Optional(t.Boolean({ description: 'Indication of renewal.' })) },
  { additionalProperties: false },
)

export const EditNameServersSchema = t.Object(
  {
    domain_name: t.Optional(t.String({ description: 'The domain name to register.' })),
    name_servers: t.Optional(t.Array(t.String(), { description: 'List of name servers.' })),
  },
  { additionalProperties: false },
)

export const ExtraFieldSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Registrant extra field name.' })),
    value: t.Optional(t.String({ description: 'Registrant extra field value.' })),
  },
  { additionalProperties: false },
)

export const FtpConfigurationSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enable or disable FTP.' })) },
  { additionalProperties: false },
)

export const GzipConfigSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enabled' })) },
  { additionalProperties: false },
)

export const HostHeaderSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Indicates if the host header is applied on the web server.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the host header.' })),
  },
  { additionalProperties: false, description: 'A host header identifies a web domain.' },
)

export const Http2ConfigurationSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enable or disable HTTP/2.' })) },
  { additionalProperties: false },
)

export const LetsEncryptConfigSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enabled' })) },
  { additionalProperties: false },
)

export const LinuxHostingSchema = t.Object(
  {
    domain_name: t.Optional(
      t.String({ description: 'Domain name for the Linux hosting account.' }),
    ),
    servicepack_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of Linux hosting service package.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const LinuxIpTypeSchema = t.UnionEnum(['dedicated', 'shared'], {
  description: 'Type of the hosting IP address (dedicated or shared)',
  default: undefined,
})

export const LinuxSiteSchema = t.Object(
  {
    host_headers: t.Optional(
      t.Array(HostHeaderSchema, { description: 'Host headers for the website.' }),
    ),
    http2_enabled: t.Optional(
      t.Boolean({ description: 'Indicates whether http/2 protocol is enabled for the website.' }),
    ),
    https_redirect_enabled: t.Optional(
      t.Boolean({
        description: 'Indicates whether automatic https redirection is enabled for the website.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the website.' })),
    path: t.Optional(t.String({ description: 'The path of the website.' })),
    ssl_enabled: t.Optional(
      t.Boolean({ description: 'Indicates whether ssl is enabled for the website.' }),
    ),
  },
  { additionalProperties: false },
)

export const LinuxHostingDetailSchema = t.Object(
  {
    actual_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Used webspace size in MB',
      }),
    ),
    domain_name: t.Optional(
      t.String({ description: 'Domain name for the Linux hosting account.' }),
    ),
    ftp_enabled: t.Optional(
      t.Boolean({ description: 'Indicates whether ftp is enabled for the hosting account.' }),
    ),
    ftp_username: t.Optional(t.String({ description: 'Ftp username' })),
    ip: t.Optional(t.String({ description: 'Linux hosting IP address' })),
    ip_type: t.Optional(LinuxIpTypeSchema),
    max_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum webspace size in MB',
      }),
    ),
    max_webspace_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum webspace size in MB<br />\r\nUse max_size instead.',
        deprecated: true,
      }),
    ),
    mysql_database_names: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of mysql databases linked to the hosting account.<br />\r\nDetails of the database can be read using the mysql database detail.',
      }),
    ),
    php_version: t.Optional(
      t.String({ description: 'The active php version for the hosting account.' }),
    ),
    servicepack_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of Linux hosting service package.',
      }),
    ),
    sites: t.Optional(
      t.Array(LinuxSiteSchema, { description: 'A list of websites on the hosting account.' }),
    ),
    ssh_host: t.Optional(t.String({ description: 'Ssh host of the linux hosting account' })),
    ssh_username: t.Optional(t.String({ description: 'Ssh username' })),
    webspace_usage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Used webspace size in MB<br />\r\nUse actual_size instead.',
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const MailZoneAccountSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Mail zone account id, use this value to create a mailbox',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Size of mailbox(es) in MB',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SmtpDomainSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Enabled' })),
    hostname: t.Optional(t.String({ description: 'The smtp domain name' })),
  },
  { additionalProperties: false },
)

export const MailZoneSchema = t.Object(
  {
    aliases: t.Optional(
      t.Array(AliasSchema, {
        description:
          'List of aliases on the mail zone<br />\r\nAn alias is an e-mail address (alias) that automatically forwards received e-mails to another e-mail address (destination).',
      }),
    ),
    anti_spam: t.Optional(AntiSpamSchema),
    available_accounts: t.Optional(
      t.Array(MailZoneAccountSchema, {
        description: 'List of mail zone accounts with their mailbox size.',
      }),
    ),
    catch_all: t.Optional(CatchAllSchema),
    enabled: t.Optional(t.Boolean({ description: 'Indicates whether the mail zone is enabled.' })),
    name: t.Optional(t.String()),
    smtp_domains: t.Optional(
      t.Array(SmtpDomainSchema, {
        description:
          'List of extra smtp domains on the mail zone<br />\r\nSMTP domain names allow you to link multiple domain names to a single e-mail address.<br />\r\nE-mails sent to an SMTP domain will be caught by the respective e-mail address on the main domain name.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MailboxSchema = t.Object(
  {
    actual_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Used size in MB',
      }),
    ),
    max_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum size in MB',
      }),
    ),
    name: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const MailboxDetailSchema = t.Object(
  {
    actual_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Used size in MB',
      }),
    ),
    auto_forward: t.Optional(AutoForwardSchema),
    auto_reply: t.Optional(AutoReplySchema),
    login: t.Optional(t.String({ description: 'Login to connect with the mailbox' })),
    max_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum size in MB',
      }),
    ),
    name: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const MySqlDatabaseSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The account id for the database.',
      }),
    ),
    actual_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The actual size in MB for the database.',
      }),
    ),
    hostname: t.Optional(t.String({ description: 'Hostname' })),
    max_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximim size in MB for the database.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Database name' })),
    user_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of users.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UserRightsSchema = t.UnionEnum(['read_and_write', 'read_only'], {
  description: 'User rights',
  default: undefined,
})

export const MySqlUserSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'User status' })),
    name: t.Optional(t.String({ description: 'User name' })),
    rights: t.Optional(UserRightsSchema),
  },
  { additionalProperties: false },
)

export const PhpVersionSchema = t.Object(
  { version: t.Optional(t.String({ description: 'Php version' })) },
  { additionalProperties: false },
)

export const ProvisioningJobCompletionSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The id of the job.' })),
    resource_links: t.Optional(
      t.Array(t.String(), { description: 'Links to the created resource(s).' }),
    ),
  },
  { additionalProperties: false },
)

export const ProvisioningJobStatusSchema = t.UnionEnum(
  ['ongoing', 'cancelled', 'failed', 'finished'],
  { description: 'Current job status', default: undefined },
)

export const ProvisioningJobInfoSchema = t.Object(
  {
    completion: t.Optional(CompletionEstimationSchema),
    id: t.Optional(t.String({ description: 'The id of the job.' })),
    status: t.Optional(ProvisioningJobStatusSchema),
  },
  { additionalProperties: false },
)

export const RegistrantInputSchema = t.Object(
  {
    address: t.Optional(t.String({ description: 'Address of the registrant.' })),
    city: t.Optional(t.String({ description: 'City of the registrant.' })),
    company_name: t.Optional(
      t.String({
        description:
          'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
      }),
    ),
    country_code: t.Optional(
      t.String({ description: "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ..." }),
    ),
    email: t.Optional(t.String({ description: 'Email of the registrant.' })),
    enterprise_number: t.Optional(
      t.String({
        description: "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'",
      }),
    ),
    extra_fields: t.Optional(
      t.Array(ExtraFieldSchema, {
        description:
          "List of registrant extra fields for the domain name.\r\n<table><tr><th>Extension</th><th>Registrant specifics</th><th>Required extra field(s)</th></tr><tr><td>.dk</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.fr</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.it</td><td>is an individual and has country code 'IT'</td><td>CodiceFiscal</td></tr><tr><td>.it</td><td>is an individual and has not country code 'IT'</td><td>PassportNumber</td></tr><tr><td>.nu</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.nu</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.se</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.se</td><td>is an individual</td><td>PassportNumber</td></tr></table>",
      }),
    ),
    fax: t.Optional(t.String({ description: "Fax of the registrant.\r\nSyntax: '+32.123456789'" })),
    first_name: t.Optional(t.String({ description: 'First name of the registrant.' })),
    language_code: t.Optional(
      t.String({
        description: "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
      }),
    ),
    last_name: t.Optional(t.String({ description: 'Last name of the registrant.' })),
    phone: t.Optional(
      t.String({ description: "Phone of the registrant.<br />\r\nSyntax: '+32.123456789'" }),
    ),
    postal_code: t.Optional(t.String({ description: 'Postal code of the registrant.' })),
  },
  { additionalProperties: false },
)

export const RegisterDomainSchema = t.Object(
  {
    domain_name: t.Optional(
      t.String({
        description:
          'The domain name to register.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
      }),
    ),
    name_servers: t.Optional(
      t.Array(t.String(), {
        description:
          'List of name servers. When empty, the registation will be done on default name servers.',
      }),
    ),
    registrant: t.Optional(RegistrantInputSchema),
  },
  { additionalProperties: false },
)

export const ScheduledTaskSchema = t.Object(
  {
    cron_expression: t.Optional(
      t.String({
        description:
          'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Enabled.' })),
    id: t.Optional(
      t.String({
        description:
          'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
      }),
    ),
    script_location: t.Optional(
      t.String({ description: 'Absolute path from this linux hosting to execute.' }),
    ),
  },
  { additionalProperties: false },
)

export const SiteBindingSchema = t.Object(
  {
    cert_thumbprint: t.Optional(
      t.String({ description: 'The certificate thumbprint of the site binding.' }),
    ),
    host_name: t.Optional(t.String({ description: 'The host name of the site binding.' })),
    ip_address: t.Optional(t.String({ description: 'The IP address of the site binding.' })),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The port of the site binding.',
      }),
    ),
    protocol: t.Optional(t.String({ description: 'The protocol of the site binding.' })),
    ssl_enabled: t.Optional(
      t.Boolean({ description: 'Indicates whether ssl is enabled for the binding.' }),
    ),
  },
  { additionalProperties: false, description: 'A site binding identifies a web domain.' },
)

export const SshConfigurationSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enable or disable SSH.' })) },
  { additionalProperties: false },
)

export const SshKeySchema = t.Object(
  {
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
      }),
    ),
    public_key: t.Optional(t.String({ description: 'Public key' })),
  },
  { additionalProperties: false },
)

export const SshKeyDetailSchema = t.Object(
  {
    fingerprint: t.Optional(
      t.String({
        description:
          'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
      }),
    ),
    linux_hostings: t.Optional(
      t.Array(t.String(), { description: 'List of Linux hostings where SSH key is attached' }),
    ),
    public_key: t.Optional(t.String({ description: 'Public key' })),
  },
  { additionalProperties: false },
)

export const SslCertificateSchema = t.Object(
  {
    common_name: t.Optional(
      t.String({ description: 'The common name (e.g. domain.com) of the certificate.' }),
    ),
    expires_after: t.Optional(
      t.Date({ description: 'The exact time the certificate will expire.' }),
    ),
    sha1_fingerprint: t.Optional(
      t.String({
        description:
          'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
      }),
    ),
    type: t.Optional(SslCertificateTypeSchema),
    validation_level: t.Optional(SslCertificateValidationLevelSchema),
  },
  { additionalProperties: false },
)

export const SslSubjectAltNameTypeSchema = t.UnionEnum(['dns', 'ip'], {
  description: 'The type of the alt name:\r\n<ul><li>Dns</li><li>Ip</li></ul>',
  default: undefined,
})

export const SslSubjectAltNameSchema = t.Object(
  {
    type: t.Optional(SslSubjectAltNameTypeSchema),
    value: t.Optional(t.String({ description: 'The value of the alt name.' })),
  },
  { additionalProperties: false },
)

export const SslCertificateDetailSchema = t.Object(
  {
    common_name: t.Optional(
      t.String({ description: 'The common name (e.g. domain.com) of the certificate.' }),
    ),
    expires_after: t.Optional(
      t.Date({ description: 'The exact time the certificate will expire.' }),
    ),
    sha1_fingerprint: t.Optional(
      t.String({
        description:
          'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
      }),
    ),
    subject_alt_names: t.Optional(
      t.Array(SslSubjectAltNameSchema, {
        description: 'The list of all supported dns names in the certificate.',
      }),
    ),
    type: t.Optional(SslCertificateTypeSchema),
    validation_level: t.Optional(SslCertificateValidationLevelSchema),
  },
  { additionalProperties: false },
)

export const SslCertificateFileFormatSchema = t.Literal('pfx', {
  description:
    'The file format of the returned file stream:\r\n<ul><li>PFX: Also known as PKCS #12, is a single, password protected certificate archive that contains the entire certificate chain plus the matching private key.</li></ul>',
})

export const SslCertificateVendorSchema = t.Literal('sectigo', {
  description: 'The vendor of the certificate.',
})

export const SslCertificateRequestSchema = t.Object(
  {
    certificate_type: t.Optional(SslCertificateTypeSchema),
    common_name: t.Optional(
      t.String({ description: 'The common name of the certificate request.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the certificate request.',
      }),
    ),
    order_code: t.Optional(t.String({ description: 'The order code of the certificate request.' })),
    validation_level: t.Optional(SslCertificateValidationLevelSchema),
    vendor: t.Optional(SslCertificateVendorSchema),
  },
  { additionalProperties: false },
)

export const SslCertificateRequestValidationTypeSchema = t.UnionEnum(['dns', 'file', 'email'], {
  description: 'The domain validation verification type.',
  default: undefined,
})

export const SslCertificateRequestValidationSchema = t.Object(
  {
    auto_validated: t.Optional(
      t.Boolean({
        description:
          'Returns true if no user interaction is required and the domain validation will be verified automatic.',
      }),
    ),
    cname_validation_content: t.Optional(
      t.String({
        description:
          'The value-part (Point To) of the CNAME-record that must be created as part of domain verification.',
      }),
    ),
    cname_validation_name: t.Optional(
      t.String({
        description:
          'The host-part (Name) of the CNAME-record that must be created as part of domain verification.',
      }),
    ),
    dns_name: t.Optional(t.String({ description: 'A domain name of the certificate.' })),
    email_addresses: t.Optional(
      t.Array(t.String(), {
        description: 'An array of eligible domain verification email addresses.',
      }),
    ),
    file_validation_content: t.Optional(
      t.Array(t.String(), {
        description:
          'The content your verification file must contain, consisting of three lines of plain-text.',
      }),
    ),
    file_validation_url_http: t.Optional(
      t.String({
        description:
          'The URL (http format) your verification file must be uploaded to as part of domain verification.',
      }),
    ),
    file_validation_url_https: t.Optional(
      t.String({
        description:
          'The URL (https format) your verification file must be uploaded to as part of domain verification.',
      }),
    ),
    type: t.Optional(SslCertificateRequestValidationTypeSchema),
  },
  { additionalProperties: false },
)

export const SslCertificateRequestDetailSchema = t.Object(
  {
    certificate_type: t.Optional(SslCertificateTypeSchema),
    common_name: t.Optional(
      t.String({ description: 'The common name of the certificate request.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the certificate request.',
      }),
    ),
    order_code: t.Optional(t.String({ description: 'The order code of the certificate request.' })),
    subject_alt_names: t.Optional(
      t.Array(SslSubjectAltNameSchema, {
        description: 'The list of all supported domains in the certificate.',
      }),
    ),
    validation_level: t.Optional(SslCertificateValidationLevelSchema),
    validations: t.Optional(
      t.Array(SslCertificateRequestValidationSchema, {
        description:
          'The list of dns names to be validated with the information related to domain verification.',
      }),
    ),
    vendor: t.Optional(SslCertificateVendorSchema),
  },
  { additionalProperties: false },
)

export const TransferDomainSchema = t.Object(
  {
    auth_code: t.Optional(
      t.String({ description: 'Authorization code which allows the transfer to execute.' }),
    ),
    domain_name: t.Optional(
      t.String({
        description:
          'The domain name to transfer.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
      }),
    ),
    name_servers: t.Optional(
      t.Array(t.String(), {
        description:
          'List of name servers. When empty, the transfer will be done on default name servers.',
      }),
    ),
    registrant: t.Optional(RegistrantInputSchema),
  },
  { additionalProperties: false },
)

export const UpdateAliasRequestSchema = t.Object(
  {
    destinations: t.Optional(
      t.Array(t.String(), { description: 'The alias destination e-mail addresses' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateAntiSpamRequestSchema = t.Object(
  { type: t.Optional(AntiSpamTypesSchema) },
  { additionalProperties: false },
)

export const UpdateMailboxPasswordRequestSchema = t.Object(
  {
    password: t.Optional(
      t.String({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdatePhpAPcuRequestSchema = t.Object(
  {
    apcu_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The APcu size.',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Enables or disables APC.' })),
  },
  { additionalProperties: false },
)

export const UpdatePhpMemoryLimitRequestSchema = t.Object(
  {
    memory_limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The php memory limit',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateSmtpDomainRequestSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enabled' })) },
  { additionalProperties: false },
)

export const UpdateUserPasswordRequestSchema = t.Object(
  {
    password: t.Optional(
      t.String({
        description:
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateUserStatusRequestSchema = t.Object(
  { enabled: t.Optional(t.Boolean({ description: 'Enabled' })) },
  { additionalProperties: false },
)

export const WindowsHostingSchema = t.Object(
  {
    domain_name: t.Optional(
      t.String({ description: 'Domain name for the Windows hosting account.' }),
    ),
    servicepack_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of Windows hosting service package.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WindowsIpTypeSchema = t.UnionEnum(['dedicated', 'shared'], {
  description: 'Type of the hosting IP address (dedicated or shared)',
  default: undefined,
})

export const WindowsSiteSchema = t.Object(
  {
    bindings: t.Optional(
      t.Array(SiteBindingSchema, { description: 'The bindings for the website.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the website.' })),
    path: t.Optional(t.String({ description: 'The path of the website.' })),
  },
  { additionalProperties: false },
)

export const WindowsHostingDetailSchema = t.Object(
  {
    actual_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Used webspace size in MB',
      }),
    ),
    application_pool: t.Optional(ApplicationPoolSchema),
    domain_name: t.Optional(
      t.String({ description: 'Domain name for the Windows hosting account.' }),
    ),
    ftp_username: t.Optional(t.String({ description: 'Ftp username' })),
    ip: t.Optional(t.String({ description: 'Windows hosting IP address' })),
    ip_type: t.Optional(WindowsIpTypeSchema),
    max_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum webspace size in MB',
      }),
    ),
    mssql_database_names: t.Optional(
      t.Array(t.String(), {
        description: 'A list of mssql databases linked to the hosting account.<br />',
      }),
    ),
    servicepack_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of Windows hosting service package.',
      }),
    ),
    sites: t.Optional(
      t.Array(WindowsSiteSchema, { description: 'A list of websites on the hosting account.' }),
    ),
  },
  { additionalProperties: false },
)
