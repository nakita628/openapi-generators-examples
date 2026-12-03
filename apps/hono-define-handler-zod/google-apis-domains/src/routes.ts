import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type AuditLogConfig = z.infer<typeof AuditLogConfigSchema>

export const AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type AuditConfig = z.infer<typeof AuditConfigSchema>

export const AuthorizationCodeSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'The Authorization Code in ASCII. It can be used to transfer the domain to or from another registrar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines an authorization code.' })

export type AuthorizationCode = z.infer<typeof AuthorizationCodeSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const PostalAddressSchema = z
  .object({
    addressLines: z
      .array(z.string())
      .meta({
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      })
      .exactOptional(),
    administrativeArea: z
      .string()
      .meta({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      })
      .exactOptional(),
    locality: z
      .string()
      .meta({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      })
      .exactOptional(),
    organization: z
      .string()
      .meta({ description: 'Optional. The name of the organization at the address.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      })
      .exactOptional(),
    recipients: z
      .array(z.string())
      .meta({
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      })
      .exactOptional(),
    revision: z
      .int32()
      .meta({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      })
      .exactOptional(),
    sortingCode: z
      .string()
      .meta({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      })
      .exactOptional(),
    sublocality: z
      .string()
      .meta({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  })

export type PostalAddress = z.infer<typeof PostalAddressSchema>

export const ContactSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'Required. Email address of the contact.' })
      .exactOptional(),
    faxNumber: z
      .string()
      .meta({
        description:
          'Fax number of the contact in international format. For example, `"+1-800-555-0123"`.',
      })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({
        description:
          'Required. Phone number of the contact in international format. For example, `"+1-800-555-0123"`.',
      })
      .exactOptional(),
    postalAddress: PostalAddressSchema.meta({
      description: 'Required. Postal address of the contact.',
    }).exactOptional(),
  })
  .meta({ description: 'Details required for a contact associated with a `Registration`.' })

export type Contact = z.infer<typeof ContactSchema>

export const ContactSettingsSchema = z
  .object({
    adminContact: ContactSchema.meta({
      description: 'Required. The administrative contact for the `Registration`.',
    }).exactOptional(),
    privacy: z
      .enum([
        'CONTACT_PRIVACY_UNSPECIFIED',
        'PUBLIC_CONTACT_DATA',
        'PRIVATE_CONTACT_DATA',
        'REDACTED_CONTACT_DATA',
      ])
      .meta({
        description:
          'Required. Privacy setting for the contacts associated with the `Registration`.',
      })
      .exactOptional(),
    registrantContact: ContactSchema.meta({
      description:
        'Required. The registrant contact for the `Registration`. *Caution: Anyone with access to this email address, phone number, and/or postal address can take control of the domain.* *Warning: For new `Registration`s, the registrant receives an email confirmation that they must complete within 15 days to avoid domain suspension.*',
    }).exactOptional(),
    technicalContact: ContactSchema.meta({
      description: 'Required. The technical contact for the `Registration`.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Defines the contact information associated with a `Registration`. [ICANN](https://icann.org/) requires all domain names to have associated contact information. The `registrant_contact` is considered the domain's legal owner, and often the other contacts are identical.",
  })

export type ContactSettings = z.infer<typeof ContactSettingsSchema>

export const ConfigureContactSettingsRequestSchema = z
  .object({
    contactNotices: z
      .array(z.enum(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT']))
      .meta({
        description:
          'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `contact_settings`.',
      })
      .exactOptional(),
    contactSettings: ContactSettingsSchema.meta({
      description: 'Fields of the `ContactSettings` to update.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the registrant contact is being updated, the `update_mask` is `"registrant_contact"`.',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({ description: 'Validate the request without actually updating the contact settings.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for the `ConfigureContactSettings` method.' })

export type ConfigureContactSettingsRequest = z.infer<typeof ConfigureContactSettingsRequestSchema>

export const DsRecordSchema = z
  .object({
    algorithm: z
      .enum([
        'ALGORITHM_UNSPECIFIED',
        'RSAMD5',
        'DH',
        'DSA',
        'ECC',
        'RSASHA1',
        'DSANSEC3SHA1',
        'RSASHA1NSEC3SHA1',
        'RSASHA256',
        'RSASHA512',
        'ECCGOST',
        'ECDSAP256SHA256',
        'ECDSAP384SHA384',
        'ED25519',
        'ED448',
        'INDIRECT',
        'PRIVATEDNS',
        'PRIVATEOID',
      ])
      .meta({ description: 'The algorithm used to generate the referenced DNSKEY.' })
      .exactOptional(),
    digest: z
      .string()
      .meta({ description: 'The digest generated from the referenced DNSKEY.' })
      .exactOptional(),
    digestType: z
      .enum(['DIGEST_TYPE_UNSPECIFIED', 'SHA1', 'SHA256', 'GOST3411', 'SHA384'])
      .meta({
        description: 'The hash function used to generate the digest of the referenced DNSKEY.',
      })
      .exactOptional(),
    keyTag: z
      .int32()
      .meta({ description: 'The key tag of the record. Must be set in range 0 -- 65535.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Defines a Delegation Signer (DS) record, which is needed to enable DNSSEC for a domain. It contains a digest (hash) of a DNSKEY record that must be present in the domain's DNS zone.",
  })

export type DsRecord = z.infer<typeof DsRecordSchema>

export const CustomDnsSchema = z
  .object({
    dsRecords: z
      .array(DsRecordSchema)
      .meta({
        description:
          "The list of DS records for this domain, which are used to enable DNSSEC. The domain's DNS provider can provide the values to set here. If this field is empty, DNSSEC is disabled.",
      })
      .exactOptional(),
    nameServers: z
      .array(z.string())
      .meta({
        description:
          'Required. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for an arbitrary DNS provider.' })

export type CustomDns = z.infer<typeof CustomDnsSchema>

export const GlueRecordSchema = z
  .object({
    hostName: z
      .string()
      .meta({ description: 'Required. Domain name of the host in Punycode format.' })
      .exactOptional(),
    ipv4Addresses: z
      .array(z.string())
      .meta({
        description:
          'List of IPv4 addresses corresponding to this host in the standard decimal format (e.g. `198.51.100.1`). At least one of `ipv4_address` and `ipv6_address` must be set.',
      })
      .exactOptional(),
    ipv6Addresses: z
      .array(z.string())
      .meta({
        description:
          'List of IPv6 addresses corresponding to this host in the standard hexadecimal format (e.g. `2001:db8::`). At least one of `ipv4_address` and `ipv6_address` must be set.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a host on your domain that is a DNS name server for your domain and/or other domains. Glue records are a way of making the IP address of a name server known, even when it serves DNS queries for its parent domain. For example, when `ns.example.com` is a name server for `example.com`, the host `ns.example.com` must have a glue record to break the circular DNS reference.',
  })

export type GlueRecord = z.infer<typeof GlueRecordSchema>

export const GoogleDomainsDnsSchema = z
  .object({
    dsRecords: z
      .array(DsRecordSchema)
      .meta({
        description:
          'Output only. The list of DS records published for this domain. The list is automatically populated when `ds_state` is `DS_RECORDS_PUBLISHED`, otherwise it remains empty.',
        readOnly: true,
      })
      .exactOptional(),
    dsState: z
      .enum(['DS_STATE_UNSPECIFIED', 'DS_RECORDS_UNPUBLISHED', 'DS_RECORDS_PUBLISHED'])
      .meta({
        description:
          'Required. The state of DS records for this domain. Used to enable or disable automatic DNSSEC.',
      })
      .exactOptional(),
    nameServers: z
      .array(z.string())
      .meta({
        description:
          'Output only. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format. This field is automatically populated with the name servers assigned to the Google Domains DNS zone.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Configuration for using the free DNS zone provided by Google Domains as a `Registration`'s `dns_provider`. You cannot configure the DNS zone itself using the API. To configure the DNS zone, go to [Google Domains](https://domains.google/).",
  })

export type GoogleDomainsDns = z.infer<typeof GoogleDomainsDnsSchema>

export const DnsSettingsSchema = z
  .object({
    customDns: CustomDnsSchema.meta({
      description: 'An arbitrary DNS provider identified by its name servers.',
    }).exactOptional(),
    glueRecords: z
      .array(GlueRecordSchema)
      .meta({ description: 'The list of glue records for this `Registration`. Commonly empty.' })
      .exactOptional(),
    googleDomainsDns: GoogleDomainsDnsSchema.meta({
      description: 'The free DNS zone provided by [Google Domains](https://domains.google/).',
    }).exactOptional(),
  })
  .meta({
    description:
      'Defines the DNS configuration of a `Registration`, including name servers, DNSSEC, and glue records.',
  })

export type DnsSettings = z.infer<typeof DnsSettingsSchema>

export const ConfigureDnsSettingsRequestSchema = z
  .object({
    dnsSettings: DnsSettingsSchema.meta({
      description: 'Fields of the `DnsSettings` to update.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the name servers are being updated for an existing Custom DNS configuration, the `update_mask` is `"custom_dns.name_servers"`. When changing the DNS provider from one type to another, pass the new provider\'s field name as part of the field mask. For example, when changing from a Google Domains DNS configuration to a Custom DNS configuration, the `update_mask` is `"custom_dns"`. //',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({ description: 'Validate the request without actually updating the DNS settings.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for the `ConfigureDnsSettings` method.' })

export type ConfigureDnsSettingsRequest = z.infer<typeof ConfigureDnsSettingsRequestSchema>

export const ManagementSettingsSchema = z
  .object({
    renewalMethod: z
      .enum(['RENEWAL_METHOD_UNSPECIFIED', 'AUTOMATIC_RENEWAL', 'MANUAL_RENEWAL'])
      .meta({
        description: 'Output only. The renewal method for this `Registration`.',
        readOnly: true,
      })
      .exactOptional(),
    transferLockState: z
      .enum(['TRANSFER_LOCK_STATE_UNSPECIFIED', 'UNLOCKED', 'LOCKED'])
      .meta({ description: 'Controls whether the domain can be transferred to another registrar.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines renewal, billing, and transfer settings for a `Registration`.' })

export type ManagementSettings = z.infer<typeof ManagementSettingsSchema>

export const ConfigureManagementSettingsRequestSchema = z
  .object({
    managementSettings: ManagementSettingsSchema.meta({
      description: 'Fields of the `ManagementSettings` to update.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the transfer lock is being updated, the `update_mask` is `"transfer_lock_state"`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for the `ConfigureManagementSettings` method.' })

export type ConfigureManagementSettingsRequest = z.infer<
  typeof ConfigureManagementSettingsRequestSchema
>

export const MoneySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The three-letter currency code defined in ISO 4217.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an amount of money with its currency type.' })

export type Money = z.infer<typeof MoneySchema>

export const DomainSchema = z
  .object({
    domainName: z
      .string()
      .meta({
        description: 'The domain name. Unicode domain names are expressed in Punycode format.',
      })
      .exactOptional(),
    resourceState: z
      .enum([
        'RESOURCE_STATE_UNSPECIFIED',
        'IMPORTABLE',
        'UNSUPPORTED',
        'SUSPENDED',
        'EXPIRED',
        'DELETED',
      ])
      .meta({ description: 'The state of this domain as a `Registration` resource.' })
      .exactOptional(),
    yearlyPrice: MoneySchema.meta({
      description:
        'Price to renew the domain for one year. Only set when `resource_state` is `IMPORTABLE`.',
    }).exactOptional(),
  })
  .meta({ description: 'A domain that the calling user manages in Google Domains.' })

export type Domain = z.infer<typeof DomainSchema>

export const ExportRegistrationRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `ExportRegistration` method.' })

export type ExportRegistrationRequest = z.infer<typeof ExportRegistrationRequestSchema>

export const ImportDomainRequestSchema = z
  .object({
    domainName: z
      .string()
      .meta({
        description:
          'Required. The domain name. Unicode domain names must be expressed in Punycode format.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Set of labels associated with the `Registration`.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for the `ImportDomain` method.' })

export type ImportDomainRequest = z.infer<typeof ImportDomainRequestSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const RegistrationSchema = z
  .object({
    contactSettings: ContactSettingsSchema.meta({
      description:
        'Required. Settings for contact information linked to the `Registration`. You cannot update these with the `UpdateRegistration` method. To update these settings, use the `ConfigureContactSettings` method.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of the `Registration` resource.',
        readOnly: true,
      })
      .exactOptional(),
    dnsSettings: DnsSettingsSchema.meta({
      description:
        'Settings controlling the DNS configuration of the `Registration`. You cannot update these with the `UpdateRegistration` method. To update these settings, use the `ConfigureDnsSettings` method.',
    }).exactOptional(),
    domainName: z
      .string()
      .meta({
        description:
          'Required. Immutable. The domain name. Unicode domain names must be expressed in Punycode format.',
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description: 'Output only. The expiration timestamp of the `Registration`.',
        readOnly: true,
      })
      .exactOptional(),
    issues: z
      .array(z.enum(['ISSUE_UNSPECIFIED', 'CONTACT_SUPPORT', 'UNVERIFIED_EMAIL']))
      .meta({
        description:
          'Output only. The set of issues with the `Registration` that require attention.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Set of labels associated with the `Registration`.' })
      .exactOptional(),
    managementSettings: ManagementSettingsSchema.meta({
      description:
        'Settings for management of the `Registration`, including renewal, billing, and transfer. You cannot update these with the `UpdateRegistration` method. To update these settings, use the `ConfigureManagementSettings` method.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Name of the `Registration` resource, in the format `projects/*/locations/*/registrations/`.',
        readOnly: true,
      })
      .exactOptional(),
    pendingContactSettings: ContactSettingsSchema.meta({
      description:
        'Output only. Pending contact settings for the `Registration`. Updates to the `contact_settings` field that change its `registrant_contact` or `privacy` fields require email confirmation by the `registrant_contact` before taking effect. This field is set only if there are pending updates to the `contact_settings` that have not been confirmed. To confirm the changes, the `registrant_contact` must follow the instructions in the email they receive.',
      readOnly: true,
    }).exactOptional(),
    registerFailureReason: z
      .enum([
        'REGISTER_FAILURE_REASON_UNSPECIFIED',
        'REGISTER_FAILURE_REASON_UNKNOWN',
        'DOMAIN_NOT_AVAILABLE',
        'INVALID_CONTACTS',
      ])
      .meta({
        description:
          'Output only. The reason the domain registration failed. Only set for domains in REGISTRATION_FAILED state.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'REGISTRATION_PENDING',
        'REGISTRATION_FAILED',
        'TRANSFER_PENDING',
        'TRANSFER_FAILED',
        'IMPORT_PENDING',
        'ACTIVE',
        'SUSPENDED',
        'EXPORTED',
      ])
      .meta({ description: 'Output only. The state of the `Registration`', readOnly: true })
      .exactOptional(),
    supportedPrivacy: z
      .array(
        z.enum([
          'CONTACT_PRIVACY_UNSPECIFIED',
          'PUBLIC_CONTACT_DATA',
          'PRIVATE_CONTACT_DATA',
          'REDACTED_CONTACT_DATA',
        ]),
      )
      .meta({
        description:
          'Output only. Set of options for the `contact_settings.privacy` field that this `Registration` supports.',
        readOnly: true,
      })
      .exactOptional(),
    transferFailureReason: z
      .enum([
        'TRANSFER_FAILURE_REASON_UNSPECIFIED',
        'TRANSFER_FAILURE_REASON_UNKNOWN',
        'EMAIL_CONFIRMATION_FAILURE',
        'DOMAIN_NOT_REGISTERED',
        'DOMAIN_HAS_TRANSFER_LOCK',
        'INVALID_AUTHORIZATION_CODE',
        'TRANSFER_CANCELLED',
        'TRANSFER_REJECTED',
        'INVALID_REGISTRANT_EMAIL_ADDRESS',
        'DOMAIN_NOT_ELIGIBLE_FOR_TRANSFER',
        'TRANSFER_ALREADY_PENDING',
      ])
      .meta({
        description:
          'Output only. The reason the domain transfer failed. Only set for domains in TRANSFER_FAILED state.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The `Registration` resource facilitates managing and configuring domain name registrations. There are several ways to create a new `Registration` resource: To create a new `Registration` resource, find a suitable domain name by calling the `SearchDomains` method with a query to see available domain name options. After choosing a name, call `RetrieveRegisterParameters` to ensure availability and obtain information like pricing, which is needed to build a call to `RegisterDomain`. Another way to create a new `Registration` is to transfer an existing domain from another registrar. First, go to the current registrar to unlock the domain for transfer and retrieve the domain's transfer authorization code. Then call `RetrieveTransferParameters` to confirm that the domain is unlocked and to get values needed to build a call to `TransferDomain`. Finally, you can create a new `Registration` by importing an existing domain managed with [Google Domains](https://domains.google/). First, call `RetrieveImportableDomains` to list domains to which the calling user has sufficient access. Then call `ImportDomain` on any domain names you want to use with Cloud Domains.",
  })

export type Registration = z.infer<typeof RegistrationSchema>

export const ListRegistrationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
      })
      .exactOptional(),
    registrations: z
      .array(RegistrationSchema)
      .meta({ description: 'A list of `Registration`s.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListRegistrations` method.' })

export type ListRegistrationsResponse = z.infer<typeof ListRegistrationsResponseSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'API version used to start the operation.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the operation finished running.' })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({ description: 'Human-readable status of the operation, if any.' })
      .exactOptional(),
    target: z
      .string()
      .meta({ description: 'Server-defined resource path for the target of the operation.' })
      .exactOptional(),
    verb: z
      .string()
      .meta({ description: 'Name of the verb executed by the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation. Output only.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const PolicySchema = z
  .object({
    auditConfigs: z
      .array(AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const RegisterDomainRequestSchema = z
  .object({
    contactNotices: z
      .array(z.enum(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT']))
      .meta({
        description:
          'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `registration.contact_settings`.',
      })
      .exactOptional(),
    domainNotices: z
      .array(z.enum(['DOMAIN_NOTICE_UNSPECIFIED', 'HSTS_PRELOADED']))
      .meta({
        description:
          'The list of domain notices that you acknowledge. Call `RetrieveRegisterParameters` to see the notices that need acknowledgement.',
      })
      .exactOptional(),
    registration: RegistrationSchema.meta({
      description: 'Required. The complete `Registration` resource to be created.',
    }).exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'When true, only validation is performed, without actually registering the domain. Follows: https://cloud.google.com/apis/design/design_patterns#request_validation',
      })
      .exactOptional(),
    yearlyPrice: MoneySchema.meta({
      description:
        'Required. Yearly price to register or renew the domain. The value that should be put here can be obtained from RetrieveRegisterParameters or SearchDomains calls.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for the `RegisterDomain` method.' })

export type RegisterDomainRequest = z.infer<typeof RegisterDomainRequestSchema>

export const RegisterParametersSchema = z
  .object({
    availability: z
      .enum(['AVAILABILITY_UNSPECIFIED', 'AVAILABLE', 'UNAVAILABLE', 'UNSUPPORTED', 'UNKNOWN'])
      .meta({
        description:
          'Indicates whether the domain is available for registration. This value is accurate when obtained by calling `RetrieveRegisterParameters`, but is approximate when obtained by calling `SearchDomains`.',
      })
      .exactOptional(),
    domainName: z
      .string()
      .meta({
        description: 'The domain name. Unicode domain names are expressed in Punycode format.',
      })
      .exactOptional(),
    domainNotices: z
      .array(z.enum(['DOMAIN_NOTICE_UNSPECIFIED', 'HSTS_PRELOADED']))
      .meta({ description: 'Notices about special properties of the domain.' })
      .exactOptional(),
    supportedPrivacy: z
      .array(
        z.enum([
          'CONTACT_PRIVACY_UNSPECIFIED',
          'PUBLIC_CONTACT_DATA',
          'PRIVATE_CONTACT_DATA',
          'REDACTED_CONTACT_DATA',
        ]),
      )
      .meta({ description: 'Contact privacy options that the domain supports.' })
      .exactOptional(),
    yearlyPrice: MoneySchema.meta({
      description: 'Price to register or renew the domain for one year.',
    }).exactOptional(),
  })
  .meta({ description: 'Parameters required to register a new domain.' })

export type RegisterParameters = z.infer<typeof RegisterParametersSchema>

export const ResetAuthorizationCodeRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `ResetAuthorizationCode` method.' })

export type ResetAuthorizationCodeRequest = z.infer<typeof ResetAuthorizationCodeRequestSchema>

export const RetrieveImportableDomainsResponseSchema = z
  .object({
    domains: z
      .array(DomainSchema)
      .meta({ description: 'A list of domains that the calling user manages in Google Domains.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `RetrieveImportableDomains` method.' })

export type RetrieveImportableDomainsResponse = z.infer<
  typeof RetrieveImportableDomainsResponseSchema
>

export const RetrieveRegisterParametersResponseSchema = z
  .object({
    registerParameters: RegisterParametersSchema.meta({
      description: 'Parameters to use when calling the `RegisterDomain` method.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for the `RetrieveRegisterParameters` method.' })

export type RetrieveRegisterParametersResponse = z.infer<
  typeof RetrieveRegisterParametersResponseSchema
>

export const TransferParametersSchema = z
  .object({
    currentRegistrar: z
      .string()
      .meta({ description: 'The registrar that currently manages the domain.' })
      .exactOptional(),
    currentRegistrarUri: z
      .string()
      .meta({ description: 'The URL of the registrar that currently manages the domain.' })
      .exactOptional(),
    domainName: z
      .string()
      .meta({
        description: 'The domain name. Unicode domain names are expressed in Punycode format.',
      })
      .exactOptional(),
    nameServers: z
      .array(z.string())
      .meta({
        description: 'The name servers that currently store the configuration of the domain.',
      })
      .exactOptional(),
    supportedPrivacy: z
      .array(
        z.enum([
          'CONTACT_PRIVACY_UNSPECIFIED',
          'PUBLIC_CONTACT_DATA',
          'PRIVATE_CONTACT_DATA',
          'REDACTED_CONTACT_DATA',
        ]),
      )
      .meta({ description: 'Contact privacy options that the domain supports.' })
      .exactOptional(),
    transferLockState: z
      .enum(['TRANSFER_LOCK_STATE_UNSPECIFIED', 'UNLOCKED', 'LOCKED'])
      .meta({
        description:
          'Indicates whether the domain is protected by a transfer lock. For a transfer to succeed, this must show `UNLOCKED`. To unlock a domain, go to its current registrar.',
      })
      .exactOptional(),
    yearlyPrice: MoneySchema.meta({
      description: 'Price to transfer or renew the domain for one year.',
    }).exactOptional(),
  })
  .meta({ description: 'Parameters required to transfer a domain from another registrar.' })

export type TransferParameters = z.infer<typeof TransferParametersSchema>

export const RetrieveTransferParametersResponseSchema = z
  .object({
    transferParameters: TransferParametersSchema.meta({
      description: 'Parameters to use when calling the `TransferDomain` method.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for the `RetrieveTransferParameters` method.' })

export type RetrieveTransferParametersResponse = z.infer<
  typeof RetrieveTransferParametersResponseSchema
>

export const SearchDomainsResponseSchema = z
  .object({
    registerParameters: z
      .array(RegisterParametersSchema)
      .meta({ description: 'Results of the domain name search.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `SearchDomains` method.' })

export type SearchDomainsResponse = z.infer<typeof SearchDomainsResponseSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const TransferDomainRequestSchema = z
  .object({
    authorizationCode: AuthorizationCodeSchema.meta({
      description:
        "The domain's transfer authorization code. You can obtain this from the domain's current registrar.",
    }).exactOptional(),
    contactNotices: z
      .array(z.enum(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT']))
      .meta({
        description:
          'The list of contact notices that you acknowledge. The notices needed here depend on the values specified in `registration.contact_settings`.',
      })
      .exactOptional(),
    registration: RegistrationSchema.meta({
      description:
        "Required. The complete `Registration` resource to be created. You can leave `registration.dns_settings` unset to import the domain's current DNS configuration from its current registrar. Use this option only if you are sure that the domain's current DNS service does not cease upon transfer, as is often the case for DNS services provided for free by the registrar.",
    }).exactOptional(),
    validateOnly: z
      .boolean()
      .meta({ description: 'Validate the request without actually transferring the domain.' })
      .exactOptional(),
    yearlyPrice: MoneySchema.meta({
      description:
        'Required. Acknowledgement of the price to transfer or renew the domain for one year. Call `RetrieveTransferParameters` to obtain the price, which you must acknowledge.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for the `TransferDomain` method.' })

export type TransferDomainRequest = z.infer<typeof TransferDomainRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1beta1LocationRegistrationsRetrieveImportableDomainsHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: RetrieveImportableDomainsResponseSchema,
})

export const getV1beta1LocationRegistrationsRetrieveRegisterParametersHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    domainName: z.string().exactOptional(),
  }),
  response: RetrieveRegisterParametersResponseSchema,
})

export const getV1beta1LocationRegistrationsRetrieveTransferParametersHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    domainName: z.string().exactOptional(),
  }),
  response: RetrieveTransferParametersResponseSchema,
})

export const getV1beta1LocationRegistrationsSearchDomainsHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: SearchDomainsResponseSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: RegistrationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: RegistrationSchema,
  response: OperationSchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1beta1NameExportHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExportRegistrationRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentRegistrationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRegistrationsResponseSchema,
})

export const postV1beta1ParentRegistrationsImportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ImportDomainRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ParentRegistrationsRegisterHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RegisterDomainRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ParentRegistrationsTransferHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TransferDomainRequestSchema,
  response: OperationSchema,
})

export const postV1beta1RegistrationConfigureContactSettingsHandler = defineHandler({
  param: z.object({ registration: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConfigureContactSettingsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1RegistrationConfigureDnsSettingsHandler = defineHandler({
  param: z.object({ registration: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConfigureDnsSettingsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1RegistrationConfigureManagementSettingsHandler = defineHandler({
  param: z.object({ registration: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ConfigureManagementSettingsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1RegistrationResetAuthorizationCodeHandler = defineHandler({
  param: z.object({ registration: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ResetAuthorizationCodeRequestSchema,
  response: AuthorizationCodeSchema,
})

export const getV1beta1RegistrationRetrieveAuthorizationCodeHandler = defineHandler({
  param: z.object({ registration: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AuthorizationCodeSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
