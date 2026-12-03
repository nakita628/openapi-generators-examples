import { t } from 'elysia'

export const AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const AuthorizationCodeSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        description:
          'The Authorization Code in ASCII. It can be used to transfer the domain to or from another registrar.',
      }),
    ),
  },
  { description: 'Defines an authorization code.' },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const PostalAddressSchema = t.Object(
  {
    addressLines: t.Optional(
      t.Array(t.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: t.Optional(
      t.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: t.Optional(
      t.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: t.Optional(
      t.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: t.Optional(
      t.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: t.Optional(
      t.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export const ContactSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'Required. Email address of the contact.' })),
    faxNumber: t.Optional(
      t.String({
        description:
          'Fax number of the contact in international format. For example, `"+1-800-555-0123"`.',
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          'Required. Phone number of the contact in international format. For example, `"+1-800-555-0123"`.',
      }),
    ),
    postalAddress: t.Optional(PostalAddressSchema),
  },
  { description: 'Details required for a contact associated with a `Registration`.' },
)

export const ContactSettingsSchema = t.Object(
  {
    adminContact: t.Optional(ContactSchema),
    privacy: t.Optional(
      t.UnionEnum(
        [
          'CONTACT_PRIVACY_UNSPECIFIED',
          'PUBLIC_CONTACT_DATA',
          'PRIVATE_CONTACT_DATA',
          'REDACTED_CONTACT_DATA',
        ],
        {
          description:
            'Required. Privacy setting for the contacts associated with the `Registration`.',
          default: undefined,
        },
      ),
    ),
    registrantContact: t.Optional(ContactSchema),
    technicalContact: t.Optional(ContactSchema),
  },
  {
    description:
      "Defines the contact information associated with a `Registration`. [ICANN](https://icann.org/) requires all domain names to have associated contact information. The `registrant_contact` is considered the domain's legal owner, and often the other contacts are identical.",
  },
)

export const ConfigureContactSettingsRequestSchema = t.Object(
  {
    contactNotices: t.Optional(
      t.Array(
        t.UnionEnum(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'], {
          default: undefined,
        }),
        {
          description:
            'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `contact_settings`.',
        },
      ),
    ),
    contactSettings: t.Optional(ContactSettingsSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the registrant contact is being updated, the `update_mask` is `"registrant_contact"`.',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description: 'Validate the request without actually updating the contact settings.',
      }),
    ),
  },
  { description: 'Request for the `ConfigureContactSettings` method.' },
)

export const DsRecordSchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The algorithm used to generate the referenced DNSKEY.',
          default: undefined,
        },
      ),
    ),
    digest: t.Optional(
      t.String({ description: 'The digest generated from the referenced DNSKEY.' }),
    ),
    digestType: t.Optional(
      t.UnionEnum(['DIGEST_TYPE_UNSPECIFIED', 'SHA1', 'SHA256', 'GOST3411', 'SHA384'], {
        description: 'The hash function used to generate the digest of the referenced DNSKEY.',
        default: undefined,
      }),
    ),
    keyTag: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The key tag of the record. Must be set in range 0 -- 65535.',
      }),
    ),
  },
  {
    description:
      "Defines a Delegation Signer (DS) record, which is needed to enable DNSSEC for a domain. It contains a digest (hash) of a DNSKEY record that must be present in the domain's DNS zone.",
  },
)

export const CustomDnsSchema = t.Object(
  {
    dsRecords: t.Optional(
      t.Array(DsRecordSchema, {
        description:
          "The list of DS records for this domain, which are used to enable DNSSEC. The domain's DNS provider can provide the values to set here. If this field is empty, DNSSEC is disabled.",
      }),
    ),
    nameServers: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format.',
      }),
    ),
  },
  { description: 'Configuration for an arbitrary DNS provider.' },
)

export const GlueRecordSchema = t.Object(
  {
    hostName: t.Optional(
      t.String({ description: 'Required. Domain name of the host in Punycode format.' }),
    ),
    ipv4Addresses: t.Optional(
      t.Array(t.String(), {
        description:
          'List of IPv4 addresses corresponding to this host in the standard decimal format (e.g. `198.51.100.1`). At least one of `ipv4_address` and `ipv6_address` must be set.',
      }),
    ),
    ipv6Addresses: t.Optional(
      t.Array(t.String(), {
        description:
          'List of IPv6 addresses corresponding to this host in the standard hexadecimal format (e.g. `2001:db8::`). At least one of `ipv4_address` and `ipv6_address` must be set.',
      }),
    ),
  },
  {
    description:
      'Defines a host on your domain that is a DNS name server for your domain and/or other domains. Glue records are a way of making the IP address of a name server known, even when it serves DNS queries for its parent domain. For example, when `ns.example.com` is a name server for `example.com`, the host `ns.example.com` must have a glue record to break the circular DNS reference.',
  },
)

export const GoogleDomainsDnsSchema = t.Object(
  {
    dsRecords: t.ReadonlyOptional(
      t.Array(DsRecordSchema, {
        description:
          'Output only. The list of DS records published for this domain. The list is automatically populated when `ds_state` is `DS_RECORDS_PUBLISHED`, otherwise it remains empty.',
        readOnly: true,
      }),
    ),
    dsState: t.Optional(
      t.UnionEnum(['DS_STATE_UNSPECIFIED', 'DS_RECORDS_UNPUBLISHED', 'DS_RECORDS_PUBLISHED'], {
        description:
          'Required. The state of DS records for this domain. Used to enable or disable automatic DNSSEC.',
        default: undefined,
      }),
    ),
    nameServers: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format. This field is automatically populated with the name servers assigned to the Google Domains DNS zone.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "Configuration for using the free DNS zone provided by Google Domains as a `Registration`'s `dns_provider`. You cannot configure the DNS zone itself using the API. To configure the DNS zone, go to [Google Domains](https://domains.google/).",
  },
)

export const DnsSettingsSchema = t.Object(
  {
    customDns: t.Optional(CustomDnsSchema),
    glueRecords: t.Optional(
      t.Array(GlueRecordSchema, {
        description: 'The list of glue records for this `Registration`. Commonly empty.',
      }),
    ),
    googleDomainsDns: t.Optional(GoogleDomainsDnsSchema),
  },
  {
    description:
      'Defines the DNS configuration of a `Registration`, including name servers, DNSSEC, and glue records.',
  },
)

export const ConfigureDnsSettingsRequestSchema = t.Object(
  {
    dnsSettings: t.Optional(DnsSettingsSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the name servers are being updated for an existing Custom DNS configuration, the `update_mask` is `"custom_dns.name_servers"`. When changing the DNS provider from one type to another, pass the new provider\'s field name as part of the field mask. For example, when changing from a Google Domains DNS configuration to a Custom DNS configuration, the `update_mask` is `"custom_dns"`. //',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description: 'Validate the request without actually updating the DNS settings.',
      }),
    ),
  },
  { description: 'Request for the `ConfigureDnsSettings` method.' },
)

export const ManagementSettingsSchema = t.Object(
  {
    renewalMethod: t.ReadonlyOptional(
      t.UnionEnum(['RENEWAL_METHOD_UNSPECIFIED', 'AUTOMATIC_RENEWAL', 'MANUAL_RENEWAL'], {
        description: 'Output only. The renewal method for this `Registration`.',
        readOnly: true,
        default: undefined,
      }),
    ),
    transferLockState: t.Optional(
      t.UnionEnum(['TRANSFER_LOCK_STATE_UNSPECIFIED', 'UNLOCKED', 'LOCKED'], {
        description: 'Controls whether the domain can be transferred to another registrar.',
        default: undefined,
      }),
    ),
  },
  { description: 'Defines renewal, billing, and transfer settings for a `Registration`.' },
)

export const ConfigureManagementSettingsRequestSchema = t.Object(
  {
    managementSettings: t.Optional(ManagementSettingsSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the transfer lock is being updated, the `update_mask` is `"transfer_lock_state"`.',
      }),
    ),
  },
  { description: 'Request for the `ConfigureManagementSettings` method.' },
)

export const MoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const DomainSchema = t.Object(
  {
    domainName: t.Optional(
      t.String({
        description: 'The domain name. Unicode domain names are expressed in Punycode format.',
      }),
    ),
    resourceState: t.Optional(
      t.UnionEnum(
        [
          'RESOURCE_STATE_UNSPECIFIED',
          'IMPORTABLE',
          'UNSUPPORTED',
          'SUSPENDED',
          'EXPIRED',
          'DELETED',
        ],
        {
          description: 'The state of this domain as a `Registration` resource.',
          default: undefined,
        },
      ),
    ),
    yearlyPrice: t.Optional(MoneySchema),
  },
  { description: 'A domain that the calling user manages in Google Domains.' },
)

export const ExportRegistrationRequestSchema = t.Object(
  {},
  { description: 'Request for the `ExportRegistration` method.' },
)

export const ImportDomainRequestSchema = t.Object(
  {
    domainName: t.Optional(
      t.String({
        description:
          'Required. The domain name. Unicode domain names must be expressed in Punycode format.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of labels associated with the `Registration`.',
      }),
    ),
  },
  { description: 'Request for the `ImportDomain` method.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const RegistrationSchema = t.Object(
  {
    contactSettings: t.Optional(ContactSettingsSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of the `Registration` resource.',
        readOnly: true,
      }),
    ),
    dnsSettings: t.Optional(DnsSettingsSchema),
    domainName: t.Optional(
      t.String({
        description:
          'Required. Immutable. The domain name. Unicode domain names must be expressed in Punycode format.',
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The expiration timestamp of the `Registration`.',
        readOnly: true,
      }),
    ),
    issues: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(['ISSUE_UNSPECIFIED', 'CONTACT_SUPPORT', 'UNVERIFIED_EMAIL'], {
          default: undefined,
        }),
        {
          description:
            'Output only. The set of issues with the `Registration` that require attention.',
          readOnly: true,
        },
      ),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of labels associated with the `Registration`.',
      }),
    ),
    managementSettings: t.Optional(ManagementSettingsSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the `Registration` resource, in the format `projects/*/locations/*/registrations/`.',
        readOnly: true,
      }),
    ),
    pendingContactSettings: t.ReadonlyOptional(ContactSettingsSchema),
    registerFailureReason: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'REGISTER_FAILURE_REASON_UNSPECIFIED',
          'REGISTER_FAILURE_REASON_UNKNOWN',
          'DOMAIN_NOT_AVAILABLE',
          'INVALID_CONTACTS',
        ],
        {
          description:
            'Output only. The reason the domain registration failed. Only set for domains in REGISTRATION_FAILED state.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'REGISTRATION_PENDING',
          'REGISTRATION_FAILED',
          'TRANSFER_PENDING',
          'TRANSFER_FAILED',
          'IMPORT_PENDING',
          'ACTIVE',
          'SUSPENDED',
          'EXPORTED',
        ],
        {
          description: 'Output only. The state of the `Registration`',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    supportedPrivacy: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(
          [
            'CONTACT_PRIVACY_UNSPECIFIED',
            'PUBLIC_CONTACT_DATA',
            'PRIVATE_CONTACT_DATA',
            'REDACTED_CONTACT_DATA',
          ],
          { default: undefined },
        ),
        {
          description:
            'Output only. Set of options for the `contact_settings.privacy` field that this `Registration` supports.',
          readOnly: true,
        },
      ),
    ),
    transferFailureReason: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Output only. The reason the domain transfer failed. Only set for domains in TRANSFER_FAILED state.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      "The `Registration` resource facilitates managing and configuring domain name registrations. There are several ways to create a new `Registration` resource: To create a new `Registration` resource, find a suitable domain name by calling the `SearchDomains` method with a query to see available domain name options. After choosing a name, call `RetrieveRegisterParameters` to ensure availability and obtain information like pricing, which is needed to build a call to `RegisterDomain`. Another way to create a new `Registration` is to transfer an existing domain from another registrar. First, go to the current registrar to unlock the domain for transfer and retrieve the domain's transfer authorization code. Then call `RetrieveTransferParameters` to confirm that the domain is unlocked and to get values needed to build a call to `TransferDomain`. Finally, you can create a new `Registration` by importing an existing domain managed with [Google Domains](https://domains.google/). First, call `RetrieveImportableDomains` to list domains to which the calling user has sufficient access. Then call `ImportDomain` on any domain names you want to use with Cloud Domains.",
  },
)

export const ListRegistrationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
      }),
    ),
    registrations: t.Optional(
      t.Array(RegistrationSchema, { description: 'A list of `Registration`s.' }),
    ),
  },
  { description: 'Response for the `ListRegistrations` method.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.Optional(t.String({ description: 'API version used to start the operation.' })),
    createTime: t.Optional(t.String({ description: 'The time the operation was created.' })),
    endTime: t.Optional(t.String({ description: 'The time the operation finished running.' })),
    statusDetail: t.Optional(
      t.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: t.Optional(
      t.String({ description: 'Server-defined resource path for the target of the operation.' }),
    ),
    verb: t.Optional(t.String({ description: 'Name of the verb executed by the operation.' })),
  },
  { description: 'Represents the metadata of the long-running operation. Output only.' },
)

export const PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const RegisterDomainRequestSchema = t.Object(
  {
    contactNotices: t.Optional(
      t.Array(
        t.UnionEnum(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'], {
          default: undefined,
        }),
        {
          description:
            'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `registration.contact_settings`.',
        },
      ),
    ),
    domainNotices: t.Optional(
      t.Array(
        t.UnionEnum(['DOMAIN_NOTICE_UNSPECIFIED', 'HSTS_PRELOADED'], { default: undefined }),
        {
          description:
            'The list of domain notices that you acknowledge. Call `RetrieveRegisterParameters` to see the notices that need acknowledgement.',
        },
      ),
    ),
    registration: t.Optional(RegistrationSchema),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'When true, only validation is performed, without actually registering the domain. Follows: https://cloud.google.com/apis/design/design_patterns#request_validation',
      }),
    ),
    yearlyPrice: t.Optional(MoneySchema),
  },
  { description: 'Request for the `RegisterDomain` method.' },
)

export const RegisterParametersSchema = t.Object(
  {
    availability: t.Optional(
      t.UnionEnum(
        ['AVAILABILITY_UNSPECIFIED', 'AVAILABLE', 'UNAVAILABLE', 'UNSUPPORTED', 'UNKNOWN'],
        {
          description:
            'Indicates whether the domain is available for registration. This value is accurate when obtained by calling `RetrieveRegisterParameters`, but is approximate when obtained by calling `SearchDomains`.',
          default: undefined,
        },
      ),
    ),
    domainName: t.Optional(
      t.String({
        description: 'The domain name. Unicode domain names are expressed in Punycode format.',
      }),
    ),
    domainNotices: t.Optional(
      t.Array(
        t.UnionEnum(['DOMAIN_NOTICE_UNSPECIFIED', 'HSTS_PRELOADED'], { default: undefined }),
        { description: 'Notices about special properties of the domain.' },
      ),
    ),
    supportedPrivacy: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CONTACT_PRIVACY_UNSPECIFIED',
            'PUBLIC_CONTACT_DATA',
            'PRIVATE_CONTACT_DATA',
            'REDACTED_CONTACT_DATA',
          ],
          { default: undefined },
        ),
        { description: 'Contact privacy options that the domain supports.' },
      ),
    ),
    yearlyPrice: t.Optional(MoneySchema),
  },
  { description: 'Parameters required to register a new domain.' },
)

export const ResetAuthorizationCodeRequestSchema = t.Object(
  {},
  { description: 'Request for the `ResetAuthorizationCode` method.' },
)

export const RetrieveImportableDomainsResponseSchema = t.Object(
  {
    domains: t.Optional(
      t.Array(DomainSchema, {
        description: 'A list of domains that the calling user manages in Google Domains.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
      }),
    ),
  },
  { description: 'Response for the `RetrieveImportableDomains` method.' },
)

export const RetrieveRegisterParametersResponseSchema = t.Object(
  { registerParameters: t.Optional(RegisterParametersSchema) },
  { description: 'Response for the `RetrieveRegisterParameters` method.' },
)

export const TransferParametersSchema = t.Object(
  {
    currentRegistrar: t.Optional(
      t.String({ description: 'The registrar that currently manages the domain.' }),
    ),
    currentRegistrarUri: t.Optional(
      t.String({ description: 'The URL of the registrar that currently manages the domain.' }),
    ),
    domainName: t.Optional(
      t.String({
        description: 'The domain name. Unicode domain names are expressed in Punycode format.',
      }),
    ),
    nameServers: t.Optional(
      t.Array(t.String(), {
        description: 'The name servers that currently store the configuration of the domain.',
      }),
    ),
    supportedPrivacy: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CONTACT_PRIVACY_UNSPECIFIED',
            'PUBLIC_CONTACT_DATA',
            'PRIVATE_CONTACT_DATA',
            'REDACTED_CONTACT_DATA',
          ],
          { default: undefined },
        ),
        { description: 'Contact privacy options that the domain supports.' },
      ),
    ),
    transferLockState: t.Optional(
      t.UnionEnum(['TRANSFER_LOCK_STATE_UNSPECIFIED', 'UNLOCKED', 'LOCKED'], {
        description:
          'Indicates whether the domain is protected by a transfer lock. For a transfer to succeed, this must show `UNLOCKED`. To unlock a domain, go to its current registrar.',
        default: undefined,
      }),
    ),
    yearlyPrice: t.Optional(MoneySchema),
  },
  { description: 'Parameters required to transfer a domain from another registrar.' },
)

export const RetrieveTransferParametersResponseSchema = t.Object(
  { transferParameters: t.Optional(TransferParametersSchema) },
  { description: 'Response for the `RetrieveTransferParameters` method.' },
)

export const SearchDomainsResponseSchema = t.Object(
  {
    registerParameters: t.Optional(
      t.Array(RegisterParametersSchema, { description: 'Results of the domain name search.' }),
    ),
  },
  { description: 'Response for the `SearchDomains` method.' },
)

export const SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const TransferDomainRequestSchema = t.Object(
  {
    authorizationCode: t.Optional(AuthorizationCodeSchema),
    contactNotices: t.Optional(
      t.Array(
        t.UnionEnum(['CONTACT_NOTICE_UNSPECIFIED', 'PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'], {
          default: undefined,
        }),
        {
          description:
            'The list of contact notices that you acknowledge. The notices needed here depend on the values specified in `registration.contact_settings`.',
        },
      ),
    ),
    registration: t.Optional(RegistrationSchema),
    validateOnly: t.Optional(
      t.Boolean({ description: 'Validate the request without actually transferring the domain.' }),
    ),
    yearlyPrice: t.Optional(MoneySchema),
  },
  { description: 'Request for the `TransferDomain` method.' },
)
