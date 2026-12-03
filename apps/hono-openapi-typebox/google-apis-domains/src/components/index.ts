import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

export const AuthorizationCodeSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'The Authorization Code in ASCII. It can be used to transfer the domain to or from another registrar.',
      }),
    ),
  },
  { ref: 'AuthorizationCode', description: 'Defines an authorization code.' },
)

export type AuthorizationCode = Static<typeof AuthorizationCodeSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const PostalAddressSchema = Type.Object(
  {
    addressLines: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: Type.Optional(
      Type.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: Type.Optional(
      Type.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: Type.Optional(
      Type.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: Type.Optional(
      Type.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    ref: 'PostalAddress',
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export type PostalAddress = Static<typeof PostalAddressSchema>

export const ContactSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'Required. Email address of the contact.' })),
    faxNumber: Type.Optional(
      Type.String({
        description:
          'Fax number of the contact in international format. For example, `"+1-800-555-0123"`.',
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          'Required. Phone number of the contact in international format. For example, `"+1-800-555-0123"`.',
      }),
    ),
    postalAddress: Type.Optional(PostalAddressSchema),
  },
  {
    ref: 'Contact',
    description: 'Details required for a contact associated with a `Registration`.',
  },
)

export type Contact = Static<typeof ContactSchema>

export const ContactSettingsSchema = Type.Object(
  {
    adminContact: Type.Optional(ContactSchema),
    privacy: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTACT_PRIVACY_UNSPECIFIED'),
          Type.Literal('PUBLIC_CONTACT_DATA'),
          Type.Literal('PRIVATE_CONTACT_DATA'),
          Type.Literal('REDACTED_CONTACT_DATA'),
        ],
        {
          description:
            'Required. Privacy setting for the contacts associated with the `Registration`.',
        },
      ),
    ),
    registrantContact: Type.Optional(ContactSchema),
    technicalContact: Type.Optional(ContactSchema),
  },
  {
    ref: 'ContactSettings',
    description:
      "Defines the contact information associated with a `Registration`. [ICANN](https://icann.org/) requires all domain names to have associated contact information. The `registrant_contact` is considered the domain's legal owner, and often the other contacts are identical.",
  },
)

export type ContactSettings = Static<typeof ContactSettingsSchema>

export const ConfigureContactSettingsRequestSchema = Type.Object(
  {
    contactNotices: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CONTACT_NOTICE_UNSPECIFIED'),
          Type.Literal('PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'),
        ]),
        {
          description:
            'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `contact_settings`.',
        },
      ),
    ),
    contactSettings: Type.Optional(ContactSettingsSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the registrant contact is being updated, the `update_mask` is `"registrant_contact"`.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description: 'Validate the request without actually updating the contact settings.',
      }),
    ),
  },
  {
    ref: 'ConfigureContactSettingsRequest',
    description: 'Request for the `ConfigureContactSettings` method.',
  },
)

export type ConfigureContactSettingsRequest = Static<typeof ConfigureContactSettingsRequestSchema>

export const DsRecordSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALGORITHM_UNSPECIFIED'),
          Type.Literal('RSAMD5'),
          Type.Literal('DH'),
          Type.Literal('DSA'),
          Type.Literal('ECC'),
          Type.Literal('RSASHA1'),
          Type.Literal('DSANSEC3SHA1'),
          Type.Literal('RSASHA1NSEC3SHA1'),
          Type.Literal('RSASHA256'),
          Type.Literal('RSASHA512'),
          Type.Literal('ECCGOST'),
          Type.Literal('ECDSAP256SHA256'),
          Type.Literal('ECDSAP384SHA384'),
          Type.Literal('ED25519'),
          Type.Literal('ED448'),
          Type.Literal('INDIRECT'),
          Type.Literal('PRIVATEDNS'),
          Type.Literal('PRIVATEOID'),
        ],
        { description: 'The algorithm used to generate the referenced DNSKEY.' },
      ),
    ),
    digest: Type.Optional(
      Type.String({ description: 'The digest generated from the referenced DNSKEY.' }),
    ),
    digestType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIGEST_TYPE_UNSPECIFIED'),
          Type.Literal('SHA1'),
          Type.Literal('SHA256'),
          Type.Literal('GOST3411'),
          Type.Literal('SHA384'),
        ],
        { description: 'The hash function used to generate the digest of the referenced DNSKEY.' },
      ),
    ),
    keyTag: Type.Optional(
      Type.Integer({ description: 'The key tag of the record. Must be set in range 0 -- 65535.' }),
    ),
  },
  {
    ref: 'DsRecord',
    description:
      "Defines a Delegation Signer (DS) record, which is needed to enable DNSSEC for a domain. It contains a digest (hash) of a DNSKEY record that must be present in the domain's DNS zone.",
  },
)

export type DsRecord = Static<typeof DsRecordSchema>

export const CustomDnsSchema = Type.Object(
  {
    dsRecords: Type.Optional(
      Type.Array(DsRecordSchema, {
        description:
          "The list of DS records for this domain, which are used to enable DNSSEC. The domain's DNS provider can provide the values to set here. If this field is empty, DNSSEC is disabled.",
      }),
    ),
    nameServers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format.',
      }),
    ),
  },
  { ref: 'CustomDns', description: 'Configuration for an arbitrary DNS provider.' },
)

export type CustomDns = Static<typeof CustomDnsSchema>

export const GlueRecordSchema = Type.Object(
  {
    hostName: Type.Optional(
      Type.String({ description: 'Required. Domain name of the host in Punycode format.' }),
    ),
    ipv4Addresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of IPv4 addresses corresponding to this host in the standard decimal format (e.g. `198.51.100.1`). At least one of `ipv4_address` and `ipv6_address` must be set.',
      }),
    ),
    ipv6Addresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of IPv6 addresses corresponding to this host in the standard hexadecimal format (e.g. `2001:db8::`). At least one of `ipv4_address` and `ipv6_address` must be set.',
      }),
    ),
  },
  {
    ref: 'GlueRecord',
    description:
      'Defines a host on your domain that is a DNS name server for your domain and/or other domains. Glue records are a way of making the IP address of a name server known, even when it serves DNS queries for its parent domain. For example, when `ns.example.com` is a name server for `example.com`, the host `ns.example.com` must have a glue record to break the circular DNS reference.',
  },
)

export type GlueRecord = Static<typeof GlueRecordSchema>

export const GoogleDomainsDnsSchema = Type.Object(
  {
    dsRecords: Type.Optional(
      Type.Array(DsRecordSchema, {
        description:
          'Output only. The list of DS records published for this domain. The list is automatically populated when `ds_state` is `DS_RECORDS_PUBLISHED`, otherwise it remains empty.',
        readOnly: true,
      }),
    ),
    dsState: Type.Optional(
      Type.Union(
        [
          Type.Literal('DS_STATE_UNSPECIFIED'),
          Type.Literal('DS_RECORDS_UNPUBLISHED'),
          Type.Literal('DS_RECORDS_PUBLISHED'),
        ],
        {
          description:
            'Required. The state of DS records for this domain. Used to enable or disable automatic DNSSEC.',
        },
      ),
    ),
    nameServers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. A list of name servers that store the DNS zone for this domain. Each name server is a domain name, with Unicode domain names expressed in Punycode format. This field is automatically populated with the name servers assigned to the Google Domains DNS zone.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleDomainsDns',
    description:
      "Configuration for using the free DNS zone provided by Google Domains as a `Registration`'s `dns_provider`. You cannot configure the DNS zone itself using the API. To configure the DNS zone, go to [Google Domains](https://domains.google/).",
  },
)

export type GoogleDomainsDns = Static<typeof GoogleDomainsDnsSchema>

export const DnsSettingsSchema = Type.Object(
  {
    customDns: Type.Optional(CustomDnsSchema),
    glueRecords: Type.Optional(
      Type.Array(GlueRecordSchema, {
        description: 'The list of glue records for this `Registration`. Commonly empty.',
      }),
    ),
    googleDomainsDns: Type.Optional(GoogleDomainsDnsSchema),
  },
  {
    ref: 'DnsSettings',
    description:
      'Defines the DNS configuration of a `Registration`, including name servers, DNSSEC, and glue records.',
  },
)

export type DnsSettings = Static<typeof DnsSettingsSchema>

export const ConfigureDnsSettingsRequestSchema = Type.Object(
  {
    dnsSettings: Type.Optional(DnsSettingsSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the name servers are being updated for an existing Custom DNS configuration, the `update_mask` is `"custom_dns.name_servers"`. When changing the DNS provider from one type to another, pass the new provider\'s field name as part of the field mask. For example, when changing from a Google Domains DNS configuration to a Custom DNS configuration, the `update_mask` is `"custom_dns"`. //',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description: 'Validate the request without actually updating the DNS settings.',
      }),
    ),
  },
  {
    ref: 'ConfigureDnsSettingsRequest',
    description: 'Request for the `ConfigureDnsSettings` method.',
  },
)

export type ConfigureDnsSettingsRequest = Static<typeof ConfigureDnsSettingsRequestSchema>

export const ManagementSettingsSchema = Type.Object(
  {
    renewalMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('RENEWAL_METHOD_UNSPECIFIED'),
          Type.Literal('AUTOMATIC_RENEWAL'),
          Type.Literal('MANUAL_RENEWAL'),
        ],
        { description: 'Output only. The renewal method for this `Registration`.', readOnly: true },
      ),
    ),
    transferLockState: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER_LOCK_STATE_UNSPECIFIED'),
          Type.Literal('UNLOCKED'),
          Type.Literal('LOCKED'),
        ],
        { description: 'Controls whether the domain can be transferred to another registrar.' },
      ),
    ),
  },
  {
    ref: 'ManagementSettings',
    description: 'Defines renewal, billing, and transfer settings for a `Registration`.',
  },
)

export type ManagementSettings = Static<typeof ManagementSettingsSchema>

export const ConfigureManagementSettingsRequestSchema = Type.Object(
  {
    managementSettings: Type.Optional(ManagementSettingsSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. The field mask describing which fields to update as a comma-separated list. For example, if only the transfer lock is being updated, the `update_mask` is `"transfer_lock_state"`.',
      }),
    ),
  },
  {
    ref: 'ConfigureManagementSettingsRequest',
    description: 'Request for the `ConfigureManagementSettings` method.',
  },
)

export type ConfigureManagementSettingsRequest = Static<
  typeof ConfigureManagementSettingsRequestSchema
>

export const MoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'Money', description: 'Represents an amount of money with its currency type.' },
)

export type Money = Static<typeof MoneySchema>

export const DomainSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.String({
        description: 'The domain name. Unicode domain names are expressed in Punycode format.',
      }),
    ),
    resourceState: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOURCE_STATE_UNSPECIFIED'),
          Type.Literal('IMPORTABLE'),
          Type.Literal('UNSUPPORTED'),
          Type.Literal('SUSPENDED'),
          Type.Literal('EXPIRED'),
          Type.Literal('DELETED'),
        ],
        { description: 'The state of this domain as a `Registration` resource.' },
      ),
    ),
    yearlyPrice: Type.Optional(MoneySchema),
  },
  { ref: 'Domain', description: 'A domain that the calling user manages in Google Domains.' },
)

export type Domain = Static<typeof DomainSchema>

export const ExportRegistrationRequestSchema = Type.Object(
  {},
  { ref: 'ExportRegistrationRequest', description: 'Request for the `ExportRegistration` method.' },
)

export type ExportRegistrationRequest = Static<typeof ExportRegistrationRequestSchema>

export const ImportDomainRequestSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.String({
        description:
          'Required. The domain name. Unicode domain names must be expressed in Punycode format.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Set of labels associated with the `Registration`.',
      }),
    ),
  },
  { ref: 'ImportDomainRequest', description: 'Request for the `ImportDomain` method.' },
)

export type ImportDomainRequest = Static<typeof ImportDomainRequestSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const RegistrationSchema = Type.Object(
  {
    contactSettings: Type.Optional(ContactSettingsSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of the `Registration` resource.',
        readOnly: true,
      }),
    ),
    dnsSettings: Type.Optional(DnsSettingsSchema),
    domainName: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The domain name. Unicode domain names must be expressed in Punycode format.',
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description: 'Output only. The expiration timestamp of the `Registration`.',
        readOnly: true,
      }),
    ),
    issues: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ISSUE_UNSPECIFIED'),
          Type.Literal('CONTACT_SUPPORT'),
          Type.Literal('UNVERIFIED_EMAIL'),
        ]),
        {
          description:
            'Output only. The set of issues with the `Registration` that require attention.',
          readOnly: true,
        },
      ),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Set of labels associated with the `Registration`.',
      }),
    ),
    managementSettings: Type.Optional(ManagementSettingsSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the `Registration` resource, in the format `projects/*/locations/*/registrations/`.',
        readOnly: true,
      }),
    ),
    pendingContactSettings: Type.Optional(ContactSettingsSchema),
    registerFailureReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('REGISTER_FAILURE_REASON_UNSPECIFIED'),
          Type.Literal('REGISTER_FAILURE_REASON_UNKNOWN'),
          Type.Literal('DOMAIN_NOT_AVAILABLE'),
          Type.Literal('INVALID_CONTACTS'),
        ],
        {
          description:
            'Output only. The reason the domain registration failed. Only set for domains in REGISTRATION_FAILED state.',
          readOnly: true,
        },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('REGISTRATION_PENDING'),
          Type.Literal('REGISTRATION_FAILED'),
          Type.Literal('TRANSFER_PENDING'),
          Type.Literal('TRANSFER_FAILED'),
          Type.Literal('IMPORT_PENDING'),
          Type.Literal('ACTIVE'),
          Type.Literal('SUSPENDED'),
          Type.Literal('EXPORTED'),
        ],
        { description: 'Output only. The state of the `Registration`', readOnly: true },
      ),
    ),
    supportedPrivacy: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CONTACT_PRIVACY_UNSPECIFIED'),
          Type.Literal('PUBLIC_CONTACT_DATA'),
          Type.Literal('PRIVATE_CONTACT_DATA'),
          Type.Literal('REDACTED_CONTACT_DATA'),
        ]),
        {
          description:
            'Output only. Set of options for the `contact_settings.privacy` field that this `Registration` supports.',
          readOnly: true,
        },
      ),
    ),
    transferFailureReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER_FAILURE_REASON_UNSPECIFIED'),
          Type.Literal('TRANSFER_FAILURE_REASON_UNKNOWN'),
          Type.Literal('EMAIL_CONFIRMATION_FAILURE'),
          Type.Literal('DOMAIN_NOT_REGISTERED'),
          Type.Literal('DOMAIN_HAS_TRANSFER_LOCK'),
          Type.Literal('INVALID_AUTHORIZATION_CODE'),
          Type.Literal('TRANSFER_CANCELLED'),
          Type.Literal('TRANSFER_REJECTED'),
          Type.Literal('INVALID_REGISTRANT_EMAIL_ADDRESS'),
          Type.Literal('DOMAIN_NOT_ELIGIBLE_FOR_TRANSFER'),
          Type.Literal('TRANSFER_ALREADY_PENDING'),
        ],
        {
          description:
            'Output only. The reason the domain transfer failed. Only set for domains in TRANSFER_FAILED state.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'Registration',
    description:
      "The `Registration` resource facilitates managing and configuring domain name registrations. There are several ways to create a new `Registration` resource: To create a new `Registration` resource, find a suitable domain name by calling the `SearchDomains` method with a query to see available domain name options. After choosing a name, call `RetrieveRegisterParameters` to ensure availability and obtain information like pricing, which is needed to build a call to `RegisterDomain`. Another way to create a new `Registration` is to transfer an existing domain from another registrar. First, go to the current registrar to unlock the domain for transfer and retrieve the domain's transfer authorization code. Then call `RetrieveTransferParameters` to confirm that the domain is unlocked and to get values needed to build a call to `TransferDomain`. Finally, you can create a new `Registration` by importing an existing domain managed with [Google Domains](https://domains.google/). First, call `RetrieveImportableDomains` to list domains to which the calling user has sufficient access. Then call `ImportDomain` on any domain names you want to use with Cloud Domains.",
  },
)

export type Registration = Static<typeof RegistrationSchema>

export const ListRegistrationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
      }),
    ),
    registrations: Type.Optional(
      Type.Array(RegistrationSchema, { description: 'A list of `Registration`s.' }),
    ),
  },
  { ref: 'ListRegistrationsResponse', description: 'Response for the `ListRegistrations` method.' },
)

export type ListRegistrationsResponse = Static<typeof ListRegistrationsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'API version used to start the operation.' }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the operation finished running.' }),
    ),
    statusDetail: Type.Optional(
      Type.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: Type.Optional(
      Type.String({ description: 'Server-defined resource path for the target of the operation.' }),
    ),
    verb: Type.Optional(
      Type.String({ description: 'Name of the verb executed by the operation.' }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation. Output only.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const RegisterDomainRequestSchema = Type.Object(
  {
    contactNotices: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CONTACT_NOTICE_UNSPECIFIED'),
          Type.Literal('PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'),
        ]),
        {
          description:
            'The list of contact notices that the caller acknowledges. The notices needed here depend on the values specified in `registration.contact_settings`.',
        },
      ),
    ),
    domainNotices: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('DOMAIN_NOTICE_UNSPECIFIED'), Type.Literal('HSTS_PRELOADED')]),
        {
          description:
            'The list of domain notices that you acknowledge. Call `RetrieveRegisterParameters` to see the notices that need acknowledgement.',
        },
      ),
    ),
    registration: Type.Optional(RegistrationSchema),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'When true, only validation is performed, without actually registering the domain. Follows: https://cloud.google.com/apis/design/design_patterns#request_validation',
      }),
    ),
    yearlyPrice: Type.Optional(MoneySchema),
  },
  { ref: 'RegisterDomainRequest', description: 'Request for the `RegisterDomain` method.' },
)

export type RegisterDomainRequest = Static<typeof RegisterDomainRequestSchema>

export const RegisterParametersSchema = Type.Object(
  {
    availability: Type.Optional(
      Type.Union(
        [
          Type.Literal('AVAILABILITY_UNSPECIFIED'),
          Type.Literal('AVAILABLE'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('UNSUPPORTED'),
          Type.Literal('UNKNOWN'),
        ],
        {
          description:
            'Indicates whether the domain is available for registration. This value is accurate when obtained by calling `RetrieveRegisterParameters`, but is approximate when obtained by calling `SearchDomains`.',
        },
      ),
    ),
    domainName: Type.Optional(
      Type.String({
        description: 'The domain name. Unicode domain names are expressed in Punycode format.',
      }),
    ),
    domainNotices: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('DOMAIN_NOTICE_UNSPECIFIED'), Type.Literal('HSTS_PRELOADED')]),
        { description: 'Notices about special properties of the domain.' },
      ),
    ),
    supportedPrivacy: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CONTACT_PRIVACY_UNSPECIFIED'),
          Type.Literal('PUBLIC_CONTACT_DATA'),
          Type.Literal('PRIVATE_CONTACT_DATA'),
          Type.Literal('REDACTED_CONTACT_DATA'),
        ]),
        { description: 'Contact privacy options that the domain supports.' },
      ),
    ),
    yearlyPrice: Type.Optional(MoneySchema),
  },
  { ref: 'RegisterParameters', description: 'Parameters required to register a new domain.' },
)

export type RegisterParameters = Static<typeof RegisterParametersSchema>

export const ResetAuthorizationCodeRequestSchema = Type.Object(
  {},
  {
    ref: 'ResetAuthorizationCodeRequest',
    description: 'Request for the `ResetAuthorizationCode` method.',
  },
)

export type ResetAuthorizationCodeRequest = Static<typeof ResetAuthorizationCodeRequestSchema>

export const RetrieveImportableDomainsResponseSchema = Type.Object(
  {
    domains: Type.Optional(
      Type.Array(DomainSchema, {
        description: 'A list of domains that the calling user manages in Google Domains.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'When present, there are more results to retrieve. Set `page_token` to this value on a subsequent call to get the next page of results.',
      }),
    ),
  },
  {
    ref: 'RetrieveImportableDomainsResponse',
    description: 'Response for the `RetrieveImportableDomains` method.',
  },
)

export type RetrieveImportableDomainsResponse = Static<
  typeof RetrieveImportableDomainsResponseSchema
>

export const RetrieveRegisterParametersResponseSchema = Type.Object(
  { registerParameters: Type.Optional(RegisterParametersSchema) },
  {
    ref: 'RetrieveRegisterParametersResponse',
    description: 'Response for the `RetrieveRegisterParameters` method.',
  },
)

export type RetrieveRegisterParametersResponse = Static<
  typeof RetrieveRegisterParametersResponseSchema
>

export const TransferParametersSchema = Type.Object(
  {
    currentRegistrar: Type.Optional(
      Type.String({ description: 'The registrar that currently manages the domain.' }),
    ),
    currentRegistrarUri: Type.Optional(
      Type.String({ description: 'The URL of the registrar that currently manages the domain.' }),
    ),
    domainName: Type.Optional(
      Type.String({
        description: 'The domain name. Unicode domain names are expressed in Punycode format.',
      }),
    ),
    nameServers: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The name servers that currently store the configuration of the domain.',
      }),
    ),
    supportedPrivacy: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CONTACT_PRIVACY_UNSPECIFIED'),
          Type.Literal('PUBLIC_CONTACT_DATA'),
          Type.Literal('PRIVATE_CONTACT_DATA'),
          Type.Literal('REDACTED_CONTACT_DATA'),
        ]),
        { description: 'Contact privacy options that the domain supports.' },
      ),
    ),
    transferLockState: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER_LOCK_STATE_UNSPECIFIED'),
          Type.Literal('UNLOCKED'),
          Type.Literal('LOCKED'),
        ],
        {
          description:
            'Indicates whether the domain is protected by a transfer lock. For a transfer to succeed, this must show `UNLOCKED`. To unlock a domain, go to its current registrar.',
        },
      ),
    ),
    yearlyPrice: Type.Optional(MoneySchema),
  },
  {
    ref: 'TransferParameters',
    description: 'Parameters required to transfer a domain from another registrar.',
  },
)

export type TransferParameters = Static<typeof TransferParametersSchema>

export const RetrieveTransferParametersResponseSchema = Type.Object(
  { transferParameters: Type.Optional(TransferParametersSchema) },
  {
    ref: 'RetrieveTransferParametersResponse',
    description: 'Response for the `RetrieveTransferParameters` method.',
  },
)

export type RetrieveTransferParametersResponse = Static<
  typeof RetrieveTransferParametersResponseSchema
>

export const SearchDomainsResponseSchema = Type.Object(
  {
    registerParameters: Type.Optional(
      Type.Array(RegisterParametersSchema, { description: 'Results of the domain name search.' }),
    ),
  },
  { ref: 'SearchDomainsResponse', description: 'Response for the `SearchDomains` method.' },
)

export type SearchDomainsResponse = Static<typeof SearchDomainsResponseSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const TransferDomainRequestSchema = Type.Object(
  {
    authorizationCode: Type.Optional(AuthorizationCodeSchema),
    contactNotices: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CONTACT_NOTICE_UNSPECIFIED'),
          Type.Literal('PUBLIC_CONTACT_DATA_ACKNOWLEDGEMENT'),
        ]),
        {
          description:
            'The list of contact notices that you acknowledge. The notices needed here depend on the values specified in `registration.contact_settings`.',
        },
      ),
    ),
    registration: Type.Optional(RegistrationSchema),
    validateOnly: Type.Optional(
      Type.Boolean({
        description: 'Validate the request without actually transferring the domain.',
      }),
    ),
    yearlyPrice: Type.Optional(MoneySchema),
  },
  { ref: 'TransferDomainRequest', description: 'Request for the `TransferDomain` method.' },
)

export type TransferDomainRequest = Static<typeof TransferDomainRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
