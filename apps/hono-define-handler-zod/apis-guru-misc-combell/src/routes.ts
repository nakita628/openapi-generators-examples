import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountSchema = z.strictObject({
  id: z.int32().meta({ description: 'The id of the account' }).exactOptional(),
  identifier: z.string().meta({ description: 'Identifier for the account' }).exactOptional(),
  servicepack_id: z
    .int32()
    .meta({ description: 'The servicepack id that defines the account.' })
    .exactOptional(),
})

export type Account = z.infer<typeof AccountSchema>

export const AddonSchema = z
  .strictObject({
    id: z.int32().meta({ description: 'The id of the addon' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the addon' }).exactOptional(),
  })
  .meta({ description: 'Addon information' })

export type Addon = z.infer<typeof AddonSchema>

export const ServicepackSchema = z
  .strictObject({
    id: z.int32().meta({ description: 'The id of the service pack' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the service pack' }).exactOptional(),
  })
  .meta({ description: 'Servicepack information.' })

export type Servicepack = z.infer<typeof ServicepackSchema>

export const AccountDetailSchema = z
  .strictObject({
    addons: z
      .array(AddonSchema)
      .meta({ description: 'A list of addons applied to the account.' })
      .exactOptional(),
    id: z.int32().meta({ description: 'The id of the account' }).exactOptional(),
    identifier: z.string().meta({ description: 'Identifier for the account' }).exactOptional(),
    servicepack: ServicepackSchema.exactOptional(),
  })
  .meta({ description: 'A detailed representation of an account.' })

export type AccountDetail = z.infer<typeof AccountDetailSchema>

export const AddHostHeaderRequestSchema = z.strictObject({
  domain_name: z
    .string()
    .meta({ description: 'Host header domain name (e.g. alias.be or alias.site.be).' })
    .exactOptional(),
})

export type AddHostHeaderRequest = z.infer<typeof AddHostHeaderRequestSchema>

export const AddSshKeyRequestSchema = z.strictObject({
  public_key: z.string().meta({ description: 'Public key' }).exactOptional(),
})

export type AddSshKeyRequest = z.infer<typeof AddSshKeyRequestSchema>

export const AddSubsiteRequestSchema = z.strictObject({
  domain_name: z
    .string()
    .meta({ description: 'Subsite domain name (e.g. alias.be or subsite.site.be).' })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'Folder location for the subsite (when empty we use /subsites/site (e.g. /subsites/subsite.site.be)<br />\r\nThe path MUST pre-exist on the server. It WILL NOT be created automatically.',
    })
    .exactOptional(),
})

export type AddSubsiteRequest = z.infer<typeof AddSubsiteRequestSchema>

export const AdditionalValidationAttributeSchema = z.strictObject({
  name: z
    .string()
    .meta({ description: 'Additional validation attribute field name.' })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'Additional validation attribute field value.' })
    .exactOptional(),
})

export type AdditionalValidationAttribute = z.infer<typeof AdditionalValidationAttributeSchema>

export const AliasSchema = z.strictObject({
  destinations: z
    .array(z.string())
    .meta({ description: 'The alias destination e-mail addresses' })
    .exactOptional(),
  email_address: z.string().meta({ description: 'The alias e-mail address' }).exactOptional(),
})

export type Alias = z.infer<typeof AliasSchema>

export const AntiSpamTypesSchema = z
  .enum(['none', 'advanced', 'basic'])
  .meta({ description: 'Types of anti-spam scanning' })

export type AntiSpamTypes = z.infer<typeof AntiSpamTypesSchema>

export const AntiSpamSchema = z.strictObject({
  allowed_types: z
    .array(AntiSpamTypesSchema)
    .meta({ description: 'Allowed types of anti-spam scanning for this mail zone' })
    .exactOptional(),
  type: AntiSpamTypesSchema.exactOptional(),
})

export type AntiSpam = z.infer<typeof AntiSpamSchema>

export const ApplicationPoolSchema = z
  .strictObject({
    installed_net_core_runtimes: z
      .array(z.string())
      .meta({ description: 'The installed .NET Core runtimes for the hosting account.' })
      .exactOptional(),
    pipeline_mode: z
      .string()
      .meta({ description: 'The active pipeline mode for the hosting account.' })
      .exactOptional(),
    runtime: z
      .string()
      .meta({ description: 'The active runtime for the hosting account.' })
      .exactOptional(),
  })
  .meta({ description: 'The application pool for the hosting account.' })

export type ApplicationPool = z.infer<typeof ApplicationPoolSchema>

export const AssetTypeSchema = z
  .enum(['domain', 'linux_hosting', 'mysql', 'dns', 'mailbox', 'windows_hosting'])
  .meta({ description: 'Asset types' })

export type AssetType = z.infer<typeof AssetTypeSchema>

export const AutoForwardSchema = z.strictObject({
  copy_to_myself: z.boolean().meta({ description: 'Copy to myself' }).exactOptional(),
  email_addresses: z
    .array(z.string())
    .meta({ description: 'E-mail addresses to which e-mails are forwarded' })
    .exactOptional(),
  enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
})

export type AutoForward = z.infer<typeof AutoForwardSchema>

export const AutoRedirectConfigSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
})

export type AutoRedirectConfig = z.infer<typeof AutoRedirectConfigSchema>

export const AutoReplySchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
  message: z.string().meta({ description: 'Message' }).exactOptional(),
  subject: z.string().meta({ description: 'Subject' }).exactOptional(),
})

export type AutoReply = z.infer<typeof AutoReplySchema>

export const ValidationErrorMessageSchema = z.strictObject({
  error_code: z.string().exactOptional(),
  error_text: z.string().exactOptional(),
})

export type ValidationErrorMessage = z.infer<typeof ValidationErrorMessageSchema>

export const BadRequestResponseSchema = z.strictObject({
  validation_errors: z
    .array(ValidationErrorMessageSchema)
    .meta({ description: 'A list of validation errors that occurred when processing the request.' })
    .exactOptional(),
})

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const CatchAllSchema = z.strictObject({
  email_addresses: z
    .array(z.string())
    .meta({
      description:
        'E-mail addresses to which all e-mails are sent to inexistent mailboxes or aliases',
    })
    .exactOptional(),
})

export type CatchAll = z.infer<typeof CatchAllSchema>

export const CompletionEstimationSchema = z.strictObject({
  estimate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The estimated time when the job should be finished.<br />\r\nUnexpected delays can always occur.<br />\r\nThe value is subject to change during the provisioning.',
    })
    .exactOptional(),
})

export type CompletionEstimation = z.infer<typeof CompletionEstimationSchema>

export const CreateAccountSchema = z.strictObject({
  ftp_password: z
    .string()
    .meta({
      description:
        'Ftp password for the account.<br />\r\nApplies only if the servicepack contains hosting.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
    })
    .exactOptional(),
  identifier: z
    .string()
    .meta({
      description:
        'An identifier for the account.<br />\r\nShould be a domain name for hosting accounts.',
    })
    .exactOptional(),
  servicepack_id: z
    .int32()
    .meta({ description: 'The servicepack id that defines the account.' })
    .exactOptional(),
})

export type CreateAccount = z.infer<typeof CreateAccountSchema>

export const CreateAliasRequestSchema = z.strictObject({
  destinations: z
    .array(z.string())
    .meta({ description: 'The alias destination e-mail addresses' })
    .exactOptional(),
  email_address: z.string().meta({ description: 'The alias e-mail' }).exactOptional(),
})

export type CreateAliasRequest = z.infer<typeof CreateAliasRequestSchema>

export const CreateCatchAllRequestSchema = z.strictObject({
  email_address: z
    .string()
    .meta({
      description:
        'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases',
    })
    .exactOptional(),
})

export type CreateCatchAllRequest = z.infer<typeof CreateCatchAllRequestSchema>

export const CreateMailboxRequestSchema = z.strictObject({
  account_id: z.int32().meta({ description: 'Mail zone account id' }).exactOptional(),
  email_address: z.string().meta({ description: 'E-mail address' }).exactOptional(),
  password: z
    .string()
    .meta({
      description:
        'The password for the mailbox.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
    })
    .exactOptional(),
})

export type CreateMailboxRequest = z.infer<typeof CreateMailboxRequestSchema>

export const CreateMySqlDatabaseSchema = z.strictObject({
  account_id: z
    .int32()
    .meta({ description: 'The id of the account on which to create the database.' })
    .exactOptional(),
  database_name: z
    .string()
    .meta({
      description:
        'The name for the database. This will be prefixed during provisioning.\r\nThe provided name during creation will be different from the provisioned database name.',
    })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description:
        'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
    })
    .exactOptional(),
})

export type CreateMySqlDatabase = z.infer<typeof CreateMySqlDatabaseSchema>

export const CreateMySqlUserSchema = z.strictObject({
  name: z
    .string()
    .meta({
      description:
        'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
    })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description:
        'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
    })
    .exactOptional(),
})

export type CreateMySqlUser = z.infer<typeof CreateMySqlUserSchema>

export const CreateSmtpDomainRequestSchema = z.strictObject({
  hostname: z.string().meta({ description: 'The smtp domain name' }).exactOptional(),
})

export type CreateSmtpDomainRequest = z.infer<typeof CreateSmtpDomainRequestSchema>

export const SslCertificateTypeSchema = z
  .enum(['standard', 'multi_domain', 'wildcard'])
  .meta({
    description:
      'The type of the certificate:\r\n<ul><li>Standard: Certificate for a single domain.</li><li>Multi domain: Certificate for multiple (sub)domains belonging to the same owner.</li><li>Wildcard: Certificate for all the subdomains.</li></ul>',
  })

export type SslCertificateType = z.infer<typeof SslCertificateTypeSchema>

export const SslCertificateValidationLevelSchema = z
  .enum(['domain_validated', 'organization_validated', 'extended_validated'])
  .meta({
    description:
      'The validation level of the certificate:\r\n<ul><li>Domain validated: Basic check of the identity of the owner of the domain name.</li><li>Organization validated: Company details are verified and integrated in the certificate.</li><li>Extended validated: A thorough verification of your domain name and company details.</li></ul>',
  })

export type SslCertificateValidationLevel = z.infer<typeof SslCertificateValidationLevelSchema>

export const CreateSslCertificateRequestSchema = z.strictObject({
  additional_validation_attributes: z
    .array(AdditionalValidationAttributeSchema)
    .meta({
      description:
        'List of additional validation attributes for the certificate when choosing organization or extended validation.\r\n<table><tr><th>Name</th><th>Info</th><th>Required</th></tr><tr><td>Firstname</td><td>Firstname of the technical contact</td><td>Yes</td></tr><tr><td>Lastname</td><td>Lastname of the technical contact</td><td>Yes</td></tr><tr><td>Phone</td><td>Phone of the technical contact</td><td>Yes</td></tr><tr><td>EmailAddress</td><td>Email address of the technical contact</td><td>Yes</td></tr><tr><td>Street</td><td>Address street of the organization</td><td>Yes</td></tr><tr><td>Number</td><td>Address house number of the organization</td><td>Yes</td></tr><tr><td>PostalCode</td><td>Address postal code of the organization</td><td>Yes</td></tr><tr><td>VatCountryCode</td><td>VAT country code of the organization, ISO 3166-1 alpha-2 country code</td><td>Yes</td></tr><tr><td>OrganizationNumber</td><td>Business number of the organization</td><td>No</td></tr></table>',
    })
    .exactOptional(),
  certificate_type: SslCertificateTypeSchema.exactOptional(),
  csr: z
    .string()
    .meta({
      description:
        "The certificate signing request data.<br />\r\nThe certificate signing request subject should contain following attributes:<br /><table><tr><th>Name</th><th>Code</th><th>Format</th></tr><tr><td>CommonName</td><td>CN</td><td>Valid domain name, for example site.be, alias.site.be or *.site.be</td></tr><tr><td>Country</td><td>C</td><td>ISO 3166-1 alpha-2 country code</td></tr><tr><td>State</td><td>ST</td><td></td></tr><tr><td>Locality</td><td>L</td><td></td></tr><tr><td>Organization</td><td>O</td><td></td></tr><tr><td>EmailAddress</td><td>E</td><td>Valid email address</td></tr></table>\r\nThe certificate signing request should also contain all the additional aliases and domains (SAN's) for the certificate.",
    })
    .exactOptional(),
  validation_level: SslCertificateValidationLevelSchema.exactOptional(),
})

export type CreateSslCertificateRequest = z.infer<typeof CreateSslCertificateRequestSchema>

export const DnsRecordSchema = z.strictObject({
  content: z
    .string()
    .meta({
      description:
        'Variable data depending on the record type.\r\n<ul><li>A: the IPv4 address.</li><li>CNAME: canonical name of an alias.</li><li>MX: fully qualified domain name of a mail host.</li><li>SRV: does not apply. Data for the SRV records can be found in specific properties.</li><li>TXT: free form text data.</li><li>CAA: format should match specific values for flag, tag and ca: "{flag} {tag} {ca}".\r\n        <ul><li>The flag. The values 128 (critical) or 0 (non-critical) are expected, with 0 as the default.</li><li>The tag. A tag specifies which actions an authorized CA can take in terms of issuing SSL/TLS certificates.<br /><ul><li>The value "issue": explicitly authorizes a single certificate authority to issue a certificate (any type) for the hostname.</li><li>The value "issuewild": explicitly authorizes a single certificate authority to issue a wildcard certificate (and only wildcard) for the hostname.</li><li>The value "iodef": specifies a URL to which a certificate authority may report policy violations.</li></ul></li><li>The ca. This is the domain of the CA (Certification Authority) that has the authority to issue certificates for the domain in question. If the value is a semicolon (;), it means that no CA has the authority to issue a certificate for that domain.</li></ul></li><li>ALIAS: canonical name of an alias.</li><li>TLSA: format should match specific values for usage, selector, matching type and data: "{usage} {selector} {matching_type} {data}"\r\n        <ul><li>The usage. The first field after the TLSA text in the DNS RR, specifies how to verify the certificate.<br /><ul><li>A value of 0 is for what is commonly called CA constraint (and PKIX-TA). The certificate provided when establishing TLS must be issued by the listed root-CA or one of its intermediate CAs, with a valid certification path to a root-CA already trusted by the application doing the verification.</li><li>A value of 1 is for what is commonly called Service certificate constraint (and PKIX-EE). The certificate used must match the TLSA record exactly, and it must also pass PKIX certification path validation to a trusted root-CA.</li><li>A value of 2 is for what is commonly called Trust Anchor Assertion (and DANE-TA). The certificate used has a valid certification path pointing back to the certificate mention in this record, but there is no need for it to pass the PKIX certification path validation to a trusted root-CA.</li><li>A value of 3 is for what is commonly called Domain issued certificate (and DANE-EE). The services uses a self-signed certificate. It is not signed by anyone else, and is exactly this record.</li></ul></li><li>The selector. When connecting to the service and a certificate is received, the selector field specifies which parts of it should be checked.<br /><ul><li>A value of 0 means to select the entire certificate for matching.</li><li>A value of 1 means to select just the public key for certificate matching. Matching the public key is often sufficient, as this is likely to be unique.</li></ul></li><li>The matching type.<br /><ul><li>A type of 0 means the entire information selected is present in the certificate association data.</li><li>A type of 1 means to do a SHA-256 hash of the selected data.</li><li>A type of 2 means to do a SHA-512 hash of the selected data.</li></ul></li><li>The actual data to be matched given the settings of the other fields. This is a long text string of hexadecimal data.</li></ul></li></ul>',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The id of the record\r\nThis value is ignored for creation of new records.',
    })
    .exactOptional(),
  port: z
    .int32()
    .meta({
      description:
        'The port for SRV records.<br />\r\nThe value MUST be a positive integer.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
    })
    .exactOptional(),
  priority: z
    .int32()
    .default(10)
    .meta({
      description:
        'The priority for MX or SRV records.<br />\r\nA lower value means more preferred.<br />\r\nThe value MUST be a positive integer less or equal to 9999.',
    })
    .exactOptional(),
  protocol: z
    .string()
    .default('TCP')
    .meta({
      description:
        'Used for the creation of SRV records. Possible options: TCP, UDP, ...<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
    })
    .exactOptional(),
  record_name: z
    .string()
    .meta({
      description:
        "The name of the record.<br />\r\nThis is the host name, alias defined by the record.<br />\r\nAn empty record or '@' is equal to the domain name.<br />\r\nApplies to A, MX, CNAME, TXT, CAA, ALIAS and TLSA records.<br />\r\nWhen type is TLSA the recommended value format is port number, protocol and host: _25._tcp.<br />\r\nDoes not apply for SRV records.",
    })
    .exactOptional(),
  service: z
    .string()
    .meta({
      description:
        'The symbolic name of the desired service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and can delete the existing record.',
    })
    .exactOptional(),
  target: z
    .string()
    .meta({
      description:
        'The canonical hostname of the machine providing the service for SRV records.<br />\r\nEditing the value is not possible. You should add a new SRV record and delete the existing record.',
    })
    .exactOptional(),
  ttl: z
    .int32()
    .default(3600)
    .meta({
      description:
        'Time to live of the record in seconds.<br />\r\nIt defines the time frame that clients can cache the information.<br />\r\nThe value MUST be between 60 and 86400. The default value is 3600 (= 1 hour).',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of the record (A, MX, CNAME, SRV, TXT, CAA, ALIAS and TLSA).' })
    .exactOptional(),
  weight: z
    .int32()
    .default(0)
    .meta({
      description:
        'The weight for SRV records with the same priority.<br />\r\nA higher value means more preferred.',
    })
    .exactOptional(),
})

export type DnsRecord = z.infer<typeof DnsRecordSchema>

export const DomainSchema = z.strictObject({
  domain_name: z.string().meta({ description: 'The domain name' }).exactOptional(),
  expiration_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Expiration date of the domain' })
    .exactOptional(),
  will_renew: z
    .boolean()
    .meta({
      description:
        'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
    })
    .exactOptional(),
})

export type Domain = z.infer<typeof DomainSchema>

export const NameServerSchema = z.strictObject({
  ip: z.string().meta({ description: 'Nameserver ip' }).exactOptional(),
  name: z.string().meta({ description: 'Nameserver name' }).exactOptional(),
})

export type NameServer = z.infer<typeof NameServerSchema>

export const RegistrantSchema = z.strictObject({
  address: z.string().meta({ description: 'Address of the registrant.' }).exactOptional(),
  city: z.string().meta({ description: 'City of the registrant.' }).exactOptional(),
  company_name: z
    .string()
    .meta({
      description:
        'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
    })
    .exactOptional(),
  country_code: z
    .string()
    .meta({ description: "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ..." })
    .exactOptional(),
  email: z.string().meta({ description: 'Email of the registrant.' }).exactOptional(),
  enterprise_number: z
    .string()
    .meta({ description: "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'" })
    .exactOptional(),
  fax: z
    .string()
    .meta({ description: "Fax of the registrant.\r\nSyntax: '+32.123456789'" })
    .exactOptional(),
  first_name: z.string().meta({ description: 'First name of the registrant.' }).exactOptional(),
  language_code: z
    .string()
    .meta({
      description: "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
    })
    .exactOptional(),
  last_name: z.string().meta({ description: 'Last name of the registrant.' }).exactOptional(),
  phone: z
    .string()
    .meta({ description: "Phone of the registrant.<br />\r\nSyntax: '+32.123456789'" })
    .exactOptional(),
  postal_code: z.string().meta({ description: 'Postal code of the registrant.' }).exactOptional(),
})

export type Registrant = z.infer<typeof RegistrantSchema>

export const DomainDetailSchema = z.strictObject({
  can_toggle_renew: z
    .boolean()
    .meta({ description: 'Indication if the domain renew state can be changed.' })
    .exactOptional(),
  domain_name: z.string().meta({ description: 'The domain name' }).exactOptional(),
  expiration_date: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Expiration date of the domain' })
    .exactOptional(),
  name_servers: z
    .array(NameServerSchema)
    .meta({ description: 'Nameservers of the domain' })
    .exactOptional(),
  registrant: RegistrantSchema.exactOptional(),
  will_renew: z
    .boolean()
    .meta({
      description:
        'Indication of renewal.<br />\r\nNo value indicates that the renewal state could not be determined at the moment.',
    })
    .exactOptional(),
})

export type DomainDetail = z.infer<typeof DomainDetailSchema>

export const EditDomainWillRenewRequestSchema = z.strictObject({
  will_renew: z.boolean().meta({ description: 'Indication of renewal.' }).exactOptional(),
})

export type EditDomainWillRenewRequest = z.infer<typeof EditDomainWillRenewRequestSchema>

export const EditNameServersSchema = z.strictObject({
  domain_name: z.string().meta({ description: 'The domain name to register.' }).exactOptional(),
  name_servers: z.array(z.string()).meta({ description: 'List of name servers.' }).exactOptional(),
})

export type EditNameServers = z.infer<typeof EditNameServersSchema>

export const ExtraFieldSchema = z.strictObject({
  name: z.string().meta({ description: 'Registrant extra field name.' }).exactOptional(),
  value: z.string().meta({ description: 'Registrant extra field value.' }).exactOptional(),
})

export type ExtraField = z.infer<typeof ExtraFieldSchema>

export const FtpConfigurationSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enable or disable FTP.' }).exactOptional(),
})

export type FtpConfiguration = z.infer<typeof FtpConfigurationSchema>

export const GzipConfigSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
})

export type GzipConfig = z.infer<typeof GzipConfigSchema>

export const HostHeaderSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if the host header is applied on the web server.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the host header.' }).exactOptional(),
  })
  .meta({ description: 'A host header identifies a web domain.' })

export type HostHeader = z.infer<typeof HostHeaderSchema>

export const Http2ConfigurationSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enable or disable HTTP/2.' }).exactOptional(),
})

export type Http2Configuration = z.infer<typeof Http2ConfigurationSchema>

export const LetsEncryptConfigSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
})

export type LetsEncryptConfig = z.infer<typeof LetsEncryptConfigSchema>

export const LinuxHostingSchema = z.strictObject({
  domain_name: z
    .string()
    .meta({ description: 'Domain name for the Linux hosting account.' })
    .exactOptional(),
  servicepack_id: z
    .int32()
    .meta({ description: 'Id of Linux hosting service package.' })
    .exactOptional(),
})

export type LinuxHosting = z.infer<typeof LinuxHostingSchema>

export const LinuxIpTypeSchema = z
  .enum(['dedicated', 'shared'])
  .meta({ description: 'Type of the hosting IP address (dedicated or shared)' })

export type LinuxIpType = z.infer<typeof LinuxIpTypeSchema>

export const LinuxSiteSchema = z.strictObject({
  host_headers: z
    .array(HostHeaderSchema)
    .meta({ description: 'Host headers for the website.' })
    .exactOptional(),
  http2_enabled: z
    .boolean()
    .meta({ description: 'Indicates whether http/2 protocol is enabled for the website.' })
    .exactOptional(),
  https_redirect_enabled: z
    .boolean()
    .meta({
      description: 'Indicates whether automatic https redirection is enabled for the website.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the website.' }).exactOptional(),
  path: z.string().meta({ description: 'The path of the website.' }).exactOptional(),
  ssl_enabled: z
    .boolean()
    .meta({ description: 'Indicates whether ssl is enabled for the website.' })
    .exactOptional(),
})

export type LinuxSite = z.infer<typeof LinuxSiteSchema>

export const LinuxHostingDetailSchema = z.strictObject({
  actual_size: z.int32().meta({ description: 'Used webspace size in MB' }).exactOptional(),
  domain_name: z
    .string()
    .meta({ description: 'Domain name for the Linux hosting account.' })
    .exactOptional(),
  ftp_enabled: z
    .boolean()
    .meta({ description: 'Indicates whether ftp is enabled for the hosting account.' })
    .exactOptional(),
  ftp_username: z.string().meta({ description: 'Ftp username' }).exactOptional(),
  ip: z.string().meta({ description: 'Linux hosting IP address' }).exactOptional(),
  ip_type: LinuxIpTypeSchema.exactOptional(),
  max_size: z.int32().meta({ description: 'Maximum webspace size in MB' }).exactOptional(),
  max_webspace_size: z
    .int32()
    .meta({
      description: 'Maximum webspace size in MB<br />\r\nUse max_size instead.',
      deprecated: true,
    })
    .exactOptional(),
  mysql_database_names: z
    .array(z.string())
    .meta({
      description:
        'A list of mysql databases linked to the hosting account.<br />\r\nDetails of the database can be read using the mysql database detail.',
    })
    .exactOptional(),
  php_version: z
    .string()
    .meta({ description: 'The active php version for the hosting account.' })
    .exactOptional(),
  servicepack_id: z
    .int32()
    .meta({ description: 'Id of Linux hosting service package.' })
    .exactOptional(),
  sites: z
    .array(LinuxSiteSchema)
    .meta({ description: 'A list of websites on the hosting account.' })
    .exactOptional(),
  ssh_host: z
    .string()
    .meta({ description: 'Ssh host of the linux hosting account' })
    .exactOptional(),
  ssh_username: z.string().meta({ description: 'Ssh username' }).exactOptional(),
  webspace_usage: z
    .int32()
    .meta({
      description: 'Used webspace size in MB<br />\r\nUse actual_size instead.',
      deprecated: true,
    })
    .exactOptional(),
})

export type LinuxHostingDetail = z.infer<typeof LinuxHostingDetailSchema>

export const MailZoneAccountSchema = z.strictObject({
  account_id: z
    .int32()
    .meta({ description: 'Mail zone account id, use this value to create a mailbox' })
    .exactOptional(),
  size: z.int32().meta({ description: 'Size of mailbox(es) in MB' }).exactOptional(),
})

export type MailZoneAccount = z.infer<typeof MailZoneAccountSchema>

export const SmtpDomainSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
  hostname: z.string().meta({ description: 'The smtp domain name' }).exactOptional(),
})

export type SmtpDomain = z.infer<typeof SmtpDomainSchema>

export const MailZoneSchema = z.strictObject({
  aliases: z
    .array(AliasSchema)
    .meta({
      description:
        'List of aliases on the mail zone<br />\r\nAn alias is an e-mail address (alias) that automatically forwards received e-mails to another e-mail address (destination).',
    })
    .exactOptional(),
  anti_spam: AntiSpamSchema.exactOptional(),
  available_accounts: z
    .array(MailZoneAccountSchema)
    .meta({ description: 'List of mail zone accounts with their mailbox size.' })
    .exactOptional(),
  catch_all: CatchAllSchema.exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'Indicates whether the mail zone is enabled.' })
    .exactOptional(),
  name: z.string().exactOptional(),
  smtp_domains: z
    .array(SmtpDomainSchema)
    .meta({
      description:
        'List of extra smtp domains on the mail zone<br />\r\nSMTP domain names allow you to link multiple domain names to a single e-mail address.<br />\r\nE-mails sent to an SMTP domain will be caught by the respective e-mail address on the main domain name.',
    })
    .exactOptional(),
})

export type MailZone = z.infer<typeof MailZoneSchema>

export const MailboxSchema = z.strictObject({
  actual_size: z.int32().meta({ description: 'Used size in MB' }).exactOptional(),
  max_size: z.int32().meta({ description: 'Maximum size in MB' }).exactOptional(),
  name: z.string().exactOptional(),
})

export type Mailbox = z.infer<typeof MailboxSchema>

export const MailboxDetailSchema = z.strictObject({
  actual_size: z.int32().meta({ description: 'Used size in MB' }).exactOptional(),
  auto_forward: AutoForwardSchema.exactOptional(),
  auto_reply: AutoReplySchema.exactOptional(),
  login: z.string().meta({ description: 'Login to connect with the mailbox' }).exactOptional(),
  max_size: z.int32().meta({ description: 'Maximum size in MB' }).exactOptional(),
  name: z.string().exactOptional(),
})

export type MailboxDetail = z.infer<typeof MailboxDetailSchema>

export const MySqlDatabaseSchema = z.strictObject({
  account_id: z.int32().meta({ description: 'The account id for the database.' }).exactOptional(),
  actual_size: z
    .int32()
    .meta({ description: 'The actual size in MB for the database.' })
    .exactOptional(),
  hostname: z.string().meta({ description: 'Hostname' }).exactOptional(),
  max_size: z
    .int32()
    .meta({ description: 'The maximim size in MB for the database.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Database name' }).exactOptional(),
  user_count: z.int32().meta({ description: 'The number of users.' }).exactOptional(),
})

export type MySqlDatabase = z.infer<typeof MySqlDatabaseSchema>

export const UserRightsSchema = z
  .enum(['read_and_write', 'read_only'])
  .meta({ description: 'User rights' })

export type UserRights = z.infer<typeof UserRightsSchema>

export const MySqlUserSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'User status' }).exactOptional(),
  name: z.string().meta({ description: 'User name' }).exactOptional(),
  rights: UserRightsSchema.exactOptional(),
})

export type MySqlUser = z.infer<typeof MySqlUserSchema>

export const PhpVersionSchema = z.strictObject({
  version: z.string().meta({ description: 'Php version' }).exactOptional(),
})

export type PhpVersion = z.infer<typeof PhpVersionSchema>

export const ProvisioningJobCompletionSchema = z.strictObject({
  id: z.string().meta({ description: 'The id of the job.' }).exactOptional(),
  resource_links: z
    .array(z.string())
    .meta({ description: 'Links to the created resource(s).' })
    .exactOptional(),
})

export type ProvisioningJobCompletion = z.infer<typeof ProvisioningJobCompletionSchema>

export const ProvisioningJobStatusSchema = z
  .enum(['ongoing', 'cancelled', 'failed', 'finished'])
  .meta({ description: 'Current job status' })

export type ProvisioningJobStatus = z.infer<typeof ProvisioningJobStatusSchema>

export const ProvisioningJobInfoSchema = z.strictObject({
  completion: CompletionEstimationSchema.exactOptional(),
  id: z.string().meta({ description: 'The id of the job.' }).exactOptional(),
  status: ProvisioningJobStatusSchema.exactOptional(),
})

export type ProvisioningJobInfo = z.infer<typeof ProvisioningJobInfoSchema>

export const RegistrantInputSchema = z.strictObject({
  address: z.string().meta({ description: 'Address of the registrant.' }).exactOptional(),
  city: z.string().meta({ description: 'City of the registrant.' }).exactOptional(),
  company_name: z
    .string()
    .meta({
      description:
        'Company name of the registrant.<br />\r\nThe registrant is a company if not empty, otherwise the registrant is an individual when validating extra fields.',
    })
    .exactOptional(),
  country_code: z
    .string()
    .meta({ description: "Country code of the registrant.\r\nSyntax: 'BE', 'NL, 'FR', ..." })
    .exactOptional(),
  email: z.string().meta({ description: 'Email of the registrant.' }).exactOptional(),
  enterprise_number: z
    .string()
    .meta({ description: "Enterprise number of the registrant.<br />\r\nSyntax: 'BE0123456789'" })
    .exactOptional(),
  extra_fields: z
    .array(ExtraFieldSchema)
    .meta({
      description:
        "List of registrant extra fields for the domain name.\r\n<table><tr><th>Extension</th><th>Registrant specifics</th><th>Required extra field(s)</th></tr><tr><td>.dk</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.es</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.fr</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.it</td><td>is an individual and has country code 'IT'</td><td>CodiceFiscal</td></tr><tr><td>.it</td><td>is an individual and has not country code 'IT'</td><td>PassportNumber</td></tr><tr><td>.nu</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.nu</td><td>is an individual</td><td>PassportNumber</td></tr><tr><td>.se</td><td>is a company</td><td>CompanyNumber</td></tr><tr><td>.se</td><td>is an individual</td><td>PassportNumber</td></tr></table>",
    })
    .exactOptional(),
  fax: z
    .string()
    .meta({ description: "Fax of the registrant.\r\nSyntax: '+32.123456789'" })
    .exactOptional(),
  first_name: z.string().meta({ description: 'First name of the registrant.' }).exactOptional(),
  language_code: z
    .string()
    .meta({
      description: "Language code of the registrant.\r\nSyntax: 'nl', 'fr', 'en', 'de', ...",
    })
    .exactOptional(),
  last_name: z.string().meta({ description: 'Last name of the registrant.' }).exactOptional(),
  phone: z
    .string()
    .meta({ description: "Phone of the registrant.<br />\r\nSyntax: '+32.123456789'" })
    .exactOptional(),
  postal_code: z.string().meta({ description: 'Postal code of the registrant.' }).exactOptional(),
})

export type RegistrantInput = z.infer<typeof RegistrantInputSchema>

export const RegisterDomainSchema = z.strictObject({
  domain_name: z
    .string()
    .meta({
      description:
        'The domain name to register.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
    })
    .exactOptional(),
  name_servers: z
    .array(z.string())
    .meta({
      description:
        'List of name servers. When empty, the registation will be done on default name servers.',
    })
    .exactOptional(),
  registrant: RegistrantInputSchema.exactOptional(),
})

export type RegisterDomain = z.infer<typeof RegisterDomainSchema>

export const ScheduledTaskSchema = z.strictObject({
  cron_expression: z
    .string()
    .meta({
      description:
        'Cron expression of scheduled task.<br />\r\n5-digit expressions (*/5 * * * *) are required in the following sequence:<br /><ul><li>Minute (0 - 59, also */5, */10, */15 and */30 as every 5 minutes, every 10 minutes, every quarter or every half-hour are allowed)</li><li>Hour (0 - 23, also * as every hour is allowed)</li><li>Day of the month (1 - 31, also * as every day is allowed)</li><li>Month (1 - 12 as January to December, also * as every month is allowed)</li><li>Day of the week (1 - 7 as Monday to Sunday, also * as every day is allowed)</li></ul>',
    })
    .exactOptional(),
  enabled: z.boolean().meta({ description: 'Enabled.' }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The id of the scheduled task.<br />\r\nThis value is ignored for creation of new scheduled tasks.',
    })
    .exactOptional(),
  script_location: z
    .string()
    .meta({ description: 'Absolute path from this linux hosting to execute.' })
    .exactOptional(),
})

export type ScheduledTask = z.infer<typeof ScheduledTaskSchema>

export const SiteBindingSchema = z
  .strictObject({
    cert_thumbprint: z
      .string()
      .meta({ description: 'The certificate thumbprint of the site binding.' })
      .exactOptional(),
    host_name: z
      .string()
      .meta({ description: 'The host name of the site binding.' })
      .exactOptional(),
    ip_address: z
      .string()
      .meta({ description: 'The IP address of the site binding.' })
      .exactOptional(),
    port: z.int32().meta({ description: 'The port of the site binding.' }).exactOptional(),
    protocol: z.string().meta({ description: 'The protocol of the site binding.' }).exactOptional(),
    ssl_enabled: z
      .boolean()
      .meta({ description: 'Indicates whether ssl is enabled for the binding.' })
      .exactOptional(),
  })
  .meta({ description: 'A site binding identifies a web domain.' })

export type SiteBinding = z.infer<typeof SiteBindingSchema>

export const SshConfigurationSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enable or disable SSH.' }).exactOptional(),
})

export type SshConfiguration = z.infer<typeof SshConfigurationSchema>

export const SshKeySchema = z.strictObject({
  fingerprint: z
    .string()
    .meta({
      description:
        'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
    })
    .exactOptional(),
  public_key: z.string().meta({ description: 'Public key' }).exactOptional(),
})

export type SshKey = z.infer<typeof SshKeySchema>

export const SshKeyDetailSchema = z.strictObject({
  fingerprint: z
    .string()
    .meta({
      description:
        'The fingerprint of the public key.<br />\r\nThis value is ignored for creation of new SSH keys.',
    })
    .exactOptional(),
  linux_hostings: z
    .array(z.string())
    .meta({ description: 'List of Linux hostings where SSH key is attached' })
    .exactOptional(),
  public_key: z.string().meta({ description: 'Public key' }).exactOptional(),
})

export type SshKeyDetail = z.infer<typeof SshKeyDetailSchema>

export const SslCertificateSchema = z.strictObject({
  common_name: z
    .string()
    .meta({ description: 'The common name (e.g. domain.com) of the certificate.' })
    .exactOptional(),
  expires_after: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The exact time the certificate will expire.' })
    .exactOptional(),
  sha1_fingerprint: z
    .string()
    .meta({
      description:
        'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
    })
    .exactOptional(),
  type: SslCertificateTypeSchema.exactOptional(),
  validation_level: SslCertificateValidationLevelSchema.exactOptional(),
})

export type SslCertificate = z.infer<typeof SslCertificateSchema>

export const SslSubjectAltNameTypeSchema = z
  .enum(['dns', 'ip'])
  .meta({ description: 'The type of the alt name:\r\n<ul><li>Dns</li><li>Ip</li></ul>' })

export type SslSubjectAltNameType = z.infer<typeof SslSubjectAltNameTypeSchema>

export const SslSubjectAltNameSchema = z.strictObject({
  type: SslSubjectAltNameTypeSchema.exactOptional(),
  value: z.string().meta({ description: 'The value of the alt name.' }).exactOptional(),
})

export type SslSubjectAltName = z.infer<typeof SslSubjectAltNameSchema>

export const SslCertificateDetailSchema = z.strictObject({
  common_name: z
    .string()
    .meta({ description: 'The common name (e.g. domain.com) of the certificate.' })
    .exactOptional(),
  expires_after: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The exact time the certificate will expire.' })
    .exactOptional(),
  sha1_fingerprint: z
    .string()
    .meta({
      description:
        'The SHA-1 fingerprint of the certificate.<br />\r\nThe fingerprint is a cryptographic hash which is a short unique identification of the certificate.',
    })
    .exactOptional(),
  subject_alt_names: z
    .array(SslSubjectAltNameSchema)
    .meta({ description: 'The list of all supported dns names in the certificate.' })
    .exactOptional(),
  type: SslCertificateTypeSchema.exactOptional(),
  validation_level: SslCertificateValidationLevelSchema.exactOptional(),
})

export type SslCertificateDetail = z.infer<typeof SslCertificateDetailSchema>

export const SslCertificateFileFormatSchema = z
  .literal('pfx')
  .meta({
    description:
      'The file format of the returned file stream:\r\n<ul><li>PFX: Also known as PKCS #12, is a single, password protected certificate archive that contains the entire certificate chain plus the matching private key.</li></ul>',
  })

export type SslCertificateFileFormat = z.infer<typeof SslCertificateFileFormatSchema>

export const SslCertificateVendorSchema = z
  .literal('sectigo')
  .meta({ description: 'The vendor of the certificate.' })

export type SslCertificateVendor = z.infer<typeof SslCertificateVendorSchema>

export const SslCertificateRequestSchema = z.strictObject({
  certificate_type: SslCertificateTypeSchema.exactOptional(),
  common_name: z
    .string()
    .meta({ description: 'The common name of the certificate request.' })
    .exactOptional(),
  id: z.int32().meta({ description: 'The id of the certificate request.' }).exactOptional(),
  order_code: z
    .string()
    .meta({ description: 'The order code of the certificate request.' })
    .exactOptional(),
  validation_level: SslCertificateValidationLevelSchema.exactOptional(),
  vendor: SslCertificateVendorSchema.exactOptional(),
})

export type SslCertificateRequest = z.infer<typeof SslCertificateRequestSchema>

export const SslCertificateRequestValidationTypeSchema = z
  .enum(['dns', 'file', 'email'])
  .meta({ description: 'The domain validation verification type.' })

export type SslCertificateRequestValidationType = z.infer<
  typeof SslCertificateRequestValidationTypeSchema
>

export const SslCertificateRequestValidationSchema = z.strictObject({
  auto_validated: z
    .boolean()
    .meta({
      description:
        'Returns true if no user interaction is required and the domain validation will be verified automatic.',
    })
    .exactOptional(),
  cname_validation_content: z
    .string()
    .meta({
      description:
        'The value-part (Point To) of the CNAME-record that must be created as part of domain verification.',
    })
    .exactOptional(),
  cname_validation_name: z
    .string()
    .meta({
      description:
        'The host-part (Name) of the CNAME-record that must be created as part of domain verification.',
    })
    .exactOptional(),
  dns_name: z.string().meta({ description: 'A domain name of the certificate.' }).exactOptional(),
  email_addresses: z
    .array(z.string())
    .meta({ description: 'An array of eligible domain verification email addresses.' })
    .exactOptional(),
  file_validation_content: z
    .array(z.string())
    .meta({
      description:
        'The content your verification file must contain, consisting of three lines of plain-text.',
    })
    .exactOptional(),
  file_validation_url_http: z
    .string()
    .meta({
      description:
        'The URL (http format) your verification file must be uploaded to as part of domain verification.',
    })
    .exactOptional(),
  file_validation_url_https: z
    .string()
    .meta({
      description:
        'The URL (https format) your verification file must be uploaded to as part of domain verification.',
    })
    .exactOptional(),
  type: SslCertificateRequestValidationTypeSchema.exactOptional(),
})

export type SslCertificateRequestValidation = z.infer<typeof SslCertificateRequestValidationSchema>

export const SslCertificateRequestDetailSchema = z.strictObject({
  certificate_type: SslCertificateTypeSchema.exactOptional(),
  common_name: z
    .string()
    .meta({ description: 'The common name of the certificate request.' })
    .exactOptional(),
  id: z.int32().meta({ description: 'The id of the certificate request.' }).exactOptional(),
  order_code: z
    .string()
    .meta({ description: 'The order code of the certificate request.' })
    .exactOptional(),
  subject_alt_names: z
    .array(SslSubjectAltNameSchema)
    .meta({ description: 'The list of all supported domains in the certificate.' })
    .exactOptional(),
  validation_level: SslCertificateValidationLevelSchema.exactOptional(),
  validations: z
    .array(SslCertificateRequestValidationSchema)
    .meta({
      description:
        'The list of dns names to be validated with the information related to domain verification.',
    })
    .exactOptional(),
  vendor: SslCertificateVendorSchema.exactOptional(),
})

export type SslCertificateRequestDetail = z.infer<typeof SslCertificateRequestDetailSchema>

export const TransferDomainSchema = z.strictObject({
  auth_code: z
    .string()
    .meta({ description: 'Authorization code which allows the transfer to execute.' })
    .exactOptional(),
  domain_name: z
    .string()
    .meta({
      description:
        'The domain name to transfer.<br />\r\nOnly pass the domain part and the tld.<br /><i>For abc.com, abc is the domain part, com is the tld.</i>',
    })
    .exactOptional(),
  name_servers: z
    .array(z.string())
    .meta({
      description:
        'List of name servers. When empty, the transfer will be done on default name servers.',
    })
    .exactOptional(),
  registrant: RegistrantInputSchema.exactOptional(),
})

export type TransferDomain = z.infer<typeof TransferDomainSchema>

export const UpdateAliasRequestSchema = z.strictObject({
  destinations: z
    .array(z.string())
    .meta({ description: 'The alias destination e-mail addresses' })
    .exactOptional(),
})

export type UpdateAliasRequest = z.infer<typeof UpdateAliasRequestSchema>

export const UpdateAntiSpamRequestSchema = z.strictObject({
  type: AntiSpamTypesSchema.exactOptional(),
})

export type UpdateAntiSpamRequest = z.infer<typeof UpdateAntiSpamRequestSchema>

export const UpdateMailboxPasswordRequestSchema = z.strictObject({
  password: z
    .string()
    .meta({
      description:
        'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
    })
    .exactOptional(),
})

export type UpdateMailboxPasswordRequest = z.infer<typeof UpdateMailboxPasswordRequestSchema>

export const UpdatePhpAPcuRequestSchema = z.strictObject({
  apcu_size: z.int32().meta({ description: 'The APcu size.' }).exactOptional(),
  enabled: z.boolean().meta({ description: 'Enables or disables APC.' }).exactOptional(),
})

export type UpdatePhpAPcuRequest = z.infer<typeof UpdatePhpAPcuRequestSchema>

export const UpdatePhpMemoryLimitRequestSchema = z.strictObject({
  memory_limit: z.int32().meta({ description: 'The php memory limit' }).exactOptional(),
})

export type UpdatePhpMemoryLimitRequest = z.infer<typeof UpdatePhpMemoryLimitRequestSchema>

export const UpdateSmtpDomainRequestSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
})

export type UpdateSmtpDomainRequest = z.infer<typeof UpdateSmtpDomainRequestSchema>

export const UpdateUserPasswordRequestSchema = z.strictObject({
  password: z
    .string()
    .meta({
      description:
        'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
    })
    .exactOptional(),
})

export type UpdateUserPasswordRequest = z.infer<typeof UpdateUserPasswordRequestSchema>

export const UpdateUserStatusRequestSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
})

export type UpdateUserStatusRequest = z.infer<typeof UpdateUserStatusRequestSchema>

export const WindowsHostingSchema = z.strictObject({
  domain_name: z
    .string()
    .meta({ description: 'Domain name for the Windows hosting account.' })
    .exactOptional(),
  servicepack_id: z
    .int32()
    .meta({ description: 'Id of Windows hosting service package.' })
    .exactOptional(),
})

export type WindowsHosting = z.infer<typeof WindowsHostingSchema>

export const WindowsIpTypeSchema = z
  .enum(['dedicated', 'shared'])
  .meta({ description: 'Type of the hosting IP address (dedicated or shared)' })

export type WindowsIpType = z.infer<typeof WindowsIpTypeSchema>

export const WindowsSiteSchema = z.strictObject({
  bindings: z
    .array(SiteBindingSchema)
    .meta({ description: 'The bindings for the website.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the website.' }).exactOptional(),
  path: z.string().meta({ description: 'The path of the website.' }).exactOptional(),
})

export type WindowsSite = z.infer<typeof WindowsSiteSchema>

export const WindowsHostingDetailSchema = z.strictObject({
  actual_size: z.int32().meta({ description: 'Used webspace size in MB' }).exactOptional(),
  application_pool: ApplicationPoolSchema.exactOptional(),
  domain_name: z
    .string()
    .meta({ description: 'Domain name for the Windows hosting account.' })
    .exactOptional(),
  ftp_username: z.string().meta({ description: 'Ftp username' }).exactOptional(),
  ip: z.string().meta({ description: 'Windows hosting IP address' }).exactOptional(),
  ip_type: WindowsIpTypeSchema.exactOptional(),
  max_size: z.int32().meta({ description: 'Maximum webspace size in MB' }).exactOptional(),
  mssql_database_names: z
    .array(z.string())
    .meta({ description: 'A list of mssql databases linked to the hosting account.<br />' })
    .exactOptional(),
  servicepack_id: z
    .int32()
    .meta({ description: 'Id of Windows hosting service package.' })
    .exactOptional(),
  sites: z
    .array(WindowsSiteSchema)
    .meta({ description: 'A list of websites on the hosting account.' })
    .exactOptional(),
})

export type WindowsHostingDetail = z.infer<typeof WindowsHostingDetailSchema>

export const getAccountsHandler = defineHandler({
  query: z.object({
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The number of items to skip in the resultset.' })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      })
      .exactOptional(),
    asset_type: AssetTypeSchema.exactOptional(),
    identifier: z
      .string()
      .nullable()
      .meta({ description: 'Return only accounts, matching the specified identifier.' })
      .exactOptional(),
  }),
  response: z.array(AccountSchema),
})

export const postAccountsHandler = defineHandler({ json: CreateAccountSchema })

export const getAccountsAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The id of the account.' }),
  }),
  response: AccountDetailSchema,
})

export const getDnsDomainNameRecordsHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'The domain name.' }),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The number of items to skip in the resultset.' })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      })
      .exactOptional(),
    type: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters records matching the type. Most other filters only apply when this filter is specified.',
      })
      .exactOptional(),
    record_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
      })
      .exactOptional(),
    service: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters records for the service. This filter only applies to lookups of SRV records.',
      })
      .exactOptional(),
  }),
  response: z.array(DnsRecordSchema),
})

export const postDnsDomainNameRecordsHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'The domain name.' }) }),
  json: DnsRecordSchema,
})

export const getDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: z.object({ domainName: z.string(), recordId: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'The domain name.' }),
    record_id: z.string().meta({ description: 'The id of the record.' }),
  }),
  response: DnsRecordSchema,
})

export const putDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: z.object({ domainName: z.string(), recordId: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'The domain name.' }),
    record_id: z.string().meta({ description: 'The id of the record.' }),
  }),
  json: DnsRecordSchema,
})

export const deleteDnsDomainNameRecordsRecordIdHandler = defineHandler({
  param: z.object({ domainName: z.string(), recordId: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'The domain name.' }),
    record_id: z.string().meta({ description: 'The id of the record.' }),
  }),
})

export const getDomainsHandler = defineHandler({
  query: z.object({
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The number of items to skip in the resultset.' })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      })
      .exactOptional(),
  }),
  response: z.array(DomainSchema),
})

export const postDomainsRegistrationsHandler = defineHandler({ json: RegisterDomainSchema })

export const postDomainsTransfersHandler = defineHandler({ json: TransferDomainSchema })

export const getDomainsDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'The domain name' }) }),
  response: DomainDetailSchema,
})

export const putDomainsDomainNameNameserversHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'The domain name' }) }),
  json: EditNameServersSchema,
})

export const putDomainsDomainNameRenewHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'The domain name' }) }),
  json: EditDomainWillRenewRequestSchema,
})

export const getLinuxhostingsHandler = defineHandler({
  query: z.object({
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The number of items to skip in the resultset.' })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      })
      .exactOptional(),
  }),
  response: z.array(LinuxHostingSchema),
})

export const getLinuxhostingsDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'The Linux hosting domain name.' }),
  }),
  response: LinuxHostingDetailSchema,
})

export const putLinuxhostingsDomainNameFtpConfigurationHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  json: FtpConfigurationSchema,
})

export const putLinuxhostingsDomainNamePhpsettingsApcuHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name' }) }),
  json: UpdatePhpAPcuRequestSchema,
})

export const getLinuxhostingsDomainNamePhpsettingsAvailableversionsHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  response: z.array(PhpVersionSchema),
})

export const putLinuxhostingsDomainNamePhpsettingsMemorylimitHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  json: UpdatePhpMemoryLimitRequestSchema,
})

export const putLinuxhostingsDomainNamePhpsettingsVersionHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  json: PhpVersionSchema,
})

export const getLinuxhostingsDomainNameScheduledtasksHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  response: z.array(ScheduledTaskSchema),
})

export const postLinuxhostingsDomainNameScheduledtasksHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  json: ScheduledTaskSchema,
})

export const getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: z.object({ domainName: z.string(), scheduledTaskId: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
    scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
  }),
  response: ScheduledTaskSchema,
})

export const putLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: z.object({ domainName: z.string(), scheduledTaskId: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
    scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
  }),
  json: ScheduledTaskSchema,
})

export const deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler = defineHandler({
  param: z.object({ domainName: z.string(), scheduledTaskId: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
    scheduled_task_id: z.string().meta({ description: 'Id of the scheduled task.' }),
  }),
})

export const putLinuxhostingsDomainNameSettingsGzipcompressionHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name' }) }),
  json: GzipConfigSchema,
})

export const postLinuxhostingsDomainNameSitesSiteNameHostheadersHandler = defineHandler({
  param: z.object({ domainName: z.string(), siteName: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
    site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
  }),
  json: AddHostHeaderRequestSchema,
})

export const putLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationHandler = defineHandler({
  param: z.object({ domainName: z.string(), siteName: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
    site_name: z
      .string()
      .meta({
        description:
          'Site name where HTTP/2 should be configured.<br />\r\nFor HTTP/2 to work correctly, the site must have ssl enabled.',
      }),
  }),
  json: Http2ConfigurationSchema,
})

export const putLinuxhostingsDomainNameSshConfigurationHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  json: SshConfigurationSchema,
})

export const getLinuxhostingsDomainNameSshKeysHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  response: z.array(SshKeySchema),
})

export const postLinuxhostingsDomainNameSshKeysHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  json: AddSshKeyRequestSchema,
})

export const deleteLinuxhostingsDomainNameSshKeysFingerprintHandler = defineHandler({
  param: z.object({
    fingerprint: z.string().meta({ description: 'Fingerprint of public key.' }),
    domainName: z.string(),
  }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
})

export const putLinuxhostingsDomainNameSslsettingsHostnameAutoredirectHandler = defineHandler({
  param: z.object({
    hostname: z.string().meta({ description: 'Specific hostname.' }),
    domainName: z.string(),
  }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  json: AutoRedirectConfigSchema,
})

export const putLinuxhostingsDomainNameSslsettingsHostnameLetsencryptHandler = defineHandler({
  param: z.object({
    hostname: z.string().meta({ description: 'Specific hostname.' }),
    domainName: z.string(),
  }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  json: LetsEncryptConfigSchema,
})

export const postLinuxhostingsDomainNameSubsitesHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Linux hosting domain name.' }) }),
  json: AddSubsiteRequestSchema,
})

export const deleteLinuxhostingsDomainNameSubsitesSiteNameHandler = defineHandler({
  param: z.object({ domainName: z.string(), siteName: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'Linux hosting domain name.' }),
    site_name: z.string().meta({ description: 'Name of the site on the linux hosting.' }),
  }),
})

export const getMailboxesHandler = defineHandler({
  query: z.object({
    domain_name: z
      .string()
      .nullable()
      .meta({ description: 'Obligated domain name for getting mailboxes.' })
      .exactOptional(),
  }),
  response: z.array(MailboxSchema),
})

export const postMailboxesHandler = defineHandler({ json: CreateMailboxRequestSchema })

export const getMailboxesMailboxNameHandler = defineHandler({
  param: z.object({ mailboxName: z.string() }),
  query: z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
  response: MailboxDetailSchema,
})

export const deleteMailboxesMailboxNameHandler = defineHandler({
  param: z.object({ mailboxName: z.string() }),
  query: z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
})

export const putMailboxesMailboxNameAutoforwardHandler = defineHandler({
  param: z.object({ mailboxName: z.string() }),
  query: z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
  json: AutoForwardSchema,
})

export const putMailboxesMailboxNameAutoreplyHandler = defineHandler({
  param: z.object({ mailboxName: z.string() }),
  query: z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
  json: AutoReplySchema,
})

export const putMailboxesMailboxNamePasswordHandler = defineHandler({
  param: z.object({ mailboxName: z.string() }),
  query: z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
  json: UpdateMailboxPasswordRequestSchema,
})

export const getMailzonesDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
  response: MailZoneSchema,
})

export const postMailzonesDomainNameAliasesHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
  json: CreateAliasRequestSchema,
})

export const putMailzonesDomainNameAliasesEmailAddressHandler = defineHandler({
  param: z.object({ domainName: z.string(), emailAddress: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
    email_address: z.string().meta({ description: 'Alias e-mail address.' }),
  }),
  json: UpdateAliasRequestSchema,
})

export const deleteMailzonesDomainNameAliasesEmailAddressHandler = defineHandler({
  param: z.object({ domainName: z.string(), emailAddress: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
    email_address: z.string().meta({ description: 'Alias e-mail address.' }),
  }),
})

export const putMailzonesDomainNameAntispamHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
  json: UpdateAntiSpamRequestSchema,
})

export const postMailzonesDomainNameCatchallHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
  json: CreateCatchAllRequestSchema,
})

export const deleteMailzonesDomainNameCatchallEmailAddressHandler = defineHandler({
  param: z.object({ domainName: z.string(), emailAddress: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'Mail zone domain name.' }),
    email_address: z
      .string()
      .meta({
        description:
          'E-mail address to which all e-mails are sent to inexistent mailboxes or aliases.',
      }),
  }),
})

export const postMailzonesDomainNameSmtpdomainsHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
  json: CreateSmtpDomainRequestSchema,
})

export const putMailzonesDomainNameSmtpdomainsHostnameHandler = defineHandler({
  param: z.object({
    hostname: z.string().meta({ description: 'Smtp domain name.' }),
    domainName: z.string(),
  }),
  query: z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
  json: UpdateSmtpDomainRequestSchema,
})

export const deleteMailzonesDomainNameSmtpdomainsHostnameHandler = defineHandler({
  param: z.object({
    hostname: z.string().meta({ description: 'Smtp domain name.' }),
    domainName: z.string(),
  }),
  query: z.object({ domain_name: z.string().meta({ description: 'Mail zone domain name.' }) }),
})

export const getMysqldatabasesHandler = defineHandler({
  query: z.object({
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The number of items to skip in the resultset.' })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      })
      .exactOptional(),
  }),
  response: z.array(MySqlDatabaseSchema),
})

export const postMysqldatabasesHandler = defineHandler({ json: CreateMySqlDatabaseSchema })

export const getMysqldatabasesDatabaseNameHandler = defineHandler({
  param: z.object({ databaseName: z.string() }),
  query: z.object({ database_name: z.string() }),
  response: MySqlDatabaseSchema,
})

export const deleteMysqldatabasesDatabaseNameHandler = defineHandler({
  param: z.object({ databaseName: z.string() }),
  query: z.object({ database_name: z.string().meta({ description: 'Name of the database.' }) }),
})

export const getMysqldatabasesDatabaseNameUsersHandler = defineHandler({
  param: z.object({ databaseName: z.string() }),
  query: z.object({ database_name: z.string().meta({ description: 'Name of the database.' }) }),
  response: z.array(MySqlUserSchema),
})

export const postMysqldatabasesDatabaseNameUsersHandler = defineHandler({
  param: z.object({ databaseName: z.string() }),
  query: z.object({ database_name: z.string().meta({ description: 'Name of the database.' }) }),
  json: CreateMySqlUserSchema,
})

export const deleteMysqldatabasesDatabaseNameUsersUserNameHandler = defineHandler({
  param: z.object({ databaseName: z.string(), userName: z.string() }),
  query: z.object({
    database_name: z.string().meta({ description: 'Name of the database.' }),
    user_name: z.string().meta({ description: 'Name of the user.' }),
  }),
})

export const putMysqldatabasesDatabaseNameUsersUserNamePasswordHandler = defineHandler({
  param: z.object({ databaseName: z.string(), userName: z.string() }),
  query: z.object({
    database_name: z.string().meta({ description: 'Name of the database.' }),
    user_name: z.string().meta({ description: 'Name of the user.' }),
  }),
  json: UpdateUserPasswordRequestSchema,
})

export const putMysqldatabasesDatabaseNameUsersUserNameStatusHandler = defineHandler({
  param: z.object({ databaseName: z.string(), userName: z.string() }),
  query: z.object({
    database_name: z.string().meta({ description: 'Name of the database.' }),
    user_name: z.string().meta({ description: 'Name of the user.' }),
  }),
  json: UpdateUserStatusRequestSchema,
})

export const getProvisioningjobsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  query: z.object({ job_id: z.uuid() }),
  response: z.union([ProvisioningJobInfoSchema, ProvisioningJobCompletionSchema]),
})

export const getServicepacksHandler = defineHandler({ response: z.array(ServicepackSchema) })

export const getSshHandler = defineHandler({
  query: z.object({
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The number of items to skip in the resultset.' })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      })
      .exactOptional(),
  }),
  response: z.array(SshKeyDetailSchema),
})

export const getSslcertificaterequestsHandler = defineHandler({
  query: z.object({
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The number of items to skip in the resultset.' })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      })
      .exactOptional(),
  }),
  response: z.array(SslCertificateRequestSchema),
})

export const postSslcertificaterequestsHandler = defineHandler({
  json: CreateSslCertificateRequestSchema,
})

export const getSslcertificaterequestsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The id of the certificate request.' }),
  }),
  response: SslCertificateRequestDetailSchema,
})

export const putSslcertificaterequestsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The id of the certificate request.' }),
  }),
})

export const getSslcertificatesHandler = defineHandler({
  query: z.object({
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The number of items to skip in the resultset.' })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      })
      .exactOptional(),
  }),
  response: z.array(SslCertificateSchema),
})

export const getSslcertificatesSha1FingerprintHandler = defineHandler({
  param: z.object({ sha1Fingerprint: z.string() }),
  query: z.object({
    sha1_fingerprint: z.string().meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
  }),
  response: SslCertificateDetailSchema,
})

export const getSslcertificatesSha1FingerprintDownloadHandler = defineHandler({
  param: z.object({ sha1Fingerprint: z.string() }),
  query: z.object({
    sha1_fingerprint: z.string().meta({ description: 'The SHA-1 fingerprint of the certificate.' }),
    file_format: SslCertificateFileFormatSchema,
    password: z
      .string()
      .meta({ description: 'The password used to protect the certificate file.<br />' }),
  }),
  response: z.file(),
})

export const getWindowshostingsHandler = defineHandler({
  query: z.object({
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The number of items to skip in the resultset.' })
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      })
      .exactOptional(),
  }),
  response: z.array(WindowsHostingSchema),
})

export const getWindowshostingsDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({
    domain_name: z.string().meta({ description: 'The Windows hosting domain name.' }),
  }),
  response: WindowsHostingDetailSchema,
})
