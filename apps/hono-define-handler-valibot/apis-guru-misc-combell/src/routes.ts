import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The id of the account'),
    ),
    identifier: v.pipe(v.string(), v.description('Identifier for the account')),
    servicepack_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The servicepack id that defines the account.'),
    ),
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AddonSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The id of the addon'),
      ),
      name: v.pipe(v.string(), v.description('The name of the addon')),
    }),
  ),
  v.description('Addon information'),
)

export type Addon = v.InferOutput<typeof AddonSchema>

export const ServicepackSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The id of the service pack'),
      ),
      name: v.pipe(v.string(), v.description('The name of the service pack')),
    }),
  ),
  v.description('Servicepack information.'),
)

export type Servicepack = v.InferOutput<typeof ServicepackSchema>

export const AccountDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      addons: v.pipe(
        v.array(AddonSchema),
        v.description('A list of addons applied to the account.'),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The id of the account'),
      ),
      identifier: v.pipe(v.string(), v.description('Identifier for the account')),
      servicepack: ServicepackSchema,
    }),
  ),
  v.description('A detailed representation of an account.'),
)

export type AccountDetail = v.InferOutput<typeof AccountDetailSchema>

export const AddHostHeaderRequestSchema = v.partial(
  v.strictObject({
    domain_name: v.pipe(
      v.string(),
      v.description('Host header domain name (e.g. alias.be or alias.site.be).'),
    ),
  }),
)

export type AddHostHeaderRequest = v.InferOutput<typeof AddHostHeaderRequestSchema>

export const AddSshKeyRequestSchema = v.partial(
  v.strictObject({ public_key: v.pipe(v.string(), v.description('Public key')) }),
)

export type AddSshKeyRequest = v.InferOutput<typeof AddSshKeyRequestSchema>

export const AddSubsiteRequestSchema = v.partial(
  v.strictObject({
    domain_name: v.pipe(
      v.string(),
      v.description('Subsite domain name (e.g. alias.be or subsite.site.be).'),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
      ),
    ),
  }),
)

export type AddSubsiteRequest = v.InferOutput<typeof AddSubsiteRequestSchema>

export const AdditionalValidationAttributeSchema = v.partial(
  v.strictObject({
    name: v.pipe(v.string(), v.description('Additional validation attribute field name.')),
    value: v.pipe(v.string(), v.description('Additional validation attribute field value.')),
  }),
)

export type AdditionalValidationAttribute = v.InferOutput<
  typeof AdditionalValidationAttributeSchema
>

export const AliasSchema = v.partial(
  v.strictObject({
    destinations: v.pipe(
      v.array(v.string()),
      v.description('The alias destination e-mail addresses'),
    ),
    email_address: v.pipe(v.string(), v.description('The alias e-mail address')),
  }),
)

export type Alias = v.InferOutput<typeof AliasSchema>

export const AntiSpamTypesSchema = v.pipe(
  v.picklist(['none', 'advanced', 'basic']),
  v.description('Types of anti-spam scanning'),
)

export type AntiSpamTypes = v.InferOutput<typeof AntiSpamTypesSchema>

export const AntiSpamSchema = v.partial(
  v.strictObject({
    allowed_types: v.pipe(
      v.array(AntiSpamTypesSchema),
      v.description('Allowed types of anti-spam scanning for this mail zone'),
    ),
    type: AntiSpamTypesSchema,
  }),
)

export type AntiSpam = v.InferOutput<typeof AntiSpamSchema>

export const ApplicationPoolSchema = v.pipe(
  v.partial(
    v.strictObject({
      installed_net_core_runtimes: v.pipe(
        v.array(v.string()),
        v.description('The installed .NET Core runtimes for the hosting account.'),
      ),
      pipeline_mode: v.pipe(
        v.string(),
        v.description('The active pipeline mode for the hosting account.'),
      ),
      runtime: v.pipe(v.string(), v.description('The active runtime for the hosting account.')),
    }),
  ),
  v.description('The application pool for the hosting account.'),
)

export type ApplicationPool = v.InferOutput<typeof ApplicationPoolSchema>

export const AssetTypeSchema = v.pipe(
  v.picklist(['domain', 'linux_hosting', 'mysql', 'dns', 'mailbox', 'windows_hosting']),
  v.description('Asset types'),
)

export type AssetType = v.InferOutput<typeof AssetTypeSchema>

export const AutoForwardSchema = v.partial(
  v.strictObject({
    copy_to_myself: v.pipe(v.boolean(), v.description('Copy to myself')),
    email_addresses: v.pipe(
      v.array(v.string()),
      v.description('E-mail addresses to which e-mails are forwarded'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Enabled')),
  }),
)

export type AutoForward = v.InferOutput<typeof AutoForwardSchema>

export const AutoRedirectConfigSchema = v.partial(
  v.strictObject({ enabled: v.pipe(v.boolean(), v.description('Enabled')) }),
)

export type AutoRedirectConfig = v.InferOutput<typeof AutoRedirectConfigSchema>

export const AutoReplySchema = v.partial(
  v.strictObject({
    enabled: v.pipe(v.boolean(), v.description('Enabled')),
    message: v.pipe(v.string(), v.description('Message')),
    subject: v.pipe(v.string(), v.description('Subject')),
  }),
)

export type AutoReply = v.InferOutput<typeof AutoReplySchema>

export const ValidationErrorMessageSchema = v.partial(
  v.strictObject({ error_code: v.string(), error_text: v.string() }),
)

export type ValidationErrorMessage = v.InferOutput<typeof ValidationErrorMessageSchema>

export const BadRequestResponseSchema = v.partial(
  v.strictObject({
    validation_errors: v.pipe(
      v.array(ValidationErrorMessageSchema),
      v.description('A list of validation errors that occurred when processing the request.'),
    ),
  }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const CatchAllSchema = v.partial(
  v.strictObject({
    email_addresses: v.pipe(
      v.array(v.string()),
      v.description(
        'E-mail addresses to which all e-mails are sent to inexistent mailboxes or aliases',
      ),
    ),
  }),
)

export type CatchAll = v.InferOutput<typeof CatchAllSchema>

export const CompletionEstimationSchema = v.partial(
  v.strictObject({
    estimate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The estimated time when the job should be finished.<br />\r\nUnexpected delays can always occur.<br />\r\nThe value is subject to change during the provisioning.',
      ),
    ),
  }),
)

export type CompletionEstimation = v.InferOutput<typeof CompletionEstimationSchema>

export const CreateAccountSchema = v.partial(
  v.strictObject({
    ftp_password: v.pipe(
      v.string(),
      v.description(
        'Ftp password for the account.<br />\r\nApplies only if the servicepack contains hosting.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      ),
    ),
    identifier: v.pipe(
      v.string(),
      v.description(
        'An identifier for the account.<br />\r\nShould be a domain name for hosting accounts.',
      ),
    ),
    servicepack_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The servicepack id that defines the account.'),
    ),
  }),
)

export type CreateAccount = v.InferOutput<typeof CreateAccountSchema>

export const CreateAliasRequestSchema = v.partial(
  v.strictObject({
    destinations: v.pipe(
      v.array(v.string()),
      v.description('The alias destination e-mail addresses'),
    ),
    email_address: v.pipe(v.string(), v.description('The alias e-mail')),
  }),
)

export type CreateAliasRequest = v.InferOutput<typeof CreateAliasRequestSchema>

export const CreateCatchAllRequestSchema = v.partial(
  v.strictObject({
    email_address: v.pipe(
      v.string(),
      v.description(
        'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
      ),
    ),
  }),
)

export type CreateCatchAllRequest = v.InferOutput<typeof CreateCatchAllRequestSchema>

export const CreateMailboxRequestSchema = v.partial(
  v.strictObject({
    account_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Mail zone account id'),
    ),
    email_address: v.pipe(v.string(), v.description('E-mail address')),
    password: v.pipe(
      v.string(),
      v.description(
        'The password for the mailbox.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      ),
    ),
  }),
)

export type CreateMailboxRequest = v.InferOutput<typeof CreateMailboxRequestSchema>

export const CreateMySqlDatabaseSchema = v.partial(
  v.strictObject({
    account_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The id of the account on which to create the database.'),
    ),
    database_name: v.pipe(
      v.string(),
      v.description(
        'The name for the database. This will be prefixed during provisioning.\r\nThe provided name during creation will be different from the provisioned database name.',
      ),
    ),
    password: v.pipe(
      v.string(),
      v.description(
        'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      ),
    ),
  }),
)

export type CreateMySqlDatabase = v.InferOutput<typeof CreateMySqlDatabaseSchema>

export const CreateMySqlUserSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description(
        'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
      ),
    ),
    password: v.pipe(
      v.string(),
      v.description(
        'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      ),
    ),
  }),
)

export type CreateMySqlUser = v.InferOutput<typeof CreateMySqlUserSchema>

export const CreateSmtpDomainRequestSchema = v.partial(
  v.strictObject({ hostname: v.pipe(v.string(), v.description('The smtp domain name')) }),
)

export type CreateSmtpDomainRequest = v.InferOutput<typeof CreateSmtpDomainRequestSchema>

export const SslCertificateTypeSchema = v.pipe(
  v.picklist(['standard', 'multi_domain', 'wildcard']),
  v.description(
    'The type of the certificate:\r\n<ul><li>Standard: Certificate for a single domain.</li><li>Multi domain: Certificate for multiple (sub)domains belonging to the same owner.</li><li>Wildcard: Certificate for all the subdomains.</li></ul>',
  ),
)

export type SslCertificateType = v.InferOutput<typeof SslCertificateTypeSchema>

export const SslCertificateValidationLevelSchema = v.pipe(
  v.picklist(['domain_validated', 'organization_validated', 'extended_validated']),
  v.description(
    'The validation level of the certificate:\r\n<ul><li>Domain validated: Basic check of the identity of the owner of the domain name.</li><li>Organization validated: Company details are verified and integrated in the certificate.</li><li>Extended validated: A thorough verification of your domain name and company details.</li></ul>',
  ),
)

export type SslCertificateValidationLevel = v.InferOutput<
  typeof SslCertificateValidationLevelSchema
>

export const CreateSslCertificateRequestSchema = v.partial(
  v.strictObject({
    additional_validation_attributes: v.pipe(
      v.array(AdditionalValidationAttributeSchema),
      v.description(
        'List of additional validation attributes for the certificate when choosing organization or extended validation.\r\n<table><tr><th>Name</th><th>Info</th><th>Required</th></tr><tr><td>Firstname</td><td>Firstname of the technical contact</td><td>Yes</td></tr><tr><td>Lastname</td><td>Lastname of the technical contact</td><td>Yes</td></tr><tr><td>Phone</td><td>Phone of the technical contact</td><td>Yes</td></tr><tr><td>EmailAddress</td><td>Email address of the technical contact</td><td>Yes</td></tr><tr><td>Street</td><td>Address street of the organization</td><td>Yes</td></tr><tr><td>Number</td><td>Address house number of the organization</td><td>Yes</td></tr><tr><td>PostalCode</td><td>Address postal code of the organization</td><td>Yes</td></tr><tr><td>VatCountryCode</td><td>VAT country code of the organization, ISO 3166-1 alpha-2 country code</td><td>Yes</td></tr><tr><td>OrganizationNumber</td><td>Business number of the organization</td><td>No</td></tr></table>',
      ),
    ),
    certificate_type: SslCertificateTypeSchema,
    csr: v.pipe(
      v.string(),
      v.description(
        "The certificate signing request data.<br />\r\nThe certificate signing request subject should contain following attributes:<br /><table><tr><th>Name</th><th>Code</th><th>Format</th></tr><tr><td>CommonName</td><td>CN</td><td>Valid domain name, for example site.be, alias.site.be or *.site.be</td></tr><tr><td>Country</td><td>C</td><td>ISO 3166-1 alpha-2 country code</td></tr><tr><td>State</td><td>ST</td><td></td></tr><tr><td>Locality</td><td>L</td><td></td></tr><tr><td>Organization</td><td>O</td><td></td></tr><tr><td>EmailAddress</td><td>E</td><td>Valid email address</td></tr></table>\r\nThe certificate signing request should also contain all the additional aliases and domains (SAN's) for the certificate.",
      ),
    ),
    validation_level: SslCertificateValidationLevelSchema,
  }),
)

export type CreateSslCertificateRequest = v.InferOutput<typeof CreateSslCertificateRequestSchema>

export const DnsRecordSchema = v.strictObject({
  content: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The id of the record\r\nThis value is ignored for creation of new records.'),
    ),
  ),
  port: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
      ),
    ),
  ),
  priority: v.pipe(
    v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      10,
    ),
    v.description(
      'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
    ),
  ),
  protocol: v.pipe(
    v.optional(v.string(), 'TCP'),
    v.description(
      'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
    ),
  ),
  record_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
      ),
    ),
  ),
  service: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
      ),
    ),
  ),
  target: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
      ),
    ),
  ),
  ttl: v.pipe(
    v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      3600,
    ),
    v.description(
      'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
    ),
  ),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description('The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).'),
    ),
  ),
  weight: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)), 0),
    v.description(
      'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
    ),
  ),
})

export type DnsRecord = v.InferOutput<typeof DnsRecordSchema>

export const DomainSchema = v.partial(
  v.strictObject({
    domain_name: v.pipe(v.string(), v.description('The domain name')),
    expiration_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration date of the domain'),
    ),
    will_renew: v.pipe(
      v.boolean(),
      v.description(
        'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
      ),
    ),
  }),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const NameServerSchema = v.partial(
  v.strictObject({
    ip: v.pipe(v.string(), v.description('Nameserver ip')),
    name: v.pipe(v.string(), v.description('Nameserver name')),
  }),
)

export type NameServer = v.InferOutput<typeof NameServerSchema>

export const RegistrantSchema = v.partial(
  v.strictObject({
    address: v.pipe(v.string(), v.description('Address of the registrant.')),
    city: v.pipe(v.string(), v.description('City of the registrant.')),
    company_name: v.pipe(
      v.string(),
      v.description(
        'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
      ),
    ),
    country_code: v.pipe(
      v.string(),
      v.description("Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ..."),
    ),
    email: v.pipe(v.string(), v.description('Email of the registrant.')),
    enterprise_number: v.pipe(
      v.string(),
      v.description("Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'"),
    ),
    fax: v.pipe(v.string(), v.description("Fax of the registrant.\r\nSyntax: '+32.123456789'")),
    first_name: v.pipe(v.string(), v.description('First name of the registrant.')),
    language_code: v.pipe(
      v.string(),
      v.description("Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ..."),
    ),
    last_name: v.pipe(v.string(), v.description('Last name of the registrant.')),
    phone: v.pipe(
      v.string(),
      v.description("Phone of the registrant.<br />\r\nSyntax: '+32.123456789'"),
    ),
    postal_code: v.pipe(v.string(), v.description('Postal code of the registrant.')),
  }),
)

export type Registrant = v.InferOutput<typeof RegistrantSchema>

export const DomainDetailSchema = v.partial(
  v.strictObject({
    can_toggle_renew: v.pipe(
      v.boolean(),
      v.description('Indication if the domain renew state can be changed.'),
    ),
    domain_name: v.pipe(v.string(), v.description('The domain name')),
    expiration_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration date of the domain'),
    ),
    name_servers: v.pipe(v.array(NameServerSchema), v.description('Nameservers of the domain')),
    registrant: RegistrantSchema,
    will_renew: v.pipe(
      v.boolean(),
      v.description(
        'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
      ),
    ),
  }),
)

export type DomainDetail = v.InferOutput<typeof DomainDetailSchema>

export const EditDomainWillRenewRequestSchema = v.partial(
  v.strictObject({ will_renew: v.pipe(v.boolean(), v.description('Indication of renewal.')) }),
)

export type EditDomainWillRenewRequest = v.InferOutput<typeof EditDomainWillRenewRequestSchema>

export const EditNameServersSchema = v.partial(
  v.strictObject({
    domain_name: v.pipe(v.string(), v.description('The domain name to register.')),
    name_servers: v.pipe(v.array(v.string()), v.description('List of name servers.')),
  }),
)

export type EditNameServers = v.InferOutput<typeof EditNameServersSchema>

export const ExtraFieldSchema = v.partial(
  v.strictObject({
    name: v.pipe(v.string(), v.description('Registrant extra field name.')),
    value: v.pipe(v.string(), v.description('Registrant extra field value.')),
  }),
)

export type ExtraField = v.InferOutput<typeof ExtraFieldSchema>

export const FtpConfigurationSchema = v.partial(
  v.strictObject({ enabled: v.pipe(v.boolean(), v.description('Enable or disable FTP.')) }),
)

export type FtpConfiguration = v.InferOutput<typeof FtpConfigurationSchema>

export const GzipConfigSchema = v.partial(
  v.strictObject({ enabled: v.pipe(v.boolean(), v.description('Enabled')) }),
)

export type GzipConfig = v.InferOutput<typeof GzipConfigSchema>

export const HostHeaderSchema = v.pipe(
  v.partial(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description('Indicates if the host header is applied on the web server.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the host header.')),
    }),
  ),
  v.description('A host header identifies a web domain.'),
)

export type HostHeader = v.InferOutput<typeof HostHeaderSchema>

export const Http2ConfigurationSchema = v.partial(
  v.strictObject({ enabled: v.pipe(v.boolean(), v.description('Enable or disable HTTP/2.')) }),
)

export type Http2Configuration = v.InferOutput<typeof Http2ConfigurationSchema>

export const LetsEncryptConfigSchema = v.partial(
  v.strictObject({ enabled: v.pipe(v.boolean(), v.description('Enabled')) }),
)

export type LetsEncryptConfig = v.InferOutput<typeof LetsEncryptConfigSchema>

export const LinuxHostingSchema = v.partial(
  v.strictObject({
    domain_name: v.pipe(v.string(), v.description('Domain name for the Linux hosting account.')),
    servicepack_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of Linux hosting service package.'),
    ),
  }),
)

export type LinuxHosting = v.InferOutput<typeof LinuxHostingSchema>

export const LinuxIpTypeSchema = v.pipe(
  v.picklist(['dedicated', 'shared']),
  v.description('Type of the hosting IP address (dedicated or shared)'),
)

export type LinuxIpType = v.InferOutput<typeof LinuxIpTypeSchema>

export const LinuxSiteSchema = v.partial(
  v.strictObject({
    host_headers: v.pipe(v.array(HostHeaderSchema), v.description('Host headers for the website.')),
    http2_enabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether http/2 protocol is enabled for the website.'),
    ),
    https_redirect_enabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether automatic https redirection is enabled for the website.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the website.')),
    path: v.pipe(v.string(), v.description('The path of the website.')),
    ssl_enabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether ssl is enabled for the website.'),
    ),
  }),
)

export type LinuxSite = v.InferOutput<typeof LinuxSiteSchema>

export const LinuxHostingDetailSchema = v.partial(
  v.strictObject({
    actual_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Used webspace size in MB'),
    ),
    domain_name: v.pipe(v.string(), v.description('Domain name for the Linux hosting account.')),
    ftp_enabled: v.pipe(
      v.boolean(),
      v.description('Indicates whether ftp is enabled for the hosting account.'),
    ),
    ftp_username: v.pipe(v.string(), v.description('Ftp username')),
    ip: v.pipe(v.string(), v.description('Linux hosting IP address')),
    ip_type: LinuxIpTypeSchema,
    max_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum webspace size in MB'),
    ),
    max_webspace_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum webspace size in MB<br />\r\nUse max_size instead.'),
      v.metadata({ deprecated: true }),
    ),
    mysql_database_names: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of mysql databases linked to the hosting account.<br />\r\nDetails of the database can be read using the mysql database detail.',
      ),
    ),
    php_version: v.pipe(
      v.string(),
      v.description('The active php version for the hosting account.'),
    ),
    servicepack_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of Linux hosting service package.'),
    ),
    sites: v.pipe(
      v.array(LinuxSiteSchema),
      v.description('A list of websites on the hosting account.'),
    ),
    ssh_host: v.pipe(v.string(), v.description('Ssh host of the linux hosting account')),
    ssh_username: v.pipe(v.string(), v.description('Ssh username')),
    webspace_usage: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Used webspace size in MB<br />\r\nUse actual_size instead.'),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type LinuxHostingDetail = v.InferOutput<typeof LinuxHostingDetailSchema>

export const MailZoneAccountSchema = v.partial(
  v.strictObject({
    account_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Mail zone account id, use this value to create a mailbox'),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Size of mailbox(es) in MB'),
    ),
  }),
)

export type MailZoneAccount = v.InferOutput<typeof MailZoneAccountSchema>

export const SmtpDomainSchema = v.partial(
  v.strictObject({
    enabled: v.pipe(v.boolean(), v.description('Enabled')),
    hostname: v.pipe(v.string(), v.description('The smtp domain name')),
  }),
)

export type SmtpDomain = v.InferOutput<typeof SmtpDomainSchema>

export const MailZoneSchema = v.partial(
  v.strictObject({
    aliases: v.pipe(
      v.array(AliasSchema),
      v.description(
        'List of aliases on the mail zone<br />\r\nAn alias is an e-mail address (alias) that automatically forwards received e-mails to another e-mail address (destination).',
      ),
    ),
    anti_spam: AntiSpamSchema,
    available_accounts: v.pipe(
      v.array(MailZoneAccountSchema),
      v.description('List of mail zone accounts with their mailbox size.'),
    ),
    catch_all: CatchAllSchema,
    enabled: v.pipe(v.boolean(), v.description('Indicates whether the mail zone is enabled.')),
    name: v.string(),
    smtp_domains: v.pipe(
      v.array(SmtpDomainSchema),
      v.description(
        'List of extra smtp domains on the mail zone<br />\r\nSMTP domain names allow you to link multiple domain names to a single e-mail address.<br />\r\nE-mails sent to an SMTP domain will be caught by the respective e-mail address on the main domain name.',
      ),
    ),
  }),
)

export type MailZone = v.InferOutput<typeof MailZoneSchema>

export const MailboxSchema = v.partial(
  v.strictObject({
    actual_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Used size in MB'),
    ),
    max_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum size in MB'),
    ),
    name: v.string(),
  }),
)

export type Mailbox = v.InferOutput<typeof MailboxSchema>

export const MailboxDetailSchema = v.partial(
  v.strictObject({
    actual_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Used size in MB'),
    ),
    auto_forward: AutoForwardSchema,
    auto_reply: AutoReplySchema,
    login: v.pipe(v.string(), v.description('Login to connect with the mailbox')),
    max_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum size in MB'),
    ),
    name: v.string(),
  }),
)

export type MailboxDetail = v.InferOutput<typeof MailboxDetailSchema>

export const MySqlDatabaseSchema = v.partial(
  v.strictObject({
    account_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The account id for the database.'),
    ),
    actual_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The actual size in MB for the database.'),
    ),
    hostname: v.pipe(v.string(), v.description('Hostname')),
    max_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximim size in MB for the database.'),
    ),
    name: v.pipe(v.string(), v.description('Database name')),
    user_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of users.'),
    ),
  }),
)

export type MySqlDatabase = v.InferOutput<typeof MySqlDatabaseSchema>

export const UserRightsSchema = v.pipe(
  v.picklist(['read_and_write', 'read_only']),
  v.description('User rights'),
)

export type UserRights = v.InferOutput<typeof UserRightsSchema>

export const MySqlUserSchema = v.partial(
  v.strictObject({
    enabled: v.pipe(v.boolean(), v.description('User status')),
    name: v.pipe(v.string(), v.description('User name')),
    rights: UserRightsSchema,
  }),
)

export type MySqlUser = v.InferOutput<typeof MySqlUserSchema>

export const PhpVersionSchema = v.partial(
  v.strictObject({ version: v.pipe(v.string(), v.description('Php version')) }),
)

export type PhpVersion = v.InferOutput<typeof PhpVersionSchema>

export const ProvisioningJobCompletionSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The id of the job.')),
    resource_links: v.pipe(v.array(v.string()), v.description('Links to the created resource(s).')),
  }),
)

export type ProvisioningJobCompletion = v.InferOutput<typeof ProvisioningJobCompletionSchema>

export const ProvisioningJobStatusSchema = v.pipe(
  v.picklist(['ongoing', 'cancelled', 'failed', 'finished']),
  v.description('Current job status'),
)

export type ProvisioningJobStatus = v.InferOutput<typeof ProvisioningJobStatusSchema>

export const ProvisioningJobInfoSchema = v.partial(
  v.strictObject({
    completion: CompletionEstimationSchema,
    id: v.pipe(v.string(), v.description('The id of the job.')),
    status: ProvisioningJobStatusSchema,
  }),
)

export type ProvisioningJobInfo = v.InferOutput<typeof ProvisioningJobInfoSchema>

export const RegistrantInputSchema = v.partial(
  v.strictObject({
    address: v.pipe(v.string(), v.description('Address of the registrant.')),
    city: v.pipe(v.string(), v.description('City of the registrant.')),
    company_name: v.pipe(
      v.string(),
      v.description(
        'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
      ),
    ),
    country_code: v.pipe(
      v.string(),
      v.description("Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ..."),
    ),
    email: v.pipe(v.string(), v.description('Email of the registrant.')),
    enterprise_number: v.pipe(
      v.string(),
      v.description("Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'"),
    ),
    extra_fields: v.pipe(
      v.array(ExtraFieldSchema),
      v.description(
        "List of registrant extra fields for the domain name.\r\n<table><tr><th>Extension</th><th>Registrant specifics</th><th>Required extra field(s)</th></tr><tr><td>.dk</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.fr</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.it</td><td>is an individual and has country code 'IT'</td><td>CodiceFiscal</td></tr><tr><td>.it</td><td>is an individual and has not country code 'IT'</td><td>PassportNumber</td></tr><tr><td>.nu</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.nu</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.se</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.se</td><td>is an individual</td><td>PassportNumber</td></tr></table>",
      ),
    ),
    fax: v.pipe(v.string(), v.description("Fax of the registrant.\r\nSyntax: '+32.123456789'")),
    first_name: v.pipe(v.string(), v.description('First name of the registrant.')),
    language_code: v.pipe(
      v.string(),
      v.description("Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ..."),
    ),
    last_name: v.pipe(v.string(), v.description('Last name of the registrant.')),
    phone: v.pipe(
      v.string(),
      v.description("Phone of the registrant.<br />\r\nSyntax: '+32.123456789'"),
    ),
    postal_code: v.pipe(v.string(), v.description('Postal code of the registrant.')),
  }),
)

export type RegistrantInput = v.InferOutput<typeof RegistrantInputSchema>

export const RegisterDomainSchema = v.partial(
  v.strictObject({
    domain_name: v.pipe(
      v.string(),
      v.description(
        'The domain name to register.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
      ),
    ),
    name_servers: v.pipe(
      v.array(v.string()),
      v.description(
        'List of name servers. When empty, the registation will be done on default name servers.',
      ),
    ),
    registrant: RegistrantInputSchema,
  }),
)

export type RegisterDomain = v.InferOutput<typeof RegisterDomainSchema>

export const ScheduledTaskSchema = v.partial(
  v.strictObject({
    cron_expression: v.pipe(
      v.string(),
      v.description(
        'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
      ),
    ),
    enabled: v.pipe(v.boolean(), v.description('Enabled.')),
    id: v.pipe(
      v.string(),
      v.description(
        'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
      ),
    ),
    script_location: v.pipe(
      v.string(),
      v.description('Absolute path from this linux hosting to execute.'),
    ),
  }),
)

export type ScheduledTask = v.InferOutput<typeof ScheduledTaskSchema>

export const SiteBindingSchema = v.pipe(
  v.partial(
    v.strictObject({
      cert_thumbprint: v.pipe(
        v.string(),
        v.description('The certificate thumbprint of the site binding.'),
      ),
      host_name: v.pipe(v.string(), v.description('The host name of the site binding.')),
      ip_address: v.pipe(v.string(), v.description('The IP address of the site binding.')),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The port of the site binding.'),
      ),
      protocol: v.pipe(v.string(), v.description('The protocol of the site binding.')),
      ssl_enabled: v.pipe(
        v.boolean(),
        v.description('Indicates whether ssl is enabled for the binding.'),
      ),
    }),
  ),
  v.description('A site binding identifies a web domain.'),
)

export type SiteBinding = v.InferOutput<typeof SiteBindingSchema>

export const SshConfigurationSchema = v.partial(
  v.strictObject({ enabled: v.pipe(v.boolean(), v.description('Enable or disable SSH.')) }),
)

export type SshConfiguration = v.InferOutput<typeof SshConfigurationSchema>

export const SshKeySchema = v.partial(
  v.strictObject({
    fingerprint: v.pipe(
      v.string(),
      v.description(
        'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
      ),
    ),
    public_key: v.pipe(v.string(), v.description('Public key')),
  }),
)

export type SshKey = v.InferOutput<typeof SshKeySchema>

export const SshKeyDetailSchema = v.partial(
  v.strictObject({
    fingerprint: v.pipe(
      v.string(),
      v.description(
        'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
      ),
    ),
    linux_hostings: v.pipe(
      v.array(v.string()),
      v.description('List of Linux hostings where SSH key is attached'),
    ),
    public_key: v.pipe(v.string(), v.description('Public key')),
  }),
)

export type SshKeyDetail = v.InferOutput<typeof SshKeyDetailSchema>

export const SslCertificateSchema = v.partial(
  v.strictObject({
    common_name: v.pipe(
      v.string(),
      v.description('The common name (e.g. domain.com) of the certificate.'),
    ),
    expires_after: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The exact time the certificate will expire.'),
    ),
    sha1_fingerprint: v.pipe(
      v.string(),
      v.description(
        'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
      ),
    ),
    type: SslCertificateTypeSchema,
    validation_level: SslCertificateValidationLevelSchema,
  }),
)

export type SslCertificate = v.InferOutput<typeof SslCertificateSchema>

export const SslSubjectAltNameTypeSchema = v.pipe(
  v.picklist(['dns', 'ip']),
  v.description('The type of the alt name:\r\n<ul><li>Dns</li><li>Ip</li></ul>'),
)

export type SslSubjectAltNameType = v.InferOutput<typeof SslSubjectAltNameTypeSchema>

export const SslSubjectAltNameSchema = v.partial(
  v.strictObject({
    type: SslSubjectAltNameTypeSchema,
    value: v.pipe(v.string(), v.description('The value of the alt name.')),
  }),
)

export type SslSubjectAltName = v.InferOutput<typeof SslSubjectAltNameSchema>

export const SslCertificateDetailSchema = v.partial(
  v.strictObject({
    common_name: v.pipe(
      v.string(),
      v.description('The common name (e.g. domain.com) of the certificate.'),
    ),
    expires_after: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The exact time the certificate will expire.'),
    ),
    sha1_fingerprint: v.pipe(
      v.string(),
      v.description(
        'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
      ),
    ),
    subject_alt_names: v.pipe(
      v.array(SslSubjectAltNameSchema),
      v.description('The list of all supported dns names in the certificate.'),
    ),
    type: SslCertificateTypeSchema,
    validation_level: SslCertificateValidationLevelSchema,
  }),
)

export type SslCertificateDetail = v.InferOutput<typeof SslCertificateDetailSchema>

export const SslCertificateFileFormatSchema = v.pipe(
  v.literal('pfx'),
  v.description(
    'The file format of the returned file stream:\r\n<ul><li>PFX: Also known as PKCS #12, is a single, password protected certificate archive that contains the entire certificate chain plus the matching private key.</li></ul>',
  ),
)

export type SslCertificateFileFormat = v.InferOutput<typeof SslCertificateFileFormatSchema>

export const SslCertificateVendorSchema = v.pipe(
  v.literal('sectigo'),
  v.description('The vendor of the certificate.'),
)

export type SslCertificateVendor = v.InferOutput<typeof SslCertificateVendorSchema>

export const SslCertificateRequestSchema = v.partial(
  v.strictObject({
    certificate_type: SslCertificateTypeSchema,
    common_name: v.pipe(v.string(), v.description('The common name of the certificate request.')),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The id of the certificate request.'),
    ),
    order_code: v.pipe(v.string(), v.description('The order code of the certificate request.')),
    validation_level: SslCertificateValidationLevelSchema,
    vendor: SslCertificateVendorSchema,
  }),
)

export type SslCertificateRequest = v.InferOutput<typeof SslCertificateRequestSchema>

export const SslCertificateRequestValidationTypeSchema = v.pipe(
  v.picklist(['dns', 'file', 'email']),
  v.description('The domain validation verification type.'),
)

export type SslCertificateRequestValidationType = v.InferOutput<
  typeof SslCertificateRequestValidationTypeSchema
>

export const SslCertificateRequestValidationSchema = v.partial(
  v.strictObject({
    auto_validated: v.pipe(
      v.boolean(),
      v.description(
        'Returns true if no user interaction is required and the domain validation will be verified automatic.',
      ),
    ),
    cname_validation_content: v.pipe(
      v.string(),
      v.description(
        'The value-part (Point To) of the CNAME-record that must be created as part of domain verification.',
      ),
    ),
    cname_validation_name: v.pipe(
      v.string(),
      v.description(
        'The host-part (Name) of the CNAME-record that must be created as part of domain verification.',
      ),
    ),
    dns_name: v.pipe(v.string(), v.description('A domain name of the certificate.')),
    email_addresses: v.pipe(
      v.array(v.string()),
      v.description('An array of eligible domain verification email addresses.'),
    ),
    file_validation_content: v.pipe(
      v.array(v.string()),
      v.description(
        'The content your verification file must contain, consisting of three lines of plain-text.',
      ),
    ),
    file_validation_url_http: v.pipe(
      v.string(),
      v.description(
        'The URL (http format) your verification file must be uploaded to as part of domain verification.',
      ),
    ),
    file_validation_url_https: v.pipe(
      v.string(),
      v.description(
        'The URL (https format) your verification file must be uploaded to as part of domain verification.',
      ),
    ),
    type: SslCertificateRequestValidationTypeSchema,
  }),
)

export type SslCertificateRequestValidation = v.InferOutput<
  typeof SslCertificateRequestValidationSchema
>

export const SslCertificateRequestDetailSchema = v.partial(
  v.strictObject({
    certificate_type: SslCertificateTypeSchema,
    common_name: v.pipe(v.string(), v.description('The common name of the certificate request.')),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The id of the certificate request.'),
    ),
    order_code: v.pipe(v.string(), v.description('The order code of the certificate request.')),
    subject_alt_names: v.pipe(
      v.array(SslSubjectAltNameSchema),
      v.description('The list of all supported domains in the certificate.'),
    ),
    validation_level: SslCertificateValidationLevelSchema,
    validations: v.pipe(
      v.array(SslCertificateRequestValidationSchema),
      v.description(
        'The list of dns names to be validated with the information related to domain verification.',
      ),
    ),
    vendor: SslCertificateVendorSchema,
  }),
)

export type SslCertificateRequestDetail = v.InferOutput<typeof SslCertificateRequestDetailSchema>

export const TransferDomainSchema = v.partial(
  v.strictObject({
    auth_code: v.pipe(
      v.string(),
      v.description('Authorization code which allows the transfer to execute.'),
    ),
    domain_name: v.pipe(
      v.string(),
      v.description(
        'The domain name to transfer.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
      ),
    ),
    name_servers: v.pipe(
      v.array(v.string()),
      v.description(
        'List of name servers. When empty, the transfer will be done on default name servers.',
      ),
    ),
    registrant: RegistrantInputSchema,
  }),
)

export type TransferDomain = v.InferOutput<typeof TransferDomainSchema>

export const UpdateAliasRequestSchema = v.partial(
  v.strictObject({
    destinations: v.pipe(
      v.array(v.string()),
      v.description('The alias destination e-mail addresses'),
    ),
  }),
)

export type UpdateAliasRequest = v.InferOutput<typeof UpdateAliasRequestSchema>

export const UpdateAntiSpamRequestSchema = v.partial(v.strictObject({ type: AntiSpamTypesSchema }))

export type UpdateAntiSpamRequest = v.InferOutput<typeof UpdateAntiSpamRequestSchema>

export const UpdateMailboxPasswordRequestSchema = v.partial(
  v.strictObject({
    password: v.pipe(
      v.string(),
      v.description(
        'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      ),
    ),
  }),
)

export type UpdateMailboxPasswordRequest = v.InferOutput<typeof UpdateMailboxPasswordRequestSchema>

export const UpdatePhpAPcuRequestSchema = v.partial(
  v.strictObject({
    apcu_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The APcu size.'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Enables or disables APC.')),
  }),
)

export type UpdatePhpAPcuRequest = v.InferOutput<typeof UpdatePhpAPcuRequestSchema>

export const UpdatePhpMemoryLimitRequestSchema = v.partial(
  v.strictObject({
    memory_limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The php memory limit'),
    ),
  }),
)

export type UpdatePhpMemoryLimitRequest = v.InferOutput<typeof UpdatePhpMemoryLimitRequestSchema>

export const UpdateSmtpDomainRequestSchema = v.partial(
  v.strictObject({ enabled: v.pipe(v.boolean(), v.description('Enabled')) }),
)

export type UpdateSmtpDomainRequest = v.InferOutput<typeof UpdateSmtpDomainRequestSchema>

export const UpdateUserPasswordRequestSchema = v.partial(
  v.strictObject({
    password: v.pipe(
      v.string(),
      v.description(
        'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
      ),
    ),
  }),
)

export type UpdateUserPasswordRequest = v.InferOutput<typeof UpdateUserPasswordRequestSchema>

export const UpdateUserStatusRequestSchema = v.partial(
  v.strictObject({ enabled: v.pipe(v.boolean(), v.description('Enabled')) }),
)

export type UpdateUserStatusRequest = v.InferOutput<typeof UpdateUserStatusRequestSchema>

export const WindowsHostingSchema = v.partial(
  v.strictObject({
    domain_name: v.pipe(v.string(), v.description('Domain name for the Windows hosting account.')),
    servicepack_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of Windows hosting service package.'),
    ),
  }),
)

export type WindowsHosting = v.InferOutput<typeof WindowsHostingSchema>

export const WindowsIpTypeSchema = v.pipe(
  v.picklist(['dedicated', 'shared']),
  v.description('Type of the hosting IP address (dedicated or shared)'),
)

export type WindowsIpType = v.InferOutput<typeof WindowsIpTypeSchema>

export const WindowsSiteSchema = v.partial(
  v.strictObject({
    bindings: v.pipe(v.array(SiteBindingSchema), v.description('The bindings for the website.')),
    name: v.pipe(v.string(), v.description('The name of the website.')),
    path: v.pipe(v.string(), v.description('The path of the website.')),
  }),
)

export type WindowsSite = v.InferOutput<typeof WindowsSiteSchema>

export const WindowsHostingDetailSchema = v.partial(
  v.strictObject({
    actual_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Used webspace size in MB'),
    ),
    application_pool: ApplicationPoolSchema,
    domain_name: v.pipe(v.string(), v.description('Domain name for the Windows hosting account.')),
    ftp_username: v.pipe(v.string(), v.description('Ftp username')),
    ip: v.pipe(v.string(), v.description('Windows hosting IP address')),
    ip_type: WindowsIpTypeSchema,
    max_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum webspace size in MB'),
    ),
    mssql_database_names: v.pipe(
      v.array(v.string()),
      v.description('A list of mssql databases linked to the hosting account.<br />'),
    ),
    servicepack_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of Windows hosting service package.'),
    ),
    sites: v.pipe(
      v.array(WindowsSiteSchema),
      v.description('A list of websites on the hosting account.'),
    ),
  }),
)

export type WindowsHostingDetail = v.InferOutput<typeof WindowsHostingDetailSchema>

export const getAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      skip: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The number of items to skip in the resultset.'),
      ),
      take: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      ),
      asset_type: AssetTypeSchema,
      identifier: v.pipe(
        v.nullable(v.string()),
        v.description('Return only accounts, matching the specified identifier.'),
      ),
    }),
  ),
  response: v.array(AccountSchema),
})

export const postAccountsHandler = defineHandler({ json: CreateAccountSchema })

export const getAccountsAccountIdHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('The id of the account.'),
    ),
  }),
  response: AccountDetailSchema,
})

export const getDnsDomainNameRecordsHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('The domain name.')),
    skip: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The number of items to skip in the resultset.'),
      ),
    ),
    take: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters records matching the type. Most other filters only apply when this filter is specified.',
        ),
      ),
    ),
    record_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
        ),
      ),
    ),
    service: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters records for the service. This filter only applies to lookups of SRV records.',
        ),
      ),
    ),
  }),
  response: v.array(DnsRecordSchema),
})

export const postDnsDomainNameRecordsHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('The domain name.')) }),
  json: DnsRecordSchema,
})

export const getDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: v.object({ domainName: v.string(), recordId: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('The domain name.')),
    record_id: v.pipe(v.string(), v.description('The id of the record.')),
  }),
  response: DnsRecordSchema,
})

export const putDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: v.object({ domainName: v.string(), recordId: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('The domain name.')),
    record_id: v.pipe(v.string(), v.description('The id of the record.')),
  }),
  json: DnsRecordSchema,
})

export const deleteDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: v.object({ domainName: v.string(), recordId: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('The domain name.')),
    record_id: v.pipe(v.string(), v.description('The id of the record.')),
  }),
})

export const getDomainsHandler = defineHandler({
  query: v.partial(
    v.object({
      skip: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The number of items to skip in the resultset.'),
      ),
      take: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      ),
    }),
  ),
  response: v.array(DomainSchema),
})

export const postDomainsRegistrationsHandler = defineHandler({ json: RegisterDomainSchema })

export const postDomainsTransfersHandler = defineHandler({ json: TransferDomainSchema })

export const getDomainsDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('The domain name')) }),
  response: DomainDetailSchema,
})

export const putDomainsDomainNameNameserversHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('The domain name')) }),
  json: EditNameServersSchema,
})

export const putDomainsDomainNameRenewHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('The domain name')) }),
  json: EditDomainWillRenewRequestSchema,
})

export const getLinuxhostingsHandler = defineHandler({
  query: v.partial(
    v.object({
      skip: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The number of items to skip in the resultset.'),
      ),
      take: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      ),
    }),
  ),
  response: v.array(LinuxHostingSchema),
})

export const getLinuxhostingsDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('The Linux hosting domain name.')),
  }),
  response: LinuxHostingDetailSchema,
})

export const putLinuxhostingsDomainNameFtpConfigurationHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  json: FtpConfigurationSchema,
})

export const putLinuxhostingsDomainNamePhpsettingsApcuHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name')) }),
  json: UpdatePhpAPcuRequestSchema,
})

export const getLinuxhostingsDomainNamePhpsettingsAvailableversionsHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  response: v.array(PhpVersionSchema),
})

export const putLinuxhostingsDomainNamePhpsettingsMemorylimitHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  json: UpdatePhpMemoryLimitRequestSchema,
})

export const putLinuxhostingsDomainNamePhpsettingsVersionHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  json: PhpVersionSchema,
})

export const getLinuxhostingsDomainNameScheduledtasksHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  response: v.array(ScheduledTaskSchema),
})

export const postLinuxhostingsDomainNameScheduledtasksHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  json: ScheduledTaskSchema,
})

export const getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: v.object({ domainName: v.string(), scheduledTaskId: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
    scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
  }),
  response: ScheduledTaskSchema,
})

export const putLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: v.object({ domainName: v.string(), scheduledTaskId: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
    scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
  }),
  json: ScheduledTaskSchema,
})

export const deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: v.object({ domainName: v.string(), scheduledTaskId: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
    scheduled_task_id: v.pipe(v.string(), v.description('Id of the scheduled task.')),
  }),
})

export const putLinuxhostingsDomainNameSettingsGzipcompressionHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name')) }),
  json: GzipConfigSchema,
})

export const postLinuxhostingsDomainNameSitesSiteNameHostheadersHandler = defineHandler({
  param: v.object({ domainName: v.string(), siteName: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
    site_name: v.pipe(v.string(), v.description('Name of the site on the linux hosting.')),
  }),
  json: AddHostHeaderRequestSchema,
})

export const putLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationHandler = defineHandler({
  param: v.object({ domainName: v.string(), siteName: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
    site_name: v.pipe(
      v.string(),
      v.description(
        'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
      ),
    ),
  }),
  json: Http2ConfigurationSchema,
})

export const putLinuxhostingsDomainNameSshConfigurationHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  json: SshConfigurationSchema,
})

export const getLinuxhostingsDomainNameSshKeysHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  response: v.array(SshKeySchema),
})

export const postLinuxhostingsDomainNameSshKeysHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  json: AddSshKeyRequestSchema,
})

export const deleteLinuxhostingsDomainNameSshKeysFingerprintHandler = defineHandler({
  param: v.object({
    fingerprint: v.pipe(v.string(), v.description('Fingerprint of public key.')),
    domainName: v.string(),
  }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
})

export const putLinuxhostingsDomainNameSslsettingsHostnameAutoredirectHandler = defineHandler({
  param: v.object({
    hostname: v.pipe(v.string(), v.description('Specific hostname.')),
    domainName: v.string(),
  }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  json: AutoRedirectConfigSchema,
})

export const putLinuxhostingsDomainNameSslsettingsHostnameLetsencryptHandler = defineHandler({
  param: v.object({
    hostname: v.pipe(v.string(), v.description('Specific hostname.')),
    domainName: v.string(),
  }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  json: LetsEncryptConfigSchema,
})

export const postLinuxhostingsDomainNameSubsitesHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')) }),
  json: AddSubsiteRequestSchema,
})

export const deleteLinuxhostingsDomainNameSubsitesSiteNameHandler = defineHandler({
  param: v.object({ domainName: v.string(), siteName: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('Linux hosting domain name.')),
    site_name: v.pipe(v.string(), v.description('Name of the site on the linux hosting.')),
  }),
})

export const getMailboxesHandler = defineHandler({
  query: v.partial(
    v.object({
      domain_name: v.pipe(
        v.nullable(v.string()),
        v.description('Obligated domain name for getting mailboxes.'),
      ),
    }),
  ),
  response: v.array(MailboxSchema),
})

export const postMailboxesHandler = defineHandler({ json: CreateMailboxRequestSchema })

export const getMailboxesMailboxNameHandler = defineHandler({
  param: v.object({ mailboxName: v.string() }),
  query: v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
  response: MailboxDetailSchema,
})

export const deleteMailboxesMailboxNameHandler = defineHandler({
  param: v.object({ mailboxName: v.string() }),
  query: v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
})

export const putMailboxesMailboxNameAutoforwardHandler = defineHandler({
  param: v.object({ mailboxName: v.string() }),
  query: v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
  json: AutoForwardSchema,
})

export const putMailboxesMailboxNameAutoreplyHandler = defineHandler({
  param: v.object({ mailboxName: v.string() }),
  query: v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
  json: AutoReplySchema,
})

export const putMailboxesMailboxNamePasswordHandler = defineHandler({
  param: v.object({ mailboxName: v.string() }),
  query: v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
  json: UpdateMailboxPasswordRequestSchema,
})

export const getMailzonesDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
  response: MailZoneSchema,
})

export const postMailzonesDomainNameAliasesHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
  json: CreateAliasRequestSchema,
})

export const putMailzonesDomainNameAliasesEmailAddressHandler = defineHandler({
  param: v.object({ domainName: v.string(), emailAddress: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
    email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
  }),
  json: UpdateAliasRequestSchema,
})

export const deleteMailzonesDomainNameAliasesEmailAddressHandler = defineHandler({
  param: v.object({ domainName: v.string(), emailAddress: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
    email_address: v.pipe(v.string(), v.description('Alias e-mail address.')),
  }),
})

export const putMailzonesDomainNameAntispamHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
  json: UpdateAntiSpamRequestSchema,
})

export const postMailzonesDomainNameCatchallHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
  json: CreateCatchAllRequestSchema,
})

export const deleteMailzonesDomainNameCatchallEmailAddressHandler = defineHandler({
  param: v.object({ domainName: v.string(), emailAddress: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')),
    email_address: v.pipe(
      v.string(),
      v.description(
        'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
      ),
    ),
  }),
})

export const postMailzonesDomainNameSmtpdomainsHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
  json: CreateSmtpDomainRequestSchema,
})

export const putMailzonesDomainNameSmtpdomainsHostnameHandler = defineHandler({
  param: v.object({
    hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
    domainName: v.string(),
  }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
  json: UpdateSmtpDomainRequestSchema,
})

export const deleteMailzonesDomainNameSmtpdomainsHostnameHandler = defineHandler({
  param: v.object({
    hostname: v.pipe(v.string(), v.description('Smtp domain name.')),
    domainName: v.string(),
  }),
  query: v.object({ domain_name: v.pipe(v.string(), v.description('Mail zone domain name.')) }),
})

export const getMysqldatabasesHandler = defineHandler({
  query: v.partial(
    v.object({
      skip: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The number of items to skip in the resultset.'),
      ),
      take: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      ),
    }),
  ),
  response: v.array(MySqlDatabaseSchema),
})

export const postMysqldatabasesHandler = defineHandler({ json: CreateMySqlDatabaseSchema })

export const getMysqldatabasesDatabaseNameHandler = defineHandler({
  param: v.object({ databaseName: v.string() }),
  query: v.object({ database_name: v.string() }),
  response: MySqlDatabaseSchema,
})

export const deleteMysqldatabasesDatabaseNameHandler = defineHandler({
  param: v.object({ databaseName: v.string() }),
  query: v.object({ database_name: v.pipe(v.string(), v.description('Name of the database.')) }),
})

export const getMysqldatabasesDatabaseNameUsersHandler = defineHandler({
  param: v.object({ databaseName: v.string() }),
  query: v.object({ database_name: v.pipe(v.string(), v.description('Name of the database.')) }),
  response: v.array(MySqlUserSchema),
})

export const postMysqldatabasesDatabaseNameUsersHandler = defineHandler({
  param: v.object({ databaseName: v.string() }),
  query: v.object({ database_name: v.pipe(v.string(), v.description('Name of the database.')) }),
  json: CreateMySqlUserSchema,
})

export const deleteMysqldatabasesDatabaseNameUsersUserNameHandler = defineHandler({
  param: v.object({ databaseName: v.string(), userName: v.string() }),
  query: v.object({
    database_name: v.pipe(v.string(), v.description('Name of the database.')),
    user_name: v.pipe(v.string(), v.description('Name of the user.')),
  }),
})

export const putMysqldatabasesDatabaseNameUsersUserNamePasswordHandler = defineHandler({
  param: v.object({ databaseName: v.string(), userName: v.string() }),
  query: v.object({
    database_name: v.pipe(v.string(), v.description('Name of the database.')),
    user_name: v.pipe(v.string(), v.description('Name of the user.')),
  }),
  json: UpdateUserPasswordRequestSchema,
})

export const putMysqldatabasesDatabaseNameUsersUserNameStatusHandler = defineHandler({
  param: v.object({ databaseName: v.string(), userName: v.string() }),
  query: v.object({
    database_name: v.pipe(v.string(), v.description('Name of the database.')),
    user_name: v.pipe(v.string(), v.description('Name of the user.')),
  }),
  json: UpdateUserStatusRequestSchema,
})

export const getProvisioningjobsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  query: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.union([ProvisioningJobInfoSchema, ProvisioningJobCompletionSchema]),
})

export const getServicepacksHandler = defineHandler({ response: v.array(ServicepackSchema) })

export const getSshHandler = defineHandler({
  query: v.partial(
    v.object({
      skip: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The number of items to skip in the resultset.'),
      ),
      take: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      ),
    }),
  ),
  response: v.array(SshKeyDetailSchema),
})

export const getSslcertificaterequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      skip: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The number of items to skip in the resultset.'),
      ),
      take: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      ),
    }),
  ),
  response: v.array(SslCertificateRequestSchema),
})

export const postSslcertificaterequestsHandler = defineHandler({
  json: CreateSslCertificateRequestSchema,
})

export const getSslcertificaterequestsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('The id of the certificate request.'),
    ),
  }),
  response: SslCertificateRequestDetailSchema,
})

export const putSslcertificaterequestsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('The id of the certificate request.'),
    ),
  }),
})

export const getSslcertificatesHandler = defineHandler({
  query: v.partial(
    v.object({
      skip: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The number of items to skip in the resultset.'),
      ),
      take: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      ),
    }),
  ),
  response: v.array(SslCertificateSchema),
})

export const getSslcertificatesSha1FingerprintHandler = defineHandler({
  param: v.object({ sha1Fingerprint: v.string() }),
  query: v.object({
    sha1_fingerprint: v.pipe(
      v.string(),
      v.description('The SHA-1 fingerprint of the certificate.'),
    ),
  }),
  response: SslCertificateDetailSchema,
})

export const getSslcertificatesSha1FingerprintDownloadHandler = defineHandler({
  param: v.object({ sha1Fingerprint: v.string() }),
  query: v.object({
    sha1_fingerprint: v.pipe(
      v.string(),
      v.description('The SHA-1 fingerprint of the certificate.'),
    ),
    file_format: SslCertificateFileFormatSchema,
    password: v.pipe(
      v.string(),
      v.description('The password used to protect the certificate file.<br />'),
    ),
  }),
  response: v.file(),
})

export const getWindowshostingsHandler = defineHandler({
  query: v.partial(
    v.object({
      skip: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The number of items to skip in the resultset.'),
      ),
      take: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      ),
    }),
  ),
  response: v.array(WindowsHostingSchema),
})

export const getWindowshostingsDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.object({
    domain_name: v.pipe(v.string(), v.description('The Windows hosting domain name.')),
  }),
  response: WindowsHostingDetailSchema,
})
