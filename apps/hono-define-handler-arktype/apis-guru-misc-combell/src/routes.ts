import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the account',
  ),
  'identifier?': type('string').describe('Identifier for the account'),
  'servicepack_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The servicepack id that defines the account.',
  ),
  '+': 'reject',
})

export type Account = typeof AccountSchema.infer

export const AddonSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the addon',
  ),
  'name?': type('string').describe('The name of the addon'),
  '+': 'reject',
}).describe('Addon information')

export type Addon = typeof AddonSchema.infer

export const ServicepackSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the service pack',
  ),
  'name?': type('string').describe('The name of the service pack'),
  '+': 'reject',
}).describe('Servicepack information.')

export type Servicepack = typeof ServicepackSchema.infer

export const AccountDetailSchema = type({
  'addons?': type(AddonSchema).array().describe('A list of addons applied to the account.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the account',
  ),
  'identifier?': type('string').describe('Identifier for the account'),
  'servicepack?': ServicepackSchema,
  '+': 'reject',
}).describe('A detailed representation of an account.')

export type AccountDetail = typeof AccountDetailSchema.infer

export const AddHostHeaderRequestSchema = type({
  'domain_name?': type('string').describe(
    'Host header domain name (e.g. alias.be or alias.site.be).',
  ),
  '+': 'reject',
})

export type AddHostHeaderRequest = typeof AddHostHeaderRequestSchema.infer

export const AddSshKeyRequestSchema = type({
  'public_key?': type('string').describe('Public key'),
  '+': 'reject',
})

export type AddSshKeyRequest = typeof AddSshKeyRequestSchema.infer

export const AddSubsiteRequestSchema = type({
  'domain_name?': type('string').describe(
    'Subsite domain name (e.g. alias.be or subsite.site.be).',
  ),
  'path?': type('string').describe(
    'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
  ),
  '+': 'reject',
})

export type AddSubsiteRequest = typeof AddSubsiteRequestSchema.infer

export const AdditionalValidationAttributeSchema = type({
  'name?': type('string').describe('Additional validation attribute field name.'),
  'value?': type('string').describe('Additional validation attribute field value.'),
  '+': 'reject',
})

export type AdditionalValidationAttribute = typeof AdditionalValidationAttributeSchema.infer

export const AliasSchema = type({
  'destinations?': type('string[]').describe('The alias destination e-mail addresses'),
  'email_address?': type('string').describe('The alias e-mail address'),
  '+': 'reject',
})

export type Alias = typeof AliasSchema.infer

export const AntiSpamTypesSchema = type("'none' | 'advanced' | 'basic'").describe(
  'Types of anti-spam scanning',
)

export type AntiSpamTypes = typeof AntiSpamTypesSchema.infer

export const AntiSpamSchema = type({
  'allowed_types?': type(AntiSpamTypesSchema)
    .array()
    .describe('Allowed types of anti-spam scanning for this mail zone'),
  'type?': AntiSpamTypesSchema,
  '+': 'reject',
})

export type AntiSpam = typeof AntiSpamSchema.infer

export const ApplicationPoolSchema = type({
  'installed_net_core_runtimes?': type('string[]').describe(
    'The installed .NET Core runtimes for the hosting account.',
  ),
  'pipeline_mode?': type('string').describe('The active pipeline mode for the hosting account.'),
  'runtime?': type('string').describe('The active runtime for the hosting account.'),
  '+': 'reject',
}).describe('The application pool for the hosting account.')

export type ApplicationPool = typeof ApplicationPoolSchema.infer

export const AssetTypeSchema = type(
  "'domain' | 'linux_hosting' | 'mysql' | 'dns' | 'mailbox' | 'windows_hosting'",
).describe('Asset types')

export type AssetType = typeof AssetTypeSchema.infer

export const AutoForwardSchema = type({
  'copy_to_myself?': type('boolean').describe('Copy to myself'),
  'email_addresses?': type('string[]').describe('E-mail addresses to which e-mails are forwarded'),
  'enabled?': type('boolean').describe('Enabled'),
  '+': 'reject',
})

export type AutoForward = typeof AutoForwardSchema.infer

export const AutoRedirectConfigSchema = type({
  'enabled?': type('boolean').describe('Enabled'),
  '+': 'reject',
})

export type AutoRedirectConfig = typeof AutoRedirectConfigSchema.infer

export const AutoReplySchema = type({
  'enabled?': type('boolean').describe('Enabled'),
  'message?': type('string').describe('Message'),
  'subject?': type('string').describe('Subject'),
  '+': 'reject',
})

export type AutoReply = typeof AutoReplySchema.infer

export const ValidationErrorMessageSchema = type({
  'error_code?': 'string',
  'error_text?': 'string',
  '+': 'reject',
})

export type ValidationErrorMessage = typeof ValidationErrorMessageSchema.infer

export const BadRequestResponseSchema = type({
  'validation_errors?': type(ValidationErrorMessageSchema)
    .array()
    .describe('A list of validation errors that occurred when processing the request.'),
  '+': 'reject',
})

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const CatchAllSchema = type({
  'email_addresses?': type('string[]').describe(
    'E-mail addresses to which all e-mails are sent to inexistent mailboxes or aliases',
  ),
  '+': 'reject',
})

export type CatchAll = typeof CatchAllSchema.infer

export const CompletionEstimationSchema = type({
  'estimate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The estimated time when the job should be finished.<br />\r\nUnexpected delays can always occur.<br />\r\nThe value is subject to change during the provisioning.',
  ),
  '+': 'reject',
})

export type CompletionEstimation = typeof CompletionEstimationSchema.infer

export const CreateAccountSchema = type({
  'ftp_password?': type('string').describe(
    'Ftp password for the account.<br />\r\nApplies only if the servicepack contains hosting.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
  ),
  'identifier?': type('string').describe(
    'An identifier for the account.<br />\r\nShould be a domain name for hosting accounts.',
  ),
  'servicepack_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The servicepack id that defines the account.',
  ),
  '+': 'reject',
})

export type CreateAccount = typeof CreateAccountSchema.infer

export const CreateAliasRequestSchema = type({
  'destinations?': type('string[]').describe('The alias destination e-mail addresses'),
  'email_address?': type('string').describe('The alias e-mail'),
  '+': 'reject',
})

export type CreateAliasRequest = typeof CreateAliasRequestSchema.infer

export const CreateCatchAllRequestSchema = type({
  'email_address?': type('string').describe(
    'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
  ),
  '+': 'reject',
})

export type CreateCatchAllRequest = typeof CreateCatchAllRequestSchema.infer

export const CreateMailboxRequestSchema = type({
  'account_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Mail zone account id',
  ),
  'email_address?': type('string').describe('E-mail address'),
  'password?': type('string').describe(
    'The password for the mailbox.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
  ),
  '+': 'reject',
})

export type CreateMailboxRequest = typeof CreateMailboxRequestSchema.infer

export const CreateMySqlDatabaseSchema = type({
  'account_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the account on which to create the database.',
  ),
  'database_name?': type('string').describe(
    'The name for the database. This will be prefixed during provisioning.\r\nThe provided name during creation will be different from the provisioned database name.',
  ),
  'password?': type('string').describe(
    'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
  ),
  '+': 'reject',
})

export type CreateMySqlDatabase = typeof CreateMySqlDatabaseSchema.infer

export const CreateMySqlUserSchema = type({
  'name?': type('string').describe(
    'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
  ),
  'password?': type('string').describe(
    'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
  ),
  '+': 'reject',
})

export type CreateMySqlUser = typeof CreateMySqlUserSchema.infer

export const CreateSmtpDomainRequestSchema = type({
  'hostname?': type('string').describe('The smtp domain name'),
  '+': 'reject',
})

export type CreateSmtpDomainRequest = typeof CreateSmtpDomainRequestSchema.infer

export const SslCertificateTypeSchema = type("'standard' | 'multi_domain' | 'wildcard'").describe(
  'The type of the certificate:\r\n<ul><li>Standard: Certificate for a single domain.</li><li>Multi domain: Certificate for multiple (sub)domains belonging to the same owner.</li><li>Wildcard: Certificate for all the subdomains.</li></ul>',
)

export type SslCertificateType = typeof SslCertificateTypeSchema.infer

export const SslCertificateValidationLevelSchema = type(
  "'domain_validated' | 'organization_validated' | 'extended_validated'",
).describe(
  'The validation level of the certificate:\r\n<ul><li>Domain validated: Basic check of the identity of the owner of the domain name.</li><li>Organization validated: Company details are verified and integrated in the certificate.</li><li>Extended validated: A thorough verification of your domain name and company details.</li></ul>',
)

export type SslCertificateValidationLevel = typeof SslCertificateValidationLevelSchema.infer

export const CreateSslCertificateRequestSchema = type({
  'additional_validation_attributes?': type(AdditionalValidationAttributeSchema)
    .array()
    .describe(
      'List of additional validation attributes for the certificate when choosing organization or extended validation.\r\n<table><tr><th>Name</th><th>Info</th><th>Required</th></tr><tr><td>Firstname</td><td>Firstname of the technical contact</td><td>Yes</td></tr><tr><td>Lastname</td><td>Lastname of the technical contact</td><td>Yes</td></tr><tr><td>Phone</td><td>Phone of the technical contact</td><td>Yes</td></tr><tr><td>EmailAddress</td><td>Email address of the technical contact</td><td>Yes</td></tr><tr><td>Street</td><td>Address street of the organization</td><td>Yes</td></tr><tr><td>Number</td><td>Address house number of the organization</td><td>Yes</td></tr><tr><td>PostalCode</td><td>Address postal code of the organization</td><td>Yes</td></tr><tr><td>VatCountryCode</td><td>VAT country code of the organization, ISO 3166-1 alpha-2 country code</td><td>Yes</td></tr><tr><td>OrganizationNumber</td><td>Business number of the organization</td><td>No</td></tr></table>',
    ),
  'certificate_type?': SslCertificateTypeSchema,
  'csr?': type('string').describe(
    "The certificate signing request data.<br />\r\nThe certificate signing request subject should contain following attributes:<br /><table><tr><th>Name</th><th>Code</th><th>Format</th></tr><tr><td>CommonName</td><td>CN</td><td>Valid domain name, for example site.be, alias.site.be or *.site.be</td></tr><tr><td>Country</td><td>C</td><td>ISO 3166-1 alpha-2 country code</td></tr><tr><td>State</td><td>ST</td><td></td></tr><tr><td>Locality</td><td>L</td><td></td></tr><tr><td>Organization</td><td>O</td><td></td></tr><tr><td>EmailAddress</td><td>E</td><td>Valid email address</td></tr></table>\r\nThe certificate signing request should also contain all the additional aliases and domains (SAN's) for the certificate.",
  ),
  'validation_level?': SslCertificateValidationLevelSchema,
  '+': 'reject',
})

export type CreateSslCertificateRequest = typeof CreateSslCertificateRequestSchema.infer

export const DnsRecordSchema = type({
  'content?': type('string').describe(
    'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
  ),
  'id?': type('string').describe(
    'The id of the record\r\nThis value is ignored for creation of new records.',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
  ),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
  ),
  'protocol?': type('string').describe(
    'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
  ),
  'record_name?': type('string').describe(
    "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
  ),
  'service?': type('string').describe(
    'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
  ),
  'target?': type('string').describe(
    'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
  ),
  'ttl?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
  ),
  'type?': type('string').describe(
    'The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).',
  ),
  'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
  ),
  '+': 'reject',
})

export type DnsRecord = typeof DnsRecordSchema.infer

export const DomainSchema = type({
  'domain_name?': type('string').describe('The domain name'),
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the domain'),
  'will_renew?': type('boolean').describe(
    'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
  ),
  '+': 'reject',
})

export type Domain = typeof DomainSchema.infer

export const NameServerSchema = type({
  'ip?': type('string').describe('Nameserver ip'),
  'name?': type('string').describe('Nameserver name'),
  '+': 'reject',
})

export type NameServer = typeof NameServerSchema.infer

export const RegistrantSchema = type({
  'address?': type('string').describe('Address of the registrant.'),
  'city?': type('string').describe('City of the registrant.'),
  'company_name?': type('string').describe(
    'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
  ),
  'country_code?': type('string').describe(
    "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ...",
  ),
  'email?': type('string').describe('Email of the registrant.'),
  'enterprise_number?': type('string').describe(
    "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'",
  ),
  'fax?': type('string').describe("Fax of the registrant.\r\nSyntax: '+32.123456789'"),
  'first_name?': type('string').describe('First name of the registrant.'),
  'language_code?': type('string').describe(
    "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
  ),
  'last_name?': type('string').describe('Last name of the registrant.'),
  'phone?': type('string').describe("Phone of the registrant.<br />\r\nSyntax: '+32.123456789'"),
  'postal_code?': type('string').describe('Postal code of the registrant.'),
  '+': 'reject',
})

export type Registrant = typeof RegistrantSchema.infer

export const DomainDetailSchema = type({
  'can_toggle_renew?': type('boolean').describe(
    'Indication if the domain renew state can be changed.',
  ),
  'domain_name?': type('string').describe('The domain name'),
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the domain'),
  'name_servers?': type(NameServerSchema).array().describe('Nameservers of the domain'),
  'registrant?': RegistrantSchema,
  'will_renew?': type('boolean').describe(
    'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
  ),
  '+': 'reject',
})

export type DomainDetail = typeof DomainDetailSchema.infer

export const EditDomainWillRenewRequestSchema = type({
  'will_renew?': type('boolean').describe('Indication of renewal.'),
  '+': 'reject',
})

export type EditDomainWillRenewRequest = typeof EditDomainWillRenewRequestSchema.infer

export const EditNameServersSchema = type({
  'domain_name?': type('string').describe('The domain name to register.'),
  'name_servers?': type('string[]').describe('List of name servers.'),
  '+': 'reject',
})

export type EditNameServers = typeof EditNameServersSchema.infer

export const ExtraFieldSchema = type({
  'name?': type('string').describe('Registrant extra field name.'),
  'value?': type('string').describe('Registrant extra field value.'),
  '+': 'reject',
})

export type ExtraField = typeof ExtraFieldSchema.infer

export const FtpConfigurationSchema = type({
  'enabled?': type('boolean').describe('Enable or disable FTP.'),
  '+': 'reject',
})

export type FtpConfiguration = typeof FtpConfigurationSchema.infer

export const GzipConfigSchema = type({
  'enabled?': type('boolean').describe('Enabled'),
  '+': 'reject',
})

export type GzipConfig = typeof GzipConfigSchema.infer

export const HostHeaderSchema = type({
  'enabled?': type('boolean').describe(
    'Indicates if the host header is applied on the web server.',
  ),
  'name?': type('string').describe('The name of the host header.'),
  '+': 'reject',
}).describe('A host header identifies a web domain.')

export type HostHeader = typeof HostHeaderSchema.infer

export const Http2ConfigurationSchema = type({
  'enabled?': type('boolean').describe('Enable or disable HTTP/2.'),
  '+': 'reject',
})

export type Http2Configuration = typeof Http2ConfigurationSchema.infer

export const LetsEncryptConfigSchema = type({
  'enabled?': type('boolean').describe('Enabled'),
  '+': 'reject',
})

export type LetsEncryptConfig = typeof LetsEncryptConfigSchema.infer

export const LinuxHostingSchema = type({
  'domain_name?': type('string').describe('Domain name for the Linux hosting account.'),
  'servicepack_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of Linux hosting service package.',
  ),
  '+': 'reject',
})

export type LinuxHosting = typeof LinuxHostingSchema.infer

export const LinuxIpTypeSchema = type("'dedicated' | 'shared'").describe(
  'Type of the hosting IP address (dedicated or shared)',
)

export type LinuxIpType = typeof LinuxIpTypeSchema.infer

export const LinuxSiteSchema = type({
  'host_headers?': type(HostHeaderSchema).array().describe('Host headers for the website.'),
  'http2_enabled?': type('boolean').describe(
    'Indicates whether http/2 protocol is enabled for the website.',
  ),
  'https_redirect_enabled?': type('boolean').describe(
    'Indicates whether automatic https redirection is enabled for the website.',
  ),
  'name?': type('string').describe('The name of the website.'),
  'path?': type('string').describe('The path of the website.'),
  'ssl_enabled?': type('boolean').describe('Indicates whether ssl is enabled for the website.'),
  '+': 'reject',
})

export type LinuxSite = typeof LinuxSiteSchema.infer

export const LinuxHostingDetailSchema = type({
  'actual_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used webspace size in MB',
  ),
  'domain_name?': type('string').describe('Domain name for the Linux hosting account.'),
  'ftp_enabled?': type('boolean').describe(
    'Indicates whether ftp is enabled for the hosting account.',
  ),
  'ftp_username?': type('string').describe('Ftp username'),
  'ip?': type('string').describe('Linux hosting IP address'),
  'ip_type?': LinuxIpTypeSchema,
  'max_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum webspace size in MB',
  ),
  'max_webspace_size?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum webspace size in MB<br />\r\nUse max_size instead.'),
  'mysql_database_names?': type('string[]').describe(
    'A list of mysql databases linked to the hosting account.<br />\r\nDetails of the database can be read using the mysql database detail.',
  ),
  'php_version?': type('string').describe('The active php version for the hosting account.'),
  'servicepack_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of Linux hosting service package.',
  ),
  'sites?': type(LinuxSiteSchema).array().describe('A list of websites on the hosting account.'),
  'ssh_host?': type('string').describe('Ssh host of the linux hosting account'),
  'ssh_username?': type('string').describe('Ssh username'),
  'webspace_usage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used webspace size in MB<br />\r\nUse actual_size instead.',
  ),
  '+': 'reject',
})

export type LinuxHostingDetail = typeof LinuxHostingDetailSchema.infer

export const MailZoneAccountSchema = type({
  'account_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Mail zone account id, use this value to create a mailbox',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size of mailbox(es) in MB',
  ),
  '+': 'reject',
})

export type MailZoneAccount = typeof MailZoneAccountSchema.infer

export const SmtpDomainSchema = type({
  'enabled?': type('boolean').describe('Enabled'),
  'hostname?': type('string').describe('The smtp domain name'),
  '+': 'reject',
})

export type SmtpDomain = typeof SmtpDomainSchema.infer

export const MailZoneSchema = type({
  'aliases?': type(AliasSchema)
    .array()
    .describe(
      'List of aliases on the mail zone<br />\r\nAn alias is an e-mail address (alias) that automatically forwards received e-mails to another e-mail address (destination).',
    ),
  'anti_spam?': AntiSpamSchema,
  'available_accounts?': type(MailZoneAccountSchema)
    .array()
    .describe('List of mail zone accounts with their mailbox size.'),
  'catch_all?': CatchAllSchema,
  'enabled?': type('boolean').describe('Indicates whether the mail zone is enabled.'),
  'name?': 'string',
  'smtp_domains?': type(SmtpDomainSchema)
    .array()
    .describe(
      'List of extra smtp domains on the mail zone<br />\r\nSMTP domain names allow you to link multiple domain names to a single e-mail address.<br />\r\nE-mails sent to an SMTP domain will be caught by the respective e-mail address on the main domain name.',
    ),
  '+': 'reject',
})

export type MailZone = typeof MailZoneSchema.infer

export const MailboxSchema = type({
  'actual_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used size in MB',
  ),
  'max_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum size in MB',
  ),
  'name?': 'string',
  '+': 'reject',
})

export type Mailbox = typeof MailboxSchema.infer

export const MailboxDetailSchema = type({
  'actual_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used size in MB',
  ),
  'auto_forward?': AutoForwardSchema,
  'auto_reply?': AutoReplySchema,
  'login?': type('string').describe('Login to connect with the mailbox'),
  'max_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum size in MB',
  ),
  'name?': 'string',
  '+': 'reject',
})

export type MailboxDetail = typeof MailboxDetailSchema.infer

export const MySqlDatabaseSchema = type({
  'account_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The account id for the database.',
  ),
  'actual_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The actual size in MB for the database.',
  ),
  'hostname?': type('string').describe('Hostname'),
  'max_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximim size in MB for the database.',
  ),
  'name?': type('string').describe('Database name'),
  'user_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of users.',
  ),
  '+': 'reject',
})

export type MySqlDatabase = typeof MySqlDatabaseSchema.infer

export const UserRightsSchema = type("'read_and_write' | 'read_only'").describe('User rights')

export type UserRights = typeof UserRightsSchema.infer

export const MySqlUserSchema = type({
  'enabled?': type('boolean').describe('User status'),
  'name?': type('string').describe('User name'),
  'rights?': UserRightsSchema,
  '+': 'reject',
})

export type MySqlUser = typeof MySqlUserSchema.infer

export const PhpVersionSchema = type({
  'version?': type('string').describe('Php version'),
  '+': 'reject',
})

export type PhpVersion = typeof PhpVersionSchema.infer

export const ProvisioningJobCompletionSchema = type({
  'id?': type('string').describe('The id of the job.'),
  'resource_links?': type('string[]').describe('Links to the created resource(s).'),
  '+': 'reject',
})

export type ProvisioningJobCompletion = typeof ProvisioningJobCompletionSchema.infer

export const ProvisioningJobStatusSchema = type(
  "'ongoing' | 'cancelled' | 'failed' | 'finished'",
).describe('Current job status')

export type ProvisioningJobStatus = typeof ProvisioningJobStatusSchema.infer

export const ProvisioningJobInfoSchema = type({
  'completion?': CompletionEstimationSchema,
  'id?': type('string').describe('The id of the job.'),
  'status?': ProvisioningJobStatusSchema,
  '+': 'reject',
})

export type ProvisioningJobInfo = typeof ProvisioningJobInfoSchema.infer

export const RegistrantInputSchema = type({
  'address?': type('string').describe('Address of the registrant.'),
  'city?': type('string').describe('City of the registrant.'),
  'company_name?': type('string').describe(
    'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
  ),
  'country_code?': type('string').describe(
    "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ...",
  ),
  'email?': type('string').describe('Email of the registrant.'),
  'enterprise_number?': type('string').describe(
    "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'",
  ),
  'extra_fields?': type(ExtraFieldSchema)
    .array()
    .describe(
      "List of registrant extra fields for the domain name.\r\n<table><tr><th>Extension</th><th>Registrant specifics</th><th>Required extra field(s)</th></tr><tr><td>.dk</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.fr</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.it</td><td>is an individual and has country code 'IT'</td><td>CodiceFiscal</td></tr><tr><td>.it</td><td>is an individual and has not country code 'IT'</td><td>PassportNumber</td></tr><tr><td>.nu</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.nu</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.se</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.se</td><td>is an individual</td><td>PassportNumber</td></tr></table>",
    ),
  'fax?': type('string').describe("Fax of the registrant.\r\nSyntax: '+32.123456789'"),
  'first_name?': type('string').describe('First name of the registrant.'),
  'language_code?': type('string').describe(
    "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
  ),
  'last_name?': type('string').describe('Last name of the registrant.'),
  'phone?': type('string').describe("Phone of the registrant.<br />\r\nSyntax: '+32.123456789'"),
  'postal_code?': type('string').describe('Postal code of the registrant.'),
  '+': 'reject',
})

export type RegistrantInput = typeof RegistrantInputSchema.infer

export const RegisterDomainSchema = type({
  'domain_name?': type('string').describe(
    'The domain name to register.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
  ),
  'name_servers?': type('string[]').describe(
    'List of name servers. When empty, the registation will be done on default name servers.',
  ),
  'registrant?': RegistrantInputSchema,
  '+': 'reject',
})

export type RegisterDomain = typeof RegisterDomainSchema.infer

export const ScheduledTaskSchema = type({
  'cron_expression?': type('string').describe(
    'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
  ),
  'enabled?': type('boolean').describe('Enabled.'),
  'id?': type('string').describe(
    'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
  ),
  'script_location?': type('string').describe('Absolute path from this linux hosting to execute.'),
  '+': 'reject',
})

export type ScheduledTask = typeof ScheduledTaskSchema.infer

export const SiteBindingSchema = type({
  'cert_thumbprint?': type('string').describe('The certificate thumbprint of the site binding.'),
  'host_name?': type('string').describe('The host name of the site binding.'),
  'ip_address?': type('string').describe('The IP address of the site binding.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port of the site binding.',
  ),
  'protocol?': type('string').describe('The protocol of the site binding.'),
  'ssl_enabled?': type('boolean').describe('Indicates whether ssl is enabled for the binding.'),
  '+': 'reject',
}).describe('A site binding identifies a web domain.')

export type SiteBinding = typeof SiteBindingSchema.infer

export const SshConfigurationSchema = type({
  'enabled?': type('boolean').describe('Enable or disable SSH.'),
  '+': 'reject',
})

export type SshConfiguration = typeof SshConfigurationSchema.infer

export const SshKeySchema = type({
  'fingerprint?': type('string').describe(
    'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
  ),
  'public_key?': type('string').describe('Public key'),
  '+': 'reject',
})

export type SshKey = typeof SshKeySchema.infer

export const SshKeyDetailSchema = type({
  'fingerprint?': type('string').describe(
    'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
  ),
  'linux_hostings?': type('string[]').describe('List of Linux hostings where SSH key is attached'),
  'public_key?': type('string').describe('Public key'),
  '+': 'reject',
})

export type SshKeyDetail = typeof SshKeyDetailSchema.infer

export const SslCertificateSchema = type({
  'common_name?': type('string').describe('The common name (e.g. domain.com) of the certificate.'),
  'expires_after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The exact time the certificate will expire.'),
  'sha1_fingerprint?': type('string').describe(
    'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
  ),
  'type?': SslCertificateTypeSchema,
  'validation_level?': SslCertificateValidationLevelSchema,
  '+': 'reject',
})

export type SslCertificate = typeof SslCertificateSchema.infer

export const SslSubjectAltNameTypeSchema = type("'dns' | 'ip'").describe(
  'The type of the alt name:\r\n<ul><li>Dns</li><li>Ip</li></ul>',
)

export type SslSubjectAltNameType = typeof SslSubjectAltNameTypeSchema.infer

export const SslSubjectAltNameSchema = type({
  'type?': SslSubjectAltNameTypeSchema,
  'value?': type('string').describe('The value of the alt name.'),
  '+': 'reject',
})

export type SslSubjectAltName = typeof SslSubjectAltNameSchema.infer

export const SslCertificateDetailSchema = type({
  'common_name?': type('string').describe('The common name (e.g. domain.com) of the certificate.'),
  'expires_after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The exact time the certificate will expire.'),
  'sha1_fingerprint?': type('string').describe(
    'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
  ),
  'subject_alt_names?': type(SslSubjectAltNameSchema)
    .array()
    .describe('The list of all supported dns names in the certificate.'),
  'type?': SslCertificateTypeSchema,
  'validation_level?': SslCertificateValidationLevelSchema,
  '+': 'reject',
})

export type SslCertificateDetail = typeof SslCertificateDetailSchema.infer

export const SslCertificateFileFormatSchema = type("'pfx'").describe(
  'The file format of the returned file stream:\r\n<ul><li>PFX: Also known as PKCS #12, is a single, password protected certificate archive that contains the entire certificate chain plus the matching private key.</li></ul>',
)

export type SslCertificateFileFormat = typeof SslCertificateFileFormatSchema.infer

export const SslCertificateVendorSchema = type("'sectigo'").describe(
  'The vendor of the certificate.',
)

export type SslCertificateVendor = typeof SslCertificateVendorSchema.infer

export const SslCertificateRequestSchema = type({
  'certificate_type?': SslCertificateTypeSchema,
  'common_name?': type('string').describe('The common name of the certificate request.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the certificate request.',
  ),
  'order_code?': type('string').describe('The order code of the certificate request.'),
  'validation_level?': SslCertificateValidationLevelSchema,
  'vendor?': SslCertificateVendorSchema,
  '+': 'reject',
})

export type SslCertificateRequest = typeof SslCertificateRequestSchema.infer

export const SslCertificateRequestValidationTypeSchema = type("'dns' | 'file' | 'email'").describe(
  'The domain validation verification type.',
)

export type SslCertificateRequestValidationType =
  typeof SslCertificateRequestValidationTypeSchema.infer

export const SslCertificateRequestValidationSchema = type({
  'auto_validated?': type('boolean').describe(
    'Returns true if no user interaction is required and the domain validation will be verified automatic.',
  ),
  'cname_validation_content?': type('string').describe(
    'The value-part (Point To) of the CNAME-record that must be created as part of domain verification.',
  ),
  'cname_validation_name?': type('string').describe(
    'The host-part (Name) of the CNAME-record that must be created as part of domain verification.',
  ),
  'dns_name?': type('string').describe('A domain name of the certificate.'),
  'email_addresses?': type('string[]').describe(
    'An array of eligible domain verification email addresses.',
  ),
  'file_validation_content?': type('string[]').describe(
    'The content your verification file must contain, consisting of three lines of plain-text.',
  ),
  'file_validation_url_http?': type('string').describe(
    'The URL (http format) your verification file must be uploaded to as part of domain verification.',
  ),
  'file_validation_url_https?': type('string').describe(
    'The URL (https format) your verification file must be uploaded to as part of domain verification.',
  ),
  'type?': SslCertificateRequestValidationTypeSchema,
  '+': 'reject',
})

export type SslCertificateRequestValidation = typeof SslCertificateRequestValidationSchema.infer

export const SslCertificateRequestDetailSchema = type({
  'certificate_type?': SslCertificateTypeSchema,
  'common_name?': type('string').describe('The common name of the certificate request.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the certificate request.',
  ),
  'order_code?': type('string').describe('The order code of the certificate request.'),
  'subject_alt_names?': type(SslSubjectAltNameSchema)
    .array()
    .describe('The list of all supported domains in the certificate.'),
  'validation_level?': SslCertificateValidationLevelSchema,
  'validations?': type(SslCertificateRequestValidationSchema)
    .array()
    .describe(
      'The list of dns names to be validated with the information related to domain verification.',
    ),
  'vendor?': SslCertificateVendorSchema,
  '+': 'reject',
})

export type SslCertificateRequestDetail = typeof SslCertificateRequestDetailSchema.infer

export const TransferDomainSchema = type({
  'auth_code?': type('string').describe('Authorization code which allows the transfer to execute.'),
  'domain_name?': type('string').describe(
    'The domain name to transfer.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
  ),
  'name_servers?': type('string[]').describe(
    'List of name servers. When empty, the transfer will be done on default name servers.',
  ),
  'registrant?': RegistrantInputSchema,
  '+': 'reject',
})

export type TransferDomain = typeof TransferDomainSchema.infer

export const UpdateAliasRequestSchema = type({
  'destinations?': type('string[]').describe('The alias destination e-mail addresses'),
  '+': 'reject',
})

export type UpdateAliasRequest = typeof UpdateAliasRequestSchema.infer

export const UpdateAntiSpamRequestSchema = type({ 'type?': AntiSpamTypesSchema, '+': 'reject' })

export type UpdateAntiSpamRequest = typeof UpdateAntiSpamRequestSchema.infer

export const UpdateMailboxPasswordRequestSchema = type({
  'password?': type('string').describe(
    'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
  ),
  '+': 'reject',
})

export type UpdateMailboxPasswordRequest = typeof UpdateMailboxPasswordRequestSchema.infer

export const UpdatePhpAPcuRequestSchema = type({
  'apcu_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The APcu size.',
  ),
  'enabled?': type('boolean').describe('Enables or disables APC.'),
  '+': 'reject',
})

export type UpdatePhpAPcuRequest = typeof UpdatePhpAPcuRequestSchema.infer

export const UpdatePhpMemoryLimitRequestSchema = type({
  'memory_limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The php memory limit',
  ),
  '+': 'reject',
})

export type UpdatePhpMemoryLimitRequest = typeof UpdatePhpMemoryLimitRequestSchema.infer

export const UpdateSmtpDomainRequestSchema = type({
  'enabled?': type('boolean').describe('Enabled'),
  '+': 'reject',
})

export type UpdateSmtpDomainRequest = typeof UpdateSmtpDomainRequestSchema.infer

export const UpdateUserPasswordRequestSchema = type({
  'password?': type('string').describe(
    'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
  ),
  '+': 'reject',
})

export type UpdateUserPasswordRequest = typeof UpdateUserPasswordRequestSchema.infer

export const UpdateUserStatusRequestSchema = type({
  'enabled?': type('boolean').describe('Enabled'),
  '+': 'reject',
})

export type UpdateUserStatusRequest = typeof UpdateUserStatusRequestSchema.infer

export const WindowsHostingSchema = type({
  'domain_name?': type('string').describe('Domain name for the Windows hosting account.'),
  'servicepack_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of Windows hosting service package.',
  ),
  '+': 'reject',
})

export type WindowsHosting = typeof WindowsHostingSchema.infer

export const WindowsIpTypeSchema = type("'dedicated' | 'shared'").describe(
  'Type of the hosting IP address (dedicated or shared)',
)

export type WindowsIpType = typeof WindowsIpTypeSchema.infer

export const WindowsSiteSchema = type({
  'bindings?': type(SiteBindingSchema).array().describe('The bindings for the website.'),
  'name?': type('string').describe('The name of the website.'),
  'path?': type('string').describe('The path of the website.'),
  '+': 'reject',
})

export type WindowsSite = typeof WindowsSiteSchema.infer

export const WindowsHostingDetailSchema = type({
  'actual_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used webspace size in MB',
  ),
  'application_pool?': ApplicationPoolSchema,
  'domain_name?': type('string').describe('Domain name for the Windows hosting account.'),
  'ftp_username?': type('string').describe('Ftp username'),
  'ip?': type('string').describe('Windows hosting IP address'),
  'ip_type?': WindowsIpTypeSchema,
  'max_size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum webspace size in MB',
  ),
  'mssql_database_names?': type('string[]').describe(
    'A list of mssql databases linked to the hosting account.<br />',
  ),
  'servicepack_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of Windows hosting service package.',
  ),
  'sites?': type(WindowsSiteSchema).array().describe('A list of websites on the hosting account.'),
  '+': 'reject',
})

export type WindowsHostingDetail = typeof WindowsHostingDetailSchema.infer

export const getAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      'asset_type?': AssetTypeSchema,
      'identifier?': type('string | null').describe(
        'Return only accounts, matching the specified identifier.',
      ),
    })['~standard'],
  },
  response: { '~standard': type(AccountSchema).array()['~standard'] },
})

export const postAccountsHandler = defineHandler({
  json: { '~standard': CreateAccountSchema['~standard'] },
})

export const getAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The id of the account.'),
    })['~standard'],
  },
  response: { '~standard': AccountDetailSchema['~standard'] },
})

export const getDnsDomainNameRecordsHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('The domain name.'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      'type?': type('string | null').describe(
        'Filters records matching the type. Most other filters only apply when this filter is specified.',
      ),
      'record_name?': type('string | null').describe(
        'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
      ),
      'service?': type('string | null').describe(
        'Filters records for the service. This filter only applies to lookups of SRV records.',
      ),
    })['~standard'],
  },
  response: { '~standard': type(DnsRecordSchema).array()['~standard'] },
})

export const postDnsDomainNameRecordsHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('The domain name.') })['~standard'],
  },
  json: { '~standard': DnsRecordSchema['~standard'] },
})

export const getDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', recordId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('The domain name.'),
      record_id: type('string').describe('The id of the record.'),
    })['~standard'],
  },
  response: { '~standard': DnsRecordSchema['~standard'] },
})

export const putDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', recordId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('The domain name.'),
      record_id: type('string').describe('The id of the record.'),
    })['~standard'],
  },
  json: { '~standard': DnsRecordSchema['~standard'] },
})

export const deleteDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', recordId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('The domain name.'),
      record_id: type('string').describe('The id of the record.'),
    })['~standard'],
  },
})

export const getDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    })['~standard'],
  },
  response: { '~standard': type(DomainSchema).array()['~standard'] },
})

export const postDomainsRegistrationsHandler = defineHandler({
  json: { '~standard': RegisterDomainSchema['~standard'] },
})

export const postDomainsTransfersHandler = defineHandler({
  json: { '~standard': TransferDomainSchema['~standard'] },
})

export const getDomainsDomainNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('The domain name') })['~standard'],
  },
  response: { '~standard': DomainDetailSchema['~standard'] },
})

export const putDomainsDomainNameNameserversHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('The domain name') })['~standard'],
  },
  json: { '~standard': EditNameServersSchema['~standard'] },
})

export const putDomainsDomainNameRenewHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('The domain name') })['~standard'],
  },
  json: { '~standard': EditDomainWillRenewRequestSchema['~standard'] },
})

export const getLinuxhostingsHandler = defineHandler({
  query: {
    '~standard': type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    })['~standard'],
  },
  response: { '~standard': type(LinuxHostingSchema).array()['~standard'] },
})

export const getLinuxhostingsDomainNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('The Linux hosting domain name.') })[
      '~standard'
    ],
  },
  response: { '~standard': LinuxHostingDetailSchema['~standard'] },
})

export const putLinuxhostingsDomainNameFtpConfigurationHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': FtpConfigurationSchema['~standard'] },
})

export const putLinuxhostingsDomainNamePhpsettingsApcuHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name') })[
      '~standard'
    ],
  },
  json: { '~standard': UpdatePhpAPcuRequestSchema['~standard'] },
})

export const getLinuxhostingsDomainNamePhpsettingsAvailableversionsHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  response: { '~standard': type(PhpVersionSchema).array()['~standard'] },
})

export const putLinuxhostingsDomainNamePhpsettingsMemorylimitHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': UpdatePhpMemoryLimitRequestSchema['~standard'] },
})

export const putLinuxhostingsDomainNamePhpsettingsVersionHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': PhpVersionSchema['~standard'] },
})

export const getLinuxhostingsDomainNameScheduledtasksHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  response: { '~standard': type(ScheduledTaskSchema).array()['~standard'] },
})

export const postLinuxhostingsDomainNameScheduledtasksHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': ScheduledTaskSchema['~standard'] },
})

export const getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', scheduledTaskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('Linux hosting domain name.'),
      scheduled_task_id: type('string').describe('Id of the scheduled task.'),
    })['~standard'],
  },
  response: { '~standard': ScheduledTaskSchema['~standard'] },
})

export const putLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', scheduledTaskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('Linux hosting domain name.'),
      scheduled_task_id: type('string').describe('Id of the scheduled task.'),
    })['~standard'],
  },
  json: { '~standard': ScheduledTaskSchema['~standard'] },
})

export const deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', scheduledTaskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('Linux hosting domain name.'),
      scheduled_task_id: type('string').describe('Id of the scheduled task.'),
    })['~standard'],
  },
})

export const putLinuxhostingsDomainNameSettingsGzipcompressionHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name') })[
      '~standard'
    ],
  },
  json: { '~standard': GzipConfigSchema['~standard'] },
})

export const postLinuxhostingsDomainNameSitesSiteNameHostheadersHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', siteName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('Linux hosting domain name.'),
      site_name: type('string').describe('Name of the site on the linux hosting.'),
    })['~standard'],
  },
  json: { '~standard': AddHostHeaderRequestSchema['~standard'] },
})

export const putLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', siteName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('Linux hosting domain name.'),
      site_name: type('string').describe(
        'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
      ),
    })['~standard'],
  },
  json: { '~standard': Http2ConfigurationSchema['~standard'] },
})

export const putLinuxhostingsDomainNameSshConfigurationHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': SshConfigurationSchema['~standard'] },
})

export const getLinuxhostingsDomainNameSshKeysHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  response: { '~standard': type(SshKeySchema).array()['~standard'] },
})

export const postLinuxhostingsDomainNameSshKeysHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': AddSshKeyRequestSchema['~standard'] },
})

export const deleteLinuxhostingsDomainNameSshKeysFingerprintHandler = defineHandler({
  param: {
    '~standard': type({
      fingerprint: type('string').describe('Fingerprint of public key.'),
      domainName: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
})

export const putLinuxhostingsDomainNameSslsettingsHostnameAutoredirectHandler = defineHandler({
  param: {
    '~standard': type({
      hostname: type('string').describe('Specific hostname.'),
      domainName: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': AutoRedirectConfigSchema['~standard'] },
})

export const putLinuxhostingsDomainNameSslsettingsHostnameLetsencryptHandler = defineHandler({
  param: {
    '~standard': type({
      hostname: type('string').describe('Specific hostname.'),
      domainName: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': LetsEncryptConfigSchema['~standard'] },
})

export const postLinuxhostingsDomainNameSubsitesHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Linux hosting domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': AddSubsiteRequestSchema['~standard'] },
})

export const deleteLinuxhostingsDomainNameSubsitesSiteNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', siteName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('Linux hosting domain name.'),
      site_name: type('string').describe('Name of the site on the linux hosting.'),
    })['~standard'],
  },
})

export const getMailboxesHandler = defineHandler({
  query: {
    '~standard': type({
      'domain_name?': type('string | null').describe(
        'Obligated domain name for getting mailboxes.',
      ),
    })['~standard'],
  },
  response: { '~standard': type(MailboxSchema).array()['~standard'] },
})

export const postMailboxesHandler = defineHandler({
  json: { '~standard': CreateMailboxRequestSchema['~standard'] },
})

export const getMailboxesMailboxNameHandler = defineHandler({
  param: { '~standard': type({ mailboxName: 'string' })['~standard'] },
  query: {
    '~standard': type({ mailbox_name: type('string').describe('Mailbox name.') })['~standard'],
  },
  response: { '~standard': MailboxDetailSchema['~standard'] },
})

export const deleteMailboxesMailboxNameHandler = defineHandler({
  param: { '~standard': type({ mailboxName: 'string' })['~standard'] },
  query: {
    '~standard': type({ mailbox_name: type('string').describe('Mailbox name.') })['~standard'],
  },
})

export const putMailboxesMailboxNameAutoforwardHandler = defineHandler({
  param: { '~standard': type({ mailboxName: 'string' })['~standard'] },
  query: {
    '~standard': type({ mailbox_name: type('string').describe('Mailbox name.') })['~standard'],
  },
  json: { '~standard': AutoForwardSchema['~standard'] },
})

export const putMailboxesMailboxNameAutoreplyHandler = defineHandler({
  param: { '~standard': type({ mailboxName: 'string' })['~standard'] },
  query: {
    '~standard': type({ mailbox_name: type('string').describe('Mailbox name.') })['~standard'],
  },
  json: { '~standard': AutoReplySchema['~standard'] },
})

export const putMailboxesMailboxNamePasswordHandler = defineHandler({
  param: { '~standard': type({ mailboxName: 'string' })['~standard'] },
  query: {
    '~standard': type({ mailbox_name: type('string').describe('Mailbox name.') })['~standard'],
  },
  json: { '~standard': UpdateMailboxPasswordRequestSchema['~standard'] },
})

export const getMailzonesDomainNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Mail zone domain name.') })[
      '~standard'
    ],
  },
  response: { '~standard': MailZoneSchema['~standard'] },
})

export const postMailzonesDomainNameAliasesHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Mail zone domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': CreateAliasRequestSchema['~standard'] },
})

export const putMailzonesDomainNameAliasesEmailAddressHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', emailAddress: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('Mail zone domain name.'),
      email_address: type('string').describe('Alias e-mail address.'),
    })['~standard'],
  },
  json: { '~standard': UpdateAliasRequestSchema['~standard'] },
})

export const deleteMailzonesDomainNameAliasesEmailAddressHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', emailAddress: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('Mail zone domain name.'),
      email_address: type('string').describe('Alias e-mail address.'),
    })['~standard'],
  },
})

export const putMailzonesDomainNameAntispamHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Mail zone domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': UpdateAntiSpamRequestSchema['~standard'] },
})

export const postMailzonesDomainNameCatchallHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Mail zone domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': CreateCatchAllRequestSchema['~standard'] },
})

export const deleteMailzonesDomainNameCatchallEmailAddressHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string', emailAddress: 'string' })['~standard'] },
  query: {
    '~standard': type({
      domain_name: type('string').describe('Mail zone domain name.'),
      email_address: type('string').describe(
        'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
      ),
    })['~standard'],
  },
})

export const postMailzonesDomainNameSmtpdomainsHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('Mail zone domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': CreateSmtpDomainRequestSchema['~standard'] },
})

export const putMailzonesDomainNameSmtpdomainsHostnameHandler = defineHandler({
  param: {
    '~standard': type({
      hostname: type('string').describe('Smtp domain name.'),
      domainName: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({ domain_name: type('string').describe('Mail zone domain name.') })[
      '~standard'
    ],
  },
  json: { '~standard': UpdateSmtpDomainRequestSchema['~standard'] },
})

export const deleteMailzonesDomainNameSmtpdomainsHostnameHandler = defineHandler({
  param: {
    '~standard': type({
      hostname: type('string').describe('Smtp domain name.'),
      domainName: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({ domain_name: type('string').describe('Mail zone domain name.') })[
      '~standard'
    ],
  },
})

export const getMysqldatabasesHandler = defineHandler({
  query: {
    '~standard': type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    })['~standard'],
  },
  response: { '~standard': type(MySqlDatabaseSchema).array()['~standard'] },
})

export const postMysqldatabasesHandler = defineHandler({
  json: { '~standard': CreateMySqlDatabaseSchema['~standard'] },
})

export const getMysqldatabasesDatabaseNameHandler = defineHandler({
  param: { '~standard': type({ databaseName: 'string' })['~standard'] },
  query: { '~standard': type({ database_name: 'string' })['~standard'] },
  response: { '~standard': MySqlDatabaseSchema['~standard'] },
})

export const deleteMysqldatabasesDatabaseNameHandler = defineHandler({
  param: { '~standard': type({ databaseName: 'string' })['~standard'] },
  query: {
    '~standard': type({ database_name: type('string').describe('Name of the database.') })[
      '~standard'
    ],
  },
})

export const getMysqldatabasesDatabaseNameUsersHandler = defineHandler({
  param: { '~standard': type({ databaseName: 'string' })['~standard'] },
  query: {
    '~standard': type({ database_name: type('string').describe('Name of the database.') })[
      '~standard'
    ],
  },
  response: { '~standard': type(MySqlUserSchema).array()['~standard'] },
})

export const postMysqldatabasesDatabaseNameUsersHandler = defineHandler({
  param: { '~standard': type({ databaseName: 'string' })['~standard'] },
  query: {
    '~standard': type({ database_name: type('string').describe('Name of the database.') })[
      '~standard'
    ],
  },
  json: { '~standard': CreateMySqlUserSchema['~standard'] },
})

export const deleteMysqldatabasesDatabaseNameUsersUserNameHandler = defineHandler({
  param: { '~standard': type({ databaseName: 'string', userName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      database_name: type('string').describe('Name of the database.'),
      user_name: type('string').describe('Name of the user.'),
    })['~standard'],
  },
})

export const putMysqldatabasesDatabaseNameUsersUserNamePasswordHandler = defineHandler({
  param: { '~standard': type({ databaseName: 'string', userName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      database_name: type('string').describe('Name of the database.'),
      user_name: type('string').describe('Name of the user.'),
    })['~standard'],
  },
  json: { '~standard': UpdateUserPasswordRequestSchema['~standard'] },
})

export const putMysqldatabasesDatabaseNameUsersUserNameStatusHandler = defineHandler({
  param: { '~standard': type({ databaseName: 'string', userName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      database_name: type('string').describe('Name of the database.'),
      user_name: type('string').describe('Name of the user.'),
    })['~standard'],
  },
  json: { '~standard': UpdateUserStatusRequestSchema['~standard'] },
})

export const getProvisioningjobsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
  query: { '~standard': type({ job_id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type(ProvisioningJobInfoSchema).or(ProvisioningJobCompletionSchema)['~standard'],
  },
})

export const getServicepacksHandler = defineHandler({
  response: { '~standard': type(ServicepackSchema).array()['~standard'] },
})

export const getSshHandler = defineHandler({
  query: {
    '~standard': type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    })['~standard'],
  },
  response: { '~standard': type(SshKeyDetailSchema).array()['~standard'] },
})

export const getSslcertificaterequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    })['~standard'],
  },
  response: { '~standard': type(SslCertificateRequestSchema).array()['~standard'] },
})

export const postSslcertificaterequestsHandler = defineHandler({
  json: { '~standard': CreateSslCertificateRequestSchema['~standard'] },
})

export const getSslcertificaterequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The id of the certificate request.'),
    })['~standard'],
  },
  response: { '~standard': SslCertificateRequestDetailSchema['~standard'] },
})

export const putSslcertificaterequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The id of the certificate request.'),
    })['~standard'],
  },
})

export const getSslcertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    })['~standard'],
  },
  response: { '~standard': type(SslCertificateSchema).array()['~standard'] },
})

export const getSslcertificatesSha1FingerprintHandler = defineHandler({
  param: { '~standard': type({ sha1Fingerprint: 'string' })['~standard'] },
  query: {
    '~standard': type({
      sha1_fingerprint: type('string').describe('The SHA-1 fingerprint of the certificate.'),
    })['~standard'],
  },
  response: { '~standard': SslCertificateDetailSchema['~standard'] },
})

export const getSslcertificatesSha1FingerprintDownloadHandler = defineHandler({
  param: { '~standard': type({ sha1Fingerprint: 'string' })['~standard'] },
  query: {
    '~standard': type({
      sha1_fingerprint: type('string').describe('The SHA-1 fingerprint of the certificate.'),
      file_format: SslCertificateFileFormatSchema,
      password: type('string').describe('The password used to protect the certificate file.<br />'),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const getWindowshostingsHandler = defineHandler({
  query: {
    '~standard': type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    })['~standard'],
  },
  response: { '~standard': type(WindowsHostingSchema).array()['~standard'] },
})

export const getWindowshostingsDomainNameHandler = defineHandler({
  param: { '~standard': type({ domainName: 'string' })['~standard'] },
  query: {
    '~standard': type({ domain_name: type('string').describe('The Windows hosting domain name.') })[
      '~standard'
    ],
  },
  response: { '~standard': WindowsHostingDetailSchema['~standard'] },
})
