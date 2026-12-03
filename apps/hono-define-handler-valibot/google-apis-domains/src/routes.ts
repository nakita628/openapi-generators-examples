import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type AuditLogConfig = v.InferOutput<typeof AuditLogConfigSchema>

export const AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type AuditConfig = v.InferOutput<typeof AuditConfigSchema>

export const AuthorizationCodeSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description(
          'The Authorization Code in ASCII. It can be used to transfer the domain to or from another registrar.',
        ),
      ),
    }),
  ),
  v.description('Defines an authorization code.'),
)

export type AuthorizationCode = v.InferOutput<typeof AuthorizationCodeSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const PostalAddressSchema = v.pipe(
  v.partial(
    v.object({
      addressLines: v.pipe(
        v.array(v.string()),
        v.description(
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
        ),
      ),
      administrativeArea: v.pipe(
        v.string(),
        v.description(
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
        ),
      ),
      locality: v.pipe(
        v.string(),
        v.description(
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
        ),
      ),
      organization: v.pipe(
        v.string(),
        v.description('Optional. The name of the organization at the address.'),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
        ),
      ),
      recipients: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
        ),
      ),
      revision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
        ),
      ),
      sortingCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
        ),
      ),
      sublocality: v.pipe(
        v.string(),
        v.description(
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  ),
)

export type PostalAddress = v.InferOutput<typeof PostalAddressSchema>

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('Required. Email address of the contact.')),
      faxNumber: v.pipe(
        v.string(),
        v.description(
          'Fax number of the contact in international format. For example, `"+1-800-555-0123"`.',
        ),
      ),
      phoneNumber: v.pipe(
        v.string(),
        v.description(
          'Required. Phone number of the contact in international format. For example, `"+1-800-555-0123"`.',
        ),
      ),
      postalAddress: v.pipe(
        PostalAddressSchema,
        v.description('Required. Postal address of the contact.'),
      ),
    }),
  ),
  v.description('Details required for a contact associated with a `Registration`.'),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const ContactSettingsSchema = v.pipe(
  v.partial(
    v.object({
      adminContact: v.pipe(
        ContactSchema,
        v.description('Required. The administrative contact for the `Registration`.'),
      ),
      privacy: v.pipe(
        v.picklist([
          'CONTACT_PRIVACY_UNSPECIFIED',
          'PUBLIC_CONTACT_DATA',
          'PRIVATE_CONTACT_DATA',
          'REDACTED_CONTACT_DATA',
        ]),
        v.description(
          'Required. Privacy setting for the contacts associated with the `Registration`.',
        ),
      ),
      registrantContact: v.pipe(
        ContactSchema,
        v.description(
          'Required. The registrant contact for the `Registration`. *Caution: Anyone with access to this email address, phone number, and/or postal address can take control of the domain.* *Warning: For new `Registration`s, the registrant receives an email confirmation that they must complete within 15 days to avoid domain suspension.*',
        ),
      ),
      technicalContact: v.pipe(
        ContactSchema,
        v.description('Required. The technical contact for the `Registration`.'),
      ),
    }),
  ),
  v.description(
    "Defines the contact information associated with a `Registration`. [ICANN](https://icann.org/) requires all domain names to have associated contact information. The `registrant_contact` is considered the domain's legal owner, and often the other contacts are identical.",
  ),
)

export type ContactSettings = v.InferOutput<typeof ContactSettingsSchema>

export const ConfigureContactSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      contactNotices: v.pipe(
        v.array(v.picklist(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'])),
        v.description(
          'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `contact_settings`.',
        ),
      ),
      contactSettings: v.pipe(
        ContactSettingsSchema,
        v.description('Fields of the `ContactSettings` to update.'),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the registrant contact is being updated, the `update_mask` is `"registrant_contact"`.',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description('Validate the request without actually updating the contact settings.'),
      ),
    }),
  ),
  v.description('Request for the `ConfigureContactSettings` method.'),
)

export type ConfigureContactSettingsRequest = v.InferOutput<
  typeof ConfigureContactSettingsRequestSchema
>

export const DsRecordSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.picklist([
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
        ]),
        v.description('The algorithm used to generate the referenced DNSKEY.'),
      ),
      digest: v.pipe(v.string(), v.description('The digest generated from the referenced DNSKEY.')),
      digestType: v.pipe(
        v.picklist(['DIGEST_TYPE_UNSPECIFIED', 'SHA1', 'SHA256', 'GOST3411', 'SHA384']),
        v.description('The hash function used to generate the digest of the referenced DNSKEY.'),
      ),
      keyTag: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The key tag of the record. Must be set in range 0 -- 65535.'),
      ),
    }),
  ),
  v.description(
    "Defines a Delegation Signer (DS) record, which is needed to enable DNSSEC for a domain. It contains a digest (hash) of a DNSKEY record that must be present in the domain's DNS zone.",
  ),
)

export type DsRecord = v.InferOutput<typeof DsRecordSchema>

export const CustomDnsSchema = v.pipe(
  v.partial(
    v.object({
      dsRecords: v.pipe(
        v.array(DsRecordSchema),
        v.description(
          "The list of DS records for this domain, which are used to enable DNSSEC. The domain's DNS provider can provide the values to set here. If this field is empty, DNSSEC is disabled.",
        ),
      ),
      nameServers: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format.',
        ),
      ),
    }),
  ),
  v.description('Configuration for an arbitrary DNS provider.'),
)

export type CustomDns = v.InferOutput<typeof CustomDnsSchema>

export const GlueRecordSchema = v.pipe(
  v.partial(
    v.object({
      hostName: v.pipe(
        v.string(),
        v.description('Required. Domain name of the host in Punycode format.'),
      ),
      ipv4Addresses: v.pipe(
        v.array(v.string()),
        v.description(
          'List of IPv4 addresses corresponding to this host in the standard decimal format (e.g. `198.51.100.1`). At least one of `ipv4_address` and `ipv6_address` must be set.',
        ),
      ),
      ipv6Addresses: v.pipe(
        v.array(v.string()),
        v.description(
          'List of IPv6 addresses corresponding to this host in the standard hexadecimal format (e.g. `2001:db8::`). At least one of `ipv4_address` and `ipv6_address` must be set.',
        ),
      ),
    }),
  ),
  v.description(
    'Defines a host on your domain that is a DNS name server for your domain and/or other domains. Glue records are a way of making the IP address of a name server known, even when it serves DNS queries for its parent domain. For example, when `ns.example.com` is a name server for `example.com`, the host `ns.example.com` must have a glue record to break the circular DNS reference.',
  ),
)

export type GlueRecord = v.InferOutput<typeof GlueRecordSchema>

export const GoogleDomainsDnsSchema = v.pipe(
  v.partial(
    v.object({
      dsRecords: v.pipe(
        v.array(DsRecordSchema),
        v.description(
          'Output only. The list of DS records published for this domain. The list is automatically populated when `ds_state` is `DS_RECORDS_PUBLISHED`, otherwise it remains empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dsState: v.pipe(
        v.picklist(['DS_STATE_UNSPECIFIED', 'DS_RECORDS_UNPUBLISHED', 'DS_RECORDS_PUBLISHED']),
        v.description(
          'Required. The state of DS records for this domain. Used to enable or disable automatic DNSSEC.',
        ),
      ),
      nameServers: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format. This field is automatically populated with the name servers assigned to the Google Domains DNS zone.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "Configuration for using the free DNS zone provided by Google Domains as a `Registration`'s `dns_provider`. You cannot configure the DNS zone itself using the API. To configure the DNS zone, go to [Google Domains](https://domains.google/).",
  ),
)

export type GoogleDomainsDns = v.InferOutput<typeof GoogleDomainsDnsSchema>

export const DnsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      customDns: v.pipe(
        CustomDnsSchema,
        v.description('An arbitrary DNS provider identified by its name servers.'),
      ),
      glueRecords: v.pipe(
        v.array(GlueRecordSchema),
        v.description('The list of glue records for this `Registration`. Commonly empty.'),
      ),
      googleDomainsDns: v.pipe(
        GoogleDomainsDnsSchema,
        v.description('The free DNS zone provided by [Google Domains](https://domains.google/).'),
      ),
    }),
  ),
  v.description(
    'Defines the DNS configuration of a `Registration`, including name servers, DNSSEC, and glue records.',
  ),
)

export type DnsSettings = v.InferOutput<typeof DnsSettingsSchema>

export const ConfigureDnsSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      dnsSettings: v.pipe(
        DnsSettingsSchema,
        v.description('Fields of the `DnsSettings` to update.'),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the name servers are being updated for an existing Custom DNS configuration, the `update_mask` is `"custom_dns.name_servers"`. When changing the DNS provider from one type to another, pass the new provider\'s field name as part of the field mask. For example, when changing from a Google Domains DNS configuration to a Custom DNS configuration, the `update_mask` is `"custom_dns"`. //',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description('Validate the request without actually updating the DNS settings.'),
      ),
    }),
  ),
  v.description('Request for the `ConfigureDnsSettings` method.'),
)

export type ConfigureDnsSettingsRequest = v.InferOutput<typeof ConfigureDnsSettingsRequestSchema>

export const ManagementSettingsSchema = v.pipe(
  v.partial(
    v.object({
      renewalMethod: v.pipe(
        v.picklist(['RENEWAL_METHOD_UNSPECIFIED', 'AUTOMATIC_RENEWAL', 'MANUAL_RENEWAL']),
        v.description('Output only. The renewal method for this `Registration`.'),
        v.metadata({ readOnly: true }),
      ),
      transferLockState: v.pipe(
        v.picklist(['TRANSFER_LOCK_STATE_UNSPECIFIED', 'UNLOCKED', 'LOCKED']),
        v.description('Controls whether the domain can be transferred to another registrar.'),
      ),
    }),
  ),
  v.description('Defines renewal, billing, and transfer settings for a `Registration`.'),
)

export type ManagementSettings = v.InferOutput<typeof ManagementSettingsSchema>

export const ConfigureManagementSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      managementSettings: v.pipe(
        ManagementSettingsSchema,
        v.description('Fields of the `ManagementSettings` to update.'),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the transfer lock is being updated, the `update_mask` is `"transfer_lock_state"`.',
        ),
      ),
    }),
  ),
  v.description('Request for the `ConfigureManagementSettings` method.'),
)

export type ConfigureManagementSettingsRequest = v.InferOutput<
  typeof ConfigureManagementSettingsRequestSchema
>

export const MoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const DomainSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.pipe(
        v.string(),
        v.description('The domain name. Unicode domain names are expressed in Punycode format.'),
      ),
      resourceState: v.pipe(
        v.picklist([
          'RESOURCE_STATE_UNSPECIFIED',
          'IMPORTABLE',
          'UNSUPPORTED',
          'SUSPENDED',
          'EXPIRED',
          'DELETED',
        ]),
        v.description('The state of this domain as a `Registration` resource.'),
      ),
      yearlyPrice: v.pipe(
        MoneySchema,
        v.description(
          'Price to renew the domain for one year. Only set when `resource_state` is `IMPORTABLE`.',
        ),
      ),
    }),
  ),
  v.description('A domain that the calling user manages in Google Domains.'),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const ExportRegistrationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the `ExportRegistration` method.'),
)

export type ExportRegistrationRequest = v.InferOutput<typeof ExportRegistrationRequestSchema>

export const ImportDomainRequestSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.pipe(
        v.string(),
        v.description(
          'Required. The domain name. Unicode domain names must be expressed in Punycode format.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Set of labels associated with the `Registration`.'),
      ),
    }),
  ),
  v.description('Request for the `ImportDomain` method.'),
)

export type ImportDomainRequest = v.InferOutput<typeof ImportDomainRequestSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const RegistrationSchema = v.pipe(
  v.partial(
    v.object({
      contactSettings: v.pipe(
        ContactSettingsSchema,
        v.description(
          'Required. Settings for contact information linked to the `Registration`. You cannot update these with the `UpdateRegistration` method. To update these settings, use the `ConfigureContactSettings` method.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation timestamp of the `Registration` resource.'),
        v.metadata({ readOnly: true }),
      ),
      dnsSettings: v.pipe(
        DnsSettingsSchema,
        v.description(
          'Settings controlling the DNS configuration of the `Registration`. You cannot update these with the `UpdateRegistration` method. To update these settings, use the `ConfigureDnsSettings` method.',
        ),
      ),
      domainName: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The domain name. Unicode domain names must be expressed in Punycode format.',
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description('Output only. The expiration timestamp of the `Registration`.'),
        v.metadata({ readOnly: true }),
      ),
      issues: v.pipe(
        v.array(v.picklist(['ISSUE_UNSPECIFIED', 'CONTACT_SUPPORT', 'UNVERIFIED_EMAIL'])),
        v.description(
          'Output only. The set of issues with the `Registration` that require attention.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Set of labels associated with the `Registration`.'),
      ),
      managementSettings: v.pipe(
        ManagementSettingsSchema,
        v.description(
          'Settings for management of the `Registration`, including renewal, billing, and transfer. You cannot update these with the `UpdateRegistration` method. To update these settings, use the `ConfigureManagementSettings` method.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the `Registration` resource, in the format `projects/*/locations/*/registrations/`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      pendingContactSettings: v.pipe(
        ContactSettingsSchema,
        v.description(
          'Output only. Pending contact settings for the `Registration`. Updates to the `contact_settings` field that change its `registrant_contact` or `privacy` fields require email confirmation by the `registrant_contact` before taking effect. This field is set only if there are pending updates to the `contact_settings` that have not been confirmed. To confirm the changes, the `registrant_contact` must follow the instructions in the email they receive.',
        ),
        v.metadata({ readOnly: true }),
      ),
      registerFailureReason: v.pipe(
        v.picklist([
          'REGISTER_FAILURE_REASON_UNSPECIFIED',
          'REGISTER_FAILURE_REASON_UNKNOWN',
          'DOMAIN_NOT_AVAILABLE',
          'INVALID_CONTACTS',
        ]),
        v.description(
          'Output only. The reason the domain registration failed. Only set for domains in REGISTRATION_FAILED state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'REGISTRATION_PENDING',
          'REGISTRATION_FAILED',
          'TRANSFER_PENDING',
          'TRANSFER_FAILED',
          'IMPORT_PENDING',
          'ACTIVE',
          'SUSPENDED',
          'EXPORTED',
        ]),
        v.description('Output only. The state of the `Registration`'),
        v.metadata({ readOnly: true }),
      ),
      supportedPrivacy: v.pipe(
        v.array(
          v.picklist([
            'CONTACT_PRIVACY_UNSPECIFIED',
            'PUBLIC_CONTACT_DATA',
            'PRIVATE_CONTACT_DATA',
            'REDACTED_CONTACT_DATA',
          ]),
        ),
        v.description(
          'Output only. Set of options for the `contact_settings.privacy` field that this `Registration` supports.',
        ),
        v.metadata({ readOnly: true }),
      ),
      transferFailureReason: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Output only. The reason the domain transfer failed. Only set for domains in TRANSFER_FAILED state.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "The `Registration` resource facilitates managing and configuring domain name registrations. There are several ways to create a new `Registration` resource: To create a new `Registration` resource, find a suitable domain name by calling the `SearchDomains` method with a query to see available domain name options. After choosing a name, call `RetrieveRegisterParameters` to ensure availability and obtain information like pricing, which is needed to build a call to `RegisterDomain`. Another way to create a new `Registration` is to transfer an existing domain from another registrar. First, go to the current registrar to unlock the domain for transfer and retrieve the domain's transfer authorization code. Then call `RetrieveTransferParameters` to confirm that the domain is unlocked and to get values needed to build a call to `TransferDomain`. Finally, you can create a new `Registration` by importing an existing domain managed with [Google Domains](https://domains.google/). First, call `RetrieveImportableDomains` to list domains to which the calling user has sufficient access. Then call `ImportDomain` on any domain names you want to use with Cloud Domains.",
  ),
)

export type Registration = v.InferOutput<typeof RegistrationSchema>

export const ListRegistrationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
        ),
      ),
      registrations: v.pipe(
        v.array(RegistrationSchema),
        v.description('A list of `Registration`s.'),
      ),
    }),
  ),
  v.description('Response for the `ListRegistrations` method.'),
)

export type ListRegistrationsResponse = v.InferOutput<typeof ListRegistrationsResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(v.string(), v.description('API version used to start the operation.')),
      createTime: v.pipe(v.string(), v.description('The time the operation was created.')),
      endTime: v.pipe(v.string(), v.description('The time the operation finished running.')),
      statusDetail: v.pipe(
        v.string(),
        v.description('Human-readable status of the operation, if any.'),
      ),
      target: v.pipe(
        v.string(),
        v.description('Server-defined resource path for the target of the operation.'),
      ),
      verb: v.pipe(v.string(), v.description('Name of the verb executed by the operation.')),
    }),
  ),
  v.description('Represents the metadata of the long-running operation. Output only.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const RegisterDomainRequestSchema = v.pipe(
  v.partial(
    v.object({
      contactNotices: v.pipe(
        v.array(v.picklist(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'])),
        v.description(
          'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `registration.contact_settings`.',
        ),
      ),
      domainNotices: v.pipe(
        v.array(v.picklist(['DOMAIN_NOTICE_UNSPECIFIED', 'HSTS_PRELOADED'])),
        v.description(
          'The list of domain notices that you acknowledge. Call `RetrieveRegisterParameters` to see the notices that need acknowledgement.',
        ),
      ),
      registration: v.pipe(
        RegistrationSchema,
        v.description('Required. The complete `Registration` resource to be created.'),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'When true, only validation is performed, without actually registering the domain. Follows: https://cloud.google.com/apis/design/design_patterns#request_validation',
        ),
      ),
      yearlyPrice: v.pipe(
        MoneySchema,
        v.description(
          'Required. Yearly price to register or renew the domain. The value that should be put here can be obtained from RetrieveRegisterParameters or SearchDomains calls.',
        ),
      ),
    }),
  ),
  v.description('Request for the `RegisterDomain` method.'),
)

export type RegisterDomainRequest = v.InferOutput<typeof RegisterDomainRequestSchema>

export const RegisterParametersSchema = v.pipe(
  v.partial(
    v.object({
      availability: v.pipe(
        v.picklist([
          'AVAILABILITY_UNSPECIFIED',
          'AVAILABLE',
          'UNAVAILABLE',
          'UNSUPPORTED',
          'UNKNOWN',
        ]),
        v.description(
          'Indicates whether the domain is available for registration. This value is accurate when obtained by calling `RetrieveRegisterParameters`, but is approximate when obtained by calling `SearchDomains`.',
        ),
      ),
      domainName: v.pipe(
        v.string(),
        v.description('The domain name. Unicode domain names are expressed in Punycode format.'),
      ),
      domainNotices: v.pipe(
        v.array(v.picklist(['DOMAIN_NOTICE_UNSPECIFIED', 'HSTS_PRELOADED'])),
        v.description('Notices about special properties of the domain.'),
      ),
      supportedPrivacy: v.pipe(
        v.array(
          v.picklist([
            'CONTACT_PRIVACY_UNSPECIFIED',
            'PUBLIC_CONTACT_DATA',
            'PRIVATE_CONTACT_DATA',
            'REDACTED_CONTACT_DATA',
          ]),
        ),
        v.description('Contact privacy options that the domain supports.'),
      ),
      yearlyPrice: v.pipe(
        MoneySchema,
        v.description('Price to register or renew the domain for one year.'),
      ),
    }),
  ),
  v.description('Parameters required to register a new domain.'),
)

export type RegisterParameters = v.InferOutput<typeof RegisterParametersSchema>

export const ResetAuthorizationCodeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the `ResetAuthorizationCode` method.'),
)

export type ResetAuthorizationCodeRequest = v.InferOutput<
  typeof ResetAuthorizationCodeRequestSchema
>

export const RetrieveImportableDomainsResponseSchema = v.pipe(
  v.partial(
    v.object({
      domains: v.pipe(
        v.array(DomainSchema),
        v.description('A list of domains that the calling user manages in Google Domains.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response for the `RetrieveImportableDomains` method.'),
)

export type RetrieveImportableDomainsResponse = v.InferOutput<
  typeof RetrieveImportableDomainsResponseSchema
>

export const RetrieveRegisterParametersResponseSchema = v.pipe(
  v.partial(
    v.object({
      registerParameters: v.pipe(
        RegisterParametersSchema,
        v.description('Parameters to use when calling the `RegisterDomain` method.'),
      ),
    }),
  ),
  v.description('Response for the `RetrieveRegisterParameters` method.'),
)

export type RetrieveRegisterParametersResponse = v.InferOutput<
  typeof RetrieveRegisterParametersResponseSchema
>

export const TransferParametersSchema = v.pipe(
  v.partial(
    v.object({
      currentRegistrar: v.pipe(
        v.string(),
        v.description('The registrar that currently manages the domain.'),
      ),
      currentRegistrarUri: v.pipe(
        v.string(),
        v.description('The URL of the registrar that currently manages the domain.'),
      ),
      domainName: v.pipe(
        v.string(),
        v.description('The domain name. Unicode domain names are expressed in Punycode format.'),
      ),
      nameServers: v.pipe(
        v.array(v.string()),
        v.description('The name servers that currently store the configuration of the domain.'),
      ),
      supportedPrivacy: v.pipe(
        v.array(
          v.picklist([
            'CONTACT_PRIVACY_UNSPECIFIED',
            'PUBLIC_CONTACT_DATA',
            'PRIVATE_CONTACT_DATA',
            'REDACTED_CONTACT_DATA',
          ]),
        ),
        v.description('Contact privacy options that the domain supports.'),
      ),
      transferLockState: v.pipe(
        v.picklist(['TRANSFER_LOCK_STATE_UNSPECIFIED', 'UNLOCKED', 'LOCKED']),
        v.description(
          'Indicates whether the domain is protected by a transfer lock. For a transfer to succeed, this must show `UNLOCKED`. To unlock a domain, go to its current registrar.',
        ),
      ),
      yearlyPrice: v.pipe(
        MoneySchema,
        v.description('Price to transfer or renew the domain for one year.'),
      ),
    }),
  ),
  v.description('Parameters required to transfer a domain from another registrar.'),
)

export type TransferParameters = v.InferOutput<typeof TransferParametersSchema>

export const RetrieveTransferParametersResponseSchema = v.pipe(
  v.partial(
    v.object({
      transferParameters: v.pipe(
        TransferParametersSchema,
        v.description('Parameters to use when calling the `TransferDomain` method.'),
      ),
    }),
  ),
  v.description('Response for the `RetrieveTransferParameters` method.'),
)

export type RetrieveTransferParametersResponse = v.InferOutput<
  typeof RetrieveTransferParametersResponseSchema
>

export const SearchDomainsResponseSchema = v.pipe(
  v.partial(
    v.object({
      registerParameters: v.pipe(
        v.array(RegisterParametersSchema),
        v.description('Results of the domain name search.'),
      ),
    }),
  ),
  v.description('Response for the `SearchDomains` method.'),
)

export type SearchDomainsResponse = v.InferOutput<typeof SearchDomainsResponseSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const TransferDomainRequestSchema = v.pipe(
  v.partial(
    v.object({
      authorizationCode: v.pipe(
        AuthorizationCodeSchema,
        v.description(
          "The domain's transfer authorization code. You can obtain this from the domain's current registrar.",
        ),
      ),
      contactNotices: v.pipe(
        v.array(v.picklist(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'])),
        v.description(
          'The list of contact notices that you acknowledge. The notices needed here depend on the values specified in `registration.contact_settings`.',
        ),
      ),
      registration: v.pipe(
        RegistrationSchema,
        v.description(
          "Required. The complete `Registration` resource to be created. You can leave `registration.dns_settings` unset to import the domain's current DNS configuration from its current registrar. Use this option only if you are sure that the domain's current DNS service does not cease upon transfer, as is often the case for DNS services provided for free by the registrar.",
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description('Validate the request without actually transferring the domain.'),
      ),
      yearlyPrice: v.pipe(
        MoneySchema,
        v.description(
          'Required. Acknowledgement of the price to transfer or renew the domain for one year. Call `RetrieveTransferParameters` to obtain the price, which you must acknowledge.',
        ),
      ),
    }),
  ),
  v.description('Request for the `TransferDomain` method.'),
)

export type TransferDomainRequest = v.InferOutput<typeof TransferDomainRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ location: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: RetrieveImportableDomainsResponseSchema,
})

export const getV1beta1LocationRegistrationsRetrieveRegisterParametersHandler = defineHandler({
  param: v.object({ location: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      domainName: v.string(),
    }),
  ),
  response: RetrieveRegisterParametersResponseSchema,
})

export const getV1beta1LocationRegistrationsRetrieveTransferParametersHandler = defineHandler({
  param: v.object({ location: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      domainName: v.string(),
    }),
  ),
  response: RetrieveTransferParametersResponseSchema,
})

export const getV1beta1LocationRegistrationsSearchDomainsHandler = defineHandler({
  param: v.object({ location: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      query: v.string(),
    }),
  ),
  response: SearchDomainsResponseSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: RegistrationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: RegistrationSchema,
  response: OperationSchema,
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const postV1beta1NameExportHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ExportRegistrationRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentRegistrationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListRegistrationsResponseSchema,
})

export const postV1beta1ParentRegistrationsImportHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ImportDomainRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ParentRegistrationsRegisterHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RegisterDomainRequestSchema,
  response: OperationSchema,
})

export const postV1beta1ParentRegistrationsTransferHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TransferDomainRequestSchema,
  response: OperationSchema,
})

export const postV1beta1RegistrationConfigureContactSettingsHandler = defineHandler({
  param: v.object({ registration: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConfigureContactSettingsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1RegistrationConfigureDnsSettingsHandler = defineHandler({
  param: v.object({ registration: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConfigureDnsSettingsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1RegistrationConfigureManagementSettingsHandler = defineHandler({
  param: v.object({ registration: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ConfigureManagementSettingsRequestSchema,
  response: OperationSchema,
})

export const postV1beta1RegistrationResetAuthorizationCodeHandler = defineHandler({
  param: v.object({ registration: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ResetAuthorizationCodeRequestSchema,
  response: AuthorizationCodeSchema,
})

export const getV1beta1RegistrationRetrieveAuthorizationCodeHandler = defineHandler({
  param: v.object({ registration: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AuthorizationCodeSchema,
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'options.requestedPolicyVersion': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
