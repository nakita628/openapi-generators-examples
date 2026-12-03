import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type AuditLogConfig = typeof AuditLogConfigSchema.infer

export const AuditConfigSchema = type({
  'auditLogConfigs?': type(AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type AuditConfig = typeof AuditConfigSchema.infer

export const AuthorizationCodeSchema = type({
  'code?': type('string').describe(
    'The Authorization Code in ASCII. It can be used to transfer the domain to or from another registrar.',
  ),
}).describe('Defines an authorization code.')

export type AuthorizationCode = typeof AuthorizationCodeSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const PostalAddressSchema = type({
  'addressLines?': type('string[]').describe(
    'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
  ),
  'administrativeArea?': type('string').describe(
    'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
  ),
  'languageCode?': type('string').describe(
    'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
  ),
  'locality?': type('string').describe(
    'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
  ),
  'organization?': type('string').describe(
    'Optional. The name of the organization at the address.',
  ),
  'postalCode?': type('string').describe(
    'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
  ),
  'recipients?': type('string[]').describe(
    'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
  ),
  'regionCode?': type('string').describe(
    'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
  ),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
  ),
  'sortingCode?': type('string').describe(
    'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
  ),
  'sublocality?': type('string').describe(
    'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
  ),
}).describe(
  'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
)

export type PostalAddress = typeof PostalAddressSchema.infer

export const ContactSchema = type({
  'email?': type('string').describe('Required. Email address of the contact.'),
  'faxNumber?': type('string').describe(
    'Fax number of the contact in international format. For example, `"+1-800-555-0123"`.',
  ),
  'phoneNumber?': type('string').describe(
    'Required. Phone number of the contact in international format. For example, `"+1-800-555-0123"`.',
  ),
  'postalAddress?': PostalAddressSchema.describe('Required. Postal address of the contact.'),
}).describe('Details required for a contact associated with a `Registration`.')

export type Contact = typeof ContactSchema.infer

export const ContactSettingsSchema = type({
  'adminContact?': ContactSchema.describe(
    'Required. The administrative contact for the `Registration`.',
  ),
  'privacy?': type(
    "'CONTACT_PRIVACY_UNSPECIFIED' | 'PUBLIC_CONTACT_DATA' | 'PRIVATE_CONTACT_DATA' | 'REDACTED_CONTACT_DATA'",
  ).describe('Required. Privacy setting for the contacts associated with the `Registration`.'),
  'registrantContact?': ContactSchema.describe(
    'Required. The registrant contact for the `Registration`. *Caution: Anyone with access to this email address, phone number, and/or postal address can take control of the domain.* *Warning: For new `Registration`s, the registrant receives an email confirmation that they must complete within 15 days to avoid domain suspension.*',
  ),
  'technicalContact?': ContactSchema.describe(
    'Required. The technical contact for the `Registration`.',
  ),
}).describe(
  "Defines the contact information associated with a `Registration`. [ICANN](https://icann.org/) requires all domain names to have associated contact information. The `registrant_contact` is considered the domain's legal owner, and often the other contacts are identical.",
)

export type ContactSettings = typeof ContactSettingsSchema.infer

export const ConfigureContactSettingsRequestSchema = type({
  'contactNotices?': type("'CONTACT_NOTICE_UNSPECIFIED' | 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'")
    .array()
    .describe(
      'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `contact_settings`.',
    ),
  'contactSettings?': ContactSettingsSchema.describe('Fields of the `ContactSettings` to update.'),
  'updateMask?': type('string').describe(
    'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the registrant contact is being updated, the `update_mask` is `"registrant_contact"`.',
  ),
  'validateOnly?': type('boolean').describe(
    'Validate the request without actually updating the contact settings.',
  ),
}).describe('Request for the `ConfigureContactSettings` method.')

export type ConfigureContactSettingsRequest = typeof ConfigureContactSettingsRequestSchema.infer

export const DsRecordSchema = type({
  'algorithm?': type
    .enumerated(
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
    )
    .describe('The algorithm used to generate the referenced DNSKEY.'),
  'digest?': type('string').describe('The digest generated from the referenced DNSKEY.'),
  'digestType?': type(
    "'DIGEST_TYPE_UNSPECIFIED' | 'SHA1' | 'SHA256' | 'GOST3411' | 'SHA384'",
  ).describe('The hash function used to generate the digest of the referenced DNSKEY.'),
  'keyTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The key tag of the record. Must be set in range 0 -- 65535.',
  ),
}).describe(
  "Defines a Delegation Signer (DS) record, which is needed to enable DNSSEC for a domain. It contains a digest (hash) of a DNSKEY record that must be present in the domain's DNS zone.",
)

export type DsRecord = typeof DsRecordSchema.infer

export const CustomDnsSchema = type({
  'dsRecords?': type(DsRecordSchema)
    .array()
    .describe(
      "The list of DS records for this domain, which are used to enable DNSSEC. The domain's DNS provider can provide the values to set here. If this field is empty, DNSSEC is disabled.",
    ),
  'nameServers?': type('string[]').describe(
    'Required. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format.',
  ),
}).describe('Configuration for an arbitrary DNS provider.')

export type CustomDns = typeof CustomDnsSchema.infer

export const GlueRecordSchema = type({
  'hostName?': type('string').describe('Required. Domain name of the host in Punycode format.'),
  'ipv4Addresses?': type('string[]').describe(
    'List of IPv4 addresses corresponding to this host in the standard decimal format (e.g. `198.51.100.1`). At least one of `ipv4_address` and `ipv6_address` must be set.',
  ),
  'ipv6Addresses?': type('string[]').describe(
    'List of IPv6 addresses corresponding to this host in the standard hexadecimal format (e.g. `2001:db8::`). At least one of `ipv4_address` and `ipv6_address` must be set.',
  ),
}).describe(
  'Defines a host on your domain that is a DNS name server for your domain and/or other domains. Glue records are a way of making the IP address of a name server known, even when it serves DNS queries for its parent domain. For example, when `ns.example.com` is a name server for `example.com`, the host `ns.example.com` must have a glue record to break the circular DNS reference.',
)

export type GlueRecord = typeof GlueRecordSchema.infer

export const GoogleDomainsDnsSchema = type({
  'dsRecords?': type(DsRecordSchema)
    .array()
    .describe(
      'Output only. The list of DS records published for this domain. The list is automatically populated when `ds_state` is `DS_RECORDS_PUBLISHED`, otherwise it remains empty.',
    ),
  'dsState?': type(
    "'DS_STATE_UNSPECIFIED' | 'DS_RECORDS_UNPUBLISHED' | 'DS_RECORDS_PUBLISHED'",
  ).describe(
    'Required. The state of DS records for this domain. Used to enable or disable automatic DNSSEC.',
  ),
  'nameServers?': type('string[]').describe(
    'Output only. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format. This field is automatically populated with the name servers assigned to the Google Domains DNS zone.',
  ),
}).describe(
  "Configuration for using the free DNS zone provided by Google Domains as a `Registration`'s `dns_provider`. You cannot configure the DNS zone itself using the API. To configure the DNS zone, go to [Google Domains](https://domains.google/).",
)

export type GoogleDomainsDns = typeof GoogleDomainsDnsSchema.infer

export const DnsSettingsSchema = type({
  'customDns?': CustomDnsSchema.describe(
    'An arbitrary DNS provider identified by its name servers.',
  ),
  'glueRecords?': type(GlueRecordSchema)
    .array()
    .describe('The list of glue records for this `Registration`. Commonly empty.'),
  'googleDomainsDns?': GoogleDomainsDnsSchema.describe(
    'The free DNS zone provided by [Google Domains](https://domains.google/).',
  ),
}).describe(
  'Defines the DNS configuration of a `Registration`, including name servers, DNSSEC, and glue records.',
)

export type DnsSettings = typeof DnsSettingsSchema.infer

export const ConfigureDnsSettingsRequestSchema = type({
  'dnsSettings?': DnsSettingsSchema.describe('Fields of the `DnsSettings` to update.'),
  'updateMask?': type('string').describe(
    'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the name servers are being updated for an existing Custom DNS configuration, the `update_mask` is `"custom_dns.name_servers"`. When changing the DNS provider from one type to another, pass the new provider\'s field name as part of the field mask. For example, when changing from a Google Domains DNS configuration to a Custom DNS configuration, the `update_mask` is `"custom_dns"`. //',
  ),
  'validateOnly?': type('boolean').describe(
    'Validate the request without actually updating the DNS settings.',
  ),
}).describe('Request for the `ConfigureDnsSettings` method.')

export type ConfigureDnsSettingsRequest = typeof ConfigureDnsSettingsRequestSchema.infer

export const ManagementSettingsSchema = type({
  'renewalMethod?': type(
    "'RENEWAL_METHOD_UNSPECIFIED' | 'AUTOMATIC_RENEWAL' | 'MANUAL_RENEWAL'",
  ).describe('Output only. The renewal method for this `Registration`.'),
  'transferLockState?': type("'TRANSFER_LOCK_STATE_UNSPECIFIED' | 'UNLOCKED' | 'LOCKED'").describe(
    'Controls whether the domain can be transferred to another registrar.',
  ),
}).describe('Defines renewal, billing, and transfer settings for a `Registration`.')

export type ManagementSettings = typeof ManagementSettingsSchema.infer

export const ConfigureManagementSettingsRequestSchema = type({
  'managementSettings?': ManagementSettingsSchema.describe(
    'Fields of the `ManagementSettings` to update.',
  ),
  'updateMask?': type('string').describe(
    'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the transfer lock is being updated, the `update_mask` is `"transfer_lock_state"`.',
  ),
}).describe('Request for the `ConfigureManagementSettings` method.')

export type ConfigureManagementSettingsRequest =
  typeof ConfigureManagementSettingsRequestSchema.infer

export const MoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
}).describe('Represents an amount of money with its currency type.')

export type Money = typeof MoneySchema.infer

export const DomainSchema = type({
  'domainName?': type('string').describe(
    'The domain name. Unicode domain names are expressed in Punycode format.',
  ),
  'resourceState?': type(
    "'RESOURCE_STATE_UNSPECIFIED' | 'IMPORTABLE' | 'UNSUPPORTED' | 'SUSPENDED' | 'EXPIRED' | 'DELETED'",
  ).describe('The state of this domain as a `Registration` resource.'),
  'yearlyPrice?': MoneySchema.describe(
    'Price to renew the domain for one year. Only set when `resource_state` is `IMPORTABLE`.',
  ),
}).describe('A domain that the calling user manages in Google Domains.')

export type Domain = typeof DomainSchema.infer

export const ExportRegistrationRequestSchema = type({}).describe(
  'Request for the `ExportRegistration` method.',
)

export type ExportRegistrationRequest = typeof ExportRegistrationRequestSchema.infer

export const ImportDomainRequestSchema = type({
  'domainName?': type('string').describe(
    'Required. The domain name. Unicode domain names must be expressed in Punycode format.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Set of labels associated with the `Registration`.',
  ),
}).describe('Request for the `ImportDomain` method.')

export type ImportDomainRequest = typeof ImportDomainRequestSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const RegistrationSchema = type({
  'contactSettings?': ContactSettingsSchema.describe(
    'Required. Settings for contact information linked to the `Registration`. You cannot update these with the `UpdateRegistration` method. To update these settings, use the `ConfigureContactSettings` method.',
  ),
  'createTime?': type('string').describe(
    'Output only. The creation timestamp of the `Registration` resource.',
  ),
  'dnsSettings?': DnsSettingsSchema.describe(
    'Settings controlling the DNS configuration of the `Registration`. You cannot update these with the `UpdateRegistration` method. To update these settings, use the `ConfigureDnsSettings` method.',
  ),
  'domainName?': type('string').describe(
    'Required. Immutable. The domain name. Unicode domain names must be expressed in Punycode format.',
  ),
  'expireTime?': type('string').describe(
    'Output only. The expiration timestamp of the `Registration`.',
  ),
  'issues?': type("'ISSUE_UNSPECIFIED' | 'CONTACT_SUPPORT' | 'UNVERIFIED_EMAIL'")
    .array()
    .describe('Output only. The set of issues with the `Registration` that require attention.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Set of labels associated with the `Registration`.',
  ),
  'managementSettings?': ManagementSettingsSchema.describe(
    'Settings for management of the `Registration`, including renewal, billing, and transfer. You cannot update these with the `UpdateRegistration` method. To update these settings, use the `ConfigureManagementSettings` method.',
  ),
  'name?': type('string').describe(
    'Output only. Name of the `Registration` resource, in the format `projects/*/locations/*/registrations/`.',
  ),
  'pendingContactSettings?': ContactSettingsSchema.describe(
    'Output only. Pending contact settings for the `Registration`. Updates to the `contact_settings` field that change its `registrant_contact` or `privacy` fields require email confirmation by the `registrant_contact` before taking effect. This field is set only if there are pending updates to the `contact_settings` that have not been confirmed. To confirm the changes, the `registrant_contact` must follow the instructions in the email they receive.',
  ),
  'registerFailureReason?': type(
    "'REGISTER_FAILURE_REASON_UNSPECIFIED' | 'REGISTER_FAILURE_REASON_UNKNOWN' | 'DOMAIN_NOT_AVAILABLE' | 'INVALID_CONTACTS'",
  ).describe(
    'Output only. The reason the domain registration failed. Only set for domains in REGISTRATION_FAILED state.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'REGISTRATION_PENDING' | 'REGISTRATION_FAILED' | 'TRANSFER_PENDING' | 'TRANSFER_FAILED' | 'IMPORT_PENDING' | 'ACTIVE' | 'SUSPENDED' | 'EXPORTED'",
  ).describe('Output only. The state of the `Registration`'),
  'supportedPrivacy?': type(
    "'CONTACT_PRIVACY_UNSPECIFIED' | 'PUBLIC_CONTACT_DATA' | 'PRIVATE_CONTACT_DATA' | 'REDACTED_CONTACT_DATA'",
  )
    .array()
    .describe(
      'Output only. Set of options for the `contact_settings.privacy` field that this `Registration` supports.',
    ),
  'transferFailureReason?': type(
    "'TRANSFER_FAILURE_REASON_UNSPECIFIED' | 'TRANSFER_FAILURE_REASON_UNKNOWN' | 'EMAIL_CONFIRMATION_FAILURE' | 'DOMAIN_NOT_REGISTERED' | 'DOMAIN_HAS_TRANSFER_LOCK' | 'INVALID_AUTHORIZATION_CODE' | 'TRANSFER_CANCELLED' | 'TRANSFER_REJECTED' | 'INVALID_REGISTRANT_EMAIL_ADDRESS' | 'DOMAIN_NOT_ELIGIBLE_FOR_TRANSFER' | 'TRANSFER_ALREADY_PENDING'",
  ).describe(
    'Output only. The reason the domain transfer failed. Only set for domains in TRANSFER_FAILED state.',
  ),
}).describe(
  "The `Registration` resource facilitates managing and configuring domain name registrations. There are several ways to create a new `Registration` resource: To create a new `Registration` resource, find a suitable domain name by calling the `SearchDomains` method with a query to see available domain name options. After choosing a name, call `RetrieveRegisterParameters` to ensure availability and obtain information like pricing, which is needed to build a call to `RegisterDomain`. Another way to create a new `Registration` is to transfer an existing domain from another registrar. First, go to the current registrar to unlock the domain for transfer and retrieve the domain's transfer authorization code. Then call `RetrieveTransferParameters` to confirm that the domain is unlocked and to get values needed to build a call to `TransferDomain`. Finally, you can create a new `Registration` by importing an existing domain managed with [Google Domains](https://domains.google/). First, call `RetrieveImportableDomains` to list domains to which the calling user has sufficient access. Then call `ImportDomain` on any domain names you want to use with Cloud Domains.",
)

export type Registration = typeof RegistrationSchema.infer

export const ListRegistrationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
  ),
  'registrations?': type(RegistrationSchema).array().describe('A list of `Registration`s.'),
}).describe('Response for the `ListRegistrations` method.')

export type ListRegistrationsResponse = typeof ListRegistrationsResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('API version used to start the operation.'),
  'createTime?': type('string').describe('The time the operation was created.'),
  'endTime?': type('string').describe('The time the operation finished running.'),
  'statusDetail?': type('string').describe('Human-readable status of the operation, if any.'),
  'target?': type('string').describe(
    'Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation. Output only.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const PolicySchema = type({
  'auditConfigs?': type(AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const RegisterDomainRequestSchema = type({
  'contactNotices?': type("'CONTACT_NOTICE_UNSPECIFIED' | 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'")
    .array()
    .describe(
      'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `registration.contact_settings`.',
    ),
  'domainNotices?': type("'DOMAIN_NOTICE_UNSPECIFIED' | 'HSTS_PRELOADED'")
    .array()
    .describe(
      'The list of domain notices that you acknowledge. Call `RetrieveRegisterParameters` to see the notices that need acknowledgement.',
    ),
  'registration?': RegistrationSchema.describe(
    'Required. The complete `Registration` resource to be created.',
  ),
  'validateOnly?': type('boolean').describe(
    'When true, only validation is performed, without actually registering the domain. Follows: https://cloud.google.com/apis/design/design_patterns#request_validation',
  ),
  'yearlyPrice?': MoneySchema.describe(
    'Required. Yearly price to register or renew the domain. The value that should be put here can be obtained from RetrieveRegisterParameters or SearchDomains calls.',
  ),
}).describe('Request for the `RegisterDomain` method.')

export type RegisterDomainRequest = typeof RegisterDomainRequestSchema.infer

export const RegisterParametersSchema = type({
  'availability?': type(
    "'AVAILABILITY_UNSPECIFIED' | 'AVAILABLE' | 'UNAVAILABLE' | 'UNSUPPORTED' | 'UNKNOWN'",
  ).describe(
    'Indicates whether the domain is available for registration. This value is accurate when obtained by calling `RetrieveRegisterParameters`, but is approximate when obtained by calling `SearchDomains`.',
  ),
  'domainName?': type('string').describe(
    'The domain name. Unicode domain names are expressed in Punycode format.',
  ),
  'domainNotices?': type("'DOMAIN_NOTICE_UNSPECIFIED' | 'HSTS_PRELOADED'")
    .array()
    .describe('Notices about special properties of the domain.'),
  'supportedPrivacy?': type(
    "'CONTACT_PRIVACY_UNSPECIFIED' | 'PUBLIC_CONTACT_DATA' | 'PRIVATE_CONTACT_DATA' | 'REDACTED_CONTACT_DATA'",
  )
    .array()
    .describe('Contact privacy options that the domain supports.'),
  'yearlyPrice?': MoneySchema.describe('Price to register or renew the domain for one year.'),
}).describe('Parameters required to register a new domain.')

export type RegisterParameters = typeof RegisterParametersSchema.infer

export const ResetAuthorizationCodeRequestSchema = type({}).describe(
  'Request for the `ResetAuthorizationCode` method.',
)

export type ResetAuthorizationCodeRequest = typeof ResetAuthorizationCodeRequestSchema.infer

export const RetrieveImportableDomainsResponseSchema = type({
  'domains?': type(DomainSchema)
    .array()
    .describe('A list of domains that the calling user manages in Google Domains.'),
  'nextPageToken?': type('string').describe(
    'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
  ),
}).describe('Response for the `RetrieveImportableDomains` method.')

export type RetrieveImportableDomainsResponse = typeof RetrieveImportableDomainsResponseSchema.infer

export const RetrieveRegisterParametersResponseSchema = type({
  'registerParameters?': RegisterParametersSchema.describe(
    'Parameters to use when calling the `RegisterDomain` method.',
  ),
}).describe('Response for the `RetrieveRegisterParameters` method.')

export type RetrieveRegisterParametersResponse =
  typeof RetrieveRegisterParametersResponseSchema.infer

export const TransferParametersSchema = type({
  'currentRegistrar?': type('string').describe('The registrar that currently manages the domain.'),
  'currentRegistrarUri?': type('string').describe(
    'The URL of the registrar that currently manages the domain.',
  ),
  'domainName?': type('string').describe(
    'The domain name. Unicode domain names are expressed in Punycode format.',
  ),
  'nameServers?': type('string[]').describe(
    'The name servers that currently store the configuration of the domain.',
  ),
  'supportedPrivacy?': type(
    "'CONTACT_PRIVACY_UNSPECIFIED' | 'PUBLIC_CONTACT_DATA' | 'PRIVATE_CONTACT_DATA' | 'REDACTED_CONTACT_DATA'",
  )
    .array()
    .describe('Contact privacy options that the domain supports.'),
  'transferLockState?': type("'TRANSFER_LOCK_STATE_UNSPECIFIED' | 'UNLOCKED' | 'LOCKED'").describe(
    'Indicates whether the domain is protected by a transfer lock. For a transfer to succeed, this must show `UNLOCKED`. To unlock a domain, go to its current registrar.',
  ),
  'yearlyPrice?': MoneySchema.describe('Price to transfer or renew the domain for one year.'),
}).describe('Parameters required to transfer a domain from another registrar.')

export type TransferParameters = typeof TransferParametersSchema.infer

export const RetrieveTransferParametersResponseSchema = type({
  'transferParameters?': TransferParametersSchema.describe(
    'Parameters to use when calling the `TransferDomain` method.',
  ),
}).describe('Response for the `RetrieveTransferParameters` method.')

export type RetrieveTransferParametersResponse =
  typeof RetrieveTransferParametersResponseSchema.infer

export const SearchDomainsResponseSchema = type({
  'registerParameters?': type(RegisterParametersSchema)
    .array()
    .describe('Results of the domain name search.'),
}).describe('Response for the `SearchDomains` method.')

export type SearchDomainsResponse = typeof SearchDomainsResponseSchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const TransferDomainRequestSchema = type({
  'authorizationCode?': AuthorizationCodeSchema.describe(
    "The domain's transfer authorization code. You can obtain this from the domain's current registrar.",
  ),
  'contactNotices?': type("'CONTACT_NOTICE_UNSPECIFIED' | 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'")
    .array()
    .describe(
      'The list of contact notices that you acknowledge. The notices needed here depend on the values specified in `registration.contact_settings`.',
    ),
  'registration?': RegistrationSchema.describe(
    "Required. The complete `Registration` resource to be created. You can leave `registration.dns_settings` unset to import the domain's current DNS configuration from its current registrar. Use this option only if you are sure that the domain's current DNS service does not cease upon transfer, as is often the case for DNS services provided for free by the registrar.",
  ),
  'validateOnly?': type('boolean').describe(
    'Validate the request without actually transferring the domain.',
  ),
  'yearlyPrice?': MoneySchema.describe(
    'Required. Acknowledgement of the price to transfer or renew the domain for one year. Call `RetrieveTransferParameters` to obtain the price, which you must acknowledge.',
  ),
}).describe('Request for the `TransferDomain` method.')

export type TransferDomainRequest = typeof TransferDomainRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': RetrieveImportableDomainsResponseSchema['~standard'] },
})

export const getV1beta1LocationRegistrationsRetrieveRegisterParametersHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'domainName?': 'string',
    })['~standard'],
  },
  response: { '~standard': RetrieveRegisterParametersResponseSchema['~standard'] },
})

export const getV1beta1LocationRegistrationsRetrieveTransferParametersHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'domainName?': 'string',
    })['~standard'],
  },
  response: { '~standard': RetrieveTransferParametersResponseSchema['~standard'] },
})

export const getV1beta1LocationRegistrationsSearchDomainsHandler = defineHandler({
  param: { '~standard': type({ location: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchDomainsResponseSchema['~standard'] },
})

export const getV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': RegistrationSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': RegistrationSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1beta1NameExportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExportRegistrationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1ParentRegistrationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRegistrationsResponseSchema['~standard'] },
})

export const postV1beta1ParentRegistrationsImportHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImportDomainRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1ParentRegistrationsRegisterHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RegisterDomainRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1ParentRegistrationsTransferHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransferDomainRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1RegistrationConfigureContactSettingsHandler = defineHandler({
  param: { '~standard': type({ registration: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfigureContactSettingsRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1RegistrationConfigureDnsSettingsHandler = defineHandler({
  param: { '~standard': type({ registration: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfigureDnsSettingsRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1RegistrationConfigureManagementSettingsHandler = defineHandler({
  param: { '~standard': type({ registration: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfigureManagementSettingsRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1RegistrationResetAuthorizationCodeHandler = defineHandler({
  param: { '~standard': type({ registration: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ResetAuthorizationCodeRequestSchema['~standard'] },
  response: { '~standard': AuthorizationCodeSchema['~standard'] },
})

export const getV1beta1RegistrationRetrieveAuthorizationCodeHandler = defineHandler({
  param: { '~standard': type({ registration: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AuthorizationCodeSchema['~standard'] },
})

export const getV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})
